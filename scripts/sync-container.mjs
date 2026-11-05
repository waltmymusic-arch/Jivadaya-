import fs from 'node:fs';

console.log('=================== WHO OWNS INODE 52011073 ===================');

const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));

for (const p of pids) {
  try {
    const fdDir = `/proc/${p}/fd`;
    if (fs.existsSync(fdDir)) {
      for (const fd of fs.readdirSync(fdDir)) {
        try {
          const target = fs.readlinkSync(`${fdDir}/${fd}`);
          if (target === 'socket:[52011073]') {
            const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8').replace(/\0/g, ' ');
            console.log(`PID ${p} owns 172.17.0.1:8443! cmd: ${cmd}`);
          }
        } catch {}
      }
    }
  } catch {}
}

console.log('===============================================================');
