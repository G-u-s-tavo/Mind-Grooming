# Estado da implementação

Esta tabela diferencia comportamento implementado de capacidades que exigem serviços não conectados.

| Área | Estado | Observação |
|---|---|---|
| Shell responsivo e navegação modular | Implementado | Navegação por hash, drawer móvel, atalhos de teclado. |
| Dashboard | Implementado | Indicadores calculados a partir de registros locais. |
| Learning Studio | Implementado, modo local | Produz roteiros investigativos estruturados; não gera explicação factual com IA. |
| Research Hub | Implementado, integração externa | Consulta Crossref e Europe PMC. Cobertura restrita às bases conectadas. |
| Scientific Library | Implementado com limites | PDF, TXT, MD e CSV até 25 MB; PDFs dependem do PDF.js para extração. |
| Leitor, notas e marcações | Implementado | Anotações e destaques vinculados ao documento e à página quando há seleção de texto. |
| Knowledge Extractor | Implementado, extrativo | Seleção de sentenças e termos frequentes; não é sumarização semântica. |
| Study Planner | Implementado | Calendário, tarefas, metas, hábitos e cronômetro local. |
| Memory Lab | Implementado | Flashcards, decks, sessão de evocação e intervalos heurísticos. |
| Progress Analytics | Implementado | Tempo, tarefas e revisões; não estima domínio cognitivo. |
| Personalization Studio | Implementado | Três temas e controles de leitura/apresentação. |
| Backup e restauração | Implementado | JSON com blobs e mesclagem por ID. Requer guarda segura do arquivo. |
| PWA / cache offline | Implementado para shell | Requer HTTP local ou HTTPS; consultas externas permanecem online. |
| IA generativa | Não conectada | Exigiria provedor/backend e política explícita de privacidade e custos. |
| OCR, DOCX e ZIP | Não implementado | Não anunciado como recurso ativo. |
| Conta, autenticação e sincronização | Não implementado | Armazenamento local por navegador/dispositivo. |
| Colaboração e compartilhamento | Não implementado | Os dados não são enviados a outros usuários. |

## Limites intencionais

A ausência de um serviço não é mascarada por conteúdo fictício. Não há artigos de demonstração apresentados como resultados, atividade inventada, métricas de aprendizagem fabricadas ou respostas de IA simuladas.


## Revisão 1.0.1

A navegação responsiva recebeu uma correção: a seleção de rotas fecha o menu lateral e deixa o novo módulo visível; o nome Mind Grooming retorna à Visão geral, enquanto o link institucional leva à página pública. O drawer tem fechamento explícito, backdrop, suporte a Escape, contenção de foco e estado inerte quando recolhido. As rotas e os estados estruturais do menu agora entram no verificador `npm run check`. A validação executada neste pacote é estática; os testes completos em navegadores móveis, leitores de tela e dispositivos físicos continuam listados no checklist de release.


### Verificações adicionais da revisão 1.0.1

O verificador também compara os nomes de `data-action` com os handlers de clique e os tipos de `data-form` com seus handlers de submissão, reduzindo o risco de controles sem implementação. As navegações principal e de preferências possuem rótulos próprios para tecnologias assistivas.
