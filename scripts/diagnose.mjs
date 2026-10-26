import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== DEEP CONTAINER & PORT DIAGNOSTIC ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Decode ALL listening TCP sockets
console.log('\n--- ALL LISTENING TCP SOCKETS ---');
const listening = [];
for (const file of ['/proc/net/tcp', '/proc/net/tcp6']) {
  if (!fs.existsSync(file)) continue;
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  for (const line of lines) {
    const parts = line.trim().split(/\s+/);
    if (parts.length > 9 && parts[3] === '0A') { // TCP_LISTEN
      const [hexIp, hexPort] = parts[1].split(':');
      const port = parseInt(hexPort, 16);
      let ip = 'unknown';
      if (hexIp.length === 8) {
        // IPv4 little-endian
        const b1 = parseInt(hexIp.slice(6, 8), 16);
        const b2 = parseInt(hexIp.slice(4, 6), 16);
        const b3 = parseInt(hexIp.slice(2, 4), 16);
        const b4 = parseInt(hexIp.slice(0, 2), 16);
        ip = `${b1}.${b2}.${b3}.${b4}`;
      } else {
        ip = hexIp;
      }
      listening.push({ ip, port, inode: parts[9] });
    }
  }
}

// Deduplicate by ip:port
const uniqueListeners = Array.from(new Set(listening.map(l => `${l.ip}:${l.port}`)))
  .map(s => {
    const [ip, port] = s.split(':');
    return { ip, port: parseInt(port) };
  })
  .sort((a, b) => a.port - b.port);

for (const l of uniqueListeners) {
  console.log(`Listening on ${l.ip}:${l.port}`);
}

// 2. Test curl to all listening ports with Host: test.jivadaya.org
console.log('\n--- TESTING HTTP ON LISTENING PORTS WITH HOST: test.jivadaya.org ---');
for (const l of uniqueListeners) {
  if ([22, 25, 53, 443, 8443].includes(l.port)) continue; // skip non-http / tls ports
  const testHost = (l.ip === '0.0.0.0' || l.ip === '127.0.0.1') ? '127.0.0.1' : l.ip;
  const res = run(`curl -sI -m 2 -H "Host: test.jivadaya.org" http://${testHost}:${l.port}/`);
  if (!res.startsWith('[ERR')) {
    const etag = res.match(/etag: "([^"]+)"/i);
    const server = res.match(/(x-powered-by|server): ([^\r\n]+)/i);
    console.log(`Port ${l.port} (${testHost}) answered HTTP:\n  Status: ${res.split('\n')[0]}\n  ETag: ${etag ? etag[1] : 'none'}\n  Server: ${server ? server[0] : 'none'}`);
  }
}

// 3. Inspect PID 2021749 and other next-server PIDs
console.log('\n--- INSPECTING NEXT-SERVER PROCESSES ---');
const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));
for (const pid of pids) {
  try {
    const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ').trim();
    if (cmd.includes('next-server') || cmd.includes('next start')) {
      console.log(`\nPID ${pid}: ${cmd.slice(0, 80)}`);
      try {
        const status = fs.readFileSync(`/proc/${pid}/status`, 'utf8');
        const uidMatch = status.match(/Uid:\s+(\d+)/);
        console.log(`  Uid: ${uidMatch ? uidMatch[1] : 'unknown'}`);
      } catch {}
      try {
        const cgroup = fs.readFileSync(`/proc/${pid}/cgroup`, 'utf8');
        console.log(`  Cgroup: ${cgroup.trim().slice(0, 150)}`);
      } catch {}
      try {
        const environ = fs.readFileSync(`/proc/${pid}/environ`, 'utf8').replace(/\0/g, '\n');
        const portEnv = environ.split('\n').filter(e => e.startsWith('PORT=') || e.startsWith('NODE_ENV=') || e.startsWith('HOSTNAME='));
        console.log(`  Environ: ${portEnv.join(', ')}`);
      } catch {}
      try {
        const cwd = fs.readlinkSync(`/proc/${pid}/cwd`);
        console.log(`  CWD: ${cwd}`);
      } catch (e) {
        console.log(`  CWD: [denied: ${e.message}]`);
      }
    }
  } catch {}
}

// 4. Inspect Traefik process 1893939
console.log('\n--- INSPECTING TRAEFIK PROCESS ---');
for (const pid of pids) {
  try {
    const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ').trim();
    if (cmd.startsWith('traefik') || cmd.includes('/traefik')) {
      console.log(`Traefik PID ${pid}: ${cmd}`);
      try {
        const cgroup = fs.readFileSync(`/proc/${pid}/cgroup`, 'utf8');
        console.log(`  Cgroup: ${cgroup.trim()}`);
      } catch {}
      try {
        const mountinfo = fs.readFileSync(`/proc/${pid}/mountinfo`, 'utf8');
        const configMounts = mountinfo.split('\n').filter(m => m.includes('traefik') || m.includes('.yml') || m.includes('.toml'));
        console.log(`  Config Mounts:\n${configMounts.join('\n')}`);
      } catch {}
    }
  } catch {}
}

// 5. Check /proc/net/arp for container IPs
console.log('\n--- /proc/net/arp ---');
try {
  console.log(fs.readFileSync('/proc/net/arp', 'utf8'));
} catch (e) {
  console.log('Error reading arp:', e.message);
}

console.log('========================================================================');
