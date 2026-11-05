import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== TRAEFIK & NETSTAT CHECK ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 15000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. All listening ports
console.log('--- ALL LISTENING PORTS (TCP) ---');
try {
  const tcp = fs.readFileSync('/proc/net/tcp', 'utf8');
  for (const line of tcp.split('\n')) {
    const parts = line.trim().split(/\s+/);
    if (parts[3] === '0A') { // 0A is LISTEN
      const [ipHex, portHex] = parts[1].split(':');
      const port = parseInt(portHex, 16);
      const ip = ipHex.match(/../g).reverse().map(h => parseInt(h, 16)).join('.');
      console.log(`Listen: ${ip}:${port} (inode: ${parts[9]})`);
    }
  }
} catch (e) {
  console.log('Error tcp:', e.message);
}

// 2. Traefik configs
console.log('\n--- TRAEFIK SEARCH ---');
console.log(run('find /etc /home /var -name "*traefik*.yml" -o -name "*traefik*.toml" 2>/dev/null || true'));
console.log(run('grep -rn "test.jivadaya.org" /etc/ /home/ /var/ 2>/dev/null || true'));

// 3. What does curl https://test.jivadaya.org from the VPS itself return?
console.log('\n--- CURL FROM LOCALHOST VS DIRECT ---');
console.log('CURL 3002 HTML sample:', run('curl -s http://127.0.0.1:3002/ | grep -o "Sponsor Wisdom" || echo "not in 3002"'));
console.log('CURL test.jivadaya.org sample:', run('curl -s -k https://test.jivadaya.org/ | grep -o "Sponsor Wisdom" || echo "not in test.jivadaya.org"'));

console.log('===============================================================');
