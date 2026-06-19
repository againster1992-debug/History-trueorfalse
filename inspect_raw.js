function parse(path){ return eval('(' + require('fs').readFileSync(path,'utf8') + ')'); }
const zv = parse('./raw_zv.json');
const hd = parse('./raw_Hd.json');
['morozov','carrier','fomenko','heinsohn','illig','atwill','bernal','bauer','hardouin','nosovsky','velikovsky','vondaniken','sitchin','hancock'].forEach(id=>{
  const f=zv.find(x=>x.id===id);
  if(f) console.log(id, JSON.stringify(f.bio), f.relatedBookIds);
});
console.log('Hd count', hd.length);
