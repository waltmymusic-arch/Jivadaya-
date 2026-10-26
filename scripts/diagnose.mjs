import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== DEEP ROUTING DIAGNOSTIC ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Curl 127.0.0.1:3002 headers and homepage HTML
console.log('\n--- 127.0.0.1:3002 / HEADERS ---');
console.log(run('curl -sI http://127.0.0.1:3002/'));

console.log('\n--- 127.0.0.1:3002 / CSS & BUILD ID ---');
const html3002 = run('curl -s http://127.0.0.1:3002/');
const css3002Match = html3002.match(/href="(\/_next\/static\/chunks\/[^"]+\.css)"/);
const build3002Match = html3002.match(/"b":"([^"]+)"/);
console.log('3002 CSS:', css3002Match ? css3002Match[1] : 'not found');
console.log('3002 Build ID:', build3002Match ? build3002Match[1] : 'not found');
console.log('3002 has brand clients?', html3002.includes('Berry Bottle') || html3002.includes('brand-images'));

// 2. Curl https://test.jivadaya.org / headers and homepage HTML from VPS
console.log('\n--- https://test.jivadaya.org / HEADERS ---');
console.log(run('curl -sI https://test.jivadaya.org/'));

console.log('\n--- https://test.jivadaya.org / CSS & BUILD ID ---');
const htmlExt = run('curl -s https://test.jivadaya.org/');
const cssExtMatch = htmlExt.match(/href="(\/_next\/static\/chunks\/[^"]+\.css)"/);
const buildExtMatch = htmlExt.match(/"b":"([^"]+)"/);
console.log('External CSS:', cssExtMatch ? cssExtMatch[1] : 'not found');
console.log('External Build ID:', buildExtMatch ? buildExtMatch[1] : 'not found');

// 3. Find ALL listening TCP ports and their processes
console.log('\n--- LISTENING TCP PORTS & ASSOCIATED PIDS ---');
try {
  const tcpData = fs.readFileSync('/proc/net/tcp', 'utf8') + fs.readFileSync('/proc/net/tcp6', 'utf8');
  const listeningSockets = new Map(); // inode -> { ip, port }
  for (const line of tcpData.split('\n')) {
    const parts = line.trim().split(/\s+/);
    if (parts.length > 9 && parts[3] === '0A') { // 0A = TCP_LISTEN
      const [hexIp, hexPort] = parts[1].split(':');
      const port = parseInt(hexPort, 16);
      const inode = parts[9];
      listeningSockets.set(inode, { hexIp, port });
    }
  }

  // Scan /proc to find which PID owns which socket inode
  const pidDirs = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));
  const portToPid = [];

  for (const pid of pidDirs) {
    try {
      let cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ').trim();
      let cwd = '';
      try { cwd = fs.readlinkSync(`/proc/${pid}/cwd`); } catch {}

      const fdDir = `/proc/${pid}/fd`;
      if (fs.existsSync(fdDir)) {
        for (const fd of fs.readdirSync(fdDir)) {
          try {
            const link = fs.readlinkSync(path.join(fdDir, fd));
            const match = link.match(/socket:\[(\d+)\]/);
            if (match && listeningSockets.has(match[1])) {
              const { port } = listeningSockets.get(match[1]);
              portToPid.push({ port, pid, cwd, cmd: cmd.slice(0, 100) });
            }
          } catch {}
        }
      }
    } catch {}
  }

  portToPid.sort((a, b) => a.port - b.port);
  for (const entry of portToPid) {
    console.log(`Port ${entry.port} -> PID ${entry.pid} [cwd: ${entry.cwd}]: ${entry.cmd}`);
  }
} catch (e) {
  console.log('Failed to scan ports:', e.message);
}

// 4. Find Traefik and Docker processes
console.log('\n--- TRAEFIK / PROXY PROCESSES ---');
try {
  const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));
  for (const pid of pids) {
    try {
      const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ').trim();
      if (cmd.includes('traefik') || cmd.includes('caddy') || cmd.includes('haproxy')) {
        let cwd = '';
        try { cwd = fs.readlinkSync(`/proc/${pid}/cwd`); } catch {}
        console.log(`PID ${pid} [cwd: ${cwd}]: ${cmd}`);
      }
    } catch {}
  }
} catch (e) {
  console.log('Failed:', e.message);
}

// 5. Test curl to Traefik API if available
console.log('\n--- TRAEFIK API / DASHBOARD TESTS ---');
console.log('127.0.0.1:8080/api/rawdata:', run('curl -s http://127.0.0.1:8080/api/rawdata').slice(0, 200));

// 6. Find docker-compose or compose files across /
console.log('\n--- SEARCHING FOR COMPOSE / ROUTING FILES ---');
console.log(run('find /home /var /etc /opt -maxdepth 4 -name "*traefik*" -o -name "*compose*.yml" -o -name "*compose*.yaml" 2>/dev/null'));

console.log('===============================================================');
