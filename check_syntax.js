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
  return s.slice(eq + 1, end);
}

['Hd','zv','rne','a4','pne','ane','ine','lne','nne','o4'].forEach(name => {
  try {
    const text = extractArray(name);
    eval('(' + text + ')');
    console.log(name + ' OK');
  } catch (e) {
    console.log(name + ' ERROR:', e.message);
  }
});

['pne','mne'].forEach(name => {
  try {
    const text = extractObject(name);
    eval('(' + text + ')');
    console.log(name + ' OK');
  } catch (e) {
    console.log(name + ' ERROR:', e.message);
  }
});

// Try to find the const token issue
const mneIdx = s.indexOf('const mne=');
console.log('const mne= index:', mneIdx);
if (mneIdx >= 0) {
  const before = s.slice(Math.max(0, mneIdx - 100), mneIdx);
  console.log('before const mne=:', JSON.stringify(before));
}
