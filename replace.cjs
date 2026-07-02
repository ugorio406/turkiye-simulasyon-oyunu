const fs = require('fs');
const content = fs.readFileSync('src/components/ForeignPolicyView.tsx', 'utf-8');

const lines = content.split('\n');
let startIndex = -1;
let endIndex = -1;

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('{activeModalTab === "propose" && (')) {
    startIndex = i;
  }
}
for (let i = startIndex; i < lines.length; i++) {
  if (lines[i] === '              )}' && lines[i-1].includes('</div>')) {
    endIndex = i;
    break;
  }
}

if (startIndex !== -1 && endIndex !== -1) {
  const newLines = [
    '              {activeModalTab === "propose" && (',
    '                <div className="h-[70vh] flex flex-col pt-4">',
    '                  <NegotiationTable ',
    '                    state={state} ',
    '                    setState={setState} ',
    '                    selectedCountry={selectedCountry} ',
    '                    onSuccess={(treatyName, message) => {',
    '                      setProposalResult({ isOpen: true, isAccepted: true, treatyName, message });',
    '                      setActiveModalTab("treaties");',
    '                    }} ',
    '                    onCancel={() => setActiveModalTab("overview")} ',
    '                  />',
    '                </div>',
    '              )}'
  ];
  
  lines.splice(startIndex, endIndex - startIndex + 1, ...newLines);
  fs.writeFileSync('src/components/ForeignPolicyView.tsx', lines.join('\n'));
  console.log('Replaced block successfully.');
} else {
  console.log('Could not find block. startIndex:', startIndex, 'endIndex:', endIndex);
}
