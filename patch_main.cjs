const fs = require('fs');
let content = fs.readFileSync('src/main.tsx', 'utf8');
content = content.replace("window.addEventListener('error', (e) => {", "window.addEventListener('unhandledrejection', (e) => { document.body.innerHTML = '<div style=\"padding: 20px; color: red; background: black;\">Unhandled Promise: ' + e.reason + '</div>'; });\nwindow.addEventListener('error', (e) => {");
fs.writeFileSync('src/main.tsx', content);
console.log('main patched');
