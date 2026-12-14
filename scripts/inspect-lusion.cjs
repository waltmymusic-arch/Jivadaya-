const fs = require('fs');
const js = fs.readFileSync('public/_astro/hoisted.CUO_IjfL.js', 'utf8');

const wheelMatches = [];
let idx = 0;
while ((idx = js.indexOf('"wheel"', idx)) !== -1) {
  wheelMatches.push(js.slice(Math.max(0, idx - 50), Math.min(js.length, idx + 100)));
  idx += 7;
}
console.log('Wheel matches count:', wheelMatches.length);
console.log(wheelMatches.slice(0, 5));

