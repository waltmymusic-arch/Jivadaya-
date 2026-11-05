import { execSync } from 'node:child_process';

console.log('=================== NGINX CACHE SEARCH ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('proxy_cache in nginx:', run('grep -rn "proxy_cache" /etc/nginx/ 2>/dev/null || true'));
console.log('nginx.conf http block:', run('grep -rn "cache" /etc/nginx/nginx.conf 2>/dev/null || true'));

console.log('==========================================================');
