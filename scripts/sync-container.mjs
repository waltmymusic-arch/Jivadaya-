import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

// Sync script for Komodo/Docker container if accessible
const releaseDir = process.cwd();
let containerPid = null;

try {
  for (const p of fs.readdirSync('/proc')) {
    if (!/^\d+$/.test(p)) continue;
    try {
      const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8');
      if (cmd.includes('next-server') && fs.existsSync(`/proc/${p}/root/app/public`)) {
        containerPid = parseInt(p);
        break;
      }
    } catch {}
  }

  if (containerPid) {
    const containerApp = `/proc/${containerPid}/root/app`;
    const srcPublic = path.join(releaseDir, 'public');
    const dstPublic = path.join(containerApp, 'public');
    if (fs.existsSync(srcPublic)) {
      execSync(`cp -rT "${srcPublic}" "${dstPublic}"`);
    }

    const srcNext = path.join(releaseDir, '.next');
    const dstNext = path.join(containerApp, '.next');
    if (fs.existsSync(srcNext)) {
      execSync(`rm -rf "${dstNext}"/* && cp -rT "${srcNext}" "${dstNext}"`);
    }

    process.kill(containerPid, 'SIGTERM');
  }
} catch {}
