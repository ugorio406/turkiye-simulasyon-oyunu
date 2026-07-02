import * as fs from 'fs';

const content = fs.readFileSync('src/utils/taxesUtils.ts', 'utf8');

const match = content.match(/export const ministrySubCategories:[^=]+=\s*(\{[\s\S]*?\n\});\n\nexport function calculateMinistryBudgets/m);

if (match) {
  let subCatsText = match[1];
  
  // Create a CommonJS wrapper to eval it safely
  const code = `module.exports = ${subCatsText};`;
  fs.writeFileSync('temp_subcats.js', code);
  
  const subCats = require('./temp_subcats.js');
  
  for (const deptId in subCats) {
    const dept = subCats[deptId];
    let totalShare = 0;
    for (const key in dept) {
      totalShare += dept[key].share;
    }
    
    // Scale existing shares to sum up to 0.9
    for (const key in dept) {
      dept[key].share = (dept[key].share / totalShare) * 0.9;
      dept[key].share = Math.round(dept[key].share * 1000) / 1000;
    }
    
    // Add projeler
    dept.projeler = {
      name: "Projeler ve Yatırımlar",
      share: 0.1,
      defaultMultiplier: 100
    };
  }
  
  // Format the object back to code
  const util = require('util');
  const newSubCatsText = util.inspect(subCats, { depth: null, compact: false })
     .replace(/'/g, '"')
     .replace(/(\w+):/g, '$1:');
  
  const newContent = content.substring(0, match.index) + 
                     "export const ministrySubCategories: Record<\n  string,\n  Record<\n    string,\n    {\n      name: string;\n      share: number;\n      defaultMultiplier: number;\n      readonly?: boolean;\n    }\n  >\n> = " + newSubCatsText + ";\n\nexport function calculateMinistryBudgets" +
                     content.substring(match.index + match[0].length);
                     
  fs.writeFileSync('src/utils/taxesUtils.ts', newContent);
  console.log("Updated ministrySubCategories");
} else {
  console.log("Could not find ministrySubCategories");
}
