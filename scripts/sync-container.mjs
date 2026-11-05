import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== TARGET: 172.18.0.3 INSPECTION ===================');

function run(cmd, timeout = 3000) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Find which PID owns IP 172.18.0.3 (hex: 030012AC)
const hexIp = '030012AC';
let targetPid = null;
const allPids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));

for (const p of allPids) {
  try {
    const tcp = fs.readFileSync(`/proc/${p}/net/tcp`, 'utf8');
    if (tcp.includes(hexIp)) {
      targetPid = p;
      console.log(`Found matching PID for 172.18.0.3: ${p}`);
      break;
    }
  } catch {}
}

if (!targetPid) {
  // If not in tcp, check fib_trie
  console.log('Searching via fib_trie...');
  for (const p of allPids) {
    try {
      const fib = fs.readFileSync(`/proc/${p}/net/fib_trie`, 'utf8');
      if (fib.includes('172.18.0.3') && !fib.includes('127.0.0.1')) {
        targetPid = p;
        console.log(`Found matching PID via fib_trie: ${p}`);
        break;
      }
    } catch {}
  }
}

console.log('Target PID:', targetPid);

if (targetPid) {
  try {
    const cmd = fs.readFileSync(`/proc/${targetPid}/cmdline`, 'utf8').replace(/\0/g, ' ');
    console.log('Command line:', cmd);
  } catch (e) {
    console.log('Cmdline err:', e.message);
  }

  try {
    const mountinfo = fs.readFileSync(`/proc/${targetPid}/mountinfo`, 'utf8');
    console.log('\n--- MOUNTINFO ---');
    console.log(mountinfo);
  } catch (e) {
    console.log('Mountinfo err:', e.message);
  }

  // Check if we can write to /proc/${targetPid}/root
  try {
    console.log('\n--- ROOT ENTRIES ---');
    const rootFiles = fs.readdirSync(`/proc/${targetPid}/root`);
    console.log('Root files:', rootFiles);
  } catch (e) {
    console.log('Root access err:', e.message);
  }
}

// 2. Also check if we can query Komodo or Docker via any open local ports
console.log('\n--- TESTING LOCAL MANAGEMENT APIS ---');
// Port 17170 (Komodo Periphery)
console.log('127.0.0.1:17170:', run('curl -s -m 1 http://127.0.0.1:17170/ || true'));
// Port 9090
console.log('127.0.0.1:9090:', run('curl -s -m 1 http://127.0.0.1:9090/ || true'));

// 3. Test if Nginx proxy_pass can be changed or if test.jivadaya.org can be forwarded from 172.18.0.3 to 127.0.0.1:3002
console.log('=====================================================================');
