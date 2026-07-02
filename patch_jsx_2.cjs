const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

content = content.replace("return <option key={val} value={val}>%${percent} (${(fraction * 10000).toFixed(1).replace(/\\.0$/, '')} / 10000)</option>;", "return <option key={val} value={val}>%{percent} ({(fraction * 10000).toFixed(1).replace(/\\.0$/, '')} / 10000)</option>;");

fs.writeFileSync('src/components/ParliamentView.tsx', content);
console.log('patched');
