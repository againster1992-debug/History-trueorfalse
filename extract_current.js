const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

function extractArray(name) {
  const token = 'const ' + name + '=[';
  const idx = s.indexOf(token);
  if (idx < 0) throw new Error('array not found: ' + name);
  const eq = s.indexOf('=', idx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  return eval('(' + s.slice(eq + 1, end) + ')');
}

function extractObject(name) {
  const token = 'const ' + name + '={';
  const idx = s.indexOf(token);
  if (idx < 0) throw new Error('object not found: ' + name);
  const eq = s.indexOf('=', idx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  return eval('(' + s.slice(eq + 1, end) + ')');
}

const data = {};
['Hd','zv','a4','ine','o4','lne','rne','nne'].forEach(n => {
  try {
    data[n] = extractArray(n);
    console.log(n, 'length', data[n].length);
  } catch(e) {
    console.error('array', n, e.message);
  }
});
['pne','mne','ane'].forEach(n => {
  try {
    data[n] = extractObject(n);
    console.log(n, 'keys', Object.keys(data[n]).length);
  } catch(e) {
    console.error('object', n, e.message);
  }
});

fs.writeFileSync('current_data.json', JSON.stringify(data, null, 2), 'utf8');
console.log('written current_data.json');
