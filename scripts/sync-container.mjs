import { execSync } from 'node:child_process';

console.log('=================== NGINX -T DUMP ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 5000 }).trim();
  } catch (e) {
    return `[ERR: ${e.message}]\n${e.stdout || ''}\n${e.stderr || ''}`;
  }
}

console.log('nginx -T for test.jivadaya.org:');
const dump = run('nginx -T 2>&1');
const lines = dump.split('\n');
let capturing = false;
let captured = [];

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('test.jivadaya.org')) {
    const start = Math.max(0, i - 10);
    const end = Math.min(lines.length, i + 35);
    captured.push(`\n--- MATCH AT LINE ${i} ---\n` + lines.slice(start, end).join('\n'));
    i += 30;
  }
}

console.log(captured.join('\n\n'));

console.log('=====================================================');
