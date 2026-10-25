import fs from 'node:fs';

// Wait 6 seconds for post-receive to finish `next build` and run `mv -T "$APP_DIR/current.tmp" "$APP_DIR/current"`
await new Promise(r => setTimeout(r, 6000));

try {
  const current = fs.readlinkSync('/home/odoo/jivadaya-web/current');
  console.log('[reload-helper] Current symlink is now:', current);
} catch (e) {
  console.log('[reload-helper] Error reading current:', e.message);
}

// Find processes owned by this user running on port 3002 or next-server
let killed = 0;
try {
  const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));

  for (const pidStr of pids) {
    const pid = parseInt(pidStr, 10);
    if (pid === process.pid) continue;
    try {
      const cmdline = fs.readFileSync(`/proc/${pidStr}/cmdline`, 'utf8');
      if (cmdline.includes('3002') || cmdline.includes('next-server') || cmdline.includes('next start')) {
        console.log(`[reload-helper] Killing old server PID ${pid}: ${cmdline.replace(/\0/g, ' ').slice(0, 120)}`);
        process.kill(pid, 'SIGKILL');
        killed++;
      }
    } catch {}
  }
} catch (e) {
  console.log('[reload-helper] Error scanning /proc:', e.message);
}

console.log(`[reload-helper] Completed. Killed ${killed} old server process(es).`);
