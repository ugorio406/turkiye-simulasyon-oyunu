const fs = require('fs');
const content = fs.readFileSync('src/data/crisisEvents.ts', 'utf-8');

const eventCode = `
  "ev_political_leverage": {
    "id": "ev_political_leverage",
    "sender": "Dışişleri Bakanlığı İstihbarat Raporu",
    "subject": "Acil: Siyasi İpotek Talebi",
    "message": "Sayın Cumhurbaşkanım,\n\nGeçmişte imzalanan bir anlaşmada kullandığımız 'Politik Koz' nedeniyle, ilgili devlet bizden koşulsuz bir taviz talep ediyor. İhalelerin kendi şirketlerine verilmesini ve ülkemizdeki faaliyetleri için vergi muafiyeti sağlanmasını istiyorlar. Reddedersek uluslararası krize yol açacaklarını ve istikrarı sarsacaklarını belirttiler.",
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

const newContent = content.replace(/};\s*$/, eventCode);
fs.writeFileSync('src/data/crisisEvents.ts', newContent);
console.log('Appended event to crisisEvents.ts');
