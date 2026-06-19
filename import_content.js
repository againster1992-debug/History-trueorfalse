const fs = require('fs');

const htmlPath = '历史辩辩辩.html';
const backupPath = '历史辩辩辩.html.bak4';
let s = fs.readFileSync(htmlPath, 'utf8');
fs.writeFileSync(backupPath, s);

function extractArray(name) {
  const token = name + '=[';
  const idx = s.indexOf(token);
  if (idx < 0) throw new Error('array not found: ' + name);
  const eq = s.indexOf('=', idx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  return { data: eval('(' + s.slice(eq + 1, end) + ')'), start: eq + 1, end };
}

function extractObject(name) {
  const token = 'const ' + name + '={';
  const idx = s.indexOf(token);
  if (idx < 0) throw new Error('object not found: ' + name);
  const eq = s.indexOf('=', idx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  return { data: eval('(' + s.slice(eq + 1, end) + ')'), start: eq + 1, end };
}

function toJs(value) {
  if (value === null) return 'null';
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) {
    return '[' + value.map(toJs).join(',') + ']';
  }
  if (typeof value === 'object') {
    const entries = Object.keys(value).map(k => {
      const key = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
      return key + ':' + toJs(value[k]);
    });
    return '{' + entries.join(',') + '}';
  }
  return String(value);
}

function replaceRange(start, end, newText) {
  s = s.slice(0, start) + newText + s.slice(end);
}

// ---------- 1. 导入新 claim 到 Hd ----------
const hdMeta = extractArray('Hd');
const Hd = hdMeta.data;
const newClaims = JSON.parse(fs.readFileSync('new_claims.json', 'utf8'));

const existingIds = new Set(Hd.map(x => x.id));
let addedClaims = 0;
newClaims.forEach(claim => {
  if (!existingIds.has(claim.id)) {
    Hd.push(claim);
    existingIds.add(claim.id);
    addedClaims++;
  }
});
replaceRange(hdMeta.start, hdMeta.end, toJs(Hd));
console.log('added claims:', addedClaims, 'total Hd:', Hd.length);

// ---------- 2. 导入新 figure 到 zv ----------
const zvMeta = extractArray('zv');
const zv = zvMeta.data;
const newFigures = JSON.parse(fs.readFileSync('new_figures.json', 'utf8'));

const existingFigureIds = new Set(zv.map(f => f.id));
let addedFigures = 0;
newFigures.forEach(f => {
  if (!existingFigureIds.has(f.id)) {
    zv.push(f);
    existingFigureIds.add(f.id);
    addedFigures++;
  }
});
replaceRange(zvMeta.start, zvMeta.end, toJs(zv));
console.log('added figures:', addedFigures, 'total zv:', zv.length);

// ---------- 3. 更新 pne（非主流代表人物映射）----------
const pneMeta = extractObject('pne');
const pne = pneMeta.data;
const newPne = {
  'xia-dynasty-skeptic': ['gujiegang', 'hushi'],
  'human-origin-china': ['dugangjian'],
  'atlantis-civilization': ['donnelly', 'hancock'],
  'aliens-pyramid': ['vondaniken', 'sitchin', 'hancock'],
  'flat-earth': ['flat-earth-community'],
  'nazi-aryan-superciv': ['himmler'],
  'black-egypt': ['diop'],
  'younger-dryas-civilization': ['hancock'],
};
Object.assign(pne, newPne);
replaceRange(pneMeta.start, pneMeta.end, toJs(pne));
console.log('updated pne keys:', Object.keys(pne).length);

// ---------- 4. 更新 mne（主流代表人物映射）----------
const mneMeta = extractObject('mne');
const mne = mneMeta.data;
const newMne = {
  'xia-dynasty-skeptic': ['wangxudong'],
  'human-origin-china': ['wangxudong'],
  'atlantis-civilization': ['wangxudong'],
  'aliens-pyramid': ['lehner', 'hawass'],
  'flat-earth': ['aspirin'],
  'nazi-aryan-superciv': ['wangxudong'],
  'japanese-israelites': ['wangxudong'],
  'korea-ruled-china': ['wangxudong'],
  'black-egypt': ['lefkovitz'],
  'zion-protocols': ['wangxudong'],
  'nanjing-massacre-denial': ['wangxudong'],
  'younger-dryas-civilization': ['renfrew-main'],
};
Object.assign(mne, newMne);
replaceRange(mneMeta.start, mneMeta.end, toJs(mne));
console.log('updated mne keys:', Object.keys(mne).length);

// ---------- 5. 写出文件 ----------
fs.writeFileSync(htmlPath, s);
console.log('done. imported content to', htmlPath);
