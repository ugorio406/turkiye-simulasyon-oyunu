const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

const regex = /<option value=\{1\}>10 Binde 5 \(‰0\.5\)<\/option>\s*<option value=\{2\}>10 Binde 10 \(‰1\)<\/option>\s*<option value=\{3\}>10 Binde 15 \(‰1\.5\)<\/option>\s*<option value=\{4\}>5 Binde 2 \(‰2\)<\/option>\s*<option value=\{5\}>10 Binde 25 \(‰2\.5\)<\/option>\s*<option value=\{6\}>10 Binde 30 \(‰3\)<\/option>\s*<option value=\{7\}>10 Binde 35 \(‰3\.5\)<\/option>/g;

const replacement = `{[1,2,3,4,5,6,7].map(val => {
              const permille = 2 * Math.pow(1.5, val - 4);
              const formatted = permille.toFixed(2).replace(/\\.00$/, '');
              return <option key={val} value={val}>Binde \${formatted} (‰\${formatted})</option>;
            })}`;

content = content.replace(regex, replacement);
fs.writeFileSync('src/components/ParliamentView.tsx', content);
console.log('options patched');
