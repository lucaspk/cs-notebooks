# Plano — deduplicação shared (`_shared/`, `lab-kit`, partials)

**Status:** Infra das fases 1–5 e revisão estrutural dos 61 capítulos concluídas. Em 2026-11-26: scaffold completo, componentes de laboratório, validação estática, consistência de metadados e quatro referências implementados. Testes reais de navegador excluídos por solicitação do usuário. Sem PR/push nesta sessão.
**Progresso curricular atual:** Fases0–5 concluídas no escopo aprovado. Fase5:84/84 capítulos publicados/revisados — dist_sys24, dist_res16, dist_cons18 e dist_ops26 — com quatro aceites e cenário integrado.214 testes locais verdes; evidências e limites em FASE5.md e WORKBOARD. Fase6 planejada em FASE6.md:74 capítulos (sec_eng34, soft_eng20, th_cs20),0 publicados. Próximo: criar sec_eng e implementar01–06. As ondas abaixo são registros históricos.
**Público:** agente que mantém a infraestrutura
**Contexto:** análise 80/20 de duplicação em ~60 capítulos e 5 livros — ver conversa que originou este arquivo.

## Objetivo

Reduzir cópias de `practice.js`, CSS, wiring de labs e esqueleto HTML **sem** quebrar o site estático (`file://`, GitHub Pages, sem bundler no browser). Livros e capítulos **novos** devem nascer já no padrão; capítulos **publicados** só migram em PRs explícitos e incrementais (não reescrita em massa).

## O que já está centralizado (não refatorar “de novo”)

