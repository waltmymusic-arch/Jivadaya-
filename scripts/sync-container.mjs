import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== TRAEFIK EDGE CONFIGURATION ===================');

function run(cmd, timeout = 3000) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Read /opt/platform/edge/traefik.yml
console.log('\n--- /opt/platform/edge/traefik.yml ---');
try {
  console.log(fs.readFileSync('/opt/platform/edge/traefik.yml', 'utf8'));
} catch (e) {
  console.log('Err reading traefik.yml:', e.message);
}

// 2. Read /opt/platform/edge/dynamic
console.log('\n--- /opt/platform/edge/dynamic files ---');
try {
  const dynamicFiles = fs.readdirSync('/opt/platform/edge/dynamic');
  console.log('Files:', dynamicFiles);
  for (const f of dynamicFiles) {
    console.log(`\n--- file: ${f} ---`);
    console.log(fs.readFileSync(path.join('/opt/platform/edge/dynamic', f), 'utf8'));
  }
} catch (e) {
  console.log('Err reading dynamic:', e.message);
}

// 3. Check if /opt/platform/edge/dynamic is writable by odoo
try {
  const testFile = '/opt/platform/edge/dynamic/.write-test';
  fs.writeFileSync(testFile, 'test');
  fs.unlinkSync(testFile);
  console.log('SUCCESS: /opt/platform/edge/dynamic is WRITABLE by odoo!');
} catch (e) {
  console.log('Write permission check:', e.message);
}

console.log('==================================================================');
