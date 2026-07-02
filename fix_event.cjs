const fs = require('fs');
let content = fs.readFileSync('src/data/crisisEvents.ts', 'utf-8');

// The event I added starts with "  "ev_political_leverage": {"
// I will find that index and truncate the string, then re-append it properly.

const index = content.indexOf('  "ev_political_leverage": {');
if (index !== -1) {
  content = content.substring(0, index).trim();
}

// Ensure the content ends with '}' instead of '}' followed by stuff if any
if (content.endsWith('}')) {
   // good
}

const eventCode = `,
  "ev_political_leverage": {
    "id": "ev_political_leverage",
    "sender": "Dışişleri Bakanlığı İstihbarat Raporu",
    "subject": "Acil: Siyasi İpotek Talebi",
    "message": "Sayın Cumhurbaşkanım,\\n\\nGeçmişte imzalanan bir anlaşmada kullandığımız 'Politik Koz' nedeniyle, ilgili devlet bizden koşulsuz bir taviz talep ediyor. İhalelerin kendi şirketlerine verilmesini ve ülkemizdeki faaliyetleri için vergi muafiyeti sağlanmasını istiyorlar. Reddedersek uluslararası krize yol açacaklarını ve istikrarı sarsacaklarını belirttiler.",
    "choices": [
      {
        "id": "ev_political_leverage_A",
        "label": "Mecburen kabul et (Ekonomik taviz ver).",
        "effects": {
          "publicSupport": -3,
          "gdpGrowth": -0.5,
          "inflation": 2.0,
          "budgetImpact": -20000000000,
          "news": [
            {
              "title": "Tavizler Sürüyor",
              "message": "Hükümet, dış baskılara boyun eğerek ağır ekonomik tavizler verdi.",
              "type": "error"
            }
          ]
        }
      },
      {
        "id": "ev_political_leverage_B",
        "label": "Şantaja boyun eğme, reddet! (Krizi göze al).",
        "effects": {
          "publicSupport": 2,
          "stability": -10,
          "exchangeRateImpact": 1.5,
          "inflation": 3.0,
          "news": [
            {
              "title": "Diplomatik Kriz",
              "message": "Taleplerin reddedilmesi üzerine uluslararası arenada Türkiye'ye yönelik yaptırım rüzgarları esiyor.",
              "type": "warning"
            }
          ]
        }
      }
    ]
  }
};
`;

const newContent = content + eventCode;
fs.writeFileSync('src/data/crisisEvents.ts', newContent);
console.log('Fixed event in crisisEvents.ts');
