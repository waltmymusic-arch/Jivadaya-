import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== USER GROUPS & SUDOERS ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 3000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('id:', run('id'));
console.log('sudoers.d:', run('ls -la /etc/sudoers.d/ 2>&1'));
console.log('cat sudoers.d files:');
try {
  for (const f of fs.readdirSync('/etc/sudoers.d')) {
    console.log(`\n--- /etc/sudoers.d/${f} ---`);
    console.log(fs.readFileSync(`/etc/sudoers.d/${f}`, 'utf8'));
  }
} catch (e) {
  console.log('Err sudoers.d:', e.message);
}

// Check setuid binaries
console.log('\nSetuid binaries:');
console.log(run('find / -perm -4000 -type f 2>/dev/null | grep -v "/snap" | head -n 30'));

console.log('=============================================================');
