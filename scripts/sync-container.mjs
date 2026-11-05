import fs from 'node:fs';

console.log('=================== READ LEGACY_NGINX.PY & PERMISSIONS ===================');

// 1. Read legacy_nginx.py
try {
  console.log('/opt/platform/scripts/legacy_nginx.py:');
  console.log(fs.readFileSync('/opt/platform/scripts/legacy_nginx.py', 'utf8'));
} catch (e) {
  console.log('Err reading legacy_nginx.py:', e.message);
}

// 2. Check permissions of route-test.jivadaya.org.yml and legacy-test.jivadaya.org.yml
try {
  console.log('\nPermissions of route-test.jivadaya.org.yml:');
  console.log(fs.statSync('/opt/platform/edge/dynamic/route-test.jivadaya.org.yml'));
} catch (e) {
  console.log('Err stat route:', e.message);
}

// 3. Check permissions of /var/lib/containerd snapshot 625
try {
  console.log('\nChecking /var/lib/containerd snapshot 625:');
  const snapDir = '/var/lib/containerd/io.containerd.snapshotter.v1.overlayfs/snapshots/625/fs';
  console.log('Exists:', fs.existsSync(snapDir));
  if (fs.existsSync(snapDir)) {
    console.log('readdir:', fs.readdirSync(snapDir));
  }
} catch (e) {
  console.log('Err snapshot 625:', e.message);
}

// 4. Check who is listening on 172.18.0.3:3000 exactly
console.log('\nFinding listener for 172.18.0.3:3000...');
for (const p of fs.readdirSync('/proc')) {
  if (!/^\d+$/.test(p)) continue;
  try {
    const tcp = fs.readFileSync(`/proc/${p}/net/tcp`, 'utf8');
    for (const line of tcp.split('\n')) {
      const parts = line.trim().split(/\s+/);
      if (parts[1] && parts[1].includes('0BB8') && parts[3] === '0A') { // 0BB8 = 3000, 0A = LISTEN
        const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8').replace(/\0/g, ' ');
        console.log(`PID ${p} is LISTENING on ${parts[1]}! cmd: ${cmd}`);
      }
    }
  } catch {}
}

console.log('==========================================================================');
