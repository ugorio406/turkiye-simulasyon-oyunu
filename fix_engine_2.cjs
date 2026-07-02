const fs = require('fs');

let content = fs.readFileSync('src/game/engine.ts', 'utf8');

let replaced = 0;
// We need to replace `monthlyTradeBalance += 0.5;` with `monthlyTradeBalance += (0.5 * mult_safeId);`
// Only inside the policy blocks.
content = content.replace(/\{ const (mult_[a-zA-Z0-9_]+) = getPolicyMult\("([^"]+)"\); if \(\1 > 0\) \{([\s\S]*?)\}\s*\}/g, (match, multName, id, body) => {
  let newBody = body.replace(/(monthlyTradeBalance)\s*([+-]=)\s*([\d\.]+)/g, (m, varName, op, val) => {
    replaced++;
    return `${varName} ${op} (${val} * ${multName})`;
  });

  return `{ const ${multName} = getPolicyMult("${id}"); if (${multName} > 0) {${newBody}} }`;
});

fs.writeFileSync('src/game/engine.ts', content);
console.log('Replaced', replaced, 'blocks');
