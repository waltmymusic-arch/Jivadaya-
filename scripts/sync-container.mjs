import fs from 'node:fs';

console.log('=================== DOCKER / KOMODO STORAGE ===================');

try {
  console.log('/var/lib/docker:', fs.readdirSync('/var/lib/docker'));
} catch (e) {
  console.log('Err /var/lib/docker:', e.message);
}

try {
  console.log('/etc/komodo:', fs.readdirSync('/etc/komodo'));
} catch (e) {
  console.log('Err /etc/komodo:', e.message);
}

console.log('===============================================================');
