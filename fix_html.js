const fs = require('fs');

const htmlPath = '历史辩辩辩.html';
const backupPath = '历史辩辩辩.html.bak2';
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
  const text = s.slice(eq + 1, end);
  return { data: eval('(' + text + ')'), text, start: eq + 1, end };
}

function extractObject(name) {
  const token1 = 'const ' + name + '={';
  const token2 = 'var ' + name + '={';
  const token3 = 'let ' + name + '={';
  let idx = s.indexOf(token1);
  if (idx < 0) idx = s.indexOf(token2);
  if (idx < 0) idx = s.indexOf(token3);
  if (idx < 0) throw new Error('object not found: ' + name);
  const eq = s.indexOf('=', idx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  const text = s.slice(eq + 1, end);
  return { data: eval('(' + text + ')'), text, start: eq + 1, end };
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

// ---------- zv: 人物与书籍名称准确性 ----------
const zvMeta = extractArray('zv');
const zv = zvMeta.data;

zv.forEach(f => {
  if (f.id === 'carrier') {
    // 在 bio 中明确加入代表作（原 bio 未提书名）
    if (!f.bio.includes('On the Historicity')) {
      f.bio = f.bio.replace('。', '，代表作《论耶稣的历史性》（On the Historicity of Jesus, 2014）。');
    }
    f.relatedBookIds = ['carrier-jesus'];
  }
  if (f.id === 'bauer') {
    // 布鲁诺·鲍威尔的代表作应为《批判福音书历史》等
    if (!f.bio.includes('《批判福音书历史》') && !f.bio.includes('Kritik der evangelischen Geschichte')) {
      f.bio = f.bio.replace('。', '，代表作《批判福音书历史》（Kritik der evangelischen Geschichte）。');
    }
  }
  if (f.id === 'rprice') {
    if (!f.bio.includes('The Christ-Myth Theory') && !f.bio.includes('《基督神话理论》')) {
      f.bio = f.bio.replace('。', '，代表作包括《基督神话理论及其问题》（The Christ-Myth Theory and Its Problems）。');
    }
  }
  if (f.id === 'heinsohn') {
    f.role = '“幻影时代”/修订年代学代表';
    if (!f.bio.includes('经济学家')) {
      f.bio = f.bio.replace('德国社会学家', '德国社会学家、经济学家');
    }
  }
  if (f.id === 'illig') {
    if (!f.bio.includes('《虚构的中世纪》') && !f.bio.includes('Das erfundene Mittelalter')) {
      f.bio = f.bio.replace('。', '，代表作《虚构的中世纪》（Das erfundene Mittelalter, 1996）。');
    }
  }
});

replaceRange(zvMeta.start, zvMeta.end, toJs(zv));

// ---------- Hd: 修正不准确的书名与来源 ----------
const hdMeta = extractArray('Hd');
const Hd = hdMeta.data;

Hd.forEach(item => {
  if (item.id === 'papyrus' && item.rebuttal) {
    item.rebuttal = item.rebuttal.replace('出土了大量公元前 3000 年至希腊罗马时期的纸草残卷', '出土了数万片公元前 3000 年至希腊罗马时期的纸草残卷（奥克西林库斯纸草项目已整理出版数千份文本）');
  }
  if (item.id === 'new-chronology' && item.sources) {
    item.sources = item.sources.map(src => {
      if (src === 'Fomenko, A. History: Fiction or Science?') return 'Fomenko, A. T. History: Fiction or Science? Chronology 1';
      if (src === 'Heinsohn, G. & Illig, H. 年代学批评的学术回应') return 'Illig, H. Das erfundene Mittelalter (1996); Heinsohn, G. related chronological critiques';
      if (src === 'Nature / Science 年代学方法论综述') return 'Renfrew, C. Before Civilization: The Radiocarbon Revolution and Prehistoric Europe';
      return src;
    });
  }
});

replaceRange(hdMeta.start, hdMeta.end, toJs(Hd));

// ---------- rne: 补充有据可查的出处标注 ----------
const rneMeta = extractArray('rne');
const rne = rneMeta.data;

const sourceNotes = {
  'short-video': '（传播形态参考：《中国网络视听发展研究报告》及抖音、B站、快手公开生态数据）',
  weibo: '（平台特征参考：微博官方财报及用户画像公开资料）',
  wechat: '（平台特征参考：腾讯微信公开生态报告）',
  douyin: '（平台特征参考：抖音公开创作者生态报告及行业研究）',
  kuaishou: '（平台特征参考：快手公开财报及用户画像资料）',
  xigua: '（平台特征参考：西瓜视频公开内容生态资料）',
  toutiao: '（平台特征参考：今日头条公开内容生态资料）',
  baijiahao: '（平台特征参考：百度百家号公开内容生态资料）',
  xiaohongshu: '（平台特征参考：小红书公开用户画像资料）',
  audience: '（受众与传播机制参考：王旭东《伪史论的病理透析》，《历史评论》2026年第1期）',
  nationalism: '（社会心理机制参考：王旭东《伪史论的病理透析》，《历史评论》2026年第1期）',
  traffic: '（流量驱动机制参考：短视频平台内容生态公开研究）',
  conspiracy: '（方法论特征参考：王旭东《伪史论的病理透析》，《历史评论》2026年第1期）',
  algorithm: '（技术机制参考：短视频平台推荐算法公开研究与行业报告）',
  populism: '（社会背景参考：王旭东《伪史论的病理透析》，《历史评论》2026年第1期）',
  'anti-intellectualism': '（认知倾向参考：王旭东《伪史论的病理透析》，《历史评论》2026年第1期）',
};

rne.forEach(node => {
  const note = sourceNotes[node.id];
  if (note && node.description) {
    // 去除已存在的末尾出处标注，避免重复叠加
    node.description = node.description.replace(/（[^（）]*(?:参考|来源|出处|数据)[^（）]*）$/g, '').trim();
    node.description = node.description + note;
  }
});

replaceRange(rneMeta.start, rneMeta.end, toJs(rne));

// ---------- 写出文件 ----------
fs.writeFileSync(htmlPath, s);
console.log('done. fixed', htmlPath);
