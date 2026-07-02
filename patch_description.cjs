const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

content = content.replace("description = \"TBMM'de görev yapacak toplam milletvekili sayısını belirler.\";", "description = \"TBMM'de görev yapacak toplam milletvekili sayısını belirler. Bu değişiklik bir sonraki seçimde yürürlüğe girer.\";");

fs.writeFileSync('src/components/ParliamentView.tsx', content);
console.log('patched description');
