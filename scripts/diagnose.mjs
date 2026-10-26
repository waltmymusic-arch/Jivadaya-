import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== KOMODO & DOCKER INVESTIGATION ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('\n--- LS -LA /opt/platform/komodo ---');
console.log(run('ls -la /opt/platform/komodo 2>/dev/null'));

// Find any files mentioning jivadaya-web in /opt or /home
console.log('\n--- FIND jivadaya-web IN /opt ---');
console.log(run('find /opt -name "*jivadaya*" 2>/dev/null'));

// Look for docker-compose or compose files for jivadaya-web
console.log('\n--- SEARCHING FOR jivadaya-web COMPOSE ---');
console.log(run('find / -name "*jivadaya*compose*" 2>/dev/null').slice(0, 500));

// Inspect container PID 2022675 environment and process
console.log('\n--- PID 2022675 DETAILED INFO ---');
try {
  const env = fs.readFileSync('/proc/2022675/environ', 'utf8').replace(/\0/g, '\n');
  console.log('Environ:\n', env);
} catch (e) {
  console.log('Err reading environ:', e.message);
}

// Can we find where container root or volumes are mounted?
try {
  const mountinfo = fs.readFileSync('/proc/2022675/mountinfo', 'utf8');
  console.log('\nMountinfo:\n', mountinfo);
} catch (e) {
  console.log('Err reading mountinfo:', e.message);
}

console.log('=====================================================================');
