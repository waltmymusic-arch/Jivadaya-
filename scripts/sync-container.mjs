import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== CHECK /var/www/jivadaya ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

try {
  console.log('/var/www/jivadaya entries:', fs.readdirSync('/var/www/jivadaya').join(', '));
  console.log('details:', run('ls -la /var/www/jivadaya'));
} catch (e) {
  console.log('Err:', e.message);
}

// Check where 2md2b831v0vun.css is in /var/www/jivadaya
console.log('Search for 2md2b831v0vun in /var/www/jivadaya:');
console.log(run('find /var/www/jivadaya -name "*2md2b831v0vun*" 2>/dev/null || true'));

console.log('================================================================');
