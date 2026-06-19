const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

const positions = {
  Hd: 327974,
  zv: 354138,
  rne: 379246,
  nne: 386824,
  a4: 393063,
  ine: 395615,
  o4: 397586,
  lne: 421644,
  pne: 438430,
};

function extractAt(name, pos, isObject = false) {
  const open = isObject ? '{' : '[';
  const close = isObject ? '}' : ']';
  const idx = s.indexOf(name + '=' + open, pos - 10);
  if (idx < 0) throw new Error('start not found: ' + name);
  const eq = s.indexOf('=', idx);
  let depth = 0;
  let end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === open) depth++;
    else if (ch === close) {
      depth--;
      if (depth === 0) { end = i + 1; break; }
    }
  }
  const text = s.slice(eq + 1, end);
  fs.writeFileSync('raw_' + name + '.json', text, 'utf8');
  return JSON.parse(text);
}

const data = {};
['Hd','zv','rne','nne','a4','ine','o4','lne'].forEach(n => {
  try { data[n] = extractAt(n, positions[n]); console.log(n, 'len', data[n].length); }
  catch(e) { console.error('array', n, e.message); }
});
['pne'].forEach(n => {
  try { data[n] = extractAt(n, positions[n], true); console.log(n, 'keys', Object.keys(data[n]).length); }
  catch(e) { console.error('object', n, e.message); }
});
// ane object after ine array
{
  const name = 'ane';
  try {
    const idx = s.indexOf('const ' + name + '={', positions.ine);
    const eq = s.indexOf('=', idx);
    let depth = 0, end = -1;
    for (let i = eq + 1; i < s.length; i++) {
      const ch = s[i];
      if (ch === '{') depth++;
      else if (ch === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
    }
    const text = s.slice(eq + 1, end);
    fs.writeFileSync('raw_' + name + '.json', text, 'utf8');
    data[name] = JSON.parse(text);
    console.log(name, 'keys', Object.keys(data[name]));
  } catch(e) { console.error('object ane', e.message); }
}

fs.writeFileSync('extracted_data.json', JSON.stringify(data, null, 2), 'utf8');
console.log('done');
