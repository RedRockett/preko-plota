// Joins the files in src/ into one index.html. Run: npm run build
const fs = require('fs'), path = require('path');
const read = n => fs.readFileSync(path.join(__dirname, 'src', n), 'utf8');
let main = read('main.js').replace('//@@TEXT2\n', () => read('text2.js'));
const k = main.indexOf('/* loop */');
if (k < 0) throw new Error('main.js must contain the "/* loop */" marker');
main = main.slice(0, k) + read('league.js') + main.slice(k);
fs.writeFileSync(path.join(__dirname, 'index.html'),
  read('head.html') + '<script>\n{\n' + read('sim.js') + read('view.js') + main + '}\n</script></body></html>\n');
console.log('index.html built');
