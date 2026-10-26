import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== SCRIPTS & HOST ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('\n--- /opt/platform/scripts ---');
console.log(run('ls -la /opt/platform/scripts 2>/dev/null'));

console.log('\n--- /opt/platform/host ---');
console.log(run('ls -la /opt/platform/host 2>/dev/null'));

// Read any scripts in /opt/platform/scripts
try {
  const dir = '/opt/platform/scripts';
  for (const f of fs.readdirSync(dir)) {
    console.log(`\n=== Script: ${f} ===`);
    console.log(fs.readFileSync(path.join(dir, f), 'utf8'));
  }
} catch (e) {}

// Check .bash_history in /home/odoo
console.log('\n--- /home/odoo/.bash_history (tail) ---');
try {
  const hist = fs.readFileSync('/home/odoo/.bash_history', 'utf8');
  console.log(hist.split('\n').slice(-30).join('\n'));
} catch (e) {
  console.log('Err history:', e.message);
}

console.log('======================================================');
