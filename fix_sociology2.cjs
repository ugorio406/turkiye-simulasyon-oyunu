const fs = require('fs');

let content = fs.readFileSync('src/game/sociologyEngine.ts', 'utf8');

const getMultFn = `const getPolicyMult = (id: string) => {
    if (!implementedPolicies.includes(id)) return 0;
    return (prevState.policyFundingLevels?.[id] ?? 100) / 100;
  };`;

content = content.replace('const implementedPolicies = prevState.implementedPolicyIds || [];', `const implementedPolicies = prevState.implementedPolicyIds || [];\n  ${getMultFn}`);

// Replace `if (implementedPolicies.includes("...") || implementedPolicies.includes("...")) { ... }`
// There are only three blocks:
// 1) "yor-29" or "or-3"
// 2) "yor-4" or "emn-yeni-sol-5"
// 3) "emn-yeni-sag-1" or "po-6"

content = content.replace(/if\s*\(implementedPolicies\.includes\("([^"]+)"\)\s*\|\|\s*implementedPolicies\.includes\("([^"]+)"\)\)\s*\{([\s\S]*?)\}/g, (match, id1, id2, body) => {
  let newBody = body.replace(/(pol\.[A-Za-z]+)\s*([+-]=)\s*([\d\.]+)/g, (m, varName, op, val) => {
    return `${varName} ${op} (${val} * Math.max(getPolicyMult("${id1}"), getPolicyMult("${id2}")))`;
  });
  return `if (getPolicyMult("${id1}") > 0 || getPolicyMult("${id2}") > 0) {${newBody}}`;
});

fs.writeFileSync('src/game/sociologyEngine.ts', content);
