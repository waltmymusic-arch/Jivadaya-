import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== CONTAINER SYNC ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 15000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Identify source release
let releaseDir = process.cwd();
if (!fs.existsSync(path.join(releaseDir, '.next'))) {
  if (fs.existsSync('/home/odoo/jivadaya-web/current/.next')) {
    releaseDir = '/home/odoo/jivadaya-web/current';
  }
}
console.log('[sync] Source release directory:', releaseDir);

// 2. Find container Next.js PID
let containerPid = null;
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

if (!containerPid) {
  console.log('[sync] No container next-server found, skipping container sync.');
} else {
  console.log(`[sync] Found container PID: ${containerPid}`);
  const containerApp = `/proc/${containerPid}/root/app`;

  // 3. Sync public directory
  const srcPublic = path.join(releaseDir, 'public');
  const dstPublic = path.join(containerApp, 'public');
  if (fs.existsSync(srcPublic)) {
    console.log(`[sync] Copying public assets from ${srcPublic} to ${dstPublic}...`);
    try {
      execSync(`cp -rT "${srcPublic}" "${dstPublic}"`);
      console.log('[sync] Public assets copied successfully.');
    } catch (e) {
      console.log('[sync] cp failed, trying fs.cpSync:', e.message);
      fs.cpSync(srcPublic, dstPublic, { recursive: true, force: true });
    }
  }

  // 4. Sync .next directory
  const srcNext = path.join(releaseDir, '.next');
  const dstNext = path.join(containerApp, '.next');
  if (fs.existsSync(srcNext)) {
    console.log(`[sync] Copying .next build from ${srcNext} to ${dstNext}...`);
    try {
      execSync(`rm -rf "${dstNext}"/* && cp -rT "${srcNext}" "${dstNext}"`);
      console.log('[sync] .next build copied successfully.');
    } catch (e) {
      console.log('[sync] cp failed, trying fs.cpSync:', e.message);
      fs.cpSync(srcNext, dstNext, { recursive: true, force: true });
    }
  }

  // 5. Restart container process
  console.log(`[sync] Sending SIGTERM to container PID ${containerPid}...`);
  try {
    process.kill(containerPid, 'SIGTERM');
  } catch (e) {
    console.log('[sync] Kill failed:', e.message);
  }

  // 6. Wait for restart and verify
  console.log('[sync] Waiting 4s for container supervisor to restart Next.js...');
  execSync('sleep 4');

  // Verify external site
  console.log('\n--- VERIFYING LIVE CONTAINER SITE ---');
  const headerBerry = run('curl -sI https://test.jivadaya.org/brand-images/berry-bottle.avif');
  console.log('berry-bottle.avif:\n', headerBerry.split('\n').slice(0, 5).join('\n'));

  const headerHome = run('curl -sI https://test.jivadaya.org/');
  console.log('Homepage:\n', headerHome.split('\n').slice(0, 8).join('\n'));

  const htmlHome = run('curl -s https://test.jivadaya.org/');
  const cssMatch = htmlHome.match(/href="(\/_next\/static\/chunks\/[^"]+\.css)"/);
  console.log('Live CSS Chunk:', cssMatch ? cssMatch[1] : 'not found');
  console.log('Has Berry Bottle in live HTML/bundles?', htmlHome.includes('Berry') || htmlHome.includes('brand-images'));
}

console.log('======================================================');
