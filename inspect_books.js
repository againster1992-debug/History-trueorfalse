const s=require('fs').readFileSync('历史辩辩辩.html','utf8');
const p=s.indexOf('lehner-pyramids');
console.log(s.slice(p-100,p+500));
