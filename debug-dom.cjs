const fs = require('fs');
const html = fs.readFileSync('public/trevor-books/books.html', 'utf8');

const mIdx = html.indexOf('class="main_wrap"');
const ptIdx = html.indexOf('data-gl-scene="paper-tear"');

console.log('From main_wrap to paper-tear:');
const between = html.slice(mIdx, ptIdx);
// find all tags in between
const tags = [...between.matchAll(/<([a-z0-9]+)[^>]*class="([^"]+)"[^>]*>/gi)];
tags.forEach(t => console.log(t[1], t[2]));
