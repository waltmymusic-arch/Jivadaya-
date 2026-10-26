import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== CONTAINER /app & GIT INVESTIGATION ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Inspect /proc/2022675/root/app
console.log('\n--- /proc/2022675/root/app ---');
try {
  const files = fs.readdirSync('/proc/2022675/root/app');
  console.log('Files in /app:', files.join(', '));
} catch (e) {
  console.log('Error reading /proc/2022675/root/app:', e.message);
}

// 2. Check git in container
console.log('\n--- CONTAINER GIT CONFIG ---');
try {
  console.log(fs.readFileSync('/proc/2022675/root/app/.git/config', 'utf8'));
} catch (e) {
  console.log('No .git/config in container or denied:', e.message);
}

// 3. Check commit in container
console.log('\n--- CONTAINER GIT HEAD ---');
try {
  console.log(fs.readFileSync('/proc/2022675/root/app/.git/HEAD', 'utf8'));
  const headRef = fs.readFileSync('/proc/2022675/root/app/.git/HEAD', 'utf8').trim();
  if (headRef.startsWith('ref: ')) {
    const refPath = '/proc/2022675/root/app/.git/' + headRef.slice(5);
    console.log('Commit hash:', fs.readFileSync(refPath, 'utf8'));
  }
} catch (e) {
  console.log('Error reading git HEAD:', e.message);
}

// 4. Test write access into container /app
console.log('\n--- TEST WRITE TO CONTAINER /app ---');
try {
  const testPath = '/proc/2022675/root/app/.test-write';
  fs.writeFileSync(testPath, 'hello');
  fs.unlinkSync(testPath);
  console.log('SUCCESS: user odoo CAN write to container /app!');
} catch (e) {
  console.log('FAILED to write to container /app:', e.message);
}

// 5. Check if Komodo or anything in /opt has git repos or sync configs
console.log('\n--- SEARCHING /home AND /opt FOR KOMODO / REPOS ---');
console.log(run('find /home /opt/platform -name "*.git" 2>/dev/null'));

console.log('==========================================================================');
