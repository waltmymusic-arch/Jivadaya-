const fs = require('fs');
const html = fs.readFileSync('public/trevor-books/books.html', 'utf8');
const ptIdx = html.indexOf('data-gl-scene="paper-tear"');
console.log('ptIdx:', ptIdx);
console.log(html.slice(ptIdx - 600, ptIdx + 200));
