import fs from 'node:fs';

console.log('=================== READ KOMODO_API.PY ===================');
try {
  console.log(fs.readFileSync('/opt/platform/scripts/komodo_api.py', 'utf8'));
} catch (e) {
  console.log('Err:', e.message);
}
console.log('==========================================================');
