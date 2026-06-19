const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');
let i = 0;
const arr = [];
while ((i = s.indexOf('代表人物', i)) !== -1) {
  arr.push(i);
  i += 4;
  if (arr.length >= 20) break;
}
const out = arr.map((pos, idx) => {
  return '#' + idx + ' ' + pos + ':\n' + s.slice(Math.max(0, pos - 200), pos + 400);
}).join('\n---\n');
fs.writeFileSync('rep_occurrences.txt', out, 'utf8');
console.log(arr.length);
