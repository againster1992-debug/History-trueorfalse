const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');
const name = 'Hd';
const start = s.indexOf('const ' + name + '=[');
let eq = s.indexOf('=', start);
let depth = 0;
let end = -1;
for (let i = eq + 1; i < s.length; i++) {
  const ch = s[i];
  if (ch === '[') depth++;
  else if (ch === ']') {
    depth--;
    if (depth === 0) { end = i + 1; break; }
  }
}
const text = s.slice(eq + 1, end);
fs.writeFileSync('hd_extracted_raw.json', text, 'utf8');
console.log('start', eq, 'end', end, 'length', text.length);
console.log(text.slice(0, 200));
console.log('...');
console.log(text.slice(-200));
