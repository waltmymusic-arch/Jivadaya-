import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== TRAEFIK CONFIG & OPT PLATFORM ===================');

function readSafe(p) {
  try {
    return fs.readFileSync(p, 'utf8');
  } catch (e) {
    return `[ERR reading ${p}: ${e.message}]`;
  }
}

// 1. Read /opt/platform/edge/traefik.yml
console.log('\n--- /opt/platform/edge/traefik.yml ---');
console.log(readSafe('/opt/platform/edge/traefik.yml'));

// 2. List and read all files in /opt/platform/edge/dynamic
console.log('\n--- /opt/platform/edge/dynamic FILES ---');
try {
  const dynamicDir = '/opt/platform/edge/dynamic';
  if (fs.existsSync(dynamicDir)) {
    for (const f of fs.readdirSync(dynamicDir)) {
      const full = path.join(dynamicDir, f);
      console.log(`\n=== File: ${full} ===`);
      console.log(readSafe(full));
    }
  } else {
    console.log(`${dynamicDir} does not exist`);
  }
} catch (e) {
  console.log('Error reading dynamic dir:', e.message);
}

// 3. List /opt/platform
console.log('\n--- /opt/platform DIRECTORY ---');
try {
  if (fs.existsSync('/opt/platform')) {
    console.log(fs.readdirSync('/opt/platform').join(', '));
  }
} catch (e) {
  console.log('Error listing /opt/platform:', e.message);
}

// 4. Search for test.jivadaya.org across /opt/platform
try {
  const res = execSync('grep -rn "test.jivadaya.org" /opt/platform 2>/dev/null', { encoding: 'utf8' });
  console.log('\n--- GREP test.jivadaya.org IN /opt/platform ---\n', res);
} catch (e) {
  console.log('grep failed or no match:', e.message);
}

console.log('=====================================================================');
