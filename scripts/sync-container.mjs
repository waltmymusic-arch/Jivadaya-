import { execSync } from 'node:child_process';

console.log('=================== SEARCH /var AND /opt AND /srv ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]`;
  }
}

console.log('Search for 2md2b831v0vun:');
console.log(run('find /var /opt /srv /tmp -name "*2md2b831v0vun*" 2>/dev/null || true'));

console.log('Search for BUILD_ID with XewEB:');
console.log(run('find /var /opt /srv /tmp -name "BUILD_ID" -exec grep -l "XewEB" {} + 2>/dev/null || true'));

console.log('Search for any next.config in /var /opt /srv:');
console.log(run('find /var /opt /srv -name "next.config.*" 2>/dev/null || true'));

console.log('======================================================================');
