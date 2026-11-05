import { execSync } from 'node:child_process';

console.log('=================== PROXY CHAIN COMPARISON ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('1. Directly to 127.0.0.1:3002 with Host: test.jivadaya.org');
const r1 = run('curl -s -H "Host: test.jivadaya.org" http://127.0.0.1:3002/');
console.log('r1 length:', r1.length, 'chunks:', r1.match(/chunks\/[a-zA-Z0-9_\-\.]+\.css/g));

console.log('\n2. Directly to Nginx 172.17.0.1:8443 with Host: test.jivadaya.org');
const r2 = run('curl -s -k -H "Host: test.jivadaya.org" https://172.17.0.1:8443/');
console.log('r2 length:', r2.length, 'chunks:', r2.match(/chunks\/[a-zA-Z0-9_\-\.]+\.css/g));

console.log('\n3. External domain https://test.jivadaya.org/');
const r3 = run('curl -s -k https://test.jivadaya.org/');
console.log('r3 length:', r3.length, 'chunks:', r3.match(/chunks\/[a-zA-Z0-9_\-\.]+\.css/g));

console.log('==============================================================');
