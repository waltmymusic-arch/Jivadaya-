import fs from 'fs';

const code = fs.readFileSync('public/_astro/hoisted.CUO_IjfL.js', 'utf8');

let idx = 0;
while ((idx = code.indexOf('window.scrollManager', idx)) !== -1) {
  console.log('Match at', idx, code.substring(idx - 50, idx + 100));
  idx += 20;
}
