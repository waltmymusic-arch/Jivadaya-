const fs = require('fs');
const css = fs.readFileSync('public/trevor-books/cdn.prod.website-files.com/69b574b7e8a1b256fc6f5504/css/ob-trevornoah.shared.555863077.min.css', 'utf8');

const idx = css.indexOf('data-start');
if (idx !== -1) {
  console.log('data-start in shared.css:', css.slice(idx, idx + 400));
} else {
  console.log('data-start not in shared.css');
}
