import { execSync } from 'node:child_process';

console.log('=================== SERVICE LOGS ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 8000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]\n${e.stdout || ''}\n${e.stderr || ''}`;
  }
}

console.log('--- SYSTEMCTL STATUS ---');
console.log(run('systemctl status jivadaya-web'));

console.log('--- JOURNALCTL RECENT LOGS ---');
console.log(run('journalctl -u jivadaya-web -n 50 --no-pager'));

console.log('====================================================');
