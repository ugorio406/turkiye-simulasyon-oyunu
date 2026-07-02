const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

content = content.replace("getMiktarText(laws.partiHazineYardimiMiktari)", "getMiktarText(laws.partiHazineYardimiMiktari || 4)");

fs.writeFileSync('src/components/ParliamentView.tsx', content);
console.log('patched miktar default');
