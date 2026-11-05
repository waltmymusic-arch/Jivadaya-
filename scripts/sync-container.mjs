import fs from 'node:fs';

console.log('=================== CONTAINER CGROUP INFO ===================');

const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));

for (const p of pids) {
  try {
    const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8');
    if (cmd.includes('next-server')) {
      console.log(`\n--- PID ${p} ---`);
      console.log('cmd:', cmd.slice(0, 80));
      try {
        const cgroup = fs.readFileSync(`/proc/${p}/cgroup`, 'utf8');
        console.log('cgroup:', cgroup.trim());
      } catch (e) {
        console.log('cgroup err:', e.message);
      }
    }
  } catch {}
}

console.log('=============================================================');
