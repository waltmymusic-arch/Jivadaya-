import { execSync } from 'node:child_process';

console.log('=================== ALL BUILD_ID FILES ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('BUILD_ID in jivadaya-web:');
console.log(run('find /home/odoo/jivadaya-web/releases /home/odoo/jivadaya-web/current -name "BUILD_ID" -exec head -v -n 1 {} + 2>/dev/null || true'));

console.log('\nBUILD_ID in sanktify:');
console.log(run('find /home/odoo/sanktify -name "BUILD_ID" -exec head -v -n 1 {} + 2>/dev/null || true'));

console.log('==========================================================');
