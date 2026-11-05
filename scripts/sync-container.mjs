import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== HOST MOUNTS & PERMISSIONS ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]\n${e.stdout || ''}\n${e.stderr || ''}`;
  }
}

console.log('--- SUDO -n -l ---');
console.log(run('sudo -n -l'));

console.log('--- DOCKER / KOMODO COMMANDS ---');
console.log('docker:', run('docker ps 2>&1 || true'));
console.log('sudo docker:', run('sudo -n docker ps 2>&1 || true'));

console.log('--- /var/www ENTRIES ---');
try {
  console.log(fs.readdirSync('/var/www').join(', '));
} catch (e) {
  console.log('Err /var/www:', e.message);
}

console.log('--- /home/odoo ENTRIES ---');
try {
  console.log(fs.readdirSync('/home/odoo').join(', '));
} catch (e) {
  console.log('Err /home/odoo:', e.message);
}

console.log('--- FIND ANY RECENT .next DIRECTORIES ---');
console.log(run('find /home /var/www -maxdepth 4 -name ".next" 2>/dev/null || true'));

console.log('==================================================================');
