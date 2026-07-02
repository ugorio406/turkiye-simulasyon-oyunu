const fs = require('fs');

let content = fs.readFileSync('src/game/engine.ts', 'utf8');

content = content.replace(/\{ const (mult_[a-zA-Z0-9_]+) = getPolicyMult\("([^"]+)"\); if \(\1 > 0\) \{([\s\S]*?)\}\s*\}/g, (match, multName, id, body) => {
  let newBody = body.replace(/(newReserves)\s*([+-]=)\s*([\d\.]+)/g, (m, varName, op, val) => {
    return `${varName} ${op} (${val} * ${multName})`;
  });

  return `{ const ${multName} = getPolicyMult("${id}"); if (${multName} > 0) {${newBody}} }`;
});

fs.writeFileSync('src/game/engine.ts', content);
