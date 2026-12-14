const fs = require('fs');
const code = fs.readFileSync('public/trevor-books/trevor-nine.vercel.app/chunk-022tjzda.js', 'utf8');
const idx = code.indexOf('class rU{');
if (idx !== -1) {
  console.log(code.substring(idx + 2400, idx + 5000));
}


