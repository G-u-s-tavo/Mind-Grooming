# Design system

## Direção

A interface combina duas referências de linguagem visual, não de marca: dashboard analítico (navegação persistente, cartões de métricas, calendário, listas e gráficos) e planner editorial (serifas expressivas, papel claro, grids de calendário, metas e habit tracker). O resultado usa uma identidade própria, com informação legível antes da decoração.

## Temas e cores

### Matcha / claro

- Lime: `#A8FF70`
- Avocado: `#00883E`
- Pretty Pink: `#FFB8E7`
- Peach Fuzz: `#FFDAA2`
- Forest: `#092E00`
- Fundo de aplicação: `#F5F6ED`

### Night Skies / escuro

- Powdered Lime: `#D0FFA4`
- Night Skies: `#000181`
- Violet: `#E8A0FF`
- Blue Raspberry: `#006EE9`
- Sunny Skies: `#83E7FF`

### Twilight / intermediário

Um tema de transição com verde-azulado, superfícies acinzentadas, verde suave, rosa dessaturado e azul claro. É um conjunto próprio, não simplesmente uma opacidade entre o claro e o escuro.

## Tipografia

- DM Sans: navegação, controles, texto corrido e interface.
- DM Serif Display: títulos e destaques editoriais.
- Fontes de sistema como fallback quando fontes externas não carregarem.

## Composição

- Sidebar persistente em desktop; navegação deslizante em telas estreitas.
- Dashboard organizado em grades com métricas, tarefas, calendário e atalhos.
- Painéis com superfícies suaves, bordas de baixo contraste e espaçamento consistente.
- Hierarquia baseada em título, descrição, contexto e ação primária.
- Cores saturadas reservadas para ênfase, estado e diferenciação de tema.
- Gráficos derivados de registros reais, não de números demonstrativos.

## Responsividade

- Desktop: sidebar + conteúdo modular em duas ou três colunas.
- Tablet: sidebar recolhida e grades com menos colunas.
- Mobile: navegação em drawer, formulários em uma coluna, cartões refluídos e controles de toque.

## Acessibilidade

- Skip link, landmarks, rótulos de campos, nomes acessíveis nos ícones de ação e `aria-live` para atualizações.
- Contorno de foco visível.
- Controles de tamanho de fonte, tracking, altura de linha, fonte de sistema, contraste e movimento reduzido.
- O modo escuro altera tokens sem inverter imagens ou conteúdo arbitrariamente.
- Alvos de toque e legibilidade devem ser verificados em dispositivos reais antes de produção.
