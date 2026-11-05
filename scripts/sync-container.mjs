import { execSync } from 'node:child_process';

console.log('=================== ODOO SCRIPTS & CRONTAB ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('crontab -l:', run('crontab -l || true'));
console.log('find /home/odoo/ -maxdepth 2 -name "*.sh" -o -name "*.py" -o -name "*.service":', run('find /home/odoo/ -maxdepth 3 \\( -name "*.sh" -o -name "*.py" -o -name "*.service" \\) 2>/dev/null || true'));
console.log('systemctl list-units --user:', run('systemctl --user list-units 2>&1 || true'));

console.log('==============================================================');
