import fs from 'node:fs';

console.log('=================== TRAEFIK REALIP ===================');
try {
  console.log(fs.readFileSync('/etc/nginx/conf.d/00-traefik-realip.conf', 'utf8'));
} catch (e) {
  console.log('Err:', e.message);
}
console.log('======================================================');
