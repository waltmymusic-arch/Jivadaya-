const fs = require('fs');
let html = fs.readFileSync('public/trevor-books/books.html', 'utf8');

const target = `    window.addEventListener('message', function(e) {
        if (!e.data) return;
        if (e.data.type === 'SYNC_TEAR_SCROLL') {
            if (window.paperTearScene && typeof window.paperTearScene.setProgress === 'function') {
                window.paperTearScene.setProgress(e.data.progress);
            }
        }
    });`;

const replacement = `    window.addEventListener('message', function(e) {
        if (!e.data) return;
        if (e.data.type === 'SYNC_TEAR_SCROLL') {
            window._lastTearProgress = e.data.progress;
            if (window.paperTearScene && typeof window.paperTearScene.setProgress === 'function') {
                window.paperTearScene.setProgress(e.data.progress);
            }
        }
    });`;

if (html.includes(target)) {
    html = html.replace(target, replacement);
    fs.writeFileSync('public/trevor-books/books.html', html, 'utf8');
    console.log('Updated SYNC_TEAR_SCROLL listener in books.html');
} else {
    console.log('Target not matched in books.html');
}
