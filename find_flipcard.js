const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

// Find FlipCard-like patterns
const patterns = [
  'pne[t.id]',
  'figureIds',
  'zv.find',
  'rotateY',
  'perspective-1000'
];

patterns.forEach(p => {
  const idx = s.indexOf(p);
  console.log(p, idx >= 0 ? idx : 'not found');
  if (idx >= 0) {
    const start = Math.max(0, idx - 200);
    const end = Math.min(s.length, idx + 500);
    fs.writeFileSync(`context_${p.replace(/[^a-zA-Z0-9]/g, '_')}.txt`, s.slice(start, end), 'utf8');
  }
});

// Also find all function definitions near the claim card
const matches = s.match(/function\s+[A-Za-z$]+\(\{claim:[a-z]\}\)/g);
console.log('claim-card functions:', matches ? matches.slice(0, 10) : 'none');
