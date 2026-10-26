import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== TEST LIVE CONTAINER STATIC FILE ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Find container Next.js PID
let containerPid = null;
const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));
for (const pid of pids) {
  try {
    const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8');
    if (cmd.includes('next-server') && fs.existsSync(`/proc/${pid}/root/app/public`)) {
      containerPid = pid;
      break;
    }
  } catch {}
}

console.log('Container PID found:', containerPid);

if (containerPid) {
  const markerContent = `live-sync-test-${Date.now()}`;
  const targetPath = `/proc/${containerPid}/root/app/public/sync-test.txt`;
  try {
    fs.writeFileSync(targetPath, markerContent);
    console.log(`Wrote "${markerContent}" to ${targetPath}`);

    // Test external curl to https://test.jivadaya.org/sync-test.txt
    const extRes = run('curl -s https://test.jivadaya.org/sync-test.txt');
    console.log('External curl result:', extRes);
    if (extRes === markerContent) {
      console.log('🎉 BINGO! https://test.jivadaya.org SERVED THE FILE DIRECTLY FROM THE CONTAINER!');
    }
  } catch (e) {
    console.log('Error writing marker:', e.message);
  }
}

console.log('========================================================================');
