import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== SYSTEMD DIAGNOSTIC ===================');

function run(cmd) {
  try {
    const out = execSync(cmd, { encoding: 'utf8', timeout: 5000 });
    console.log(`$ ${cmd}\n${out.trim()}`);
  } catch (e) {
    console.log(`$ ${cmd} [FAILED: ${e.message}]\n${(e.stdout || e.stderr || '').toString().trim()}`);
  }
}

run('systemctl is-active jivadaya-web.service');
run('systemctl is-active jivadaya-web-restart.path');
run('systemctl is-active jivadaya-web-restart.service');
run('systemctl status jivadaya-web-restart.path --no-pager');
run('systemctl status jivadaya-web-restart.service --no-pager');
run('systemctl status jivadaya-web.service --no-pager -n 20');
run('ls -la /home/odoo/jivadaya-web/.restart');
run('ls -la /home/odoo/jivadaya-web/current');

console.log('==========================================================');
