module.exports = function(config) {
  config.addPassthroughCopy({'src/assets': 'assets', 'src/styles.css': 'styles.css', 'src/app.js': 'app.js', 'src/prompt.js': 'prompt.js', 'src/research-data.js': 'research-data.js', 'src/sobre.html': 'sobre.html'});
  config.addCollection('livros', collection => collection.getFilteredByGlob('src/livros/*/index.md'));
  return {dir: {input: 'src', includes: '_includes', output: '_site'}};
};
