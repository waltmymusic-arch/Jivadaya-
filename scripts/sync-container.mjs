import fs from 'node:fs';

console.log('=================== /etc/systemd/system/jivadaya-web.service ===================');
try {
  console.log(fs.readFileSync('/etc/systemd/system/jivadaya-web.service', 'utf8'));
} catch (e) {
  console.log('Err:', e.message);
}
console.log('================================================================================');
