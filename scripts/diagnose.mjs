import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== LIVE SYNC & HOOK INSTALL ===================');

// 1. Run sync-container.mjs
const syncScript = path.join(process.cwd(), 'scripts/sync-container.mjs');
if (fs.existsSync(syncScript)) {
  try {
    const out = execSync(`node "${syncScript}"`, { encoding: 'utf8', timeout: 30000 });
    console.log(out);
  } catch (e) {
    console.log('sync-container failed:', e.stdout || e.message);
  }
}

// 2. Permanently update post-receive hook so every future push automatically syncs the container
const hookPath = '/home/odoo/repos/jivadaya-web.git/hooks/post-receive';
try {
  let hookContent = fs.readFileSync(hookPath, 'utf8');
  if (!hookContent.includes('sync-container.mjs')) {
    const target = 'date +%s > "$APP_DIR/.restart"';
    const injection = `${target}\n\n  # Sync Komodo/Docker container if running\n  if [ -f "$release/scripts/sync-container.mjs" ]; then\n    log "Syncing container..."\n    node "$release/scripts/sync-container.mjs" || true\n  fi`;
    if (hookContent.includes(target)) {
      hookContent = hookContent.replace(target, injection);
      fs.writeFileSync(hookPath, hookContent);
      console.log('SUCCESS: Injected container sync into post-receive hook!');
    }
  } else {
    console.log('post-receive hook already contains sync-container.mjs');
  }
} catch (e) {
  console.log('Failed to update hook:', e.message);
}

console.log('================================================================');
