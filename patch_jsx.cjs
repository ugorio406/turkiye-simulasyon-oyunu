const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

const regex = /return <option key=\{val\} value=\{val\}>%\$\{percent\} \(\$\{\(fraction \* 10000\)\.toFixed\(1\)\.replace\(\/\\\\\.0\$\/, ''\)\} \/ 10000\)<\/option>;/g;
const replacement = `return <option key={val} value={val}>%{percent} ({(fraction * 10000).toFixed(1).replace(/\\.0$/, '')} / 10000)</option>;`;

content = content.replace(regex, replacement);
fs.writeFileSync('src/components/ParliamentView.tsx', content);
console.log('patched jsx');
