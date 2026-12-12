#!/usr/bin/env python3
"""
Awaaz voice worker — the local engine behind the Clone Studio.

Talks newline-delimited JSON over stdin/stdout with the Node server (server/voice.mjs); there is no network
port. Each request carries a request number `rid`; replies echo it. (`id` is the voice sample's id.) Audio is passed as file paths in a private temp folder that the server deletes. Once the model files are
downloaded (voice/setup.sh) this process runs completely OFFLINE: HF_HUB_OFFLINE=1, so a voice sample can
never leave the machine through this code.

Engine: Chatterbox (Resemble AI, MIT licence). Every sample it generates carries Resemble's "Perth" implicit
neural watermark; that is the watermark the Studio embeds and checks.

Operations (one request at a time; the server serialises them):
  analyze {id, path}                  quality metrics + remember this speaker's embedding under `id`
  compare {id, path}                  cosine similarity between the live clip and the remembered speaker
  clone   {id, path, text, out}       generate speech in that voice → WAV file (watermarked) + checks
  detect  {path, phone}               is the Perth watermark present? (phone=1: after a simulated phone line)
  forget  {id}                        drop an embedding
  ping                                liveness
"""
import os
import sys
import json
import time
import traceback
import warnings

# ── protocol channel: real stdout is kept for JSON only; any stray print() goes to stderr ──
_proto = os.fdopen(os.dup(1), "w", buffering=1, encoding="utf-8")
os.dup2(2, 1)
sys.stdout = sys.stderr
warnings.filterwarnings("ignore")


def send(obj):
    _proto.write(json.dumps(obj, ensure_ascii=False) + "\n")
    _proto.flush()


HOME = os.environ.get("AWAAZ_VOICE_HOME") or os.path.join(os.path.expanduser("~"), ".awaaz-voice")
os.environ.setdefault("HF_HOME", os.path.join(HOME, "models"))
os.environ.setdefault("PYTORCH_ENABLE_MPS_FALLBACK", "1")
os.environ.setdefault("TOKENIZERS_PARALLELISM", "false")

REPO = "ResembleAI/chatterbox"
FILES = ["ve.safetensors", "t3_cfg.safetensors", "s3gen.safetensors", "tokenizer.json", "conds.pt"]
MODEL_LABEL = "Chatterbox (Resemble AI), runs locally"


def checkpoint_dir(download=False):
    from huggingface_hub import snapshot_download
    return snapshot_download(repo_id=REPO, allow_patterns=FILES, local_files_only=not download)


def pick_device():
    want = os.environ.get("AWAAZ_VOICE_DEVICE")
    if want:
        return want
    import torch
    return "mps" if torch.backends.mps.is_available() else "cpu"


# ── download mode (used by voice/setup.sh) ────────────────────────────────────
if "--download" in sys.argv:
    t0 = time.time()
    p = checkpoint_dir(download=True)
    print("model files in", p, "(%.0fs)" % (time.time() - t0), file=sys.stderr)
    send({"event": "downloaded", "path": p})
    sys.exit(0)

os.environ["HF_HUB_OFFLINE"] = "1"          # from here on, never touch the network

import numpy as np                           # noqa: E402
import soundfile as sf                       # noqa: E402
import librosa                               # noqa: E402

STATE = {"ve": None, "tts": None, "device": None, "wm": None, "emb": {}}


class WorkerError(Exception):
    def __init__(self, code, msg):
        super().__init__(msg)
        self.code = code


def load_ve():
    if STATE["ve"] is None:
        from safetensors.torch import load_file
        from chatterbox.models.voice_encoder import VoiceEncoder
        ve = VoiceEncoder()
        ve.load_state_dict(load_file(os.path.join(checkpoint_dir(), "ve.safetensors")))
        ve.eval()                              # CPU: tiny model, and keeps analysis independent of the GPU
        STATE["ve"] = ve
    return STATE["ve"]


def load_tts(rid):
    if STATE["tts"] is None:
        send({"rid": rid, "event": "progress", "text": "Loading the voice model (first clone only, about a minute)…"})
        from chatterbox.tts import ChatterboxTTS
        dev = pick_device()
        STATE["device"] = dev
        STATE["tts"] = ChatterboxTTS.from_local(checkpoint_dir(), dev)
    return STATE["tts"]


def watermarker():
    if STATE["wm"] is None:
        import perth
        STATE["wm"] = perth.PerthImplicitWatermarker()
    return STATE["wm"]


def read_audio(path, sr):
    try:
        y, _ = librosa.load(path, sr=sr, mono=True)
    except Exception as e:                                           # noqa: BLE001
        raise WorkerError("bad_audio", "That audio could not be read.") from e
    if y.size == 0:
        raise WorkerError("bad_audio", "That audio is empty.")
    return y.astype(np.float32)


def embed(y16):
    ve = load_ve()
    return ve.embeds_from_wavs([y16], sample_rate=16000, as_spk=True)


def metrics(y16):
    seconds = len(y16) / 16000.0
    iv = librosa.effects.split(y16, top_db=32)
    active = float(sum(e - s for s, e in iv)) / 16000.0
    rms = float(np.sqrt(np.mean(np.square(y16))) + 1e-9)
    return {
        "seconds": round(seconds, 2),
        "active_seconds": round(active, 2),
        "rms_db": round(20 * np.log10(rms), 1),
        "clipped_pct": round(float(np.mean(np.abs(y16) >= 0.99)) * 100, 3),
    }


