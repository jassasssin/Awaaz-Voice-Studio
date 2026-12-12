#!/bin/bash
# Double-click to run the lab at http://localhost:8765
# AI assistant: live Claude answers use (1) an Anthropic API key if you have one, else (2) your signed-in
# Claude Code app, with no key needed, else (3) offline mode (no AI model; answers from the project's own notes).
cd "$(dirname "$0")" || exit 1
PORT="${PORT:-8765}"; export PORT
echo
echo "  Awaaz Voice Safeguards Lab"

if ! command -v node >/dev/null 2>&1; then
  echo "  Node.js was not found, so live AI is unavailable (the assistant still works in offline mode)."
  ( sleep 1; open "http://localhost:$PORT" ) &
  exec python3 -m http.server "$PORT"
fi

# Which AI will the assistant use?  API key (env var or .env)  →  signed-in Claude Code  →  offline.
HAS_KEY=0
[ -n "$ANTHROPIC_API_KEY" ] && HAS_KEY=1
grep -qsE '^[[:space:]]*(export[[:space:]]+)?ANTHROPIC_API_KEY=.+' .env && HAS_KEY=1

CLAUDE_BIN=""
if [ "$HAS_KEY" = 0 ] && [ "${AWAAZ_CLI:-}" != "off" ]; then
  for c in "${AWAAZ_CLAUDE_BIN:-}" "$(command -v claude 2>/dev/null)" "$HOME/.local/bin/claude" /opt/homebrew/bin/claude /usr/local/bin/claude "$HOME/.claude/local/claude"; do
    [ -n "$c" ] && [ -x "$c" ] && { CLAUDE_BIN="$c"; break; }
  done
  if [ -n "$CLAUDE_BIN" ] && "$CLAUDE_BIN" auth status 2>/dev/null | grep -qE '"loggedIn"[[:space:]]*:[[:space:]]*true'; then
    echo
    echo "  Claude Code is signed in, so the assistant will use live Claude through it (no API key needed)."
    echo "  It uses your own Claude plan's usage. To avoid that, run with AWAAZ_CLI=off."
    HAS_KEY=2
  fi
fi

if [ "$HAS_KEY" = 0 ]; then
  echo
  echo "  No AI is set up yet. Easiest: open Terminal, run  claude  and type /login, then start this again."
  echo "  Or paste an Anthropic API key now (your typing is hidden). Press Enter to skip; the assistant then"
  echo "  runs in offline mode (no AI model)."
  read -rs -p "  API key: " KEY; echo
  if [ -n "$KEY" ]; then
    export ANTHROPIC_API_KEY="$KEY"
    read -r -p "  Save it in this folder's .env so you are not asked again? (y/N) " SAVE
    if [[ "$SAVE" =~ ^[Yy]$ ]]; then
      ( umask 077; printf 'ANTHROPIC_API_KEY=%s\n' "$KEY" >> .env )
      echo "  Saved to .env (readable only by you). Do not share this folder while it contains .env."
    fi
  fi
  unset KEY SAVE
fi

if [ ! -d node_modules/@anthropic-ai/sdk ]; then
  echo "  Installing the Anthropic SDK (one-time, needs internet)…"
  npm install --omit=dev --no-audit --no-fund >/dev/null 2>&1 || echo "  Install failed; the API-key mode is unavailable (offline mode and Claude Code mode still work)."
fi

# Clone Studio: real, local voice cloning. Optional, one-time ~5 GB install, kept OUTSIDE this folder.
VHOME="${AWAAZ_VOICE_HOME:-$HOME/.awaaz-voice}"
if [ ! -f "$VHOME/.ready" ] && [ -f voice/setup.sh ]; then
  echo
  echo "  Clone Studio (optional): upload a clip of YOUR voice and clone it, on this Mac, behind the safeguards."
  if [ -f "$VHOME/.declined" ] || [ ! -t 0 ]; then
    echo "  The voice engine is not installed. To add it any time:  bash voice/setup.sh"
  else
    echo "  It needs a one-time install of about 5 GB (an open-source model), stored in $VHOME,"
    echo "  not in this folder. After that it works fully offline. To remove it later:  rm -rf $VHOME"
    read -r -p "  Install the voice engine now? (y/N) " VANS
    if [[ "$VANS" =~ ^[Yy]$ ]]; then
      bash voice/setup.sh || echo "  The voice engine install failed. The rest of the lab still works; you can retry with  bash voice/setup.sh"
    else
      mkdir -p "$VHOME" 2>/dev/null && touch "$VHOME/.declined"
      echo "  Skipped. You can install it any time with  bash voice/setup.sh"
    fi
    unset VANS
  fi
fi

[ -z "${AWAAZ_NO_OPEN:-}" ] && ( sleep 1.5; open "http://localhost:$PORT" ) &
exec node server/server.mjs
