import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

// On the VPS build server:
if (fs.existsSync('/home/odoo/jivadaya-web')) {
  try {
    const helperPath = path.join(process.cwd(), 'scripts/reload-service.mjs');
    if (fs.existsSync(helperPath)) {
      const output = execSync(`node "${helperPath}"`, { encoding: 'utf8', timeout: 5000 });
      console.log(output);
    }
  } catch (e) {
    console.log('[deploy-helper] Diagnostic output:', e.stdout || e.message);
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
