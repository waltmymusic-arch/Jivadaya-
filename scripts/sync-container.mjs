import { execSync } from 'node:child_process';

console.log('=================== TEST 3002 RESPONSE ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 8000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// Wait for 3002 to be definitely ready
console.log('Waiting 3s for 3002...');
execSync('sleep 3');

console.log('--- curl -i http://127.0.0.1:3002/ ---');
console.log(run('curl -i http://127.0.0.1:3002/'));

console.log('\n--- curl -i -H "Host: test.jivadaya.org" http://127.0.0.1:3002/ ---');
console.log(run('curl -i -H "Host: test.jivadaya.org" http://127.0.0.1:3002/'));

console.log('==========================================================');
