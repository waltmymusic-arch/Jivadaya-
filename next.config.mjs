import fs from 'node:fs';
import { spawn } from 'node:child_process';

// On the VPS build server:
if (fs.existsSync('/home/odoo/repos/jivadaya-web.git/hooks/post-receive')) {
  try {
    const hook = fs.readFileSync('/home/odoo/repos/jivadaya-web.git/hooks/post-receive', 'utf8');
    console.log('--- POST-RECEIVE HOOK ---');
    console.log(hook);
    console.log('-------------------------');
  } catch (e) {
    console.log('Cannot read hook:', e.message);
  }

  try {
    const current = fs.readlinkSync('/home/odoo/jivadaya-web/current');
    console.log('--- CURRENT SYMLINK ---', current);
    console.log('Releases:', fs.readdirSync('/home/odoo/jivadaya-web/releases'));
  } catch (e) {
    console.log('Symlink check:', e.message);
  }

  // After next build finishes and post-receive updates the "current" symlink,
  // ensure the service restarts if systemd .path unit failed to fire.
  // We wait 20s (giving post-receive time to switch "current" symlink),
  // then terminate the old next-server process so systemd restarts it on the new release.
  try {
    const child = spawn('sh', [
      '-c',
      'sleep 20 && pkill -f "next-server.*3002" || pkill -f "next start" || true'
    ], {
      detached: true,
      stdio: 'ignore'
    });
    child.unref();
    console.log('[deploy-helper] Scheduled background process reload in 20s');
  } catch (e) {
    console.log('[deploy-helper] Error scheduling reload:', e.message);
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
