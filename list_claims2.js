const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

function extractArray(name) {
  const token = name + '=[';
  const idx = s.indexOf(token);
  const eq = s.indexOf('=', idx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  return eval('(' + s.slice(eq + 1, end) + ')');
}

const Hd = extractArray('Hd');
const lines = Hd.map((x, i) => `${i + 1}. ${x.id} | ${x.title} | ${x.category}`);
fs.writeFileSync('claims_list.txt', lines.join('\n'), 'utf8');
console.log('written to claims_list.txt');
