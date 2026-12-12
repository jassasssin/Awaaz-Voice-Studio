#!/bin/bash
# One-time installer for the Clone Studio's LOCAL voice engine (Chatterbox, MIT licence).
#   • needs internet once, about 5 GB in total (Python packages + model files)
#   • everything goes in ~/.awaaz-voice (not in the project folder, so the folder you hand in stays small)
#   • safe to re-run: finished steps are skipped
#   • to remove it all later:  rm -rf ~/.awaaz-voice
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
VHOME="${AWAAZ_VOICE_HOME:-$HOME/.awaaz-voice}"
export AWAAZ_VOICE_HOME="$VHOME" HF_HOME="$VHOME/models"
mkdir -p "$VHOME"

PY=""
for c in python3.12 python3.11 python3.10 /opt/homebrew/bin/python3.12 /opt/homebrew/bin/python3.11 /usr/local/bin/python3.12 /usr/local/bin/python3.11; do
  if command -v "$c" >/dev/null 2>&1 && "$c" -c 'import sys; sys.exit(0 if (3,10) <= sys.version_info[:2] <= (3,12) else 1)' 2>/dev/null; then PY="$(command -v "$c")"; break; fi
done
if [ -z "$PY" ]; then
  echo "  Python 3.10 to 3.12 was not found. Install it first, e.g.:  brew install python@3.12"; exit 1
fi
echo "  Using $PY"

if [ ! -x "$VHOME/venv/bin/python" ]; then
  echo "  [1/3] Creating the voice environment…"; "$PY" -m venv "$VHOME/venv"
fi
echo "  [2/3] Installing the speech engine (a few minutes the first time)…"
"$VHOME/venv/bin/pip" install -q --upgrade pip
"$VHOME/venv/bin/pip" install -q -r "$HERE/requirements.txt"
echo "  [3/3] Downloading the voice model files (about 3 GB the first time)…"
"$VHOME/venv/bin/python" "$HERE/worker.py" --download >/dev/null

rm -f "$VHOME/.declined"
touch "$VHOME/.ready"
echo "  Done. Voice engine installed in $VHOME"
