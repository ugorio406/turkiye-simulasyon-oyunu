const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

const regex = /const getMiktarText = \(val: number\) => \{\s*switch \(val\) \{\s*case 1: return "10 Binde 5 \(‰0.5\)";\s*case 2: return "10 Binde 10 \(‰1\)";\s*case 3: return "10 Binde 15 \(‰1.5\)";\s*case 4: return "5 Binde 2 \(‰2\)";\s*case 5: return "10 Binde 25 \(‰2.5\)";\s*case 6: return "10 Binde 30 \(‰3\)";\s*case 7: return "10 Binde 35 \(‰3.5\)";\s*default: return `\$\{val\}`;\s*\}\s*\};/g;

const replacement = `const getMiktarText = (val: number) => {
        const permille = 2 * Math.pow(1.5, val - 4);
        const formatted = permille.toFixed(2).replace(/\\.00$/, '');
        return \`Binde \${formatted} (‰\${formatted})\`;
      };`;

content = content.replace(regex, replacement);
fs.writeFileSync('src/components/ParliamentView.tsx', content);
console.log('patched');
