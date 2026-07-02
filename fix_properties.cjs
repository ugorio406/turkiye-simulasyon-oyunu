const fs = require('fs');
let content = fs.readFileSync('src/data/crisisEvents.ts', 'utf-8');

content = content.replace(/"budgetImpact": -20000000000/g, '"budget": -20000000000');
content = content.replace(/"exchangeRateImpact": 1.5/g, '"exchangeRate": 1.5');

const eventBlock = `"id": "ev_political_leverage_A",
        "label": "Mecburen kabul et (Ekonomik taviz ver).",
        "nextEventId": null,
        "effects": {`;

const eventBlockB = `"id": "ev_political_leverage_B",
        "label": "Şantaja boyun eğme, reddet! (Krizi göze al).",
        "nextEventId": null,
        "effects": {`;

content = content.replace(/"id": "ev_political_leverage_A",\s*"label": "Mecburen kabul et \(Ekonomik taviz ver\).",\s*"effects": {/g, eventBlock);
content = content.replace(/"id": "ev_political_leverage_B",\s*"label": "Şantaja boyun eğme, reddet! \(Krizi göze al\).",\s*"effects": {/g, eventBlockB);


fs.writeFileSync('src/data/crisisEvents.ts', content);
console.log('Fixed properties in crisisEvents.ts');
