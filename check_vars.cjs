const fs = require('fs');

let content = fs.readFileSync('src/game/engine.ts', 'utf8');

// Find all assignments inside policy blocks that didn't get replaced yet
const regex = /\{ const (mult_[a-zA-Z0-9_]+) = getPolicyMult\("([^"]+)"\); if \(\1 > 0\) \{([\s\S]*?)\}\s*\}/g;
let match;
while ((match = regex.exec(content)) !== null) {
  const body = match[3];
  const assignments = body.match(/[a-zA-Z0-9_]+\s*[+-]=\s*[\d\.]+/g);
  if (assignments) {
    assignments.forEach(a => {
      // if it doesn't have `* mult_` inside it, it's not replaced
      if (!a.includes('* mult_')) {
        console.log(match[2], ':', a);
      }
    });
  }
}
