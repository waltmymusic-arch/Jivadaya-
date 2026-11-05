import fs from 'node:fs';

console.log('=================== /etc/nginx/sites-enabled/test-odoo ===================');
try {
  console.log(fs.readFileSync('/etc/nginx/sites-enabled/test-odoo', 'utf8'));
} catch (e) {
  console.log('Err:', e.message);
}
console.log('==========================================================================');
