const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');
const pattern = 'id:"menzies"';
const idx = s.indexOf(pattern);
console.log('menzies start:', idx);
if (idx >= 0) {
  const end = s.indexOf('},{id:', idx);
  console.log('entry:', s.slice(idx, end + 5));
}

// Check uniqueness of relatedFigureIds:["hexin"] near menzies
const p2 = 'id:"menzies",name:"加文·孟席斯"';
const idx2 = s.indexOf(p2);
console.log('menzies name idx:', idx2);
