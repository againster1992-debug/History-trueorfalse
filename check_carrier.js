const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

function extractArray(name) {
  const token = name + '=[';
  const idx = s.indexOf(token);
  if (idx < 0) return null;
  const eq = s.indexOf('=', idx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  return eval('(' + s.slice(eq + 1, end) + ')');
}

const zv = extractArray('zv');
const carrier = zv.find(f => f.id === 'carrier');
console.log('carrier found:', !!carrier);
console.log('carrier bio:', carrier ? carrier.bio : 'N/A');
console.log('includes Historicity:', carrier ? carrier.bio.includes('Historicity') : false);
console.log('includes 论耶稣的历史性:', carrier ? carrier.bio.includes('论耶稣的历史性') : false);
console.log('relatedBookIds:', carrier ? carrier.relatedBookIds : 'N/A');

const morozov = zv.find(f => f.id === 'morozov');
console.log('morozov bio:', morozov ? morozov.bio : 'N/A');
console.log('morozov relatedBookIds:', morozov ? morozov.relatedBookIds : 'N/A');
