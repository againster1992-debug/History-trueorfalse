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

function extractObject(name) {
  const token = 'const ' + name + '={';
  const idx = s.indexOf(token);
  if (idx < 0) return null;
  const eq = s.indexOf('=', idx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  return eval('(' + s.slice(eq + 1, end) + ')');
}

const Hd = extractArray('Hd');
const zv = extractArray('zv');
const a4 = extractArray('a4');
const pne = extractObject('pne');
const mne = extractObject('_mneMap');

console.log('Hd length:', Hd.length);
console.log('zv length:', zv.length);
console.log('a4 length:', a4.length);
console.log('pne keys:', Object.keys(pne).length);
console.log('mne keys:', Object.keys(mne).length);

console.log('a4 first 3:', a4.slice(0,3).map(x=>x.title));
console.log('mne sample:', Object.entries(mne).slice(0,3));

const morozov = zv.find(f => f.id === 'morozov');
const carrier = zv.find(f => f.id === 'carrier');
console.log('morozov bio includes 基督:', morozov.bio.includes('基督'));
console.log('carrier bio includes Historicity:', carrier.bio.includes('Historicity'));

const papyrus = Hd.find(x => x.id === 'papyrus');
console.log('papyrus rebuttal includes 数万片:', papyrus.rebuttal.includes('数万片'));

console.log('FlipCard l=[] (no mainstream figures):', s.includes('l=[]'));
console.log('fetchHotspots present:', s.includes('fetchHotspots'));
console.log('HTML size KB:', Math.round(s.length/1024));
