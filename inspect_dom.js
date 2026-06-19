const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');
const idx = s.indexOf("if (window.TraeBadgePlugin)");
console.log('idx', idx);
console.log(JSON.stringify(s.slice(Math.max(0, idx - 200), idx + 120)));
