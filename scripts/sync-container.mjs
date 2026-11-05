import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== CHECK /home/radhe ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

try {
  console.log('/home/radhe entries:', fs.readdirSync('/home/radhe').join(', '));
  console.log('find in /home/radhe:', run('find /home/radhe -maxdepth 3 2>/dev/null || true'));
} catch (e) {
  console.log('Err /home/radhe:', e.message);
}

console.log('=========================================================');
