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

const zv = extractArray('zv');
const Hd = extractArray('Hd');
const rne = extractArray('rne');

const carrier = zv.find(f => f.id === 'carrier');
console.log('carrier bio:', carrier.bio);
console.log('carrier relatedBookIds:', carrier.relatedBookIds);

const bauer = zv.find(f => f.id === 'bauer');
console.log('bauer bio:', bauer.bio);

const rprice = zv.find(f => f.id === 'rprice');
console.log('rprice bio:', rprice.bio);

const illig = zv.find(f => f.id === 'illig');
console.log('illig bio:', illig.bio);

const newChronology = Hd.find(x => x.id === 'new-chronology');
console.log('new-chronology sources:', newChronology.sources);

const papyrus = Hd.find(x => x.id === 'papyrus');
console.log('papyrus rebuttal includes 数万片:', papyrus.rebuttal.includes('数万片'));

const audience = rne.find(n => n.id === 'audience');
const nationalism = rne.find(n => n.id === 'nationalism');
const shortVideo = rne.find(n => n.id === 'short-video');
const antiIntel = rne.find(n => n.id === 'anti-intellectualism');
console.log('audience desc:', audience.description);
console.log('nationalism desc:', nationalism.description);
console.log('short-video desc:', shortVideo ? shortVideo.description : 'NOT FOUND');
console.log('anti-intellectualism desc:', antiIntel ? antiIntel.description : 'NOT FOUND');
