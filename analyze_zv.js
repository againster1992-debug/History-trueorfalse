const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');
const indices = [];
let i = 0;
while ((i = s.indexOf('zv', i)) !== -1) {
  indices.push(i);
  i += 2;
  if (indices.length >= 30) break;
}
const out = indices.map((pos, idx) => {
  return `#${idx} ${pos}:\n` + s.slice(Math.max(0, pos - 80), pos + 300);
}).join('\n---\n');
fs.writeFileSync('zv_occurrences.txt', out, 'utf8');
console.log('count', indices.length);
