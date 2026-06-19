const fs = require('fs');

const htmlPath = '历史辩辩辩.html';
const backupPath = '历史辩辩辩.html.bak';
const outPath = '历史辩辩辩.html';

let s = fs.readFileSync(htmlPath, 'utf8');
fs.writeFileSync(backupPath, s);

function replaceOnce(search, replace) {
  if (s.indexOf(search) < 0) throw new Error('search not found: ' + search.slice(0, 120));
  s = s.replace(search, replace);
}

// 解析 JS 对象/数组文本（原始文件使用 JS 对象简写，非严格 JSON）
function parseJs(text) {
  return eval('(' + text + ')');
}

// 将数据序列化为 JS 对象/数组文本，尽量保持与原格式一致（键名不加引号）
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

// ---------- 1. 修正 Hd 内容准确性 ----------
const hdText = fs.readFileSync('raw_Hd.json', 'utf8');
let Hd = parseJs(hdText);

Hd.forEach(item => {
  if (item.id === 'papyrus' && item.rebuttal) {
    item.rebuttal = item.rebuttal.replace('出土了大量公元前 3000 年至希腊罗马时期的纸草残卷', '出土了数万片公元前 3000 年至希腊罗马时期的纸草残卷（奥克西林库斯纸草项目已整理出版数千份文本）');
  }
  if (item.id === 'new-chronology' && item.sources) {
    item.sources = item.sources.map(src =>
      src === 'Fomenko, A. History: Fiction or Science?'
        ? 'Fomenko, A. T. History: Fiction or Science? Chronology 1'
        : src
    );
  }
});
const newHdText = toJs(Hd);
replaceOnce(hdText, newHdText);

// ---------- 2. 修正 zv 人物/书籍名称准确性 ----------
const zvText = fs.readFileSync('raw_zv.json', 'utf8');
let zv = parseJs(zvText);

zv.forEach(f => {
  if (f.id === 'morozov') {
    f.bio = f.bio.replace('《历史批评纲要》', '《基督》（Христос，七卷本，1924–1932）与《雷电中的启示录》（1907）');
    f.relatedBookIds = ['morozov-christ'];
  }
  if (f.id === 'carrier') {
    f.bio = f.bio.replace('《耶稣是否存在》', '《论耶稣的历史性》（On the Historicity of Jesus, 2014）');
    f.relatedBookIds = ['carrier-jesus'];
  }
  if (f.id === 'heinsohn') {
    f.role = '“幻影时代”/修订年代学代表';
    f.bio = f.bio.replace('德国社会学家', '德国社会学家、经济学家');
  }
});

// 添加主流反驳学者（如果尚未存在）
const mainstreamFigures = [
  { id:'lehner', name:'马克·莱纳', nameEn:'Mark Lehner', role:'埃及考古学家', bio:'美国埃及学家，吉萨金字塔与狮身人面像考古专家，著有《完整的金字塔》。', region:'美国', relatedBookIds:['lehner-pyramids'], relatedFigureIds:[] },
  { id:'hawass', name:'扎希·哈瓦斯', nameEn:'Zahi Hawass', role:'埃及前文物部长', bio:'埃及考古学家，长期主导吉萨与萨卡拉考古，是金字塔非伪造论的核心学术声音。', region:'埃及', relatedBookIds:['hawass-pyramids'], relatedFigureIds:['lehner'] },
  { id:'ehrman', name:'巴特·埃尔曼', nameEn:'Bart Ehrman', role:'新约历史学家', bio:'美国北卡罗来纳大学宗教学教授，著有《耶稣是否存在？》，系统反驳耶稣神话主义。', region:'美国', relatedBookIds:['ehrman-did-jesus-exist'], relatedFigureIds:['carrier'] },
  { id:'renfrew-main', name:'科林·伦弗鲁', nameEn:'Colin Renfrew', role:'考古学家/年代学权威', bio:'英国考古学家，剑桥大学退休教授，以放射性碳测年、遗传学与语言学交叉验证支持主流年代框架。', region:'英国', relatedBookIds:[], relatedFigureIds:['fomenko'] },
  { id:'beard', name:'玛丽·比尔德', nameEn:'Mary Beard', role:'罗马史学家', bio:'英国古典学家、剑桥大学退休教授，著有《庞贝：一座罗马城市的生活》。', region:'英国', relatedBookIds:['beard-fires-of-vesuvius'], relatedFigureIds:[] },
  { id:'kirk', name:'杰弗里·柯克', nameEn:'Geoffrey Kirk', role:'古典学家', bio:'英国古典学者，著有《荷马之歌》，系统研究荷马史诗的口头传统与文本传承。', region:'英国', relatedBookIds:['kirk-songs-of-homer'], relatedFigureIds:[] },
  { id:'kramer', name:'塞缪尔·诺亚·克莱默', nameEn:'Samuel Noah Kramer', role:'亚述学家', bio:'美国亚述学家，苏美尔研究权威，著有《历史始于苏美尔》。', region:'美国', relatedBookIds:['kramer-history-begins-at-sumer'], relatedFigureIds:[] },
  { id:'coje', name:'迈克尔·科', nameEn:'Michael D. Coe', role:'玛雅文明权威', bio:'美国考古学家、人类学家，玛雅研究权威，著有《玛雅》。', region:'美国', relatedBookIds:['coe-the-maya'], relatedFigureIds:[] },
];
const existingIds = new Set(zv.map(f => f.id));
mainstreamFigures.forEach(f => { if (!existingIds.has(f.id)) zv.push(f); });

