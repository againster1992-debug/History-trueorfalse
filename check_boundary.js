const fs = require('fs');
const current = fs.readFileSync('历史辩辩辩.html', 'utf8');
const bak = fs.readFileSync('历史辩辩辩.html.bak', 'utf8');

const pos = 448690; // acorn error position in script content

// Find script start in current
const m = current.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
const scriptStart = m.index + m[0].indexOf('>') + 1;
const htmlPos = scriptStart + pos;

console.log('current around boundary:', current.slice(htmlPos - 100, htmlPos + 100));
console.log('\nbak around same htmlPos:', bak.slice(htmlPos - 100, htmlPos + 100));

// Also search for const mne= in both
console.log('\ncurrent const mne context:', current.slice(current.indexOf('const mne=') - 50, current.indexOf('const mne=') + 100));
console.log('bak const mne context:', bak.slice(bak.indexOf('const mne=') - 50, bak.indexOf('const mne=') + 100));
