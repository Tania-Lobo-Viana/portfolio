# Portfólio — Tânia Lobo Viana

Portfólio editorial em React, TypeScript e Vite. A página inicial usa navegação por âncoras e os estudos de caso têm links próprios. As fontes são servidas pelo site e o build gera arquivos estáticos para o GitHub Pages.

## Executar localmente

Use Node.js 22.13+ na série 22 ou Node.js 24+. O workflow usa Node.js 24. Abra o terminal na pasta que contém o `package.json`.

```bash
npm ci
npm run dev
```

O Vite informa o endereço da prévia no terminal. Para validar a tipagem, executar o ESLint e conferir o build de produção em um servidor local, use:

```bash
npm run check
npm run lint
npm run build
npm run preview
```

Para verificar links internos, arquivos estáticos, teclado, responsividade e regras automatizadas de acessibilidade, gere o build e execute:

```bash
npx playwright install chromium
npm run test:site
```

Os testes abrem o mesmo `dist/` na raiz e em um subdiretório. O workflow instala o Chromium com as dependências do Linux e executa esses testes antes de publicar.

## Editar conteúdo e aparência

- `src/data/portfolio.ts` reúne apresentação, projetos, laboratório, estudos de caso, experiência, formação, pesquisa, publicações, cursos, competências e canais de contato.
- `src/data/formacao-complementar.ts` contém os registros de cursos e de atuação acadêmica, agrupados por área ou tipo de atividade.
- `src/components/` contém a navegação, a estrutura editorial, as listas de projetos e as listas de registros.
- `src/sections/` e `src/App.tsx` montam a página e definem a ordem das seções.
- `src/styles/main.css` define cores, tipografia, espaçamento e padrões responsivos.
- `src/styles/case-studies.css` define as composições dos projetos em destaque e os layouts dos estudos.
- `src/styles/motion.css` reúne as entradas por rolagem, o feedback dos links e do menu, e a entrada dos estudos. A sequência de abertura está em `src/sections/Hero.tsx`. Ambos respeitam a preferência de movimento reduzido.
- `src/assets/` contém as versões WebP da peça decorativa de abertura. `public/` contém o favicon TLV, a imagem de compartilhamento e os anexos que precisam manter um endereço estável.
- `index.html` e `estudo.html` contêm os metadados de busca e compartilhamento. Atualize-os se mudar o nome ou a apresentação.
- `config/pages-metadata.ts` prepara os endereços absolutos de publicação. `.github/workflows/deploy.yml` executa as verificações e publica o build.
- `tests/` contém as verificações em navegador. `AGENTS.md` reúne as convenções de manutenção.

Complete registros pendentes em `drafts` e mova os que estiverem prontos para a coleção correspondente em `portfolio`. Use um `id` exclusivo dentro de cada coleção. Os itens aparecem na ordem do arquivo. As seções de cursos e contato aparecem quando houver conteúdo para exibir.

- **Projetos e estudos de caso.** Use `status` quando houver confirmação de que o trabalho está concluído, em desenvolvimento, em pesquisa ou planejado. Cadastre casos autorizados em `infrastructure.cases`. Imagens podem ficar em `public/projetos/`. Informe o caminho relativo em `image.src`, além de `alt`, `width` e `height`.
- **Experiência e formação.** Use `period` para datas confirmadas e `type` para indicar o nível acadêmico.
- **Publicações.** Cadastre os registros em `research.publications`. O tipo `Publication` aceita título, autores, evento, ano, resumo, DOI e URL. Informe o identificador no campo `doi`, por exemplo no formato `10.xxxx/identificador`.
- **Cursos.** Cadastre os registros em `courses` no módulo de formação complementar, com nome, instituição, carga horária em horas, data de conclusão, categoria e competências. Para anexar um PDF autorizado para divulgação, coloque-o em `public/certificados/` e informe o caminho relativo `certificados/nome-do-arquivo.pdf` no campo `certificate`. Uma URL HTTPS também é aceita.
- **Atuação acadêmica.** Cadastre coorientações, projetos institucionais, apresentações e eventos nos grupos de `activities`. Quando o mesmo evento tiver mais de um comprovante, mantenha os papéis no mesmo registro.

Edite `name`, `hero` e `about` para alterar o perfil. Preencha `contact.email` apenas com um endereço destinado à divulgação. Ele será exibido como um link `mailto:`. Informe as URLs completas em `contact.github` e `contact.linkedin`, e cadastre outros canais públicos em `contact.other`.

## Adicionar um estudo de caso