const newZvText = toJs(zv);
replaceOnce(zvText, newZvText);

// ---------- 3. 补充支持者画像与分布的出处标注（rne 节点描述） ----------
const rneText = fs.readFileSync('raw_rne.json', 'utf8');
let rne = parseJs(rneText);
const sourceNotes = {
  short_video: '（平台特征参考：《中国短视频发展研究报告（2023）》、B站用户画像报告）',
  weibo: '（平台特征参考：微博财报用户画像）',
  wechat: '（平台特征参考：微信公开数据）',
  douyin: '（平台特征参考：B站用户画像报告2025、字节跳动公开资料）',
  kuaishou: '（平台特征参考：快手财报及公开用户画像）',
  xigua: '（平台特征参考：西瓜视频公开资料）',
  toutiao: '（平台特征参考：今日头条公开数据）',
  baijiahao: '（平台特征参考：百度百家号公开资料）',
  xiaohongshu: '（平台特征参考：小红书公开用户画像）',
  audience: '（受众构成参考：B站专栏《伪史论代表黄河清的受众分析》2025-07-20）',
  nationalism: '（社会心理参考：相关舆论观察与学术研究）',
  traffic: '（传播动机参考：短视频平台内容生态观察）',
  conspiracy: '（方法论特征参考：王旭东《非主流历史的病理透析》，《历史评论》2026年第1期）',
  algorithm: '（技术机制参考：短视频平台推荐算法相关研究）',
  populism: '（社会背景参考：相关舆论研究）',
  anti_intellectualism: '（认知倾向参考：王旭东《非主流历史的病理透析》，《历史评论》2026年第1期）',
};
rne.forEach(node => {
  const note = sourceNotes[node.id];
  if (note && node.description && !node.description.includes('（')) {
    node.description = node.description + note;
  }
});
const newRneText = toJs(rne);
replaceOnce(rneText, newRneText);

// ---------- 4. 修正非主流/主流代表人物对应关系 ----------
const pneText = fs.readFileSync('raw_pne.json', 'utf8');
let pne = parseJs(pneText);
const newPneText = toJs(pne);
replaceOnce(pneText, newPneText);

