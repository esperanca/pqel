# PQEL

Por que este livro é o registro de uma conversa entre pessoas apaixonadas por palavras e bons argumentos.

## Pesquisa Livros

Imagens de capas e autores pesquisadas e baixadas.

## Capas adicionadas

| Livro | Arquivo | Fonte |
|-------|---------|-------|
| Night of the Living Dummy | `pesquisa-livros-2026-12-05/capas/night-of-the-living-dummy.jpg` | https://unobtainium13.com/wp-content/uploads/2020/10/night_of_the_living_dummy_28cover29.jpg |
| A Morte É um Dia que Vale a Pena Viver | `pesquisa-livros-2026-12-05/capas/a-morte-e-um-dia-que-vale-a-pena-viver.jpg` | https://covers.openlibrary.org/b/id/10846172-L.jpg (ISBN 978-8543107202, Editora Sextante, Ana Claudia Quintana Arantes) |
| A Alma da Liderança | `pesquisa-livros-2026-12-05/capas/a-alma-da-lideranca.jpg` | https://covers.openlibrary.org/b/id/10808482-L.jpg (ISBN 978-8532526809, Editora Rocco, Deepak Chopra) |

## Autores

| Autor | Arquivo | Fonte |
|-------|---------|-------|
| Alfred Lansing | — | Não encontrado: não há fotografia pública disponível em fontes abertas (buscado em Wikipedia, Wikimedia Commons, site oficial alfredlansing.com, Open Library, BookBrowse, Hachette India e buscas na web) |

## Nota sobre direitos autorais

As capas de livros são propriedade das respectivas editoras. Verifique os direitos antes de usar em projetos públicos.
## Site Eleventy

Os arquivos de cada livro estão em `src/livros/` em Markdown. Metadados ficam no cabeçalho e a primeira frase do corpo fornece a descrição curta. Para gerar o site:

```sh
npm ci
npm run build
```

O resultado fica em `_site/`. Para executar localmente use `npm start`. Na Cloudflare Pages, configure `npm run build` como comando e `_site` como diretório de saída. O subdomínio pretendido é `pqel.danielsouza.com`.

O catálogo, as fichas, a linha do tempo e as conexões têm alternativa em HTML para acesso sem JavaScript. A interface interativa continua disponível quando JavaScript está habilitado. A versão anterior permanece em `dist/` durante a migração; alterações do novo site devem ser feitas em `src/`.
