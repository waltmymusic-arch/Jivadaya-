import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== EDGE MIGRATION & PERMISSIONS ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('\n--- LS -LA /opt/platform/edge ---');
console.log(run('ls -la /opt/platform/edge'));

console.log('\n--- LS -LA /opt/platform/edge/dynamic ---');
console.log(run('ls -la /opt/platform/edge/dynamic'));

console.log('\n--- LS -LA /opt/platform/edge/disabled ---');
console.log(run('ls -la /opt/platform/edge/disabled 2>/dev/null'));

console.log('\n--- CONTENT OF DISABLED FILES ---');
try {
  const dis = '/opt/platform/edge/disabled';
  if (fs.existsSync(dis)) {
    for (const f of fs.readdirSync(dis)) {
      console.log(`\n=== ${f} ===`);
      console.log(fs.readFileSync(path.join(dis, f), 'utf8'));
    }
  }
} catch (e) {}

// Test write access to /opt/platform/edge/dynamic
console.log('\n--- TEST WRITE ACCESS TO /opt/platform/edge/dynamic ---');
try {
  const testFile = '/opt/platform/edge/dynamic/.write-test';
  fs.writeFileSync(testFile, 'test');
  fs.unlinkSync(testFile);
  console.log('SUCCESS: user odoo CAN write to /opt/platform/edge/dynamic!');
} catch (e) {
  console.log('FAILED to write to /opt/platform/edge/dynamic:', e.message);
}

// Test sudo permissions for user odoo
console.log('\n--- SUDO -l FOR USER odoo ---');
console.log(run('sudo -n -l 2>/dev/null'));

console.log('====================================================================');