def phone_line(y, sr):
    """Narrow-band + 8-bit mu-law, the way a landline / basic phone call degrades audio."""
    x = librosa.resample(y, orig_sr=sr, target_sr=8000)
    mu = 255.0
    xc = np.clip(x, -1, 1)
    c = np.sign(xc) * np.log1p(mu * np.abs(xc)) / np.log1p(mu)
    q = np.round((c + 1) / 2 * 255) / 255 * 2 - 1
    r = np.sign(q) * (1 / mu) * ((1 + mu) ** np.abs(q) - 1)
    return librosa.resample(r.astype(np.float32), orig_sr=8000, target_sr=sr)


def detect_file(path, phone=False):
    try:
        y, sr = sf.read(path, dtype="float32", always_2d=False)
    except Exception as e:                                           # noqa: BLE001
        raise WorkerError("bad_audio", "That audio could not be read.") from e
    if y.ndim > 1:
        y = y.mean(axis=1)
    if phone:
        y = phone_line(y, sr)
    score = float(watermarker().get_watermark(y, sample_rate=sr))
    return {"score": round(score, 3), "detected": score >= 0.5, "phone": bool(phone), "sample_rate": int(sr)}


# ── operations ────────────────────────────────────────────────────────────────
def op_ping(req):
    return {"device": STATE["device"] or pick_device(), "model": MODEL_LABEL}


def op_analyze(req):
    y = read_audio(req["path"], 16000)
    m = metrics(y)
    STATE["emb"][req["id"]] = embed(y)
    return m


def op_compare(req):
    ref = STATE["emb"].get(req["id"])
    if ref is None:
        raise WorkerError("no_sample", "That voice sample is no longer available. Upload it again.")
    y = read_audio(req["path"], 16000)
    m = metrics(y)
    sim = float(np.dot(ref, embed(y)))
    m["similarity"] = round(sim, 4)
    return m


def op_clone(req):
    rid = req.get("_rid")
    text = str(req["text"])
    tts = load_tts(rid)
    # reference clip: trim silence, keep ≤ 12 s of the speech (the model only conditions on the first ~10 s)
    ref24 = read_audio(req["path"], 24000)
    ref24, _ = librosa.effects.trim(ref24, top_db=30)
    ref24 = ref24[: 12 * 24000]
    ref_path = req["out"] + ".ref.wav"
    sf.write(ref_path, ref24, 24000, subtype="PCM_16")
    send({"rid": rid, "event": "progress", "text": "Cloning the voice…"})
    t0 = time.time()
    try:
        wav = tts.generate(text, audio_prompt_path=ref_path, exaggeration=0.5, cfg_weight=0.5)
    finally:
        try:
            os.remove(ref_path)
        except OSError:
            pass
    out = wav.squeeze(0).detach().cpu().numpy().astype(np.float32)
    sf.write(req["out"], out, tts.sr, subtype="PCM_16")
    gen_s = time.time() - t0
    try:
        import torch
        if STATE["device"] == "mps":
            torch.mps.empty_cache()
    except Exception:                                                # noqa: BLE001
        pass
    # what a listener would get: re-open the saved file, compare to the reference voice, check the watermark
    y16 = read_audio(req["out"], 16000)
    ref = STATE["emb"].get(req["id"])
    sim = float(np.dot(ref, embed(y16))) if ref is not None else None
    wm = detect_file(req["out"], phone=False)
    return {
        "seconds": round(len(out) / tts.sr, 2), "sample_rate": int(tts.sr), "device": STATE["device"],
        "generation_seconds": round(gen_s, 1), "voice_similarity": None if sim is None else round(sim, 3),
        "watermark": wm,
    }


def op_detect(req):
    return detect_file(req["path"], phone=bool(req.get("phone")))


def op_forget(req):
    STATE["emb"].pop(req.get("id"), None)
    return {}


OPS = {"ping": op_ping, "analyze": op_analyze, "compare": op_compare, "clone": op_clone, "detect": op_detect, "forget": op_forget}


def main():
    t0 = time.time()
    load_ve()                                   # imports torch + the speaker encoder before we say "ready"
    send({"event": "ready", "device": pick_device(), "model": MODEL_LABEL, "startup_seconds": round(time.time() - t0, 1)})
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            req = json.loads(line)
        except ValueError:
            continue
        rid = req.get("rid")
        op = req.get("op")
        if op == "shutdown":
            break
        try:
            fn = OPS.get(op)
            if fn is None:
                raise WorkerError("bad_op", "Unknown operation.")
            req["_rid"] = rid
            send({"rid": rid, "ok": True, "result": fn(req)})
        except WorkerError as e:
            send({"rid": rid, "ok": False, "code": e.code, "error": str(e)})
        except MemoryError:
            send({"rid": rid, "ok": False, "code": "engine_memory", "error": "The voice engine ran out of memory."})
        except Exception as e:                                       # noqa: BLE001
            traceback.print_exc(file=sys.stderr)
            send({"rid": rid, "ok": False, "code": "engine_error", "error": "The voice engine hit an error: " + type(e).__name__})


if __name__ == "__main__":
    main()
