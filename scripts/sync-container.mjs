import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== DEEP DIVE INTO KOMODO & REPOS ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Repos in /home/odoo/repos
console.log('repos:', run('ls -la /home/odoo/repos/'));

// 2. Check hooks in jivadaya-web.git
console.log('hooks:', run('ls -la /home/odoo/repos/jivadaya-web.git/hooks/'));

// 3. Git config of jivadaya-web.git
console.log('git config:\n', run('cat /home/odoo/repos/jivadaya-web.git/config'));

// 4. Komodo endpoints on 17170
console.log('Komodo 17170 index:', run('curl -s http://127.0.0.1:17170/ | head -n 20'));
console.log('Komodo /api/v1:', run('curl -s http://127.0.0.1:17170/api/v1/version || true'));
console.log('Komodo /version:', run('curl -s http://127.0.0.1:17170/version || true'));

// 5. Look for komodo in environment or configs
console.log('Komodo files in /home/odoo:', run('find /home/odoo -name "*komodo*" 2>/dev/null || true'));

console.log('=====================================================================');
