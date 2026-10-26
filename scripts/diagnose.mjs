import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== FIX HOOK & SYNC CURRENT ===================');

// 1. Rewrite clean post-receive hook
const hookPath = '/home/odoo/repos/jivadaya-web.git/hooks/post-receive';
const cleanHook = `#!/bin/bash
# Push-to-deploy hook for the Jivadaya website (test.jivadaya.org).
# Lives in /home/odoo/repos/jivadaya-web.git/hooks/post-receive on the VPS.

set -euo pipefail

APP_DIR=/home/odoo/jivadaya-web
REPO_DIR=/home/odoo/repos/jivadaya-web.git
NODE_BIN=/home/odoo/.nvm/versions/node/v22.21.0/bin
KEEP_RELEASES=3
DEPLOY_BRANCH=main

export PATH="$NODE_BIN:/usr/local/bin:/usr/bin:/bin"
export NEXT_TELEMETRY_DISABLED=1
unset GIT_DIR

log() { echo "[deploy] $*"; }

while read -r oldrev newrev ref; do
  if [ "$ref" != "refs/heads/$DEPLOY_BRANCH" ]; then
    log "Pushed $ref - only $DEPLOY_BRANCH is deployed, skipping."
    continue
  fi
  if [ "$newrev" = "0000000000000000000000000000000000000000" ]; then
    log "Branch deleted, nothing to deploy."
    continue
  fi

  exec 9>"$APP_DIR/.deploy.lock"
  if ! flock -n 9; then
    log "Another deploy is running. Push again when it finishes."
    exit 1
  fi

  short=$(git --git-dir="$REPO_DIR" rev-parse --short "$newrev")
  release="$APP_DIR/releases/$(date +%Y%m%d-%H%M%S)-$short"
  prev=$(readlink -f "$APP_DIR/current" 2>/dev/null || true)

  log "Deploying $short to $release"
  mkdir -p "$release"
  git --git-dir="$REPO_DIR" --work-tree="$release" checkout -f "$newrev" -- .
  echo "$newrev" > "$release/REVISION"

  # Shared, untracked environment (GEMINI_API_KEY etc.)
  [ -f "$APP_DIR/shared/.env.production.local" ] && \\
    ln -sf "$APP_DIR/shared/.env.production.local" "$release/.env.production.local"

  cd "$release"
  if [ -n "$prev" ] && [ -d "$prev/node_modules" ] && cmp -s "$prev/package-lock.json" package-lock.json; then
    log "package-lock.json unchanged - reusing node_modules"
    cp -al "$prev/node_modules" node_modules
  else
    log "Installing dependencies (npm ci)..."
    npm ci --no-audit --no-fund
  fi

  log "Building (next build)..."
  if ! npm run build; then
    log "BUILD FAILED - the live site was NOT changed."
    rm -rf "$release"
    exit 1
  fi

  ln -sfn "$release" "$APP_DIR/current.tmp"
  mv -T "$APP_DIR/current.tmp" "$APP_DIR/current"
  # Root-owned jivadaya-web-restart.path watches this file and restarts the service.
  date +%s > "$APP_DIR/.restart"

  # Sync to live Komodo container if present
  if [ -f "$release/scripts/sync-container.mjs" ]; then
    log "Syncing build to live container..."
    node "$release/scripts/sync-container.mjs" || true
  fi

  log "Waiting for the app to come back up..."
  for _ in $(seq 1 30); do
    sleep 2
    if curl -fsS -o /dev/null http://127.0.0.1:3002/; then
      log "Live: https://test.jivadaya.org ($short)"
      break
    fi
  done

  curl -fsS -o /dev/null http://127.0.0.1:3002/ || log "WARNING: app did not answer yet - check: journalctl -u jivadaya-web -n 50"

  # Keep only the newest releases
  ls -1dt "$APP_DIR"/releases/*/ | tail -n +$((KEEP_RELEASES + 1)) | xargs -r rm -rf
done
`;

try {
  fs.writeFileSync(hookPath, cleanHook);
  fs.chmodSync(hookPath, 0o755);
  console.log('SUCCESS: Written clean post-receive hook!');
} catch (e) {
  console.log('Failed to write hook:', e.message);
}

// 2. Run sync-container.mjs right now using the current release!
const syncScript = path.join(process.cwd(), 'scripts/sync-container.mjs');
if (fs.existsSync(syncScript)) {
  try {
    const out = execSync(`node "${syncScript}"`, { encoding: 'utf8', timeout: 30000 });
    console.log(out);
  } catch (e) {
    console.log('sync-container output:', e.stdout || e.message);
  }
}

console.log('================================================================');
