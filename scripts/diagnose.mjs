import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== DEEP NGINX & PORT DIAGNOSTIC ===================');

function listDir(d) {
  try {
    if (!fs.existsSync(d)) return;
    for (const f of fs.readdirSync(d)) {
      const full = path.join(d, f);
      try {
        if (fs.statSync(full).isFile() || fs.statSync(full).isSymbolicLink()) {
          console.log(`\n--- ${full} ---`);
          console.log(fs.readFileSync(full, 'utf8'));
        }
      } catch (e) {
        console.log(`Error reading ${full}:`, e.message);
      }
    }
  } catch (e) {
    console.log(`Error listing ${d}:`, e.message);
  }
}

listDir('/etc/nginx/sites-enabled');
listDir('/etc/nginx/conf.d');

// Also test curl from within the VPS to 127.0.0.1:3002/brand-images/berry-bottle.avif
try {
  const curlOut = execSync('curl -sI http://127.0.0.1:3002/brand-images/berry-bottle.avif', { encoding: 'utf8' });
  console.log('\n--- CURL 127.0.0.1:3002/brand-images/berry-bottle.avif ---\n', curlOut);
} catch (e) {
  console.log('Curl to 3002 failed:', e.message);
}

// Test curl to https://test.jivadaya.org from the VPS
try {
  const curlLive = execSync('curl -sI https://test.jivadaya.org/brand-images/berry-bottle.avif', { encoding: 'utf8' });
  console.log('\n--- CURL https://test.jivadaya.org/brand-images/berry-bottle.avif ---\n', curlLive);
} catch (e) {
  console.log('Curl to test.jivadaya.org failed:', e.message);
}

// Check what IP test.jivadaya.org resolves to
try {
  const hostOut = execSync('host test.jivadaya.org || getent hosts test.jivadaya.org', { encoding: 'utf8' });
  console.log('\n--- DNS test.jivadaya.org ---\n', hostOut);
} catch (e) {
  console.log('DNS lookup failed:', e.message);
}

console.log('=====================================================================');
