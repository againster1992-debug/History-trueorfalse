const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');
const targets = ['hexin', 'fomenko', 'huangheqing', 'menzies', 'donnelly', 'const lne='];
targets.forEach(t => {
  const idx = s.indexOf(t);
  console.log(t, idx >= 0 ? 'found at ' + idx : 'NOT FOUND');
  if (idx >= 0) {
    console.log('context:', JSON.stringify(s.slice(Math.max(0, idx - 50), idx + 100)));
  }
});
