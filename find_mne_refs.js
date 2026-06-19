const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

console.log('const mne= count:', (s.match(/const mne=/g) || []).length);
console.log('mne[ count:', (s.match(/mne\[/g) || []).length);
console.log('mne( count:', (s.match(/mne\(/g) || []).length);
console.log('function mne count:', (s.match(/function mne/g) || []).length);

const idx = s.indexOf('const mne=');
console.log('\nconst mne= context:', s.slice(idx - 30, idx + 50));

const fidx = s.indexOf('function mne');
console.log('function mne context:', s.slice(fidx - 50, fidx + 100));

// Find all mne[ usages that are not the declaration
let pos = 0;
const refs = [];
while ((pos = s.indexOf('mne[', pos)) !== -1) {
  refs.push(pos);
  pos++;
}
console.log('mne[ positions:', refs.slice(0, 10));
