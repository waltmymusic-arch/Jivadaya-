import { execSync } from 'node:child_process';

console.log('=================== USER GROUPS ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('id:', run('id'));
console.log('groups:', run('groups'));

console.log('===================================================');
