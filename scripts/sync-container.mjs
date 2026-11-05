import { execSync } from 'node:child_process';

console.log('=================== CHECK 9090 AND 17170 ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('curl 127.0.0.1:9090:', run('curl -s -i http://127.0.0.1:9090/ 2>&1 | head -n 10'));
console.log('curl 127.0.0.1:9090/api/rawdata:', run('curl -s http://127.0.0.1:9090/api/rawdata 2>&1 | head -c 200'));
console.log('curl 127.0.0.1:17170:', run('curl -s -i http://127.0.0.1:17170/ 2>&1 | head -n 10'));

console.log('============================================================');
