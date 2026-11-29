# Changelog

## 1.0.3 — 2026-11-28

- Consolidated the homepage module-card CSS into one authoritative ruleset, removing conflicting historical overrides.
- Standardized module icon circles, number placement, title spacing, and arrow placement across all eight cards.
- Reserved a dedicated lower decorative zone so the Scientific Library book stack and other background motifs do not collide with card copy or arrows.
- Repositioned the Learning Studio flower and Study Planner illustration inward while keeping decorative elements behind content and non-interactive.
- Added a distinct decorative motif to Knowledge Extractor.
- Restored a four-column desktop / two-column mobile learning-cycle layout and constrained the Stay Curious sticker to its mockup margin.
- Preserved existing routes, menu behavior, content, and visual palette.

## 1.0.2 — Ajuste fino dos cartões de módulos

- Padroniza dimensões, alinhamento e centralização geométrica dos ícones circulares dos oito módulos.
- Alinha a numeração dos módulos em uma posição consistente em todos os cartões.
- Mantém elementos decorativos em uma camada de fundo, com transparência e sem interceptar cliques.
- Reposiciona e reduz a pilha de livros do Scientific Library para evitar colisão com a descrição e a seta.
- Reposiciona flor, linhas do Study Planner, barras de Analytics e demais grafismos para preservar a hierarquia visual.
- Adiciona um grafismo discreto ao Knowledge Extractor, que estava sem elemento decorativo.
- Remove a altura e o padding exclusivos que faziam o Scientific Library divergir dos demais cartões.
- Preserva navegação, conteúdo, paleta, tipografia e estrutura geral da página.

## Correção de layout da página institucional (index.html)

- Restaurada como base a versão 1.0.1 original.
- Removidos apenas os três conectores rosas do ciclo; setas dos cartões de módulos foram mantidas.
- Refeito o grid do ciclo: quatro colunas em desktop e duas colunas em telas móveis.
- Removidas as bordas longas superiores das etapas e mantidas pequenas faixas decorativas abaixo de cada texto.
- Reposicionada e redimensionada a pilha de livros do Scientific Library, com espaço reservado abaixo da descrição.
- Reposicionado e redimensionado o sticker “stay curious” para não cobrir textos do mockup.
- Removido o sublinhado dos links que possuem aparência de botão, sem alterar links editoriais.
- Nenhuma alteração foi feita no menu, nas rotas do aplicativo ou nos dados locais.

# Changelog

## 1.0.1 — 2026-11-23

Correção de navegação e acessibilidade do ambiente de estudos.

- O menu lateral agora fecha automaticamente ao selecionar qualquer módulo, inclusive quando a rota selecionada já está ativa.
- A marca Mind Grooming dentro do aplicativo retorna à Visão geral; o link “Site institucional” continua sendo o caminho explícito para a página pública.
- Adicionado botão de fechamento visível no drawer, camada externa clicável e fechamento com Escape.
- O drawer agora bloqueia foco e leitura assistiva quando está recolhido em telas pequenas, mantém o foco dentro do painel quando aberto e devolve o foco ao controle de menu ao fechar.
- Navegação por rota atualiza `aria-current` e move o foco para o conteúdo principal. Os grupos de módulos e preferências receberam nomes de navegação para leitores de tela.
- Ações renderizadas dinamicamente recebem tipo explícito de botão no clique, evitando submissões acidentais de formulários.
- Textos ornamentais muito pequenos no site institucional foram elevados a um mínimo de 10 px.
- Evitada a sobrescrita do conteúdo por renderizações assíncronas antigas quando o usuário troca rapidamente de módulo.
- Ícones do menu atualizados para Google Material Symbols Rounded, com carregamento opcional via Google Fonts.
- Melhorados tamanho mínimo de textos auxiliares e contraste de texto secundário nos temas Matcha e Twilight.
- Service Worker atualizado para `mind-grooming-shell-v4`, invalidando os caches anteriores e forçando a atualização dos arquivos do aplicativo.
- Verificador do projeto ampliado para conferir as rotas e o contrato estrutural de navegação/acessibilidade.

## 1.0.0 — 2026-11-23

Primeira versão funcional do Mind Grooming, com arquitetura local-first e experiência modular.

- Dashboard com indicadores calculados a partir dos dados locais.
- Estúdio de aprendizagem estruturada e preferências de explicação.
- Pesquisa bibliográfica conectada às APIs públicas Crossref e Europe PMC.
- Biblioteca local para PDFs, TXT, Markdown e CSV, com leitor, anotações e destaques.
- Extração lexical, fichamentos editáveis e criação de flashcards.
- Planner com tarefas, objetivos, hábitos e sessões de foco.
- Laboratório de memória com recuperação ativa e agendamento heurístico de revisões.
- Analytics, exportação CSV, backup e restauração JSON.
- Temas Matcha, Twilight e Night, com controles de acessibilidade.
- PWA e cache de shell para uso offline das áreas compatíveis.
- Páginas públicas, metadados SEO, guias, glossário e documentos de arquitetura e operação.

### Limites desta versão

Não inclui inferência generativa, autenticação, sincronização em nuvem, colaboração em tempo real, extração OCR ou importação DOCX. A interface identifica os limites dos recursos que dependem de serviços externos. Consulte `docs/IMPLEMENTATION_STATUS.md` e `docs/RELEASE_CHECKLIST.md`.
