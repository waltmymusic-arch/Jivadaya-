import fs from 'node:fs';

console.log('=================== CONTAINER PROCESS DETAILS ===================');

try {
  console.log('--- package.json in container ---');
  console.log(fs.readFileSync('/proc/2022675/root/app/package.json', 'utf8'));
} catch (e) {
  console.log('Err package.json:', e.message);
}

try {
  console.log('--- /proc/2022675/status ---');
  const status = fs.readFileSync('/proc/2022675/status', 'utf8');
  console.log(status.split('\n').filter(l => l.startsWith('Name:') || l.startsWith('PPid:') || l.startsWith('Uid:') || l.startsWith('Gid:')).join('\n'));
} catch (e) {
  console.log('Err status:', e.message);
}

console.log('=================================================================');
