const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

const start = s.indexOf('function LI({claim:t})');
if (start < 0) { console.log('not found'); process.exit(1); }

// Find the end of the function by matching braces
let depth = 0;
let end = -1;
let inString = false;
let stringChar = '';
for (let i = start + 'function LI({claim:t})'.length; i < s.length; i++) {
  const ch = s[i];
  if (inString) {
    if (ch === '\\') { i++; continue; }
    if (ch === stringChar) inString = false;
    continue;
  }
  if (ch === '"' || ch === "'" || ch === '`') {
    inString = true;
    stringChar = ch;
    continue;
  }
  if (ch === '{') depth++;
  else if (ch === '}') {
    depth--;
    if (depth === 0) { end = i + 1; break; }
  }
}

console.log('start', start, 'end', end, 'length', end - start);
fs.writeFileSync('flipcard_function.txt', s.slice(start, end), 'utf8');
