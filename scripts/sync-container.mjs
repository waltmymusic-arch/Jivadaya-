import fs from 'node:fs';

console.log('=================== FIND PORT 443 & 80 PROCESSES ===================');

const targetInodes = ['32216620', '32216604'];
const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));

for (const pid of pids) {
  try {
    const fdDir = `/proc/${pid}/fd`;
    if (!fs.existsSync(fdDir)) continue;
    const fds = fs.readdirSync(fdDir);
    for (const fd of fds) {
      try {
        const target = fs.readlinkSync(`${fdDir}/${fd}`);
        for (const inode of targetInodes) {
          if (target === `socket:[${inode}]`) {
            const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ');
            console.log(`FOUND PID ${pid} listening on port (inode ${inode}): ${cmd}`);
          }
        }
      } catch {}
    }
  } catch {}
}

console.log('=====================================================================');
