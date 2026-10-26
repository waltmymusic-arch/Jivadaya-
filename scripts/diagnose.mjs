import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== KOMODO PROCESS & COMPOSE ===================');

const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));
for (const pid of pids) {
  try {
    const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ').trim();
    if (cmd.includes('komodo') || cmd.includes('9120')) {
      console.log(`\nKomodo PID ${pid}: ${cmd}`);
      try {
        const cgroup = fs.readFileSync(`/proc/${pid}/cgroup`, 'utf8');
        console.log(`  Cgroup: ${cgroup.trim()}`);
      } catch {}
      try {
        const mountinfo = fs.readFileSync(`/proc/${pid}/mountinfo`, 'utf8');
        const mounts = mountinfo.split('\n').filter(m => m.includes('komodo') || m.includes('/etc/') || m.includes('/opt/'));
        console.log(`  Mounts:\n${mounts.join('\n')}`);
      } catch {}
    }
  } catch {}
}

// Check permissions on /opt/platform/*
try {
  const dirs = fs.readdirSync('/opt/platform');
  for (const d of dirs) {
    const full = path.join('/opt/platform', d);
    try {
      const stat = fs.statSync(full);
      console.log(`${full}: mode=${stat.mode.toString(8)}, uid=${stat.uid}, gid=${stat.gid}`);
    } catch (e) {
      console.log(`${full}: ${e.message}`);
    }
  }
} catch (e) {
  console.log('Err /opt/platform:', e.message);
}

// Check /home/odoo permissions or other files
try {
  console.log('\n--- HOME ODOO ---');
  console.log(fs.readdirSync('/home/odoo').join(', '));
} catch (e) {}

console.log('================================================================');
