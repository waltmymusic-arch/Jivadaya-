const fs = require('fs');
const html = fs.readFileSync('c:/WEBSITES TEMPLATES/www.trevornoah.com/www.trevornoah.com/index.html', 'utf8');

const canvasPos = html.indexOf('webgl_wrap');
if (canvasPos !== -1) {
  console.log('--- CANVAS WRAP ---');
  console.log(html.substring(canvasPos - 30, canvasPos + 250));
}

const booksPos = html.indexOf('books_wrap');
if (booksPos !== -1) {
  const secStart = html.lastIndexOf('<section', booksPos);
  const secEnd = html.indexOf('</section>', booksPos) + 10;
  console.log('--- BOOKS SECTION ---');
  console.log(html.substring(secStart, secEnd));
}

const endBody = html.lastIndexOf('</body>');
console.log('--- SCRIPTS BEFORE END BODY ---');
console.log(html.substring(endBody - 1500, endBody));

