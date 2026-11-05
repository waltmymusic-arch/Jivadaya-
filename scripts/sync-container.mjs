import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== CONTAINER SYNC & DIAGNOSTICS ===================');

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

// 2. Scan /proc for potential container app paths or next processes
console.log('[sync] Scanning /proc...');
let containerPid = null;
let containerAppDir = null;

const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));
const candidates = [];

for (const p of pids) {
  try {
    const rootPath = `/proc/${p}/root`;
    // Check if container /app exists
    if (fs.existsSync(`${rootPath}/app/.next`) || fs.existsSync(`${rootPath}/app/public`)) {
      candidates.push({ pid: p, type: 'app-dir', root: `${rootPath}/app` });
    }

    // Check cmdline
    const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8').replace(/\0/g, ' ');
    if (cmd.includes('next') || cmd.includes('3002') || (cmd.includes('node') && cmd.includes('server'))) {
      candidates.push({ pid: p, type: 'cmd', cmd: cmd.slice(0, 120) });
    }
  } catch {}
}

console.log('[sync] Candidate processes found in /proc:', JSON.stringify(candidates, null, 2));

// Check candidates with app-dir
for (const c of candidates) {
  if (c.type === 'app-dir') {
    containerPid = parseInt(c.pid);
    containerAppDir = c.root;
    break;
  }
}

// If not found via /app, search for any /proc/*/root that has .next
if (!containerAppDir) {
  for (const p of pids) {
    try {
      const fdDir = `/proc/${p}/fd`;
      if (fs.existsSync(fdDir)) {
        const fds = fs.readdirSync(fdDir);
        for (const fd of fds) {
          try {
            const link = fs.readlinkSync(`${fdDir}/${fd}`);
            if (link.includes('jivadaya') || link.includes('/app/')) {
              console.log(`[sync] Process ${p} has fd pointing to: ${link}`);
            }
          } catch {}
        }
      }
    } catch {}
  }
}

// Check who is listening on 3002
try {
  const tcp = fs.readFileSync('/proc/net/tcp', 'utf8');
  for (const line of tcp.split('\n')) {
    const parts = line.trim().split(/\s+/);
    if (parts[1] && parts[1].endsWith(':0BBA') && parts[3] === '0A') {
      console.log('[sync] Port 3002 listening entry:', line.trim());
    }
  }
} catch (e) {
  console.log('[sync] Error reading /proc/net/tcp:', e.message);
}

// Check systemd / service status if available
console.log('[sync] Checking systemctl / pm2 / docker:');
console.log('[sync] docker ps:', run('docker ps 2>&1 || true'));
console.log('[sync] systemctl status jivadaya-web:', run('systemctl status jivadaya-web 2>&1 || true'));

if (containerAppDir && containerPid) {
  console.log(`[sync] Target container app dir: ${containerAppDir} (PID: ${containerPid})`);

  // 3. Sync public directory
  const srcPublic = path.join(releaseDir, 'public');
  const dstPublic = path.join(containerAppDir, 'public');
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
  const dstNext = path.join(containerAppDir, '.next');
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

  console.log('[sync] Waiting 4s for container supervisor to restart Next.js...');
  execSync('sleep 4');
} else {
  console.log('[sync] No container app directory found to sync.');
}

// Always touch .restart just in case systemd is used
try {
  fs.writeFileSync('/home/odoo/jivadaya-web/.restart', `${Date.now()}`);
  console.log('[sync] Updated /home/odoo/jivadaya-web/.restart');
} catch (e) {
  console.log('[sync] Could not update .restart:', e.message);
}

// Verify external site
console.log('\n--- VERIFYING LIVE EXTERNAL SITE ---');
const headerHome = run('curl -sI https://test.jivadaya.org/');
console.log('Homepage headers:\n', headerHome.split('\n').slice(0, 8).join('\n'));

const htmlHome = run('curl -s https://test.jivadaya.org/');
const cssMatch = htmlHome.match(/href="(\/_next\/static\/chunks\/[^"]+\.css)"/);
console.log('Live CSS Chunk:', cssMatch ? cssMatch[1] : 'not found');
console.log('Live HTML length:', htmlHome.length);

console.log('================================================================');
