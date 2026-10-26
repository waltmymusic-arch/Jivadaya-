import fs from 'node:fs';

console.log('=================== READ LEGACY_NGINX.PY ===================');
try {
  console.log(fs.readFileSync('/opt/platform/scripts/legacy_nginx.py', 'utf8'));
} catch (e) {
  console.log('Err:', e.message);
}
console.log('============================================================');
