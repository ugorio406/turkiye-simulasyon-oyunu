const fs = require('fs');
let content = fs.readFileSync('src/components/Layout.tsx', 'utf8');

content = content.replace("appliedHazineMiktari: prev.politicalLaws?.partiHazineYardimiMiktari ?? 4,", "appliedHazineMiktari: prev.politicalLaws?.partiHazineYardimiMiktari ?? 4,\n            appliedMeclisUyeSayisi: prev.politicalLaws?.meclisUyeSayisi ?? 600,");

fs.writeFileSync('src/components/Layout.tsx', content);
console.log('patched Layout.tsx');
