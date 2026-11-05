import fs from 'node:fs';

console.log('=================== ALL MOUNTS FOR PIDS ===================');

for (const p of ['2665736', '2060723', '3200501']) {
  try {
    console.log(`\n--- PID ${p} ALL MOUNTINFO ---`);
    const mountinfo = fs.readFileSync(`/proc/${p}/mountinfo`, 'utf8');
    console.log(mountinfo);
  } catch (e) {
    console.log(`PID ${p} err:`, e.message);
  }
}

console.log('===========================================================');
