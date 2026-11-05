import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== DEEP PERMISSIONS & KOMODO SCAN ===================');

function run(cmd, timeout = 3000) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Files owned by odoo outside /home/odoo and /proc
console.log('--- Files owned by odoo outside home/proc ---');
console.log(run('find / -user odoo 2>/dev/null | grep -v "^/home/odoo" | grep -v "^/proc" | head -n 40'));

// 2. Can odoo run km, docker, or any container tools?
console.log('\n--- Checking container tools in PATH ---');
for (const tool of ['km', 'docker', 'podman', 'nerdctl', 'crictl', 'ctr']) {
  console.log(`${tool}:`, run(`which ${tool} 2>&1`));
}

// 3. Query Komodo Core endpoints
console.log('\n--- Komodo Core 127.0.0.1:9090 endpoints ---');
console.log(run('curl -s -m 2 http://127.0.0.1:9090/client/types.d.ts | head -n 30 || true'));

// 4. Check if /tmp or /var/tmp has any Komodo or docker sockets
console.log('\n--- Sockets in /tmp /var/run /run ---');
console.log(run('find /tmp /run /var/run -name "*.sock" 2>/dev/null'));

console.log('======================================================================');
