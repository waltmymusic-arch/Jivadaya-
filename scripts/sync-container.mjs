import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== DEPLOY DIAGNOSTIC STEP 2 ===================');

function run(cmd, timeout = 3000) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Read /etc/nginx/sites-enabled/test-odoo
console.log('\n--- /etc/nginx/sites-enabled/test-odoo ---');
try {
  console.log(fs.readFileSync('/etc/nginx/sites-enabled/test-odoo', 'utf8'));
} catch (e) {
  console.log('Err:', e.message);
}

// 2. Read /etc/nginx/sites-enabled/xtest-odoo
console.log('\n--- /etc/nginx/sites-enabled/xtest-odoo ---');
try {
  console.log(fs.readFileSync('/etc/nginx/sites-enabled/xtest-odoo', 'utf8'));
} catch (e) {
  console.log('Err:', e.message);
}

// 3. Scan all containers on 172.18.0.x for the live test.jivadaya.org target
const containerIps = [
  '172.18.0.2', '172.18.0.3', '172.18.0.4', '172.18.0.5',
  '172.18.0.6', '172.18.0.7', '172.18.0.8', '172.18.0.9',
  '172.18.0.10', '172.18.0.11', '172.18.0.12', '172.18.0.13',
  '172.18.0.14', '172.18.0.15'
];
const ports = [3000, 3001, 3002, 80, 8080];

console.log('\n--- SCANNING 172.18.0.x FOR 2md2b831v0vun ---');
for (const ip of containerIps) {
  for (const port of ports) {
    try {
      const res = execSync(`curl -s -m 1 -H "Host: test.jivadaya.org" http://${ip}:${port}/`, { encoding: 'utf8', timeout: 1500 });
      if (res.length > 500) {
        const cssMatch = res.match(/href="(\/_next\/static\/chunks\/[^"]+\.css)"/);
        console.log(`IP ${ip}:${port} responded! Length: ${res.length}, CSS: ${cssMatch ? cssMatch[1] : 'none'}`);
        if (res.includes('2md2b831v0vun')) {
          console.log(`🎯🎯🎯 EXACT MATCH FOUND AT http://${ip}:${port}/ !!!`);
        }
      }
    } catch {}
  }
}

// 4. Search for compose files or Komodo configs
console.log('\n--- SEARCHING FOR COMPOSE / KOMODO / TRAEFIK CONFIGS ---');
console.log(run('find /home /etc /opt /var/lib -name "*compose*.yml" -o -name "*compose*.yaml" -o -name "*traefik*.yml" 2>/dev/null | head -n 30'));

console.log('================================================================');
