const fs = require('fs');
const path = require('path');
function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.resolve(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      if (!file.includes('node_modules') && !file.includes('.next')) {
        results = results.concat(walk(file));
      }
    } else {
      results.push(file);
    }
  });
  return results;
}
const files = walk('./src');
const content = files.filter(f => f.endsWith('.ts') || f.endsWith('.tsx') || f.endsWith('.jsx')).map(f => ({path: f, code: fs.readFileSync(f, 'utf8')}));
let errors = [];
content.forEach(f => {
  const imports = f.code.match(/import .* from ['"](.*)['"]/g) || [];
  imports.forEach(imp => {
    const match = imp.match(/from ['"](.*)['"]/);
    if (match && match[1].startsWith('.')) {
      const targetPath = path.resolve(path.dirname(f.path), match[1]);
      const dir = path.dirname(targetPath);
      if (fs.existsSync(dir)) {
        const basename = path.basename(targetPath);
        const actualFiles = fs.readdirSync(dir);
        // Find if there's a file that matches case-insensitively but not case-sensitively
        const fileMatch = actualFiles.find(af => {
            const lowerAF = af.toLowerCase();
            const lowerBase = basename.toLowerCase();
            return lowerAF === lowerBase + '.ts' || lowerAF === lowerBase + '.tsx' || lowerAF === lowerBase + '.jsx' || lowerAF === lowerBase;
        });
        if (fileMatch && !fileMatch.startsWith(basename)) {
          errors.push({file: f.path, import: match[1], expected: basename, actual: fileMatch});
        }
      }
    }
  });
});
console.log(errors.length ? errors : 'No case sensitivity issues found.');
