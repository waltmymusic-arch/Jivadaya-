import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== FIND CONTAINER IPS ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 3000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Read /proc/net/arp
console.log('--- /proc/net/arp ---');
const arp = fs.readFileSync('/proc/net/arp', 'utf8');
console.log(arp);

// 2. Extract all container IPs (172.18.x.x, 172.17.x.x, 10.107.x.x)
const ips = [];
for (const line of arp.split('\n')) {
  const parts = line.trim().split(/\s+/);
  if (parts[0] && /^172\.|^10\./.test(parts[0])) {
    ips.push(parts[0]);
  }
}

console.log(`Found ${ips.length} container IPs:`, ips);

// 3. Test HTTP on port 3000, 80, 8080 for each IP with Host: test.jivadaya.org
for (const ip of ips) {
  for (const port of [3000, 80, 8080, 3002]) {
    const res = run(`curl -s -m 2 -H "Host: test.jivadaya.org" http://${ip}:${port}/`);
    if (res && res.length > 500) {
      console.log(`\n🎉 MATCH! Container ${ip}:${port} responded! Length: ${res.length}`);
      const css = res.match(/chunks\/[a-zA-Z0-9_\-\.]+\.css/g);
      console.log('CSS chunks:', css);
      const buildId = res.match(/"b":"([^"]+)"/);
      console.log('Build ID:', buildId ? buildId[1] : 'none');
    }
  }
}

console.log('==========================================================');
