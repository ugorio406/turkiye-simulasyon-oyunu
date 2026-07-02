const fs = require('fs');
let content = fs.readFileSync('src/components/ParliamentView.tsx', 'utf8');

content = content.replace("const totalSeats = state.politicalLaws?.meclisUyeSayisi || 600;", "const totalSeats = state.lastElectionResults?.appliedMeclisUyeSayisi || 600;");

fs.writeFileSync('src/components/ParliamentView.tsx', content);
console.log('patched totalSeats in ParliamentView');
