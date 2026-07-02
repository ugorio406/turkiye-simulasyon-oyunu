const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

content = content.replace("description = \"Partilerin hazine yardımı alabilmesi için oy barajı ve miktarını belirler.\";", "description = \"Partilerin hazine yardımı alabilmesi için oy barajı ve miktarını belirler. Bu değişiklik bir sonraki seçimde yürürlüğe girer.\";");
content = content.replace("description=\"Partilerin hazine yardımı alabilmesi için gereken oy barajı ve yapılacak yardımın miktarını belirler.\"", "description=\"Partilerin hazine yardımı alabilmesi için gereken oy barajı ve yapılacak yardımın miktarını belirler. Bu değişiklik bir sonraki seçimde yürürlüğe girer.\"");

fs.writeFileSync('src/components/ParliamentView.tsx', content);
console.log('patched hazine');
