import { execSync } from 'node:child_process';

console.log('=================== R1 AND R2 BODY ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('r1 (127.0.0.1:3002):');
console.log(run('curl -i -s -H "Host: test.jivadaya.org" http://127.0.0.1:3002/'));

console.log('r2 (172.17.0.1:8443):');
console.log(run('curl -i -s -k -H "Host: test.jivadaya.org" https://172.17.0.1:8443/'));

console.log('=======================================================');
