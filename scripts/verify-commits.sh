#!/usr/bin/env bash
set -euo pipefail
COUNT=$(git rev-list --count HEAD)
echo "Total commits: $COUNT"
[ "$COUNT" -ge 40 ]
