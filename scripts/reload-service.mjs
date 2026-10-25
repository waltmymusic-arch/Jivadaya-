import fs from 'node:fs';

console.log('=== RELOAD-SERVICE DIAGNOSTICS ===');

// 1. Check jivadaya-web.service and related systemd files
const systemdFiles = [
  '/etc/systemd/system/jivadaya-web.service',
  '/etc/systemd/system/jivadaya-web-restart.path',
  '/etc/systemd/system/jivadaya-web-restart.service',
  '/etc/nginx/sites-enabled/test-odoo'
];

for (const file of systemdFiles) {
  try {
    if (fs.existsSync(file)) {
      console.log(`\n--- ${file} ---`);
      console.log(fs.readFileSync(file, 'utf8'));
    } else {
      console.log(`\n${file} does NOT exist.`);
    }
  } catch (e) {
    console.log(`Error reading ${file}:`, e.message);
  }
}

// 2. Check current symlink and releases
try {
  console.log('\n--- CURRENT SYMLINK ---', fs.readlinkSync('/home/odoo/jivadaya-web/current'));
  console.log('Releases:', fs.readdirSync('/home/odoo/jivadaya-web/releases'));
} catch (e) {
  console.log('Error reading releases:', e.message);
}

// 3. Scan all running node processes and their cwd
try {
  console.log('\n--- NODE PROCESSES ---');
  const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));
  for (const pidStr of pids) {
    try {
      const cmdline = fs.readFileSync(`/proc/${pidStr}/cmdline`, 'utf8');
      if (cmdline.includes('node') || cmdline.includes('next') || cmdline.includes('3002')) {
        let cwd = 'unknown';
        try { cwd = fs.readlinkSync(`/proc/${pidStr}/cwd`); } catch {}
        console.log(`PID ${pidStr} (cwd: ${cwd}): ${cmdline.replace(/\0/g, ' ').slice(0, 150)}`);
      }
    } catch {}
  }
} catch (e) {
  console.log('Error scanning proc:', e.message);
}
console.log('==================================');
