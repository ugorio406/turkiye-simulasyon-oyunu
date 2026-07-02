const fs = require('fs');

let content = fs.readFileSync('src/game/engine.ts', 'utf8');

if (!content.includes('const getPolicyMult')) {
  content = content.replace(
    'const implementedPolicies = prevState.implementedPolicyIds || [];',
    `const implementedPolicies = prevState.implementedPolicyIds || [];\n  const getPolicyMult = (id: string) => {\n    if (!implementedPolicies.includes(id)) return 0;\n    return (prevState.policyFundingLevels?.[id] ?? 100) / 100;\n  };`
  );

  let replaced = 0;
  content = content.replace(/if\s*\(\s*implementedPolicies\.includes\(\s*"([^"]+)"\s*\)\s*\)\s*\{([\s\S]*?)\}/g, (match, id, body) => {
    replaced++;
    const safeId = id.replace(/[^a-zA-Z0-9]/g, '_');
    
    // Multiply every number assigned or added to a delta by mult_...
    let newBody = body.replace(/(delta[A-Z][a-zA-Z]*)\s*([+-]=)\s*([\d\.]+)/g, (m, varName, op, val) => {
      return `${varName} ${op} (${val} * mult_${safeId})`;
    });

    return `const mult_${safeId} = getPolicyMult("${id}");\n  if (mult_${safeId} > 0) {${newBody}}`;
  });

  fs.writeFileSync('src/game/engine.ts', content);
  console.log('Replaced', replaced, 'blocks');
} else {
  console.log('Already replaced');
}
