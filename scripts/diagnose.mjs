import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== CONTAINER APP PERMISSIONS ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log(run('ls -ld /proc/2022675/root/app'));
console.log(run('ls -la /proc/2022675/root/app'));
console.log(run('ls -ld /proc/2022675/root/app/.next'));

console.log('================================================================');
