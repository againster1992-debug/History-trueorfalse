const s = require('fs').readFileSync('历史辩辩辩.html', 'utf8');
const i = s.indexOf('id:"carrier"');
console.log('index', i);
console.log(s.slice(i, i + 400));
