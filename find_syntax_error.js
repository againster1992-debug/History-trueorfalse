const fs = require('fs');
const s = fs.readFileSync('历史辩辩辩.html', 'utf8');

// Extract script 1
const scriptMatch = s.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
const script = scriptMatch[1];

function check(code) {
  try {
    new Function(code);
    return true;
  } catch (e) {
    return false;
  }
}

// Bisect to find error location
let low = 0, high = script.length;
while (low < high - 1) {
  const mid = Math.floor((low + high) / 2);
  if (check(script.slice(0, mid))) {
    low = mid;
  } else {
    high = mid;
  }
}

console.log('Error around byte:', low);
console.log('Context:');
console.log(script.slice(Math.max(0, low - 200), low + 200));
