const fs = require('fs');
const acorn = require('acorn');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

const regex = /<script[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let count = 0;
while ((match = regex.exec(s)) !== null) {
  count++;
  const content = match[1];
  if (!content.trim()) continue;
  try {
    acorn.parse(content, { ecmaVersion: 'latest', sourceType: 'script' });
    console.log(`Script ${count}: parse OK (script mode)`);
  } catch (e) {
    console.log(`Script ${count}: SCRIPT PARSE ERROR at pos ${e.pos}: ${e.message}`);
    console.log('Context:', content.slice(Math.max(0, e.pos - 100), e.pos + 100));
  }
  try {
    acorn.parse(content, { ecmaVersion: 'latest', sourceType: 'module' });
    console.log(`Script ${count}: parse OK (module mode)`);
  } catch (e) {
    console.log(`Script ${count}: MODULE PARSE ERROR at pos ${e.pos}: ${e.message}`);
    console.log('Context:', content.slice(Math.max(0, e.pos - 100), e.pos + 100));
  }
}
