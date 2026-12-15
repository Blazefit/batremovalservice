#!/bin/sh
set -e
cd "$(dirname "$0")/.."
mkdir -p review-shots
for f in encoded-shots/*.b64; do
  base64 -d "$f" > "review-shots/$(basename "$f" .b64)"
done
