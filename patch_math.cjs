const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

const regex = /const fraction = 0\.0004 \* Math\.pow\(1\.5, val - 4\);/g;
const replacement = `const fraction = 0.0020 * Math.pow(1.5, val - 4);`;
content = content.replace(regex, replacement);

fs.writeFileSync('src/components/ParliamentView.tsx', content);

let partyContent = fs.readFileSync('src/components/PartyView.tsx', 'utf8');
const partyRegex = /let multiplier = 0\.0004 \* Math\.pow\(1\.5, hazineMiktari - 4\);/g;
const partyReplacement = `let multiplier = 0.0020 * Math.pow(1.5, hazineMiktari - 4);`;
partyContent = partyContent.replace(partyRegex, partyReplacement);
fs.writeFileSync('src/components/PartyView.tsx', partyContent);
console.log('math patched');
