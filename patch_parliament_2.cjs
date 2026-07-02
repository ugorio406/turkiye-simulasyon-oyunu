const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

const regex1 = /const getMiktarText = \(val: number\) => \{\s*const permille = 2 \* Math\.pow\(1\.5, val - 4\);\s*const formatted = permille\.toFixed\(2\)\.replace\(\/\\\.00\$\/, ''\);\s*return `Binde \$\{formatted\} \(‰\$\{formatted\}\)`;\s*\};/g;

const replacement1 = `const getMiktarText = (val: number) => {
        const fraction = 0.0004 * Math.pow(1.5, val - 4);
        const percent = (fraction * 100).toFixed(3).replace(/0+$/, '').replace(/\\.$/, '');
        return \`%\${percent} (\${(fraction * 10000).toFixed(1).replace(/\\.0$/, '')} / 10000)\`;
      };`;

content = content.replace(regex1, replacement1);

const regex2 = /\{\[1,2,3,4,5,6,7\]\.map\(val => \{\s*const permille = 2 \* Math\.pow\(1\.5, val - 4\);\s*const formatted = permille\.toFixed\(2\)\.replace\(\/\\\.00\$\/, ''\);\s*return <option key=\{val\} value=\{val\}>Binde \$\{formatted\} \(‰\$\{formatted\}\)<\/option>;\s*\}\)\}/g;

const replacement2 = `{[1,2,3,4,5,6,7].map(val => {
              const fraction = 0.0004 * Math.pow(1.5, val - 4);
              const percent = (fraction * 100).toFixed(3).replace(/0+$/, '').replace(/\\.$/, '');
              return <option key={val} value={val}>%\${percent} (\${(fraction * 10000).toFixed(1).replace(/\\.0$/, '')} / 10000)</option>;
            })}`;

content = content.replace(regex2, replacement2);

fs.writeFileSync('src/components/ParliamentView.tsx', content);
console.log('parliament patched 2');
