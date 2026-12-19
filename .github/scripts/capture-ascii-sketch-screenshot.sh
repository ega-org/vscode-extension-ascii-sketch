#!/usr/bin/env bash
set -euo pipefail

export ASCII_SCREENSHOT_WORKSPACE="$RUNNER_TEMP/ascii-sketch-demo"
export ASCII_SCREENSHOT_READY_FILE="$RUNNER_TEMP/ascii-sketch-ready"
export ASCII_SCREENSHOT_DONE_FILE="$RUNNER_TEMP/ascii-sketch-done"
mkdir -p "$ASCII_SCREENSHOT_WORKSPACE"
printf '# ASCII Sketch demo\n' > "$ASCII_SCREENSHOT_WORKSPACE/README.md"
rm -f "$ASCII_SCREENSHOT_READY_FILE" "$ASCII_SCREENSHOT_DONE_FILE" "$RUNNER_TEMP/ascii-sketch-usage.png"

node tests/screenshot/runScreenshot.js &
vscode_pid=$!
trap 'kill "$vscode_pid" 2>/dev/null || true' EXIT
for ((i = 0; i < 180; i++)); do
  if [[ -f "$ASCII_SCREENSHOT_READY_FILE" ]]; then
    break
  fi
  if ! kill -0 "$vscode_pid" 2>/dev/null; then
    wait "$vscode_pid"
    echo "VS Code exited before drawing the sketch" >&2
    exit 1
  fi
  sleep 1
done
if [[ ! -f "$ASCII_SCREENSHOT_READY_FILE" ]]; then
  echo "Timed out waiting for the ASCII Sketch canvas" >&2
  exit 1
fi

# Give the renderer time to paint before capturing the isolated X display.
sleep 5
import -window root -strip "PNG24:$RUNNER_TEMP/ascii-sketch-usage.png"
touch "$ASCII_SCREENSHOT_DONE_FILE"
wait "$vscode_pid"
trap - EXIT
