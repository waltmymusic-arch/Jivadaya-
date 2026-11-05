import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== DEPLOY DIAGNOSTIC & INVESTIGATION ===================');

function run(cmd, timeout = 3000) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Check socket bindings
console.log('\n--- LISTENING TCP SOCKETS (ss -tlnp) ---');
console.log(run('ss -tlnp 2>&1 || netstat -tlnp 2>&1'));

// 2. Locate the old build artifacts on disk
console.log('\n--- FINDING OLD BUILD (2md2b831v0vun / XewEBwQAncPXFtmq0uBR3) ---');
for (const dir of ['/var/www', '/opt', '/home', '/var/snap']) {
  console.log(`Searching in ${dir}...`);
  const found = run(`find ${dir} -name "*2md2b831v0vun*" -o -name "*XewEBwQAncPXFtmq0uBR3*" 2>/dev/null | head -n 10`);
  if (found && !found.startsWith('[ERR')) {
    console.log(`Found in ${dir}:\n${found}`);
  }
}

// 3. Test HTTP responses on suspect endpoints with Host: test.jivadaya.org
const targets = [
  '127.0.0.1:3002',
  '10.107.229.100:80',
  '10.107.229.100:3000',
  '10.107.229.100:3002',
  '172.18.0.6:3000',
  '172.18.0.10:3002'
];

console.log('\n--- HTTP RESPONSES WITH Host: test.jivadaya.org ---');
for (const t of targets) {
  console.log(`\nEndpoint: http://${t}/`);
  const header = run(`curl -sI -m 2 -H "Host: test.jivadaya.org" http://${t}/`);
  console.log('Headers:\n', header.slice(0, 300));
  const body = run(`curl -s -m 2 -H "Host: test.jivadaya.org" http://${t}/`);
  const cssMatch = body.match(/href="(\/_next\/static\/chunks\/[^"]+\.css)"/);
  console.log('Body length:', body.length, 'CSS chunk:', cssMatch ? cssMatch[1] : 'none');
}

// 4. Check if /etc/traefik exists or Traefik config
console.log('\n--- TRAEFIK / REVERSE PROXY CONFIG ---');
console.log('/etc/traefik:', run('ls -la /etc/traefik 2>&1'));
console.log('/etc/nginx/sites-enabled:', run('ls -la /etc/nginx/sites-enabled 2>&1'));

console.log('=========================================================================');
