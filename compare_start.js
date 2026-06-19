const fs = require('fs');
const current = fs.readFileSync('历史辩辩辩.html', 'utf8');
const bak = fs.readFileSync('历史辩辩辩.html.bak', 'utf8');

function getFirstScriptStart(s) {
  const m = s.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
  return m[1].slice(0, 500);
}

const c = getFirstScriptStart(current);
const b = getFirstScriptStart(bak);
console.log('current first 500:', c);
console.log('\nbak first 500:', b);
console.log('\nare equal:', c === b);
