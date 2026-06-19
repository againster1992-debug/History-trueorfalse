const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

function extractArray(name) {
  const token = name + '=[';
  const idx = s.indexOf(token);
  const eq = s.indexOf('=', idx);
  let depth = 0, end = -1;
  for (let i = eq + 1; i < s.length; i++) {
    const ch = s[i];
    if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  return eval('(' + s.slice(eq + 1, end) + ')');
}

const rne = extractArray('rne');
const lines = [];
['short-video','weibo','wechat','douyin','kuaishou','xigua','toutiao','baijiahao','xiaohongshu','audience','nationalism','traffic','conspiracy','algorithm','populism','anti-intellectualism'].forEach(id => {
  const n = rne.find(x => x.id === id);
  lines.push(id + ': ' + (n ? n.description : 'NOT FOUND'));
});

fs.writeFileSync('rne_descriptions_check.txt', lines.join('\n\n'), 'utf8');
console.log('written to rne_descriptions_check.txt');
