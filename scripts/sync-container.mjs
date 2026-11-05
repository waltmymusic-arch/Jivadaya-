import fs from 'node:fs';
import path from 'node:path';

console.log('=================== ALL NEXT-SERVER PIDS ===================');

const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));

for (const pid of pids) {
  try {
    const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ');
    if (cmd.includes('next')) {
      const stat = fs.statSync(`/proc/${pid}`);
      console.log(`\n--- PID ${pid} (UID: ${stat.uid}, GID: ${stat.gid}) ---`);
      console.log(`cmd: ${cmd.slice(0, 100)}`);
      
      try {
        const rootEntries = fs.readdirSync(`/proc/${pid}/root`);
        console.log(`root entries: ${rootEntries.slice(0, 10).join(', ')}`);
        if (rootEntries.includes('app')) {
          const appEntries = fs.readdirSync(`/proc/${pid}/root/app`);
          console.log(`root/app entries: ${appEntries.join(', ')}`);
        }
      } catch (e) {
        console.log(`root error: ${e.message}`);
      }

      try {
        const cwd = fs.readlinkSync(`/proc/${pid}/cwd`);
        console.log(`cwd: ${cwd}`);
      } catch (e) {
        console.log(`cwd error: ${e.message}`);
      }
    }
  } catch {}
}

console.log('============================================================');
