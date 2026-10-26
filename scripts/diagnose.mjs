import fs from 'node:fs';

console.log('=================== READ POST-RECEIVE HOOK ===================');

try {
  console.log(fs.readFileSync('/home/odoo/repos/jivadaya-web.git/hooks/post-receive', 'utf8'));
} catch (e) {
  console.log('Err post-receive:', e.message);
}

console.log('==============================================================');
