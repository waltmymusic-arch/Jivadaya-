import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== FIND BUILD ID XewEBwQAncPXFtmq0uBR3 ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 8000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Search in /home/odoo
console.log('--- Search /home/odoo for BUILD_ID ---');
console.log(run('grep -rn "XewEBwQAncPXFtmq0uBR3" /home/odoo/ 2>/dev/null || true'));

// 2. Scan /proc cmdlines and env for build id
console.log('\n--- Scan /proc for BUILD_ID ---');
const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));
for (const p of pids) {
  try {
    const env = fs.readFileSync(`/proc/${p}/environ`, 'utf8');
    if (env.includes('XewEBwQAncPXFtmq0uBR3') || env.includes('test.jivadaya.org')) {
      console.log(`PID ${p} environ matches!`);
    }
  } catch {}
}

console.log('=============================================================================');
