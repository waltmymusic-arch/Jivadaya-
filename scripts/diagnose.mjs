import fs from 'node:fs';

console.log('=================== TEST WRITE TO .next & public ===================');

try {
  const p1 = '/proc/2022675/root/app/.next/write_test.txt';
  fs.writeFileSync(p1, 'test-next');
  console.log('SUCCESS: Wrote to container .next!');
  fs.unlinkSync(p1);
} catch (e) {
  console.log('FAILED to write to .next:', e.message);
}

try {
  const p2 = '/proc/2022675/root/app/public/write_test.txt';
  fs.writeFileSync(p2, 'test-public');
  console.log('SUCCESS: Wrote to container public!');
  fs.unlinkSync(p2);
} catch (e) {
  console.log('FAILED to write to public:', e.message);
}

console.log('====================================================================');
