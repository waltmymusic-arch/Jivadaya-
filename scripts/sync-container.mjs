import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== LOCATE JIVADAYA-WEB STACK ===================');

function run(cmd, timeout = 5000) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Check directories in /opt
console.log('\n--- /opt contents ---');
console.log(run('ls -la /opt /opt/platform /opt/apps 2>&1'));

// 2. Search for jivadaya-web
console.log('\n--- search for jivadaya-web ---');
console.log(run('find /opt /etc -iname "*jivadaya-web*" 2>/dev/null'));

// 3. Check Komodo stacks / compose
console.log('\n--- Komodo files in /opt/platform ---');
console.log(run('find /opt/platform -name "*stack*" -o -name "*compose*" 2>/dev/null'));

// 4. Check docker inspect or container names from mountinfo / cgroups
console.log('\n--- Container cgroups in /sys/fs/cgroup ---');
console.log(run('find /sys/fs/cgroup -name "*jivadaya*" 2>/dev/null'));

// 5. Check if legacy-test.jivadaya.org.yml exists in /opt/platform/edge/disabled or dynamic
console.log('\n--- Check /opt/platform/edge/disabled ---');
console.log(run('ls -la /opt/platform/edge/disabled 2>&1 || true'));

// 6. Test curl to all 172.18.0.x with curl to see if any has "jivadaya" in body
console.log('==================================================================');
