const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

function extractArray(name) {
  const token = name + '=[';
  const idx = s.indexOf(token);
  if (idx < 0) throw new Error('array not found: ' + name);
  const eq = s.indexOf('=', idx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  return s.slice(eq + 1, end);
}

function toJs(value) {
  if (value === null) return 'null';
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) {
    return '[' + value.map(toJs).join(',') + ']';
  }
  if (typeof value === 'object') {
    const entries = Object.keys(value).map(k => {
      const key = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
      return key + ':' + toJs(value[k]);
    });
    return '{' + entries.join(',') + '}';
  }
  return String(value);
}

// Sync from HTML back to raw JSON files (as JS object strings)
['Hd','zv','rne','a4','pne','ane','ine','lne','nne','o4'].forEach(name => {
  try {
    const text = extractArray(name);
    const data = eval('(' + text + ')');
    fs.writeFileSync('raw_' + name + '.json', toJs(data), 'utf8');
    console.log('synced raw_' + name + '.json (' + (Array.isArray(data) ? data.length : Object.keys(data).length) + ' items)');
  } catch (e) {
    console.log('skipped ' + name + ': ' + e.message);
  }
});

// Also sync mne object
const mneToken = 'const _mneMap=';
const mneIdx = s.indexOf(mneToken);
if (mneIdx >= 0) {
  const eq = s.indexOf('=', mneIdx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  const text = s.slice(eq + 1, end);
  const data = eval('(' + text + ')');
  fs.writeFileSync('raw_mne.json', toJs(data), 'utf8');
  console.log('synced raw_mne.json (' + Object.keys(data).length + ' keys)');
}

console.log('done');
