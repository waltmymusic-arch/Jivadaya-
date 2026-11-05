import { execSync } from 'node:child_process';

console.log('=================== SITES AND CONF.D ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('sites-enabled:', run('ls -la /etc/nginx/sites-enabled/'));
console.log('conf.d:', run('ls -la /etc/nginx/conf.d/'));

console.log('========================================================');
