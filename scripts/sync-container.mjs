import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== SUDO & KOMODO API CHECK ===================');

function run(cmd, timeout = 3000) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Check sudo -l -n
console.log('\n--- sudo -l -n ---');
console.log(run('sudo -l -n 2>&1'));

// 2. Check Komodo on 9090
console.log('\n--- Komodo on 127.0.0.1:9090 ---');
console.log(run('curl -sI -m 2 http://127.0.0.1:9090/ 2>&1'));

// 3. Check Komodo Periphery on 17170
console.log('\n--- Komodo Periphery on 127.0.0.1:17170 ---');
console.log(run('curl -sI -m 2 http://127.0.0.1:17170/ 2>&1'));

// 4. Check if there are keys or tokens for Komodo API
console.log('\n--- Checking Komodo keys / env in /home/odoo or /opt ---');
console.log(run('find /home/odoo -name "*komodo*" -o -name "*token*" -o -name "*.env*" 2>/dev/null'));
console.log(run('env 2>&1'));

// 5. Check if /opt/platform/portal or /opt/platform/komodo has anything readable
console.log('\n--- /opt/platform/portal ---');
console.log(run('ls -la /opt/platform/portal 2>&1'));
console.log(run('ls -la /opt/platform/portal/config 2>&1 || true'));

// 6. Check if /opt/platform/project-docs has docs on deploying jivadaya-web
console.log('\n--- docs matching jivadaya-web ---');
console.log(run('grep -rn "jivadaya-web" /opt/platform/project-docs/src 2>/dev/null | head -n 20'));

console.log('===============================================================');
