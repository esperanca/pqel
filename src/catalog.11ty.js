const fs = require('node:fs');
module.exports = class {
  data() { return {permalink: '/catalog.js', eleventyExcludeFromCollections: true}; }
  render(data) {
    const fields = ['id','person','title','author','year','genre','themes','color','synopsis','context'];
    const books = data.collections.livros.map(item => Object.fromEntries(fields.map(key => [key,item.data[key]])));
    const order = ['essentialismo','torto','apanhador','goosebumps','morte','inferno','endurance','alma','peso','robo','oracao','defeito'];
    for (const item of data.collections.livros) { const match = fs.readFileSync(item.inputPath, 'utf8').match(/^---\s*\n[\s\S]*?\n---\s*\n\s*([^\n]+)/); const book = books.find(b => b.id === item.data.id); if (match && book) book.synopsis = match[1].trim(); }
    books.sort((a,b) => order.indexOf(a.id)-order.indexOf(b.id));
    return `const books = ${JSON.stringify(books)};`;
  }
};
