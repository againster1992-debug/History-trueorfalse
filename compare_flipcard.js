const fs = require('fs');
const current = fs.readFileSync('历史辩辩辩.html', 'utf8');
const bak = fs.readFileSync('历史辩辩辩.html.bak', 'utf8');

function getFlipChunk(s) {
  const idx = s.indexOf('claim:t');
  if (idx < 0) return null;
  return s.slice(Math.max(0, idx - 200), idx + 400);
}

console.log('=== CURRENT ===');
console.log(getFlipChunk(current));
console.log('\n=== BAK ===');
console.log(getFlipChunk(bak));
