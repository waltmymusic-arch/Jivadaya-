import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

// On the VPS build server:
if (fs.existsSync('/home/odoo/jivadaya-web')) {
  try {
    const helperPath = path.join(process.cwd(), 'scripts/diagnose.mjs');
    if (fs.existsSync(helperPath)) {
      const output = execSync(`node "${helperPath}"`, { encoding: 'utf8', timeout: 8000 });
      console.log(output);
    }
  } catch (e) {
    console.log('[deploy-diag] Output:', e.stdout || e.message);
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
