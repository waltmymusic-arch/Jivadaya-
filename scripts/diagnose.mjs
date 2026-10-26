import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('=================== TRAEFIK & DOCKER DIAGNOSTIC ===================');

function search(dir, pattern, maxDepth = 3, currentDepth = 0) {
  if (currentDepth > maxDepth || !fs.existsSync(dir)) return;
  try {
    for (const file of fs.readdirSync(dir)) {
      const full = path.join(dir, file);
      try {
        const stat = fs.statSync(full);
        if (stat.isDirectory()) {
          if (!full.includes('node_modules') && !full.includes('.git') && !full.includes('.next')) {
            search(full, pattern, maxDepth, currentDepth + 1);
          }
        } else if (stat.isFile() && (file.endsWith('.yml') || file.endsWith('.yaml') || file.endsWith('.toml') || file.endsWith('.conf'))) {
          const content = fs.readFileSync(full, 'utf8');
          if (content.includes('test.jivadaya.org') || content.includes('jivadaya-web') || content.includes('3002')) {
            console.log(`\n--- FOUND MATCH IN ${full} ---`);
            console.log(content.slice(0, 2000));
          }
        }
      } catch {}
    }
  } catch {}
}

search('/home', 'test.jivadaya.org');
search('/etc/traefik', 'test.jivadaya.org');
search('/etc', 'test.jivadaya.org', 2);
search('/var', 'test.jivadaya.org', 2);

// Check docker ps if docker command works
try {
  const ps = execSync('docker ps --format "table {{.ID}}\t{{.Names}}\t{{.Ports}}\t{{.Status}}"', { encoding: 'utf8' });
  console.log('\n--- DOCKER PS ---\n', ps);
} catch (e) {
  console.log('docker ps failed:', e.message);
}

console.log('===================================================================');
