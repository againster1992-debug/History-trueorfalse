const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

// Find all script tags and their content
const scriptRegex = /<script[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let count = 0;
while ((match = scriptRegex.exec(s)) !== null) {
  count++;
  const content = match[1];
  const start = match.index;
  console.log(`Script ${count} at ${start}, length ${content.length}`);
  if (content.trim().length === 0) {
    console.log('  empty / src-only');
    continue;
  }
  try {
    new Function(content);
    console.log('  syntax OK');
  } catch (e) {
    console.log('  SYNTAX ERROR:', e.message);
    // Show surrounding context
    const errPos = e.stack ? null : null;
    const snippet = content.slice(0, 200);
    console.log('  start snippet:', snippet.slice(0, 200));
  }
}
console.log('total scripts:', count);

// Also check for </script> inside strings in data
const badPattern = /<\/script>/gi;
let bad;
while ((bad = badPattern.exec(s)) !== null) {
  console.log('WARNING: </script> found at', bad.index);
}
