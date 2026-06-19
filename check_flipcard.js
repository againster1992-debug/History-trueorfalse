const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

// Find the FlipCard-like function by looking for claim:t and useState
const idx = s.indexOf('claim:t');
if (idx < 0) {
  console.log('claim:t not found');
  process.exit(1);
}

// Extract a chunk around it
const start = Math.max(0, idx - 200);
const end = Math.min(s.length, idx + 1200);
const chunk = s.slice(start, end);
console.log(chunk);
console.log('\n--- checks ---');
console.log('has l=[]:', chunk.includes('l=[]'));
console.log('has l=(mne:', chunk.includes('l=(mne'));
console.log('has i=(pne:', chunk.includes('i=(pne'));
console.log('has mne[t.id]:', chunk.includes('mne[t.id]'));
