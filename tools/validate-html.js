const fs = require('fs');
const path = require('path');
const validate = require('html-validator');

const files = ['index.html','characters.html','news.html','projects.html','scripts.html'];

(async () => {
  for (const f of files) {
    try {
      const data = fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
      const res = await validate({ data, format: 'text' });
      console.log('---', f, '---\n', res);
    } catch (e) {
      console.error('ERR', f, e);
    }
  }
})();
