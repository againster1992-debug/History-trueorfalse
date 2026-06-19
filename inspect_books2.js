const s=require('fs').readFileSync('历史辩辩辩.html','utf8');
const p=s.indexOf('lehner-pyramids');
console.log('first at',p);
const q=s.indexOf('id:"lehner-pyramids"');
console.log('book id at',q);
if(q>0) console.log(s.slice(q-50,q+300));
