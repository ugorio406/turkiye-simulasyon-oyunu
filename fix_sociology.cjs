const fs = require('fs');

let content = fs.readFileSync('src/game/sociologyEngine.ts', 'utf8');

// We need to inject `const fundingMult = (prevState.policyFundingLevels?.[policyId] ?? 100) / 100;`
// and then replace numeric constants inside the for loops that iterate over `prevState.implementedPolicyIds`.
// Since these are specific `delta... += ...` assignments, we can do it via a quick node script.

content = content.replace(/for \(const policyId of prevState\.implementedPolicyIds\) \{/g, `for (const policyId of prevState.implementedPolicyIds) {
    const fundingMult = (prevState.policyFundingLevels?.[policyId] ?? 100) / 100;`);

// Replace delta += numeric
let replaced = 0;
// We can use a regex to find all assignments `delta[A-Za-z]+ [+-]= [\d\.]+;` and multiply by fundingMult, 
// BUT we have to be careful not to multiply things outside the loop.
// Let's replace the whole body of the loops.
let inLoop = false;
let braceCount = 0;
let newContent = "";
const lines = content.split('\n');

for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  if (line.includes('for (const policyId of prevState.implementedPolicyIds) {')) {
    inLoop = true;
    braceCount = 0;
  }
  
  if (inLoop) {
    if (line.includes('{')) braceCount += (line.match(/\{/g) || []).length;
    if (line.includes('}')) braceCount -= (line.match(/\}/g) || []).length;
    
    // Only apply multiplier to += or -= of numbers inside the loop
    line = line.replace(/(delta[A-Za-z0-9_]+)\s*([+-]=)\s*([\d\.]+)/g, (match, varName, op, val) => {
      replaced++;
      return `${varName} ${op} (${val} * fundingMult)`;
    });
    
    if (braceCount === 0) {
      inLoop = false;
    }
  }
  
  newContent += line + '\n';
}

// Let's also do `const implementedPolicies = prevState.implementedPolicyIds || [];` around line 539
// But the same regex as `engine.ts` might work there.
// We can just use the same `getPolicyMult` approach.

fs.writeFileSync('src/game/sociologyEngine.ts', newContent);
console.log('Replaced', replaced, 'lines in loops');
