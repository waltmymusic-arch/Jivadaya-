import { execSync } from 'node:child_process';

console.log('=================== SCAN FOR 2md2b831v0vun ===================');

function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', timeout: 2000 }).trim();
  } catch (e) {
    return '';
  }
}

const ips = [
  '172.18.0.9', '172.18.0.2', '172.18.0.13', '172.18.0.8', '172.18.0.6',
  '172.18.3.2', '10.107.229.100', '172.18.0.11', '172.18.5.2', '172.18.0.12',
  '172.18.0.10', '172.18.4.4', '172.18.4.3', '172.17.0.2', '172.17.0.3', '172.17.0.4'
];

const ports = [3000, 3001, 3002, 80, 8080, 8000, 5000, 8099];

for (const ip of ips) {
  for (const port of ports) {
    const res = run(`curl -s -m 1 -H "Host: test.jivadaya.org" http://${ip}:${port}/`);
    if (res.includes('2md2b831v0vun') || res.includes('Loading Sacred Wisdom')) {
      console.log(`\n🎯 TARGET FOUND! http://${ip}:${port}/ serves test.jivadaya.org!`);
      console.log('Sample:', res.slice(0, 200));
    }
  }
}

console.log('==============================================================');
