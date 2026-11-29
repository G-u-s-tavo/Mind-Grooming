# Arquitetura

## Princípios

1. **Local-first:** as funções essenciais não dependem de cadastro, servidor próprio ou conta de terceiros.
2. **Módulos conectados:** documentos e resultados de pesquisa alimentam materiais; materiais podem gerar flashcards; sessões e revisões alimentam os indicadores.
3. **Transparência de capacidade:** extração lexical não é IA semântica; metadados bibliográficos não garantem texto integral; tempo de uso não é compreensão.
4. **Progressive enhancement:** rede melhora pesquisa e extração de PDF; o planejamento, revisão, notas e materiais continuam locais.
5. **Dados portáveis:** backup JSON versionado e exportações de texto/CSV.

## Camadas

- `index.html` e páginas públicas: conteúdo institucional e educativo rastreável.
- `app/index.html`: shell da aplicação, navegação e regiões de acessibilidade.
- `src/app.js`: roteamento por hash, renderização de módulos, eventos e fluxos de domínio.
- `src/db.js`: persistência IndexedDB com coleções independentes.
- `src/utils.js`: escaping, datas locais, formatação, download, notificações e extração lexical.
- `app/app.css` e `site.css`: tokens, componentes, temas, layouts e breakpoints.
- `sw.js`: cache do shell e recursos estáticos locais.

## Persistência

Banco IndexedDB `mind-grooming-local`, versão 1:

- `tasks`, `goals`, `habits`, `habitLogs`
- `documents`, `notes`
- `flashcards`, `reviews`
- `sessions`, `materials`, `searches`, `learningSessions`

A chave de cada coleção é `id`. Os PDFs e arquivos importados são guardados como `Blob` na coleção `documents`. Preferências e cronômetro ativo usam LocalStorage (`mg-settings` e `mg-active-timer`).

O backup usa `format: mind-grooming-backup` e `schemaVersion: 1`. Blobs são serializados como Base64 e reconstruídos na importação. A restauração faz merge por ID e requer confirmação.

## Integrações externas

### Crossref

Consulta de metadados de obras por `query.bibliographic`. Os resultados podem incluir título, autores, ano, periódico/editora, DOI e URL. O acesso ao texto integral não é garantido.

### Europe PMC

Consulta de registros bibliográficos da área biomédica, incluindo resumo quando disponível, DOI e links associados.

### PDF.js

Biblioteca PDF.js 6.5.438, fixada por versão e carregada por CDN para extrair texto e páginas de PDFs no navegador. A aplicação preserva o arquivo se a extração não puder ser concluída; nesse caso, usa o visualizador PDF do próprio navegador.

## Segurança e privacidade

- O conteúdo importado e as anotações não são enviados automaticamente para IA ou nuvem.
- Os termos de pesquisa são encaminhados às APIs bibliográficas selecionadas pelo usuário.
- URLs externas são validadas para aceitar apenas HTTP e HTTPS.
- Conteúdo dinâmico proveniente de documentos e serviços externos é escapado antes de ser inserido no HTML.
- Não colocar tokens privados, chaves secretas ou credenciais de provedor de IA em arquivos entregues ao navegador.
- A aplicação não implementa autenticação, multiusuário, sincronização, colaboração ou backend nesta release.

## Decisões de evolução

Uma integração de IA deve ser intermediada por backend ou proxy seguro, com consentimento explícito, limites de custo, indicação do provedor, tratamento de erros e configuração de retenção. A sincronização futura exigirá identidade, criptografia em trânsito, política de conflito, exportação e exclusão. Nenhuma dessas dependências deve ser adicionada silenciosamente ao fluxo local existente.

## Documentação oficial das integrações

- [Crossref REST API](https://www.crossref.org/documentation/retrieve-metadata/rest-api)
- [Europe PMC RESTful Web Service](https://dev.europepmc.org/RestfulWebService)
- [Mozilla PDF.js](https://mozilla.github.io/pdf.js/getting_started/)
