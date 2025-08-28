// secret.js
// Usage: node secret.js input.json
const fs = require('fs');

// Check if a key is an integer
const isInt = k => /^-?\d+$/.test(k);

// Compute the secret constant c using Lagrange interpolation
function findSecret(points) {
  let c = 0n;
  for (let i = 0; i < points.length; i++) {
    let term = BigInt(points[i].y);
    for (let j = 0; j < points.length; j++) {
      if (i === j) continue;
      term = term * BigInt(-points[j].x) / BigInt(points[i].x - points[j].x);
    }
    c += term;
  }
  return c;
}

// Main execution
(function main() {
  const file = process.argv[2] || 'input.json';
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const n = data.keys.n;
  const k = data.keys.k;

  // Decode all points
  const points = [];
  for (const key in data) {
    if (key === 'keys') continue;
    const x = Number(key);
    const { base, value } = data[key];
    points.push({ x, y: parseInt(value, base), base, value });
  }

  // Use first k points (sorted by x)
  points.sort((a, b) => a.x - b.x);
  const selected = points.slice(0, k);
  const secret = findSecret(selected);

  // Print results
  console.log('=== Polynomial Secret Finder ===\n');
  console.log('1. Input File:', file);
  console.log(`   Total roots: ${n}, Using first ${k} roots\n`);

  console.log('2. Decoded Points:');
  selected.forEach(p => console.log(`   x=${p.x}, base=${p.base}, "${p.value}" → y=${p.y}`));
  console.log();

  console.log('3. Result:');
  console.log('   Secret (c) =', secret.toString());
})();
