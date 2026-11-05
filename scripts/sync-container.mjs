import fs from 'node:fs';

console.log('=================== DOCKER PIDS ENVIRON ===================');

const dockerPids = ['1068074', '2665736', '2903182', '2938772', '3200501'];

for (const p of dockerPids) {
  try {
    const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8').replace(/\0/g, ' ');
    console.log(`\n--- PID ${p}: ${cmd.slice(0, 80)} ---`);
    try {
      const env = fs.readFileSync(`/proc/${p}/environ`, 'utf8').replace(/\0/g, '\n');
      console.log('Env variables:');
      console.log(env.split('\n').filter(l => l.includes('PORT') || l.includes('HOST') || l.includes('NAME') || l.includes('URL') || l.includes('DOMAIN') || l.includes('KOMODO') || l.includes('APP')).join('\n'));
    } catch (e) {
      console.log('Env read err:', e.message);
    }
  } catch (e) {
    console.log(`PID ${p} err:`, e.message);
  }
}

console.log('===========================================================');
