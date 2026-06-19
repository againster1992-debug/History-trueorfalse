const fs=require('fs');
const s=fs.readFileSync('历史辩辩辩.html','utf8');
function parse(name,obj=false){
  const token = obj ? 'const '+name+'={' : name+'=[';
  const idx=s.indexOf(token);
  const eq=s.indexOf('=',idx);
  let depth=0,end=-1;
  const open=obj?'{':'[';
  const close=obj?'}':']';
  for(let i=eq+1;i<s.length;i++){
    const ch=s[i];
    if(ch===open) depth++;
    else if(ch===close){ depth--; if(depth===0){end=i+1;break;} }
  }
  return eval('('+s.slice(eq+1,end)+')');
}
const zv=parse('zv');
const mne=parse('_mneMap',true);
const zvIds=new Set(zv.map(f=>f.id));
const missing=[];
Object.entries(mne).forEach(([claim,ids])=>{
  ids.forEach(id=>{ if(!zvIds.has(id)) missing.push({claim,id}); });
});
console.log('missing refs', missing);
console.log('total claims with mne', Object.keys(mne).length);
