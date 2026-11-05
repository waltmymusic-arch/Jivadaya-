import { execSync } from 'node:child_process';

console.log('=================== SYSTEM SERVICES ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log(run('systemctl list-units --type=service --all | grep -iE "jivadaya|traefik|komodo|docker|nginx|web" || true'));

console.log('=======================================================');
