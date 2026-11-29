# Mind Grooming

**Um ambiente local-first para aprender, pesquisar, organizar e revisitar conhecimento.**

Versão atual: **1.0.1**.

Esta é a primeira versão funcional do produto, com site público e aplicação de estudo. A interface combina o dashboard modular das referências com o tratamento editorial de planner: superfícies suaves, cartões de informação, calendários, visualizações compactas, tipografia serifada para títulos e três temas cromáticos.

## Iniciar localmente

Requisitos: Node.js 20 ou superior. Não há dependências npm de terceiros.

```bash
npm run dev
```

Abra `http://localhost:4173`. O servidor local é necessário para módulos JavaScript, IndexedDB e Service Worker funcionarem corretamente. Para encerrar, use `Ctrl+C`.

Também é possível usar um servidor estático equivalente, por exemplo `python3 -m http.server 4173`, executado na pasta do projeto.

## Módulos disponíveis

| Módulo | O que funciona nesta versão |
|---|---|
| Visão geral | Indicadores derivados dos dados locais, tarefas pendentes, agenda e atalhos. |
| Learning Studio | Roteiros estruturados por profundidade, repertório e conhecimento prévio. É um organizador de investigação, não uma IA que inventa explicações. |
| Research Hub | Consulta bibliográfica real ao Crossref e ao Europe PMC, filtros por fonte, ordenação por ano, histórico e salvamento na biblioteca. |
| Scientific Library | Importação local de PDF, TXT, Markdown e CSV; leitor, notas, marcações, favoritos e exportação de texto. |
| Knowledge Extractor | Síntese extrativa, termos recorrentes e fichamento editável a partir de documentos com texto. |
| Study Planner | Calendário mensal, tarefas, metas, rastreador de hábitos e cronômetro de sessões. |
| Memory Lab | Flashcards, baralhos, recuperação ativa, avaliação da lembrança e agendamento heurístico de revisões. |
| Progress Analytics | Tempo de estudo, tarefas e revisões registrados; filtros por período e exportação CSV. |
| Personalization Studio | Temas, tamanho de fonte, espaçamento, contraste, movimento reduzido, densidade e preferências de aprendizagem. |

A navegação lateral se adapta a tablet e celular: selecionar uma rota fecha o menu, o painel pode ser fechado pelo botão interno, pela camada externa ou com `Esc`, e o foco de teclado acompanha a navegação. A marca no topo do menu retorna à Visão geral; “Site institucional” abre o site público.

## Dados, privacidade e limites

- Não há conta, backend próprio, banco remoto ou sincronização entre dispositivos nesta versão.
- Tarefas, metas, hábitos, documentos, notas, flashcards, materiais e históricos são persistidos no IndexedDB do navegador. Preferências e cronômetro ativo usam LocalStorage.
- Limpar os dados do navegador, trocar de perfil ou perder o dispositivo pode remover os dados locais. Exporte backups JSON regularmente e guarde-os em local privado.
- O backup inclui os documentos importados. Arquivos maiores geram backups maiores.
- Pesquisas do Research Hub enviam os termos digitados às APIs públicas Crossref e/ou Europe PMC. Não envie informações privadas ou sensíveis como consultas.
- A extração de PDF usa PDF.js 6.5.438, carregado de um CDN por versão fixada. Se a biblioteca não estiver disponível, o PDF original continua salvo e pode ser aberto pelo visualizador do navegador, mas o texto não será extraído.
- Os formatos de importação desta versão são PDF, TXT, Markdown e CSV. DOCX, imagens, OCR e importação de ZIP não estão ativos.
- As sínteses são extrativas e baseadas no texto fornecido. Elas não são resumos semânticos nem validações científicas.
- O Learning Studio organiza perguntas e etapas de estudo; não gera conhecimento factual por IA. Nenhum provedor de IA está conectado.
- As revisões usam intervalos heurísticos simples. Não é um algoritmo clínico ou uma garantia de retenção.
- O tempo registrado mede sessões finalizadas, não compreensão ou qualidade da aprendizagem.

## Verificação

```bash
npm run check
```

O verificador confere a sintaxe dos módulos JavaScript, a existência dos recursos locais referenciados pelas páginas HTML e os contratos estruturais das rotas, do drawer móvel e de seus estados de acessibilidade. Antes de publicar, complete os testes manuais e de acessibilidade descritos em `docs/RELEASE_CHECKLIST.md`.

## Publicação e SEO

O conteúdo público está nas páginas HTML da raiz. A aplicação pessoal está em `/app/` e recebe `noindex`. Antes de publicar, configure o domínio, revise os documentos legais e gere um sitemap:

```bash
SITE_URL=https://seu-dominio.example npm run sitemap
```

O sitemap não é gerado com um domínio fictício. Atualize também a linha `Sitemap:` em `robots.txt`. Sirva a versão publicada por HTTPS para habilitar o Service Worker fora de `localhost`.

## Estrutura

```text
mind-grooming/
├── index.html, sobre.html, recursos.html, ...  # conteúdo público
├── app/                                        # aplicação privada/local
├── src/                                        # lógica, IndexedDB e utilitários
├── assets/                                     # identidade visual
├── docs/                                       # arquitetura, design e uso
├── scripts/                                    # servidor e verificações
├── sw.js                                       # cache do app shell
└── manifest.webmanifest                        # metadados PWA
```
