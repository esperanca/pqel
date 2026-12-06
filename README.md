# PQEL

Catálogo editorial de livros de ficção e não ficção. O site é uma curadoria que surgiu de um encontro sobre design e boas conversas.

## Desenvolvimento local

Requer Node.js 18 ou mais recente.

```sh
npm ci
npm run build
npm start
```

`npm run build` gera o site estático em `_site/`. `npm start` inicia o servidor local do Eleventy com recarregamento automático.

## Onde editar

- `src/livros/*.md`: uma ficha por livro; altere metadados e texto diretamente em Markdown.
- `src/index.njk` e `src/_includes/`: estrutura das páginas.
- `src/styles.css`: estilos e responsividade.
- `src/app.js`, `src/prompt.js` e `src/research-data.js`: comportamento interativo e dados editoriais.
- `src/assets/`: capas, retratos e créditos exibidos pelo site.
- `.eleventy.js`: configuração da geração e cópia dos arquivos estáticos.

O diretório `_site/` é gerado e não deve ser editado manualmente. O repositório não versiona builds antigos nem pastas de importação.

## Publicação

Na Cloudflare Pages, use:

- comando de build: `npm run build`
- diretório de saída: `_site`

O subdomínio planejado é `pqel.danielsouza.com`.

## Acessibilidade e degradação

O catálogo e as fichas têm conteúdo HTML legível sem JavaScript. Com JavaScript habilitado, entram as conexões entre livros, filtros, controles de leitura e cópia de prompts. O layout é responsivo e os controles mantêm foco visível e rótulos acessíveis.

## Créditos e licença

Os créditos e as fontes das imagens estão em [`src/assets/fontes.md`](src/assets/fontes.md) e nos arquivos CSV em [`src/assets/pesquisa/`](src/assets/pesquisa/). O conteúdo original do PQEL é oferecido sob CC BY 4.0, conforme a página [Sobre este site](src/sobre.html). Capas, retratos, citações e demais materiais de terceiros não fazem parte dessa licença e seguem os direitos e as condições de seus respectivos titulares.
