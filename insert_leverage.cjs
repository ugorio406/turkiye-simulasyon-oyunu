const fs = require('fs');
const content = fs.readFileSync('src/components/Layout.tsx', 'utf-8');

const lines = content.split('\n');
let insertIndex = -1;

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('if (shouldTriggerTuik) {')) {
    insertIndex = i;
    break;
  }
}

if (insertIndex !== -1) {
  const codeToInsert = `
      // Political Leverage check
      let updatedTreaties = [...(prev.treaties || [])];
      let hasTriggeredLeverage = false;
      updatedTreaties = updatedTreaties.map(t => {
        if (!hasTriggeredLeverage && t.usedPoliticalLeverage && Math.random() < 0.2) {
           hasTriggeredLeverage = true;
           activeEventIds.push("ev_political_leverage");
           extraNotifications.push({
             id: Math.random().toString(),
             title: "Acil Durum: Siyasi İpotek Talebi",
             message: "Daha önce siyasi ipotek (Politik Koz) vererek imzalattığınız bir anlaşmanın bedeli isteniyor. Acilen Gelen Kutusunu kontrol edin.",
             type: "error"
           });
           return { ...t, usedPoliticalLeverage: false };
        }
        return t;
      });
  `;
  
  lines.splice(insertIndex, 0, codeToInsert);
  // Also we need to replace "prev.treaties" assignment in setState to use updatedTreaties
  
  // Find where it sets treaties in setState
  let returnIndex = -1;
  for (let i = insertIndex; i < lines.length; i++) {
    if (lines[i].includes('return {') && lines[i+1].includes('...prev,')) {
      returnIndex = i;
      break;
    }
  }
  
  if (returnIndex !== -1) {
     lines.splice(returnIndex + 2, 0, '        treaties: updatedTreaties,');
  }

  fs.writeFileSync('src/components/Layout.tsx', lines.join('\n'));
  console.log('Inserted political leverage trigger successfully.');
} else {
  console.log('Could not find insert index.');
}
