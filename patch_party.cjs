const fs = require('fs');
let content = fs.readFileSync('src/components/PartyView.tsx', 'utf8');

const regex = /let multiplier = 0\.0020;\s*if \(hazineMiktari === 1\) multiplier = 0\.0005;\s*else if \(hazineMiktari === 2\) multiplier = 0\.0010;\s*else if \(hazineMiktari === 3\) multiplier = 0\.0015;\s*else if \(hazineMiktari === 4\) multiplier = 0\.0020;\s*else if \(hazineMiktari === 5\) multiplier = 0\.0025;\s*else if \(hazineMiktari === 6\) multiplier = 0\.0030;\s*else if \(hazineMiktari === 7\) multiplier = 0\.0035;/;

const replacement = `let multiplier = 0.0004 * Math.pow(1.5, hazineMiktari - 4);`;

content = content.replace(regex, replacement);
fs.writeFileSync('src/components/PartyView.tsx', content);
console.log('party view patched');
