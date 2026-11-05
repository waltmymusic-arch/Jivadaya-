import fs from 'node:fs';

console.log('=================== MOUNTINFO SCAN ===================');

const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));

for (const p of pids) {
  try {
    const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8');
    if (cmd.includes('next-server')) {
      console.log(`\n--- PID ${p} MOUNTS ---`);
      try {
        const mountinfo = fs.readFileSync(`/proc/${p}/mountinfo`, 'utf8');
        for (const line of mountinfo.split('\n')) {
          if (line.includes('/home') || line.includes('/var/www') || line.includes('/app')) {
            console.log(line);
          }
        }
      } catch (e) {
        console.log('mountinfo err:', e.message);
      }
    }
  } catch {}
}

console.log('======================================================');
