import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== TEST RESTART CONTAINER PID ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// Check PID 2022650
try {
  const ppidCmd = fs.readFileSync('/proc/2022650/cmdline', 'utf8').replace(/\0/g, ' ');
  console.log('PPid 2022650 cmd:', ppidCmd);
} catch (e) {
  console.log('Err reading PPid:', e.message);
}

// Find current next-server PID
let containerPid = null;
for (const p of fs.readdirSync('/proc')) {
  if (!/^\d+$/.test(p)) continue;
  try {
    const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8');
    if (cmd.includes('next-server') && fs.existsSync(`/proc/${p}/root/app/public`)) {
      containerPid = parseInt(p);
      break;
    }
  } catch {}
}

console.log('Current container PID:', containerPid);

if (containerPid) {
  console.log('Sending SIGTERM to PID', containerPid);
  try {
    process.kill(containerPid, 'SIGTERM');
    console.log('Signal sent!');
  } catch (e) {
    console.log('Kill failed:', e.message);
  }

  // Wait 3 seconds
  console.log('Waiting 3s for restart...');
  execSync('sleep 3');

  // Find new PID
  let newPid = null;
  for (const p of fs.readdirSync('/proc')) {
    if (!/^\d+$/.test(p)) continue;
    try {
      const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8');
      if (cmd.includes('next-server') && fs.existsSync(`/proc/${p}/root/app/public`)) {
        newPid = parseInt(p);
        break;
      }
    } catch {}
  }
  console.log('New container PID after restart:', newPid);

  // Check curl to sync-test.txt
  console.log('Curling sync-test.txt after restart:');
  console.log(run('curl -s https://test.jivadaya.org/sync-test.txt'));
}

console.log('==================================================================');
