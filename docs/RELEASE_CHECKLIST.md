# Checklist antes da publicação

## Produto e conteúdo

- [ ] Fazer teste ponta a ponta dos fluxos descritos em `USER_GUIDE.md`.
- [ ] Validar importação e leitura de PDFs reais, incluindo PDFs escaneados sem camada de texto.
- [ ] Testar exportação e restauração de backup com documentos de tamanhos diferentes.
- [ ] Confirmar comportamento com IndexedDB cheio, indisponível ou bloqueado pelo navegador.
- [ ] Rever todas as mensagens de erro e estados vazios.
- [ ] Revisar os textos de privacidade, termos e acessibilidade com orientação jurídica adequada antes de publicar.

## Interface e acessibilidade

- [ ] Testar desktop, tablet e celulares reais, em orientação retrato e paisagem.
- [ ] No drawer mobile, confirmar fechamento ao escolher cada rota, ao clicar fora, pelo botão de fechar e com `Esc`; conferir foco e estado `aria-expanded`.
- [ ] Testar navegação apenas por teclado, foco de modal e leitor de tela.
- [ ] Conferir contraste de todos os três temas, inclusive estados desabilitados e gráficos.
- [ ] Verificar zoom de 200% e tamanhos de fonte ampliados.
- [ ] Testar `prefers-reduced-motion` e controles de acessibilidade.
- [ ] Verificar alvos de toque e ausência de rolagem horizontal involuntária.

## Segurança e privacidade

- [ ] Confirmar que nenhum token, senha ou chave de API está no frontend.
- [ ] Revisar conteúdo não confiável e links externos.
- [ ] Confirmar que consultas enviadas ao Crossref/Europe PMC estão documentadas.
- [ ] Definir política de retenção antes de conectar um serviço de IA.
- [ ] Testar backup em ambiente local e manter uma cópia fora do dispositivo.

## SEO e publicação

- [ ] Definir domínio HTTPS e URLs canônicas.
- [ ] Executar `SITE_URL=https://seu-dominio.example npm run sitemap` com o domínio definitivo.
- [ ] Atualizar a linha `Sitemap:` em `robots.txt`.
- [ ] Publicar os documentos públicos com títulos, descrições e links internos coerentes.
- [ ] Verificar indexação do conteúdo público e `noindex` da aplicação local.
- [ ] Testar dados estruturados e páginas públicas na ferramenta de inspeção apropriada.

## Performance

- [ ] Medir Core Web Vitals em campo e em laboratório após a publicação.
- [ ] Metas recomendadas pelo Google para boa experiência: LCP até 2,5 s, INP abaixo de 200 ms e CLS abaixo de 0,1 no percentil 75.
- [ ] Verificar fontes externas, peso de PDF.js e tamanho dos arquivos transferidos.
- [ ] Confirmar que recursos essenciais continuam utilizáveis sem fontes ou APIs externas.

## Automação disponível

`npm run check` valida sintaxe JavaScript e referências locais de recursos HTML. Isso não substitui testes de navegador, testes de acessibilidade nem testes reais de integração com as APIs externas.