| Área | Onde |
| --- | --- |
| Gabarito HTML a partir de markdown | `_tools/gabarito-lib.mjs`, `finalize-chapter.mjs`, `maintain-book.mjs` |
| Molde pedagógico | [README.md § Molde](README.md#molde-pedagógico-todos-os-livros-e-capítulos) |
| Novo livro | `_template-livro/`, `_tools/new-livro.mjs` |
| Persistência de campos/MC | `_shared/practice.js`; cinco pilotos migrados, scripts locais antigos mantidos durante transição |

## Restrições (obrigatórias)

Ler [AGENTS.md](AGENTS.md) e [WORKBOARD.md](WORKBOARD.md) antes de codar.

1. **Sem build obrigatório no visitante** — só `<script src="…">` e CSS; nada de Webpack/Vite no deploy.
2. **Sem `require()` no carregamento do browser** — `model.js` continua IIFE + `module.exports` para Node (`node --test`).
3. **Não reescrever em massa** capítulos publicados só para padronizar (regra do quadro).
4. **GABARITO.md** permanece fonte; não duplicar critérios em JS.
5. Após mudanças que toquem livros: rodar testes do livro afetado + `node _tools/refresh-workboard.mjs` se aplicável.

## Diagnóstico resumido

| Duplicação | Escala aproximada | Notas |
| --- | --- | --- |
| `practice.js` | 6 arquivos (~69–89 linhas) | Diff ≈ prefixo `playground_<slug>__` + `bindPredictionHints` + migração legacy só em `prog_conc` |
| `styles.css` | 5 arquivos | `prog_conc`, `math_disc`, `vv_eng` idênticos; `comp_net` +~3,6 KB (rede); `paradigms` +~4 KB |
| Mini-lab em `app.js` | 16+ caps (fase 0) | `#lab-host` + `innerHTML` + toggles + `onchange` |
| Step-lab em `app.js` | ~40 caps | `$`, `step`/`reset`, `render()`, DOM ← `snapshot` |
| Blocos HTML | dezenas de `index.html` | Checkpoint, MC (`choice-list`), nav, `observation` |
| `build-index.mjs` | 6 cópias por livro | Pequenas diferenças entre livros |
| `lib/` vs `model.js` | subutilizado | Ex.: `math_disc/lib/discrete.js` vs `evalConnective` copiado no cap. 01; `comp_net/lib/queue.js` só referenciado explicitamente no cap. 03 |

## Arquitetura alvo

```
cs-notebooks/
  _shared/
    practice.js      # persistência localStorage + MC + bindPredictionHints
    playground.css   # base visual (hoje ~20 KB comum)
    lab-kit.js       # helpers de wiring (toggles, stepper, $)
  comp_net/
    styles-overlay.css   # opcional: só classes específicas de rede
  _template-livro/       # aponta para _shared; não copia practice.js inteiro
  _template-livro/partials/   # snippets HTML (checkpoint, mc, nav)
  _tools/
    build-book-index.mjs      # unificado; wrappers finos por livro se necessário
```

### `practice.js` compartilhado

- **Entrada:** `<main data-chapter-id="…" data-book-slug="prog_conc" data-practice-mc="mc-ch01">` (ou inferir `book-slug` do primeiro segmento do path da URL quando `data-book-slug` ausente — útil em migração gradual).
- **Chave de storage:** `playground_${bookSlug}__${chapterId}` (compatível com chaves atuais).
- **Incluir** `bindPredictionHints()` em todos os livros (já existe em `vv_eng`/`prog_conc`; unificar comportamento).
- **Migrar** `migrateLegacyStore()` de `prog_conc` para o shared (só roda no capítulo `01-concorrente-paralelo`).
- **HTML dos capítulos:** trocar `../../practice.js` por `../../../_shared/practice.js` (ajustar profundidade) **ou** manter symlink/cópia gerada por `maintain-book` — preferir path relativo único documentado no template.

### CSS compartilhado

- Extrair o CSS comum (hash idêntico em três livros) para `_shared/playground.css`.
- Cada livro: `<link href="../../_shared/playground.css">` + opcional `../../styles.css` ou `styles-overlay.css` com delta.
- `index.html` raiz do hub: hoje usa `prog_conc/styles.css` — passar a `_shared/playground.css`.
- `new-livro.mjs`: copiar/gerar overlay mínimo, não duplicar os 20 KB inteiros.

### `lab-kit.js`

API mínima sugerida (nomes ajustáveis; manter global `PlaygroundLab` ou `window.PlaygroundLab`):

```javascript
// Utilitário
PlaygroundLab.$ = (id) => document.getElementById(id);

// Caps finos (fase 0): checkboxes, selects, inputs simples
PlaygroundLab.mountToggles(hostSel, {
  markup: '...', // ou builder declarativo fields: [{ id, type, label }]
  readState: () => ({ ... }),
  render: (state) => string | void, // atualiza #out
  onInit?: () => void,
});

// Caps ouro: simulação por passos
PlaygroundLab.mountStepper({
  stepId, resetId, clockId?, // ids dos controles já no HTML
  getPlan: () => plan,
  snapshot: (plan, time) => view,
  paint: (view) => void,      // atualiza DOM a partir de view
  onReset?: () => void,
});
```

- **Não** colocar lógica de domínio no kit — só wiring DOM.
- Domínio permanece em `model.js` / `lib/`.

### Partials HTML (build-time / autoragem)

Arquivos em `_template-livro/partials/`:

| Partial | Uso |
| --- | --- |
| `checkpoint.html` | Seção checkpoint padrão (2 textareas) |
| `mc-block.html` | Radios + justificativa dupla + `model-answer` placeholder |
| `chapter-nav.html` | Nav topo/rodapé (placeholders `{{prev}}`, `{{next}}`, `{{title}}`) |
| `observation.html` | `aside.observation` esqueleto |

**Implementação:** pode ser só documentação + snippets copiados pelo agente ao criar capítulo, **ou** função em `_tools/scaffold-chapter.mjs` que injeta partials — fase 2 opcional.

### `build-index.mjs` unificado

- `_tools/build-book-index.mjs --slug comp_net` lê `capitulos/MAPEAMENTO.md` + metadados do README do livro.
- Substituir corpo duplicado nos 6 `capitulos/_tools/build-index.mjs` por `import` + reexport ou script de 3 linhas.

### Padrão `lib/` (livros novos)

1. Funções puras em `<slug>/lib/*.js` + `node --test`.
2. `model.js` fino: reexporta API no global (`XxxLab`) e `module.exports` para testes do capítulo quando fizer sentido.
3. Browser: `<script src="../../lib/foo.js" defer>` antes de `model.js` **quando** a lógica for compartilhada entre caps (padrão já usado em `comp_net/capitulos/03-perda-fila-esgotada`).

Documentar no `lib/README.md` do livro e uma linha em [AGENTS.md](AGENTS.md) após fase 5.

## Implementação em fases

Cada fase = PR revisável; testes verdes antes de merge.

### Fase 1 — `_shared/practice.js` (prioridade máxima, baixo risco)

**Escopo**

- Criar `_shared/practice.js`.
- Atualizar `_template-livro/` e `_tools/new-livro.mjs` para referenciar shared (não duplicar arquivo no novo livro).
- Piloto: **um** capítulo por livro com path novo para shared + confirmar localStorage e MC (sugestão: `vv_eng/capitulos/01-falha-reproduzivel`, `comp_net/capitulos/01-pontos-extremos-servico`).
- Manter `/<livro>/practice.js` como reexport de uma linha apontando para shared **ou** deprecar com comentário — decisão do implementador; preferir reexport 2 linhas para não quebrar 50+ HTML de uma vez.

**Critérios de aceite**

- [x] Novo livro via `new-livro.mjs` não contém cópia completa de `practice.js`.
- [ ] Piloto: campos e MC persistem após reload.
- [ ] `prog_conc` cap. 01: migração legacy ainda funciona se testada manualmente.

### Fase 2 — `_shared/playground.css`

**Escopo**

- Extrair CSS comum; overlays em `comp_net/` e `paradigms/` se necessário.
- Atualizar hub `index.html`, `_template-livro`, `new-livro.mjs`.
- Piloto: mesmo conjunto de caps que fase 1 + abrir no browser (visual inalterado).

**Critérios de aceite**

- [ ] Três livros “base” referenciam shared sem regressão visual óbvia.
- [ ] `comp_net` mantém tabelas/listas de rede (classes específicas preservadas).

### Fase 3 — `_shared/lab-kit.js` + 2 caps piloto

**Escopo**

- Implementar `mountToggles` e `mountStepper`.
- Refatorar **1 cap fino** (ex.: `vv_eng/capitulos/01-falha-reproduzivel` ou `math_disc/01-proposicoes-conectivos`) e **1 cap ouro** (ex.: `comp_net/capitulos/07-arp-primeiro-salto` — só extrair stepper/toolbar, não o DOM rico).
- Adicionar `<script src="…/_shared/lab-kit.js">` no template antes de `app.js`.
- Documentar padrão em `_template-livro/capitulos/README.md` ou snippet no TEMPLATE.

**Critérios de aceite**

- [x] `node --test` dos dois caps piloto verdes.
- [x] `app.js` piloto reduzido essencialmente a config + chamadas ao kit.
- [ ] Comportamento do lab idêntico ao antes (smoke manual).

### Fase 4 — partials + scaffold (opcional mas alto valor para caps novos)

**Escopo**

- Criar `partials/` e, se couber, `_tools/scaffold-chapter.mjs` (args: livro, slug, título).
- Não migrar caps antigos em massa.

**Critérios de aceite**

- [ ] Agente consegue gerar capítulo 01 mínimo a partir do scaffold alinhado ao [molde](README.md#molde-pedagógico-todos-os-livros-e-capítulos).
- [x] `finalize-chapter` continua passando.

### Fase 5 — `build-book-index.mjs` + política `lib/`

**Escopo**

- Unificar gerador de sumário.
- Atualizar [AGENTS.md](AGENTS.md) com `data-book-slug`, paths `_shared`, uso de `lab-kit` e `lib/` first.
- Entrada no **Diário** do WORKBOARD ao concluir.

**Critérios de aceite**

- [x] `node` rebuild de índice para os 5 livros sem diff inesperado (ou diff só de links se intencional).
- [x] README/AGENTS apontam para `plan.md` como referência de infra.

## Migração gradual dos capítulos existentes

| Ação | Quando |
| --- | --- |
| Capítulo **novo** | Obrigatório: `_shared` + `lab-kit` se aplicável + partials |
| Capítulo **em edição** (reivindicado no WORKBOARD) | Migrar scripts/CSS se o agente já estiver no arquivo |
| Capítulo estável publicado | Só se houver ticket/onda explícita (ex.: “enriquecimento fase 0”) |

**Reexports temporários** (`/<livro>/practice.js` → reexport) são aceitáveis até todos os `index.html` apontarem para `_shared`.

## Testes

```bash
# Por livro (ajustar glob)
node --test comp_net/lib/*.test.js comp_net/capitulos/*/model.test.js
node --test prog_conc/capitulos/*/model.test.js
node --test paradigms/capitulos/*/model.test.js math_disc/capitulos/*/model.test.js vv_eng/capitulos/*/model.test.js

# Manutenção após tocar gabaritos/índices
node _tools/maintain-book.mjs <slug>
node _tools/refresh-workboard.mjs
```

Smoke browser: abrir capítulo piloto via `file://` (com `local-links.js` se necessário) e via Pages se disponível.

## Referências no repositório

| Referência | Caminho |
| --- | --- |
| Capítulo ouro (densidade) | `comp_net/capitulos/07-arp-primeiro-salto/` |
| Mini-lab típico | `vv_eng/capitulos/01-falha-reproduzivel/app.js` |
| Lib compartilhada (rede) | `comp_net/lib/queue.js`, cap. `03-perda-fila-esgotada` |
| Lib subutilizada (discreta) | `math_disc/lib/discrete.js` vs `capitulos/01-…/model.js` |
| `practice.js` canônico completo | `prog_conc/practice.js` (inclui legacy + hints) |

## Handoff para o agente implementador

1. Reivindicar linha no [WORKBOARD.md](WORKBOARD.md): livro `infra` ou `_shared`, slugs `fase-1-practice` etc.
2. Implementar **Fase 1** primeiro; só então Fase 2.
3. Não misturar enriquecimento pedagógico de capítulo com refactor de infra no mesmo PR grande.
4. Ao fechar cada fase: testes, breve nota no **Diário** do WORKBOARD, remover reivindicação.
5. Marcar seções deste `plan.md` com data/PR quando cada fase concluir (editar **Status** no topo).

## Fora de escopo (explícito)

- Bundler, ES modules no browser, framework de componentes no cliente.
- Reescrita pedagógica de todos os caps da fase 0.
- Unificar todos os `model.js` em um único módulo por livro (só evitar cópia via `lib/` quando a função já existir).

---

*Documento gerado para handoff entre agentes. Origem: auditoria 80/20 de duplicação em `cs-notebooks`.*
## Entrega — 2026-11-25
- Fase 1: shared practice e pilotos cap. 01 dos cinco livros; scripts antigos preservados para migração gradual.
- Fase 2: base completa em _shared/playground.css; styles.css locais são imports + deltas. Novos livros copiam apenas o import.
- Fase 3: lab-kit e pilotos vv_eng/01 e comp_net/07; testes exercitam os controles, cache e reset.
- Fase 4: quatro partials documentados para autoria manual; scaffold executável opcional não necessário.
- Fase 5: gerador único com wrappers de três linhas. MAPEAMENTO define sequência; index-metadata.json guarda textos editoriais; index-template.html preserva layouts existentes. README de cada livro continua fonte pedagógica; metadados visuais explícitos evitam extrair informações de prosa livre.
- Correção adicional: sincronização de gabarito idempotente, sem acumular indentação.
- Verificação: maintain-all, testes dos cinco livros e shared, teste de rebuild idêntico e resolução de recursos, geração de livro temporário (removido depois).
- Smoke visual via file:// tentado, mas o Chrome encerrou antes de produzir DOM. Não foi validado no Pages.

## Revisão geral de laboratórios — 2026-11-25

Revisão de código e estrutura dos 61 capítulos publicados, autorizada pelo usuário. Esta revisão não equivale a inspeção visual em navegador.

| Livro | Capítulos revisados | Resultado |
| --- | --- | --- |
| comp_net | 01–08 (8) | Layouts próprios preservados; margens compartilhadas para métricas e tabelas, rodapé de controles ajustado |
| prog_conc | 01–29 (29) | Toolbar/comparações preservadas; métricas, listas e logs diretos recebem margens compartilhadas |
| paradigms | 01–08 (8) | Cap. 01 preservado; caps. 02–08 recebem espaçamento de compact-lab para controles soltos |
| math_disc | 01–09 (9) | Nove mini-labs com cabeçalho, padding, controles e resultado; exemplos fixos apresentam a entrada |
| vv_eng | 01–07 (7) | Cap. 01 com cartões de evidência; outros seis com mini-lab compartilhado, campos rotulados e saída destacada |

### Concluído e verificado
- [x] CSS compartilhado de mini-lab: entradas, checkboxes, saída e adaptação móvel.
- [x] Removida instrução para alterar controles nos exemplos que não possuem controles.
- [x] Rótulos de campos em pirâmide, AAA, invariantes, conectivos e indução.
- [x] Resultado dos mini-labs anunciado por role=status/aria-live.
- [x] Manutenção dos cinco livros e 107 testes automatizados verdes.
- [x] Geração de livro sem cópia de practice.js, rebuild idêntico de índices e testes de controles dos pilotos (entrega anterior).

### Pendências e limites
- [ ] Inspeção visual em navegador, desktop e móvel, cobrindo mini-lab, compact-lab, redes, concorrência e laboratório de evidências. Chrome encerrou no ambiente na tentativa anterior.
- [ ] Smoke file:// com persistência real após reload; testes atuais usam DOM/storage simulados.
- [ ] Smoke no GitHub Pages após publicação.
- [ ] Commit/PR/push, quando solicitado.
- Migração dos scripts practice.js e wiring de todos os capítulos é gradual; só cinco pilotos de persistência e dois de lab-kit foram migrados. Não é requisito migrar todo o acervo para concluir a infraestrutura.
- Snippets manuais e scaffold executável entregues; veja atualização de 2026-11-26.
- Débito histórico de labs fixos: resolvido na onda de enriquecimento da Fase 0 em 2026-11-26; ver entrega abaixo.


## Geração futura — entrega 2026-11-26
- [x] Scaffold completo: HTML, chapter.json, gabarito, modelo, teste e app com quatro tipos de lab.
- [x] Proteção contra sobrescrita; draft bloqueia publicação; conteúdo e domínio exigem revisão antes de status ready.
- [x] Componentes com layout: campos rotulados, seleções, resultados, tabela com caption e simulação por passos.
- [x] Validação estática integrada a finalize-chapter: IDs, rótulos, recursos/navegação locais, placeholders em HTML e gabarito, radios e status.
- [x] Índices rejeitam números/slugs duplicados no mapa e metadados inválidos, duplicados ou divergentes.
- [x] Quatro referências completas em _template-livro/lab-examples, copiadas para livros novos.
- [x] Testes Node para geração dos quatro tipos, recusa de sobrescrita, bloqueio de draft, validação, metadados e escape dos componentes.

### Decisões e limites atuais
Testes reais de navegador estão fora do escopo por solicitação explícita do usuário em 2026-11-26. As pendências históricas de smoke acima não são tarefas de automação a executar nesta entrega.
O scaffold gera conteúdo pedagógico de rascunho, não inventa um capítulo pronto sobre um tema arbitrário. A publicação exige conteúdo curado e adaptação do modelo de referência.
Validação estrita roda no capítulo passado a finalize-chapter. maintain-all continua verificando o acervo com as regras anteriores para não bloquear toda manutenção por rótulos legados; capítulos antigos podem precisar de correção ao serem finalizados individualmente.
Migração de todo o acervo para componentes segue gradual. Não houve reescrita dos capítulos publicados nesta entrega.

Validação final desta entrega: 114 testes Node verdes; maintain-all e git diff --check verdes.


## Enriquecimento da Fase 0 — 2026-11-26
Concluídos os 24 capítulos: matemática discreta 9/9, V&V 7/7 e paradigmas 8/8.
- Conceitos e exemplos corretos antes de previsões; exercícios específicos, alternativas plausíveis, transferência e critérios completos nos gabaritos.
- Matemática: domínio/predicado, conjuntos, relações com domínio explícito, soma/indução, prova por selos com quatro bases, grafo dirigido e contagem com/sem repetição. Entradas manipuláveis; contagens grandes usam BigInt para exatidão.
- V&V: custo ilustrativo de suíte, Arrange/Act/Assert executado, dependências simuladas, ordem TDD e propriedades de ordenação que distinguem ordem de preservação.
- Paradigmas: laboratório rico de soma preservado; comparação de ordem de funções, composição com dependência substituível, validação de conta, conversão explícita e escalonamento com incremento perdido.
- Persistência compartilhada nos 24; lógica matemática reutilizada via lib; apps novos usam componentes. Gabarito somente no collapse final.
- Validação final: 138 testes Node, maintain-all e validação estática dos 24 capítulos verdes. Nenhum teste real de navegador.
Limites conscientes: banco, threads e checagem estática real não são executados; ranking de paradigma e custos de testes são heurísticos didáticos. Testes de propriedades usam casos escolhidos, sem gerador automático. Esses limites constam nas páginas e no WORKBOARD.


## Aplicação do padrão em Redes — fechamento 2026-11-27

- [x] Roteiro curricular de `comp_net` concluído: 31/31 capítulos, distinto das fases técnicas de infraestrutura deste plano.
- [x] Capítulos 26–31 usam biblioteca pura `lib/operations.js`, componentes compartilhados e gabaritos sincronizados; modelos e apps compatíveis com scripts clássicos.
- [x] Corrigidos quatro IDs de controles dos capítulos 11/12/20/23 que violavam o contrato do componente; regressão valida os campos dos 23 labs por componentes com a implementação real em Node/VM.
- [x] Gabaritos legados 01–08 reposicionados após limites; todos os 31 únicos e fechados, sem reescrever critérios.
- [x] Fechamento: 100 testes de Redes/infra, 541 testes e 25 suítes na regressão dos nove livros; maintain-all e manutenção idempotente verdes.

Testes reais de navegador continuam excluídos por preferência do usuário; publicação/commit/push não executados. Próxima fase curricular é dados/performance, registrada em LIVROS.md e WORKBOARD.md.

### Aplicação em Bancos — início curricular em 2026-11-27

Livro `db_sys` criado com roteiro de 26 capítulos, capítulo ouro 01 publicado, gabarito e laboratório por componentes. Reutiliza a infraestrutura existente sem introduzir outra cópia de prática ou CSS base. 02–26 são planejamento; `perf_eng` ainda não criado. Isto registra progresso curricular, sem alterar o estado das fases técnicas deste plano. Validação Node/VM e estática, sem testes reais de navegador.

### Bancos — onda de fundamentos em 2026-11-28

`db_sys` agora 4/26: publicados 02-modelo-relacional-esquema, 03-select-projecao-filtro e 04-null-logica-tres-valores. Domínio compartilhado em lib/relational.js com adaptadores browser/Node; componentes existentes, sem mudança de infraestrutura. Gabaritos e navegação sincronizados; 24 testes Node/VM, validação estática e manutenção idempotente. Próximos 05–07; 05–26 e perf_eng ainda planejados. Sem testes reais de navegador ou banco.

### Bancos — consultas e esquema em 2026-11-29

- [x] Capítulos 05–10 publicados: JOIN, OUTER JOIN, agregações, EXISTS, paginação e normalização; db_sys 10/26.
- [x] Biblioteca pura query-design.js, seis adaptadores e apps por componentes; navegação 04–10 e gabaritos sincronizados.
- [x] 38 testes Node/VM, validação estática 01–10, recursos, gabaritos finais fechados e manutenção idempotente.

11–26 e perf_eng continuam planejados; próxima onda curricular 11–13. Sem mudança nas fases técnicas deste plano, sem testes reais de navegador ou banco. Os modelos não interpretam SQL, medem custo nem oferecem snapshot de paginação.

### Bancos — armazenamento e transações até20 em 2026-11-29

- [x] Publicados 11–20: evolução de esquema, páginas, B+ tree, índices compostos, planos, JOIN físico, atomicidade, isolamento, locks e MVCC; db_sys20/26.
- [x] Bibliotecas puras storage.js/transactions.js, dez apps por componentes e gabaritos sincronizados; navegação10–20.
- [x] Adaptadores normalizam IDs com hífen e selects numéricos; VM usa campos reais e strings como no DOM.
- [x] 61 testes Node/VM, validação estática01–20, recursos, gabaritos finais fechados, sintaxe e manutenção idempotente.

21–26 e perf_eng seguem planejados; próxima onda21–23. Sem testes reais de navegador ou banco. Não altera o aceite das fases técnicas deste plano. Custos, isolamento, falhas e retenção são modelos sob hipóteses explícitas.


### Bancos — fechamento do livro em 2026-11-29

- [x] Publicados21–26: serializabilidade, WAL, recuperação, backup, replicação introdutória e design integrado. **db_sys26/26, aceite do livro concluído**.
- [x] recovery-design.js puro, seis adaptadores/apps, exercícios específicos e gabaritos completos; navegação20–26 e sumário regenerados.
- [x] 81 testes Node/VM (70 livro + 11 infra): matrizes de log/flush/checkpoint/cadeia/barreiras, invariantes de reservas e seis apps clássicos com campos reais/selects string.
- [x] Validação estática01–26, recursos, gabaritos únicos finais fechados, sintaxe, manutenção idempotente e diff verdes; catálogo/roteiro/quadro atualizados.

Fase4 curricular ainda em andamento: próximo passo é preparar roteiro, critérios e capítulo ouro de perf_eng, ainda não criado. Nenhum capítulo de db_sys apenas planejado. Protocolos22/23 distintos e declarados; sem banco/navegador reais, ARIES/SSI, consenso ou métricas reais de RPO/RTO. A entrega curricular não muda o aceite histórico das fases técnicas de infraestrutura deste plano.


### Performance — início curricular em 2026-11-30

- [x] Criado perf_eng pela ferramenta canônica; roteiro24 e critérios de aceite em quatro ondas.
- [x] 01-medir-antes-otimizar com carga, aquecimento, deriva de ordem e instrumentação; modelo puro, lab por componentes, aplicação/checkpoints e gabarito completo.
- [x] 15 testes Node/VM (4 livro +11 infra), validação estática, gabarito único final fechado, recursos, sintaxe, manutenção idempotente e diff verdes.

Próxima onda02–04: latência/throughput, distribuições/percentis e experimentos/variabilidade. 02–24 somente planejados. Fase4 permanece em andamento. Sem benchmark/navegador real; não modifica o aceite das fases técnicas deste plano.

### Performance — onda02–10 concluída em 2026-11-30

- [x] Publicados02-latencia-throughput,03-distribuicoes-percentis,04-experimentos-variabilidade,05-profiling-caminho-critico,06-amdahl-orcamento,07-utilizacao-saturacao,08-fila-servidor,09-lei-little,10-variabilidade-filas.
- [x] Contexto/exemplo antes da previsão, labs com unidades/fronteiras, comparação, MC com justificativa dupla, aplicação, checkpoints e gabaritos finais completos.
- [x] Domínio compartilhado em perf_eng/lib; modelos puros browser/Node, teste de agendas por ticks e de integral de população, scripts clássicos em VM com campos reais.
- [x] Navegação01–10, sumário/mapa, README/catálogos/WORKBOARD e manutenção sincronizados.

Validação: `node --test _tools/*.test.mjs _shared/*.cjs perf_eng/lib/*.test.cjs perf_eng/capitulos/*/model.test.cjs` —35 verdes (24 livro +11 infra); estática dos10, recursos, gabaritos únicos fechados após limites, sintaxe e idempotência. Não altera o aceite histórico das fases técnicas. Sem benchmark/navegador real, commit ou push.

Estado curricular: db_sys26/26;perf_eng10/24. Próximos11–14 (pools, admissão, timeout, retries);11–24 somente planejados. Aceite do livro e Fase4 ainda pendente. Limites específicos em perf_eng/README.md e capítulos: modelos determinísticos sem medição real/inferência estatística, tetos necessários sem promessa de latência, filas finitas sem equilíbrio presumido e Little com bordas explícitas.

## Entrega curricular — performance11–20 (2026-12-04)

- [x] Pools/CPU/I/O, admissão e espera externa, timeout/cancelamento, retries com orçamento/backoff.
- [x] Cache frio/custo, LRU/FIFO/localidade, N+1/batching, acesso versus lock, alocação/retenção/GC, banda/latência/profundidade.
- [x] Dez labs, gabaritos completos, navegação01–20, mapa, sumário e catálogo atualizados.
- [x] 57 testes locais Node/VM (46 livro +11 infra); manutenção, validação estática, gabaritos finais fechados e idempotência.
- [x] Concluir21–24 e aceite integrado (2026-12-04): cauda/fan-out, carga aberta/fechada, capacidade/SLOs e projeto mínimo.

Estado atual: db_sys26/26; perf_eng20/24,21–24 apenas planejados. Fase4 ainda em andamento. Modelos determinísticos com limites explícitos; sem benchmarks, navegador ou serviços reais. Não confundir esta fase curricular com as fases históricas de infraestrutura acima.

## Fechamento da Fase4 curricular — 2026-12-04

- [x] Publicados21-tail-fanout,22-carga-aberta-fechada,23-capacidade-slos,24-design-performance-minimo; perf_eng24/24.
- [x] Modelos teóricos de máximo/correlação, agendas aberta/fechada, grade de carga com erros/latência/folga e projeto comparativo sob contrato comum.
- [x] Labs/gabaritos completos, navegação01–24, mapa/sumário/hub/README/LIVROS/WORKBOARD atualizados.
- [x] Aceite do livro:67 testes locais (56 livro +11 infra); aceite integrado db_sys/perf_eng:137 (126 livros +11 infra),50 páginas validadas, recursos/gabaritos/navegação e manutenção idempotente.

**Fase4 concluída no escopo aprovado: db_sys26/26 + perf_eng24/24.** Sem banco, benchmark ou navegador reais. Limitações e evidências nos READMEs; simulação finita e dados preservados por hipótese não garantem desempenho/correção em produção. Registros de ondas acima são históricos e não alteram as fases técnicas deste plano.

Próximo trabalho curricular: detalhar roteiros e critérios de aceite da Fase5 (sistemas distribuídos, operação e cloud) antes da autoria. Ainda não iniciado neste fechamento.


## Fase 5 curricular — abertura (2026-12-14)

Não altera as fases técnicas anteriores deste plano. Fases0–5 curriculares concluídas; fechamento da Fase5 registrado ao final.

- [x] Roteiro detalhado em FASE5.md: quatro livros,84 slugs, objetivos, dependências, ondas e aceite integrado.
- [x] Criar dist_sys com MAPEAMENTO de24 capítulos e sumário que distingue publicação de planejamento.
- [x] Publicar01-falhas-parciais com modelo puro, lab manipulável, exemplo anterior à previsão, MC/refutações, aplicação, checkpoints e gabarito final fechado.
- [x] Testes locais:16 verdes (5 capítulo +11 infra), referência independente para3600 combinações, VM clássica; manutenção, recursos e idempotência.
- [x] Corrigir resumo de LIVROS.md, atualizar catálogo, hub e WORKBOARD.
- [x] Publicar dist_sys02–06.
- [x] Publicar dist_sys07–12.
- [x] Publicar dist_sys13–16.
- [x] Publicar dist_sys17–20.
- [x] Publicar dist_sys21–24 e concluir aceite do núcleo (24/24).
- [x] Criar dist_res e seu MAPEAMENTO de16 slugs.
- [x] Publicar/revisar dist_res01–10 com labs, exercícios e gabaritos.
- [x] Publicar dist_res11–16 e concluir aceite do livro.
- [x] Concluir dist_ops26 e aceite integrado da Fase5 (núcleo, resiliência e consenso já aceitos).
- [x] Criar dist_cons e MAPEAMENTO de18 slugs; publicar/revisar01–07.
- [x] Publicar/revisar dist_cons08–12 (Paxos e Raft).
- [x] Publicar dist_cons13–18 e concluir aceite do livro.
- [x] Criar dist_ops e mapa/metadados26; publicar/revisar01–06.
- [x] Publicar/revisar dist_ops07–10: orquestração e Kubernetes.
- [x] Publicar/revisar dist_ops11–17: modelos cloud, domínios, computação, rede, armazenamento e acesso.
- [x] Publicar/revisar dist_ops18–22: elasticidade, eventos, IaC e custos.
- [x] Publicar/revisar dist_ops23–26 e concluir aceite do livro.
- [x] Concluir aceites dos quatro livros e cenário integrado de fechamento.

Modelo da abertura tem uma tentativa, efeito atômico durável e tempo global didático; não implementa recuperação/retries/RPC reais. Sem testes reais de navegador, cluster ou cloud. Nenhum commit/push executado nesta entrega.


### Fase5 — onda02–06 concluída (2026-12-14)

Sincronia, canais, relógios físicos e causalidade escalar/vetorial implementados; dist_sys6/24, fase6/84. Bibliotecas puras, testes adversos e referências independentes, scripts clássicos em VM:29 testes verdes (18 livro+11infra). Validação estática/navegação/recursos/gabaritos finais e manutenção idempotente. Roteiro, sumários, catálogo e quadro atualizados. Modelos finitos, sem detector perfeito, relógio físico compartilhado ou protocolo real; sem navegador/rede reais. Próxima onda07–10; aceite do livro/fase pendente.


### Fase5 — onda07–12 concluída (2026-12-14)

Seis capítulos de consistência e replicação inicial; dist_sys12/24, fase12/84. Históricos completos com testemunha e precedência; prefixos causais com violação histórica preservada; convergência com hipóteses explícitas; log durável/aplicado e ACKs na perda do líder. Fontes primárias vinculadas. Quarenta e seis testes locais verdes (35 livro+11infra), permutações/ticks independentes e12 apps em VM. Estática dos12, recursos/navegação, gabaritos únicos finais fechados, sintaxe e manutenção idempotente. Nenhum teste real de navegador/banco/rede. Próximos13–16; aceite da fase pendente; sem commit/push.


### Fase5 — onda13–16 concluída (2026-12-14)

Quatro capítulos de quóruns/conflitos/reparo/CRDTs; dist_sys16/24, fase16/84. Labs, exemplos prévios, exercícios e gabaritos completos. convergence.js e referências primárias nos aprofundamentos.58 testes locais verdes (47 livro+11infra), interseções, versões, referência por caminhos mínimos de reparo e propriedades algébricas de merge/contagem única. Estática dos16, navegação bidirecional, recursos/gabaritos, sintaxe e manutenção idempotente. Sem rede/banco/navegador reais, commit ou push. Limites em capítulos/README; próxima onda17–20; aceite do livro/fase ainda pendente.


### Fase5 — onda17–20 concluída (2026-12-14)

Particionamento, hash consistente, migração e CAP: dist_sys20/24 e fase20/84. Quatro labs com exemplos prévios, exercícios e gabaritos completos finais fechados; placement.js puro.68 testes locais verdes (57 livro+11infra), roteamento/carga, anel por distância circular, log de migração independente e histórico CAP. Vinte apps clássicos em VM, estática/recursos/navegação, sintaxe e manutenção idempotente verificados. Sem navegador/cluster/rede reais, commit ou push. Restam21–24 e aceite do núcleo; demais livros planejados.


### Fase5 — núcleo concluído (2026-12-14)

Dist_sys24/24 publicados e revisados, aceite do livro concluído; fase24/84. Sessões,2PC,invariantes e projeto integrado com labs/exercícios/gabaritos completos.78 testes locais verdes (67 livro+11infra),24 apps clássicos em VM, estática/recursos/navegação, gabaritos finais fechados, sintaxe e manutenção idempotente. Limites em dist_sys/README.md. Sem rede/cluster/navegador reais, commit ou push. Demais livros ainda não criados: dist_res16,dist_cons18,dist_ops26. Próxima abertura sugerida dist_res01–06; aceite integrado da fase continua pendente.


## Fase5 — resiliência01–10 (2026-12-15)

Dist_res criado e10/16 publicados/revisados; fase34/84. Orçamentos, cancelamento, retries/backoff, jitter, idempotência, retenção, entrega/ACK, outbox/inbox, ordem/partições e backpressure.33 testes locais verdes (22 livro+11infra);10 apps em VM com campos reais, modelos versus referências por ticks/tabelas/itens, casos adversos e fronteiras. Estática, recursos, navegação, sumário, gabaritos únicos finais fechados, sintaxe e manutenção idempotente. Roteiro/hub/PWA/quadro atualizados; sem navegador/broker/banco/cluster/cloud reais. Evidências/limites em dist_res/README.md. Próximos11–16 e aceite do livro; dist_cons18 e dist_ops26 não criados, aceite integrado da fase pendente.


## Fechamento de Resiliência — 2026-12-15

Concluídos dist_res11–16 e aceite do livro16/16; Fase5:40/84 publicados. Circuit breaker/sondagem, pools, saga com estorno pendente/retomado, prioridades sob orçamento, domínios correlacionados/capacidade e projeto integrado de compra com resposta perdida.46 testes locais verdes (35 livro+11infra),16 apps em VM, estática/recursos/navegação/gabaritos finais fechados/sintaxe e manutenção idempotente. Evidências e limites em dist_res/README.md. Sem testes reais de navegador ou serviços externos. Próximo passo: criar dist_cons e seu MAPEAMENTO18, publicar01–07; dist_ops26 e aceite integrado permanecem pendentes (44 capítulos restantes). As entregas anteriores acima são históricas.


## Primeira onda de Coordenação e consenso — 2026-12-15

Criado dist_cons com MAPEAMENTO/metadados18,01–07 publicados/revisados e08–18 planejados. Laboratórios, exercícios e gabaritos completos; biblioteca pura de contratos, suspeita, voto persistente, interseção, validade temporal, fencing e agenda finita.26 testes locais verdes (15 livro+11infra), sete apps em VM com campos reais, validação estática, recursos, navegação, sumário7/18, gabaritos únicos finais fechados e manutenção idempotente. Limites em dist_cons/README.md: eleição mínima não implementa Raft, agenda finita não prova FLP, relógios/estado durável/emissor têm hipóteses declaradas. Hub/catálogo/PWA/quadro atualizados. Fase5:47/84 publicados; próximos dist_cons08–12,37 capítulos restantes e aceites de consenso/integrado pendentes. Dist_ops26 ainda não criado. Sem navegador, rede, cluster ou serviços externos reais. Entregas anteriores são históricas.


## Fechamento de Coordenação e consenso — 2026-12-16

Concluídos08–18; dist_cons18/18 publicados/revisados e aceite do livro concluído.49 testes locais verdes (38 livro+11infra),18 apps em VM com controles reais, validação estática, gabaritos únicos finais fechados, navegação/recursos, índice18/18 e manutenção idempotente. Modelo puro protocols.js cobre agendas e verificadores de Paxos, Raft, leituras, duas maiorias, snapshots, sessões, BFT e contrato composto; limites no README do livro. Não é simulador completo nem certificação de produção. Sem testes reais de navegador/rede/cluster/cloud. Hub/catálogo/PWA/quadro atualizados; Fase5:58/84,26 capítulos de dist_ops e aceite integrado pendentes. Próximo passo: criar roteiro local de operação/cloud e01–06. Registros anteriores são históricos.

## Operação/cloud — abertura01–06 (2026-12-16)

Dist_ops6/26 publicados/revisados, roteiro completo26 registrado antes da autoria. Seis laboratórios/exercícios/gabaritos e biblioteca pura de contratos operacionais.24 testes locais verdes (13 livro+11infra), seis apps em VM com campos reais/opções, matrizes de domínio, estática/recursos/navegação/índice6/26/gabaritos finais únicos fechados/sintaxe/manutenção idempotente. [Evidências e limites](dist_ops/README.md). Hub/catálogo/PWA/quadro atualizados; Fase5:64/84. Próximos07–10,20 capítulos e aceites de operação/integrado pendentes. Sem navegador ou serviços reais; sem commit/push. Registros anteriores são históricos.

## Operação/cloud — onda07–10 (2026-12-16)

Dist_ops10/26 publicados/revisados; reconciliação, pods/capacidade, rede/Service e rollouts. Quatro labs, exercícios e gabaritos completos;36 testes locais verdes (25 livro+11infra), dez apps clássicos em VM, matrizes de condições/saldos/busca de estados, estática10, navegação/recursos/índice10/26/gabaritos/sintaxe e manutenção idempotente. [Evidências e limites](dist_ops/README.md). Roteiro/hub/PWAcachev8/quadro atualizados. Fase5:68/84; próximos11–17;16 capítulos e aceites de operação/integrado pendentes. Sem navegador, tráfego, API ou cluster reais; sem commit/push. Registros anteriores são históricos.


## Operação/cloud — onda11–17 (2026-12-16)

Dist_ops17/26 publicados/revisados: responsabilidade, regiões/zonas, computação, rede, armazenamento, IAM e rotação. Sete labs e gabaritos completos;51 testes locais verdes (40 livro+11infra),17 apps em VM, matrizes/agendas independentes, estática/recursos/navegação/gabaritos e manutenção idempotente. [Evidências e limites](dist_ops/README.md). Fase5:75/84; próximos18–22;9 capítulos e aceites de operação/integrado pendentes. Hub/PWA/quadro atualizados. Sem navegador ou serviços cloud reais; sem commit/push. Registros anteriores são históricos.

## Operação/cloud — onda18–22 (2026-12-16)

Dist_ops22/26 publicados/revisados: autoscaling, serverless/eventos, IaC/estado, drift e custos/quotas. Cinco labs/gabaritos completos;64 testes locais verdes (53 livro+11infra),22 apps clássicos em VM, matrizes/agendas independentes, estática/recursos/navegação/gabaritos e manutenção idempotente. [Evidências e limites](dist_ops/README.md). Fase5:80/84; próximos23–26;4 capítulos e aceites de operação/integrado pendentes. Hub/PWA/quadro atualizados. Sem navegador ou serviços reais; sem commit/push. Registros anteriores são históricos.


## Fase5 curricular — fechamento integrado (2026-12-16)

**84/84 capítulos publicados/revisados e quatro livros aceitos:** dist_sys24, dist_res16, dist_cons18 e dist_ops26. Última onda23–26: backup/restore, disaster recovery, incidentes/runbooks e projeto cloud. Cenário integrado com reserva do último item, ACK perdido, restore de dados/IDs, fencing, acesso, compatibilidade de rollback, capacidade e custo fictício. [Evidências e limites](FASE5.md#aceite-integrado-da-fase5--2026-12-16):214 testes locais Node/VM verdes (203 livros+11infra),84 apps clássicos, validação estática dos84, recursos/navegação/metadados/gabaritos e manutenção idempotente dos quatro livros. Sem navegador, rede, banco, cluster ou cloud reais, sem contas pagas e sem inspeção visual. Não é certificação de produção. Nenhum slug obrigatório planejado; próximo passo é planejar a Fase6 de segurança antes da autoria. Sem commit/push.


## Fase6 curricular — planejamento detalhado (2026-12-17)

Não altera as fases técnicas1–5 deste plano. Fases0–5 curriculares concluídas. **Fase6:74 capítulos planejados,0 publicados**; três trilhas já previstas no catálogo, com segurança primeiro. [Roteiro, objetivos, experimentos, dependências, ondas e aceites](FASE6.md). Nenhum livro da fase foi criado nesta entrega.

- [x] Definir sec_eng34: ameaças, cripto/identidade, browser/entradas, workloads/entrega, auditoria/privacidade e projeto.
- [x] Definir soft_eng20: requisitos/invariantes, módulos/contratos, mudança/legado, revisão/entrega e projeto.
- [x] Definir th_cs20: linguagens/autômatos, computabilidade e complexidade, com provas gerais separadas de simulação finita.
- [x] Mapear74 slugs, objetivo e experimento por capítulo; dependências internas/externas e ondas.
- [x] Definir aceites por livro e integrado, evidência local e limites; consultar fontes primárias para orientar autoria.
- [ ] Criar sec_eng e MAPEAMENTO/metadados34; curar cap01 como referência.
- [ ] Publicar/revisar sec_eng01–06 (primeira onda;6/74 esperados somente após validação).
- [ ] Publicar/revisar sec_eng07–15,16–24,25–30 e31–34; concluir aceite de segurança.
- [ ] Criar soft_eng e publicar/revisar01–06,07–12 e13–20; concluir aceite do livro.
- [ ] Criar th_cs e publicar/revisar01–08,09–14 e15–20; concluir aceite do livro.
- [ ] Concluir74/74 e cenário integrado: mudança segura no checkout multi-tenant, isolamento, autoridade, restore e limites do verificador.

Validação desta entrega documental: contagem/numeração/unicidade dos74 slugs, distribuição34+20+20, correspondência das ondas/primeira entrega, dependências e links locais, diff sem erros. Sem execução de testes de modelos, navegador, cloud ou rede; nenhum capítulo novo, commit ou push. Catálogo, README e WORKBOARD atualizados; tabela gerada de publicação permanece com os livros existentes.
