const fs = require('fs');

const htmlPath = '历史辩辩辩.html';
const backupPath = '历史辩辩辩.html.bak3';
let s = fs.readFileSync(htmlPath, 'utf8');
fs.writeFileSync(backupPath, s);

function replaceOnce(search, replace) {
  if (s.indexOf(search) < 0) throw new Error('search not found: ' + search.slice(0, 120));
  s = s.replace(search, replace);
}

// ---------- 1. 主流历史卡片不显示代表人物 ----------
// 将 FlipCard 中的 l（主流代表人物数组）置为空数组，背面（主流历史学）不再渲染人物标签
const oldL = 'const[e,r]=q.useState(!1),i=(pne[t.id]??t.figureIds??[]).map(a=>{var o;return(o=zv.find(s=>s.id===a))==null?void 0:o.name}).filter(Boolean),l=(mne[t.id]??[]).map(a=>{var o;return(o=zv.find(s=>s.id===a))==null?void 0:o.name}).filter(Boolean);';
const newL = 'const[e,r]=q.useState(!1),i=(pne[t.id]??t.figureIds??[]).map(a=>{var o;return(o=zv.find(s=>s.id===a))==null?void 0:o.name}).filter(Boolean),l=[];';
if (s.includes(oldL)) {
  replaceOnce(oldL, newL);
  console.log('set FlipCard l=[]');
} else if (s.includes(newL)) {
  console.log('FlipCard already has l=[]');
} else {
  console.warn('WARNING: FlipCard pattern not found, skipping l=[] change');
}

// ---------- 2. 修复 pne 与 mne 之间的分号缺失 ----------
if (s.includes('}const mne=')) {
  s = s.replace('}const mne=', '};const mne=');
  console.log('fixed missing semicolon before const mne');
}

// ---------- 3. 避免 mne 与 minified bundle 中的 function mne 命名冲突 ----------
// FlipCard 已改为 l=[]，页面不再引用 mne；将其重命名为 _mneMap 以消除语法冲突
if (s.includes(';const mne=')) {
  s = s.replace(';const mne=', ';const _mneMap=');
  console.log('renamed const mne to const _mneMap');
}

// ---------- 4. 写出文件 ----------
fs.writeFileSync(htmlPath, s);
console.log('done. updated', htmlPath);
