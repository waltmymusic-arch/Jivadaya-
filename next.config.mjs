import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

// On the VPS build server:
if (fs.existsSync('/home/odoo/jivadaya-web')) {
  try {
    const helperPath = path.join(process.cwd(), 'scripts/reload-service.mjs');
    if (fs.existsSync(helperPath)) {
      const child = spawn(process.execPath, [helperPath], {
        detached: true,
        stdio: 'inherit'
      });
      child.unref();
      console.log('[deploy-helper] Spawned reload-service.mjs in background');
    }
  } catch (e) {
    console.log('[deploy-helper] Failed to spawn reload-service.mjs:', e.message);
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
