import fs from 'node:fs';

console.log('=================== NGINX PROCESS START TIME ===================');

const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));

for (const p of pids) {
  try {
    const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8');
    if (cmd.includes('nginx')) {
      const stat = fs.statSync(`/proc/${p}`);
      console.log(`PID ${p}: cmd=${cmd.slice(0, 50)} | started=${stat.mtime}`);
    }
  } catch {}
}

console.log('================================================================');
