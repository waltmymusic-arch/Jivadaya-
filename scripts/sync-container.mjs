import { execSync } from 'node:child_process';

console.log('=================== VPS IP & INTERFACES ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('Public IP (curl ifconfig.me):', run('curl -s https://ifconfig.me || true'));
console.log('ip addr:', run('ip -4 addr show || true'));
console.log('dig test.jivadaya.org:', run('dig +short test.jivadaya.org || true'));

console.log('===========================================================');
