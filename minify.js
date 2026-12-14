// Builds the small (minified) versions of the site's shared CSS/JS.
//   Readable source files live in  src-assets/   (edit these)
//   Minified files are written to the site root  (styles.css, main.js, cms.js) - the names every page already uses
// Run after editing anything in src-assets:   node minify.js
// products.js is NOT touched: the admin panel reads and rewrites it.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const src = path.join(root, 'src-assets');
const run = (cmd) => execSync(cmd, { cwd: root, stdio: 'inherit' });

// CSS: level 1 only (safe, no rule re-ordering) and never download/inline @import files.
run('npx --yes clean-css-cli@5 -O1 --inline none -o styles.css src-assets/styles.css');
// JS: compress + shorten local variable names (global names and property names are kept).
for (const f of ['main.js', 'cms.js']) {
  run(`npx --yes terser@5 src-assets/${f} --compress --mangle -o ${f}`);
}
for (const f of ['styles.css', 'main.js', 'cms.js']) {
  const a = fs.statSync(path.join(src, f)).size, b = fs.statSync(path.join(root, f)).size;
  console.log(`${f}: ${a} -> ${b} bytes`);
}