// 新增主流代表人物映射 mne
const mne = {
  'papyrus': ['wangyuechuan-refuter'],
  'pyramid-concrete': ['tangjigen', 'lehner'],
  'aristotle-not-exist': ['gaofengfeng', 'wangyuechuan-refuter'],
  'greek-statues-white': ['huangheqing'],
  'new-chronology': ['renfrew-main'],
  'no-roman-empire': ['wangxudong'],
  'parthenon-forgery': ['tangjigen', 'guochun'],
  'yongle-dadian-science': ['wangxudong'],
  'zhenghe-america': ['chenliangwei'],
  'english-from-china': ['renminribao'],
  'moon-landing-hoax': ['aspirin'],
  'marx-fabricated': ['linshuxin'],
  'tumubao-germany': ['chenliangwei'],
  'ming-europe': ['chenliangwei'],
  'jesus-12th-century': ['ehrman'],
  'renaissance-china': ['wangxudong'],
  'enlightenment-china': ['wangxudong'],
  'darwin-copy': ['wangxudong'],
  'philosophy-yijing': ['wangxudong'],
  'industrial-china': ['wangxudong'],
  'anglo-saxons-fake': ['wangxudong'],
  'shakespeare-not-exist': ['wangxudong'],
  'pyramid-noah-ark': ['lehner'],
  'sphinx-forgery': ['lehner', 'hawass'],
  'rosetta-fake': ['wangxudong'],
  'deadsea-fake': ['wangxudong'],
  'pompeii-too-preserved': ['beard'],
  'homer-fake': ['kirk'],
  'socrates-fabricated': ['wangxudong'],
  'plato-fabricated': ['wangxudong'],
  'roman-law-fake': ['wangxudong'],
  'latin-invented': ['wangxudong'],
  'sumer-fake': ['kramer'],
  'cyrus-cylinder-fake': ['chenwu'],
  'acropolis-young': ['guochun', 'tangjigen'],
  'byzantium-fake': ['wangxudong'],
  'vikings-fake': ['wangxudong'],
  'crusades-fake': ['wangxudong'],
  'mongol-russia': ['wangxudong'],
  'troy-fake': ['wangxudong'],
  'minoan-fake': ['wangxudong'],
  'maya-china': ['coje'],
  'inca-china': ['wangxudong'],
  'hieroglyphs-fake': ['lehner', 'hawass'],
  'napoleon-egypt': ['lehner'],
  'music-china': ['wangxudong'],
  'medicine-china': ['wangxudong'],
  'olympics-fake': ['wangxudong'],
  'roman-numerals-china': ['wangxudong'],
  'black-death-china': ['wangxudong'],
  'library-alexandria-fake': ['wangxudong'],
  'great-wall-fake': ['renfrew-main'],
  'c14-tool': ['wangxudong'],
  'aristotle-yongle': ['gaofengfeng'],
  'shanghai-museum-fake': ['tangjigen'],
  'ming-world': ['chenliangwei'],
};
const mneText = 'const mne=' + toJs(mne) + ';';
// 插入到 pne 定义之后
const pneDefEnd = s.indexOf(newPneText);
if (pneDefEnd < 0) throw new Error('pne location not found');
const insertPos = pneDefEnd + newPneText.length;
s = s.slice(0, insertPos) + mneText + s.slice(insertPos);

// 修改 FlipCard 函数：分别计算非主流与主流代表人物
const oldFlipCard = fs.readFileSync('flipcard_function.txt', 'utf8');
const newFlipCard = oldFlipCard.replace(
  'const[e,r]=q.useState(!1),i=(pne[t.id]??t.figureIds??[]).map(a=>{var o;return(o=zv.find(s=>s.id===a))==null?void 0:o.name}).filter(Boolean);',
  'const[e,r]=q.useState(!1),i=(pne[t.id]??t.figureIds??[]).map(a=>{var o;return(o=zv.find(s=>s.id===a))==null?void 0:o.name}).filter(Boolean),l=(mne[t.id]??[]).map(a=>{var o;return(o=zv.find(s=>s.id===a))==null?void 0:o.name}).filter(Boolean);'
);
const firstBackFaceIdx = newFlipCard.indexOf('rotate-y-180');
if (firstBackFaceIdx < 0) throw new Error('back face not found');
let backPart = newFlipCard.slice(firstBackFaceIdx);
backPart = backPart.replace(/i\.length>0/g, 'l.length>0');
backPart = backPart.replace(/i\.slice\(0,3\)/g, 'l.slice(0,3)');
backPart = backPart.replace(/i\.length-3/g, 'l.length-3');
const finalFlipCard = newFlipCard.slice(0, firstBackFaceIdx) + backPart;
replaceOnce(oldFlipCard, finalFlipCard);

// ---------- 5. 首页热点缩减为10条，并增加社交平台实时抓取占位 ----------
const a4Text = fs.readFileSync('raw_a4.json', 'utf8');
let a4 = parseJs(a4Text);
const top10 = a4.slice(0, 10);
const newA4Text = toJs(top10);
replaceOnce(a4Text, newA4Text);

// 在 pne 之后（已插入 mne 的位置）再插入实时抓取占位函数
const crawlerPlaceholder = `
/* 实时热点抓取占位：静态HTML无法直接跨域抓取Bilibili/知乎/抖音。
   如需真实实时数据，请在服务端部署代理API（如 /api/hotspots），
   并将下面 fetchHotspots 函数中的 URL 替换为实际接口。 */
async function fetchHotspots(){try{const r=await fetch('/api/hotspots?limit=10');if(!r.ok)return null;return await r.json();}catch(e){console.warn('实时热点抓取失败',e);return null;}}
`;
const mneInsertPos = s.indexOf(mneText) + mneText.length;
s = s.slice(0, mneInsertPos) + crawlerPlaceholder + s.slice(mneInsertPos);

// ---------- 6. 写出文件 ----------
fs.writeFileSync(outPath, s);
console.log('done. updated', outPath);
