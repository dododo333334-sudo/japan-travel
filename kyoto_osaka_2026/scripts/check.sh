#!/usr/bin/env bash
# Same command locally and in CI. Exit non-zero if any check fails.
set -uo pipefail
cd "$(dirname "$0")/.."

status=0
node scripts/checks/jt_data.js || status=1
python3 scripts/checks/dead_code.py .. || status=1
exit "$status"
