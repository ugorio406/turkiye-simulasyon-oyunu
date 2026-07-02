const fs = require('fs');

let content = fs.readFileSync('src/game/engine.ts', 'utf8');

// The format we wrote was:
// const mult_safeId = getPolicyMult("id");
//   if (mult_safeId > 0) {
//     ...
//   }

content = content.replace(/const (mult_[a-zA-Z0-9_]+) = getPolicyMult\("([^"]+)"\);\s*if \(\1 > 0\) \{([\s\S]*?)\}/g, (match, multName, id, body) => {
  return `{ const ${multName} = getPolicyMult("${id}"); if (${multName} > 0) {${body}} }`;
});

fs.writeFileSync('src/game/engine.ts', content);
