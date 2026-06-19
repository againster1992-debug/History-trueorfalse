const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

function extractArray(name) {
  const start = s.indexOf('const ' + name + '=[');
  if (start < 0) {
    const alt = s.indexOf(name + '=[');
    if (alt < 0) throw new Error('Not found: ' + name);
    // find start of assignment
  }
  // find the '=' position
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
  return JSON.parse(text);
}

function extractObject(name) {
  const start = s.indexOf('const ' + name + '={');
  let eq = s.indexOf('=', start);
  let depth = 0;
  let end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) { end = i + 1; break; }
    }
  }
  const text = s.slice(eq + 1, end);
  return JSON.parse(text);
}

const data = {};
const arrays = ['Hd','zv','a4','ine','o4','lne','rne','nne'];
arrays.forEach(n => {
  try {
    data[n] = extractArray(n);
    console.log(n, 'length', data[n].length);
  } catch(e) {
    console.error('array', n, e.message);
  }
});
['pne'].forEach(n => {
  try {
    data[n] = extractObject(n);
    console.log(n, 'keys', Object.keys(data[n]).length);
  } catch(e) {
    console.error('object', n, e.message);
  }
});
// ane is object
['ane'].forEach(n => {
  try {
    data[n] = extractObject(n);
    console.log(n, 'keys', Object.keys(data[n]));
  } catch(e) {
    console.error('object', n, e.message);
  }
});

fs.writeFileSync('extracted_data.json', JSON.stringify(data, null, 2), 'utf8');
console.log('written extracted_data.json');