- Em `portfolio.projects`, adicione `caseStudy` ao projeto. Use um identificador estável com letras minúsculas, números e hífens. O site gera o link para `estudo.html?projeto=<id>` automaticamente.
- Escreva a abertura em `lead`. Preencha `context` e `stage` se houver informações confirmadas. Uma imagem real em `project.image` aparece como capa. `caseStudy.cover` permite uma capa tipográfica com temas do projeto.
- Use `sections` para organizar os blocos. Cada bloco tem `id`, `title` e conteúdo em `paragraphs`, `items` ou `media`. Você pode incluir contexto, problema, objetivos, participação, solução, decisões técnicas, desafios, recursos, resultados e próximos passos na ordem desejada. Use IDs exclusivos no estudo e reserve `galeria`, `referencias`, `inicio` e `conteudo` para a navegação da página.
- Coloque capturas, diagramas, fluxos e imagens acadêmicas reais em `public/projetos/`. Use o caminho relativo em `src` e informe `alt`, `width` e `height`. Use `caption` para contextualizar a imagem e `size: 'half'` quando ela puder dividir uma linha. Adicione as imagens em `media`, junto do texto relacionado, ou em `gallery`, ao final do estudo.
- Cadastre links existentes para código, demonstração e publicações em `project.links`. O sumário só inclui blocos preenchidos e as áreas de galeria e referências aparecem quando há conteúdo.

O build gera dois pontos de entrada estáticos, `index.html` e `estudo.html`. Assim, o link direto de um estudo pode ser aberto ou recarregado no GitHub Pages.

### Inserir fotografias e anexos

Salve fotografias e capturas autorizadas em `public/projetos/` e use um caminho como `projetos/captura.webp` no arquivo de dados. Informe as dimensões reais para reservar espaço antes do carregamento. Para fotografias de projetos, prefira WebP ou JPEG com tamanho proporcional à exibição. Use a seção de cursos acima para cadastrar PDFs em `public/certificados/`.

## Publicar no GitHub Pages

1. Crie um repositório público no GitHub para usar o Pages no plano gratuito. Escolha `usuario.github.io` para um site na raiz ou um nome comum para um site em `/nome-do-repositorio/`.
2. Envie o conteúdo desta pasta para a raiz da branch `main`, incluindo `.github/workflows/deploy.yml` e `package-lock.json`.
3. Abra **Settings → Pages → Build and deployment**. Em **Source**, selecione **GitHub Actions**.
4. Na aba **Actions**, abra **Publicar no GitHub Pages** e clique em **Run workflow**, selecionando `main`. Os próximos pushes para `main` disparam a publicação automaticamente.
5. Aguarde os jobs de build e deploy. Após o sucesso, abra a URL do ambiente `github-pages` e confira a página inicial e um estudo de caso.

A base relativa `./` em `vite.config.ts` mantém referências a JavaScript, CSS, fontes e imagens válidas nos dois endereços. O workflow usa a URL retornada por `actions/configure-pages` em `PORTFOLIO_SITE_URL`. A partir dela o build gera o canonical da página inicial, a URL da imagem de compartilhamento e o sitemap. O `robots.txt` é emitido quando o site está na raiz do domínio, onde o arquivo tem efeito. As compilações locais sem essa variável omitem os metadados que dependem do endereço definitivo.

[Documentação do Vite](https://vite.dev/guide/static-deploy.html#github-pages) · [Configuração do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### Configurar um domínio próprio

1. Verifique o domínio no GitHub e cadastre-o em **Settings → Pages → Custom domain** no repositório.
2. No provedor DNS, crie um registro `CNAME` apontando um subdomínio para `usuario.github.io`. Para usar o domínio raiz, configure os registros indicados na documentação do GitHub para seu provedor.
3. Após a validação do DNS, ative **Enforce HTTPS** quando a opção estiver disponível.
4. Execute o workflow novamente para atualizar o canonical, o compartilhamento e o sitemap com o domínio configurado. A base do Vite continua relativa.

[Guia de domínio próprio do GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Imagem de abertura

Imagem criada com a ferramenta integrada de geração de imagens. Prompt de direção de arte:

> Portrait 4:5 editorial fine art photograph for an ivory and deep-wine personal portfolio. In a seamless muted dusty plum and burgundy studio, a single sculptural cream shell made from densely stacked thin ribbed paper sheets, bending in a fluid architectural loop with an open dark hollow. On a low dusty wine rectangular plinth, on the bottom right. Tactile paper edges, diagonal natural studio light from upper left, rich shadows, restrained film grain, photographic still life. Object spans center and lower two thirds, negative wine space above and margins for cropping. Palette near #633C45, #392429, #C1AEA0, #F6F3ED. Independently art-directed contemporary architecture magazine. No type, no graphic overlay, no human, no watermark.
