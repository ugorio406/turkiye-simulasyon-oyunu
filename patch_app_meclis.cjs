const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace("appliedHazineMiktari: 4,", "appliedHazineMiktari: 4,\n      appliedMeclisUyeSayisi: 600,");

fs.writeFileSync('src/App.tsx', content);
console.log('patched App.tsx');
