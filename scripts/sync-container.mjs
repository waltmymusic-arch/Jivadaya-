import fs from 'node:fs';

console.log('=================== SYSTEMD RESTART UNITS ===================');

try {
  console.log('/etc/systemd/system/jivadaya-web-restart.path:');
  console.log(fs.readFileSync('/etc/systemd/system/jivadaya-web-restart.path', 'utf8'));
} catch (e) {
  console.log('Err path:', e.message);
}

try {
  console.log('\n/etc/systemd/system/jivadaya-web-restart.service:');
  console.log(fs.readFileSync('/etc/systemd/system/jivadaya-web-restart.service', 'utf8'));
} catch (e) {
  console.log('Err service:', e.message);
}

try {
  console.log('\n/etc/systemd/system/jivadaya-web.service:');
  console.log(fs.readFileSync('/etc/systemd/system/jivadaya-web.service', 'utf8'));
} catch (e) {
  console.log('Err web service:', e.message);
}

console.log('=============================================================');
