import fs from 'node:fs';
import { execSync } from 'node:child_process';

console.log('=================== TRAEFIK & HOME DIRS ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('/home entries:', fs.readdirSync('/home').join(', '));
console.log('find /etc -name "*traefik*":', run('find /etc -name "*traefik*" 2>/dev/null || true'));
console.log('find /home -maxdepth 3 -name "*traefik*" -o -name "*docker-compose*":', run('find /home -maxdepth 3 \\( -name "*traefik*" -o -name "*docker-compose*" -o -name "compose.yaml" \\) 2>/dev/null || true'));

console.log('===========================================================');
