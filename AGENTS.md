# Orientações para manter o portfólio

## Estrutura e edição

- Faça mudanças pontuais no projeto React, TypeScript e Vite. A página inicial usa `index.html` e os estudos abrem em `estudo.html?projeto=<id>`.
- Edite conteúdo em `src/data/portfolio.ts` e use `src/data/formacao-complementar.ts` para cursos e atividades acadêmicas. Use IDs estáveis e mantenha rascunhos fora das coleções de exibição até serem confirmados.
- Reaproveite os componentes e os estilos existentes. Preserve a composição editorial, a paleta marfim, grafite, vinho e areia, Instrument Serif nos títulos e Manrope nos elementos de leitura e navegação.
- Mantenha os caminhos de navegação e os arquivos locais compatíveis com `base: './'`. As imagens importadas de `src/assets/` passam pelo Vite. Para arquivos em `public/`, informe caminhos relativos nos dados, como `projetos/captura.webp`.
- Mantenha o contato configurável e use `mailto:` quando houver um endereço público autorizado. O projeto é estático.

## Acessibilidade e movimento

- Preserve o idioma `pt-BR`, as regiões semânticas, um título principal por página e a hierarquia de títulos.
- Garanta foco visível, links operáveis por teclado, menu móvel com Escape e foco de volta ao projeto ao retornar de um estudo.
- Use texto alternativo adequado em imagens informativas e `alt=""` em imagens decorativas. Dê contexto textual a diagramas que comuniquem informação.
- Respeite `prefers-reduced-motion` no CSS e a política de movimento do Motion no Hero. Mantenha o conteúdo legível durante as entradas e use transformações que não mudem o layout.
- Revise contraste, alinhamento e ausência de rolagem horizontal em telas pequenas e largas.

## Conteúdo e publicação

- Use links, certificados, datas, imagens, DOIs e resultados com confirmação. Evite incluir credenciais, e-mails privados, dados de estudantes ou informações institucionais internas, inclusive em rascunhos versionados.
- Revise o estado de cada projeto antes de alterar sua classificação. Documente a avaliação do Genética na Veia conforme o estágio real da pesquisa.
- A identidade do repositório e o domínio podem mudar. Use a URL retornada pelo GitHub Pages para metadados absolutos. Trate a publicação como confirmada somente após sucesso no ambiente `github-pages` e abertura da URL pública.
- As GitHub Actions usam as permissões mínimas por job. Mantenha as ações oficiais fixadas por SHA e revise a versão quando atualizar cada dependência do workflow.

## Validação

```bash
npm ci
npm run check
npm run lint
npm run build
npx playwright install chromium
npm run test:site
```

Os testes de navegador usam o build em `dist/` na raiz e em um subdiretório. Em alterações de interface, complemente a checagem automatizada com inspeção visual no celular e no desktop.
