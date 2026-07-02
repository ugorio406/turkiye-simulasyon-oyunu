const fs = require('fs');
const content = fs.readFileSync('src/data/crisisEvents.ts', 'utf-8');
const lines = content.split('\n');
console.log(lines.slice(-60).join('\n'));
