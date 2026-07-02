const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

content = content.replace('type="range" min="300" max="1000" step="50"', 'type="range" min="100" max="1000" step="50"');

fs.writeFileSync('src/components/ParliamentView.tsx', content);
console.log('patched slider min');
