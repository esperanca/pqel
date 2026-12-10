const fs = require('node:fs');
module.exports = class {
  data() { return {permalink: '/catalog.js', eleventyExcludeFromCollections: true}; }
  render(data) {
    const fields = ['id','person','title','author','year','genre','themes','color','synopsis','context','cover'];
    const books = data.collections.livros.map(item => {
      const book = Object.fromEntries(fields.map(key => [key,item.data[key]]));
      book.url = item.url;
      return book;
    });
    const order = ['essentialismo','torto','apanhador','goosebumps','morte','inferno','endurance','alma','peso','robo','oracao','defeito'];
    books.sort((a,b) => order.indexOf(a.id)-order.indexOf(b.id));
    return `const books = ${JSON.stringify(books)};`;
  }
};
