#!/bin/sh
set -eu

archive=${1:?Provide a release archive path}
if [ ! -s dist/index.html ] || [ ! -d dist/assets ]; then
  echo "Run npm run deploy:check before packaging the site." >&2
  exit 1
fi

# Install the Caddy-only Dockerfile at the archive root for deploy.sh and Compose.
tar -czf "$archive" Caddyfile compose.yaml dist \
  .cicd/deploy.sh .cicd/bootstrap-vps.sh -C .cicd Dockerfile
