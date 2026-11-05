import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== PROJECT DOCS & MIGRATION INFO ===================');

function run(cmd, timeout = 3000) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Read legacy-test.jivadaya.org.yml
console.log('\n--- /opt/platform/edge/disabled/legacy-test.jivadaya.org.yml ---');
try {
  console.log(fs.readFileSync('/opt/platform/edge/disabled/legacy-test.jivadaya.org.yml', 'utf8'));
} catch (e) {
  console.log('Err:', e.message);
}

// 2. Read scripts in /opt/platform/scripts
console.log('\n--- /opt/platform/scripts ---');
try {
  console.log(fs.readdirSync('/opt/platform/scripts'));
  for (const f of fs.readdirSync('/opt/platform/scripts')) {
    const p = path.join('/opt/platform/scripts', f);
    if (fs.statSync(p).isFile()) {
      console.log(`\n--- ${f} ---`);
      console.log(fs.readFileSync(p, 'utf8'));
    }
  }
} catch (e) {
  console.log('Err:', e.message);
}

// 3. Read project-docs
console.log('\n--- /opt/platform/project-docs ---');
try {
  console.log(run('ls -la /opt/platform/project-docs 2>&1'));
  console.log(run('find /opt/platform/project-docs -type f 2>&1'));
} catch (e) {
  console.log('Err:', e.message);
}

// 4. Check /root rollback scripts mentioned in route-vec and route-vyasapuja
console.log('\n--- Check rollback scripts in /root ---');
console.log(run('ls -la /root 2>&1 || true'));

console.log('=====================================================================');
