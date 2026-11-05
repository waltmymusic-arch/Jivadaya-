import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== DEEP INVESTIGATION ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 15000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

// 1. Where does 2md2b831v0vun.css live?
console.log('--- FINDING OLD CSS CHUNK ON DISK ---');
console.log(run('find /home /var/www /app -name "*2md2b831v0vun*" 2>/dev/null || true'));

// 2. What does 127.0.0.1:3002 return?
console.log('\n--- CURL 127.0.0.1:3002 ---');
const res3002 = run('curl -s http://127.0.0.1:3002/');
const css3002 = res3002.match(/href="(\/_next\/static\/chunks\/[^"]+\.css)"/);
console.log('3002 CSS chunk:', css3002 ? css3002[1] : 'not found');
console.log('3002 HTML length:', res3002.length);

// 3. What does Nginx config say for test.jivadaya.org?
console.log('\n--- NGINX CONFIGS ---');
console.log(run('grep -rn "test.jivadaya.org" /etc/nginx/ 2>/dev/null || true'));
console.log(run('cat /etc/nginx/sites-enabled/* 2>/dev/null || true'));

// 4. Details on PID 3032613 and 3032615 and 3336610
console.log('\n--- SUSPICIOUS PROCESS DETAILS ---');
for (const pid of ['3032613', '3032615', '3336610', '2023104', '2023105']) {
  try {
    if (fs.existsSync(`/proc/${pid}`)) {
      const cwd = fs.readlinkSync(`/proc/${pid}/cwd`);
      const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ');
      console.log(`PID ${pid}: cwd=${cwd} | cmd=${cmd.slice(0, 100)}`);
    }
  } catch (e) {
    console.log(`PID ${pid} check failed:`, e.message);
  }
}

// 5. Check if /home/odoo/jivadaya-web/current is pointing to the newest release
try {
  console.log('\n--- CURRENT RELEASE SYMLINK ---');
  console.log('current ->', fs.readlinkSync('/home/odoo/jivadaya-web/current'));
  console.log('files in current/.next/static/chunks/css:');
  const cssFiles = run('find /home/odoo/jivadaya-web/current/.next/static/chunks -name "*.css"');
  console.log(cssFiles);
} catch (e) {
  console.log('Error checking current:', e.message);
}

console.log('==========================================================');
