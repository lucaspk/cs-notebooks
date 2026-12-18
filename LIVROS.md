# Catálogo de livros — cs-notebooks

Cada **livro** = pasta na raiz do repositório (`prog_conc/`, `comp_net/`, …). Todos seguem o [molde pedagógico](README.md#molde-pedagógico-todos-os-livros-e-capítulos).

**Progresso e coordenação entre agentes:** [WORKBOARD.md](WORKBOARD.md) (publicados vs roteiro, reivindicações, próxima onda) · [AGENTS.md](AGENTS.md).

## Convenções

| Item | Regra |
| --- | --- |
| **Fase** | Todo livro pertence a uma fase canônica (0–6), indicada no README, catálogo e sumário. |
| **Pré-requisitos** | Cada tópico novo declara o que o estudante precisa já entender; não assume conhecimento implícito de outro tópico/livro. |
| **Pasta** | `snake_case` curto: `comp_net`, `dist_sys`, `db_sys` |
| **Capítulo** | `capitulos/NN-slug/` (`NN` = 01, 02…) |
| **localStorage** | `playground_<pasta>__<chapter-id>` (ver `practice.js` do livro) |
| **Roteiro** | `README.md` do livro + `capitulos/MAPEAMENTO.md` |
| **Sumário** | `node capitulos/_tools/build-index.mjs` |
| **Testes** | `node --test` em `model.test.js` e, se houver, `lib/*.test.js` |
| **Capítulo ouro** | Primeiro capítulo publicado define tom, HTML e lab — depois ondas |

### Criar um livro novo

```sh
node _tools/new-livro.mjs --slug db_sys --title "Bancos de dados" --brand "bancos de dados"
```

Isso copia o esqueleto de `_template-livro/`, traz `styles.css` de `prog_conc/`, e gera `README.md` inicial. Em seguida: escrever roteiro no README, preencher `MAPEAMENTO.md`, implementar cap. **01**, rodar checklist do molde.

## Ordem canônica de estudo

Visão operacional (também em [README.md § Ordem sugerida](README.md#ordem-sugerida-entre-livros-com-dependências)). **Fase** = bloco de working memory; dentro da fase, ordem numérica é recomendada.

### Tabela de dependências

| Livro | Pré-requisitos **recomendados** | Habilita / reforça | Paralelo razoável com |
| --- | --- | --- | --- |
| `vv_eng` (intro) | — | todos os labs e checklists | qualquer |
| `math_disc` | — | `dsa`, `th_cs` | `paradigms` |
| `paradigms` | — | `compilers`, `soft_eng` | `math_disc`, `dsa` |
| **`dsa`** | `math_disc` | `arch_cpu`, `compilers`, `comp_net`, `db_sys`, `dist_*`, `th_cs` | `paradigms` após estruturas básicas |
| `arch_cpu` | `dsa` | `os_kern`, `perf_eng` | `compilers` |
| `compilers` | `dsa`, `paradigms` | leitura de runtime, erros | `arch_cpu` |
| `os_kern` | `arch_cpu` | **`prog_conc`**, `comp_net`, diagnóstico | — |
| **`prog_conc`** | `os_kern` (processos/threads) | `db_sys` (isolamento), `dist_sys` | **`comp_net`** |
| **`comp_net`** | `dsa` (grafos em rotas), `os_kern` leve | `dist_sys`, `sec_eng`, `dist_ops` | **`prog_conc`** |
| `db_sys` | `prog_conc`, `dsa` | `dist_sys`, `perf_eng` | — |
| `perf_eng` | `dsa`, `arch_cpu`, `comp_net`, `db_sys` parcial | `dist_ops`, SLOs | — |
| `dist_sys` | `comp_net`, `prog_conc`, `db_sys` | `dist_res`, `dist_cons`, `dist_ops` | — |
| `dist_res` | `dist_sys` | produção resiliente | `dist_cons` após núcleo |
| `dist_cons` | `dist_sys`, `prog_conc` | consistência forte | `dist_res` |
| `dist_ops` | `dist_sys`, `comp_net`, `perf_eng` | microservices, observability | `dist_res` |
| `sec_eng` | `comp_net`, `dist_*`, `db_sys` | — | — |
| `soft_eng` | `paradigms`, `vv_eng` | — | qualquer (transversal) |
| `th_cs` | `math_disc`, `dsa` | — | `soft_eng` |

### Sequência por fases (números)

1. **Fase 0:** `vv_eng` (intro) → `math_disc` → (`paradigms` cedo ou adiado)  
2. **Fase 1:** **`dsa`** (inclui bloco completo de grafos — [escopo](#escopo-dsa-inclui-teoria-dos-grafos))  
3. **Fase 2:** `arch_cpu` → `compilers` (ordem flexível entre 2a/2b) → `os_kern`  
4. **Fase 3:** **`prog_conc`** ∥ **`comp_net`** (após base de SO; ver tabela)  
5. **Fase 4:** `db_sys` → `perf_eng`  
6. **Fase 5:** `dist_sys` → `dist_res` + `dist_cons` + `dist_ops` (ou um livro só no início)  
7. **Fase 6:** `sec_eng`, `soft_eng` (contínuo), `th_cs`

**Estado do repositório:** Fases0–5 curriculares concluídas no escopo aprovado. Fase2:83 capítulos; Fase3:concorrência29 e redes31; Fase4:bancos26 e performance24. **Fase5:84/84 publicados/revisados**, dist_sys24, dist_res16, dist_cons18 e dist_ops26, quatro livros aceitos e [aceite integrado](FASE5.md#aceite-integrado-da-fase5--2026-12-16).214 testes locais verdes; modelos finitos com limites explícitos. Fase6 com [roteiro detalhado](FASE6.md):74 capítulos planejados,0 publicados; sec_eng34, soft_eng20 e th_cs20. Próxima autoria: segurança01–06.

```mermaid
flowchart TB
  subgraph f0[Fase 0]
    vv[vv_eng intro]
    md[math_disc]
    parad[paradigms]
  end
  subgraph f1[Fase 1]
    dsa[dsa + grafos]
  end
  subgraph f2[Fase 2]
    arch[arch_cpu]
    comp[compilers]
    os[os_kern]
  end
  subgraph f3[Fase 3]
    conc[prog_conc]
    net[comp_net]
  end
  subgraph f4[Fase 4]
    db[db_sys]
    perf[perf_eng]
  end
  subgraph f5[Fase 5]
    dist[dist_sys]
    dres[dist_res]
    dcon[dist_cons]
    dops[dist_ops]
  end
  subgraph f6[Fase 6]
    sec[sec_eng]
    se[soft_eng]
    th[th_cs]
  end
  vv --> dsa
  md --> dsa
  parad --> comp
  dsa --> arch
  dsa --> comp
  arch --> os
  os --> conc
  os --> net
  dsa --> net
  conc --> db
  conc --> dist
  net --> dist
  db --> dist
  db --> perf
  dist --> dres
  dist --> dcon
  dist --> dops
  net --> sec
  dist --> sec
```

### Escopo `dsa` (inclui teoria dos grafos)

O livro **`dsa`** concentra **tudo de relevante em grafos para CS/SE aplicado** (não repartir em outro livro). `math_disc` traz definições (vértice, aresta, caminho, ciclo, conectividade) e provas leves; **`dsa`** traz representação e algoritmos.

| Bloco | Conteúdo previsto (caps. ou sub-roteiro) |
| --- | --- |
| Fundamentos | complexidade, vetor, lista, pilha/fila, hash, heap |
| Árvores | BST, balanceamento intro, heap como fila de prioridade |
| Ordenação / busca | comparativos, estabilidade, limite informacional básico |
| **Grafos — representação** | lista de adjacência vs matriz; peso; dirigido/não dirigido |
| **Grafos — travessia** | BFS/DFS; tempos de descoberta; componentes |
| **Grafos — estrutura** | bipartição; DAG; detecção de ciclo |
| **Grafos — caminhos** | caminho mínimo: Dijkstra, Bellman-Ford; caminho em DAG |
| **Grafos — árvores** | MST (Kruskal, Prim); árvore geradora mínima vs shortest path |
| **Grafos — ordem** | ordenação topológica; aplicações (deps, build) |
| **Grafos — avançado intro** | fluxo máximo / corte mínimo (visão operacional); matching intro opcional |
| **Grafos — conexões** | pontes com `comp_net` (rotas como caminhos), `dist_sys` (réplica como grafo), `th_cs` (NP em grafos em `th_cs`, não re-didatar em `dsa`) |

Cada tópico = experimento pequeno (prever complexidade ou resultado de BFS/Dijkstra em grafo fixo), alinhado ao molde pedagógico.

### Seção final de `dsa`: coding patterns para interview prep

Parte aprovada do escopo curricular da Fase 1. Vem após o núcleo de estruturas, complexidade e grafos; retoma os fundamentos por reconhecimento de problemas e transferência. Cada padrão pode ocupar mais de um capítulo, mantendo um fenômeno por capítulo.

| Padrão | Aplicações e condições a explorar |
| --- | --- |
| Hash map e conjunto | Frequências, duplicatas e complementos; custo esperado e colisões |
| Dois ponteiros | Pares em sequência ordenada, comparação pelas extremidades e partição |
| Janela deslizante | Janelas fixas e variáveis; condições de monotonicidade; contraexemplo com negativos |
| Somas prefixadas | Consultas de intervalo e contagem de subarrays combinada com hash |
| Ordenação e intervalos | Mesclagem, sobreposição e eventos; convenção de extremos |
| Busca binária na resposta | Predicado de viabilidade monotônico, limites e primeira/última resposta válida |
| Ponteiros rápido e lento | Ciclos e ponto médio em listas |
| Reversão de lista encadeada | Invariante das ligações; reversão completa e de segmentos |
| Pilha e fila monotônicas | Próximo maior, temperaturas e máximo em janela; análise amortizada |
| Top K e dois heaps | Seleção de extremos e mediana de fluxo |
| Travessias de árvores | DFS/BFS, estado no caminho e combinação de resultados das subárvores |
| Backtracking | Subconjuntos, combinações e permutações; restauração de estado e poda |
| Padrões de grafos | Grades, BFS multiorigem, dependências e Union-Find; reaproveitar algoritmos do núcleo |
| Greedy | Seleção local com argumento de correção e contraexemplos para heurísticas |
| Programação dinâmica | Estado/transição/base; memoização e tabulação; sequência linear, mochila/subconjuntos e duas sequências |
| Trie | Prefixos e compartilhamento de buscas por palavras |
| Manipulação de bits | Flags, máscaras de conjuntos pequenos e XOR; limites dos operadores JavaScript |

Formato de cada unidade: sinais de reconhecimento e pré-condições → solução direta → invariante e otimização → implementação e custos de tempo/espaço → problema resolvido → variações → contraexemplo de uso indevido → transferência sem revelar o padrão. Labs com entradas manipuláveis e rastros de execução, exercícios e gabaritos completos seguem o molde geral.

Fechamento: problemas mistos sem rótulo e condução de uma resolução de entrevista (esclarecer restrições, apresentar abordagem, implementar e verificar casos extremos). Programação dinâmica e padrões de grafos devem ser divididos em unidades menores. A divisão e os slugs serão definidos no MAPEAMENTO do livro antes da autoria.

### Fase 1 curricular: proposta de execução

1. **Preparar o livro:** criar `dsa` com o gerador; definir README, pré-requisitos, roteiro completo em MAPEAMENTO e metadados. Separar núcleo e seção final de padrões, explicitando dependências entre capítulos.
2. **Onda inicial:** contagem de operações, crescimento assintótico, vetores, busca linear e busca binária. Medir operações em entradas controladas, sem usar tempo de relógio como prova de complexidade.
3. **Estruturas e ordenação:** listas, pilhas/filas, hash, recursão, ordenação, árvores, heaps e Union-Find. Incluir invariantes, custos amortizados quando pertinentes e casos adversos.
4. **Grafos:** representações → BFS/DFS → componentes/ciclos/bipartição → DAG/topológica → caminhos mínimos → MST → fluxo/corte introdutórios. Comparar pré-condições e objetivos dos algoritmos.
5. **Coding patterns:** seguir a seção final acima, garantindo fundamentos de greedy, backtracking e programação dinâmica antes dos problemas de transferência e da prática mista.
6. **Fechar a fase:** conferir cobertura do roteiro e pré-requisitos, links, gabaritos e catálogo; testes Node dos modelos, validação estática, manutenção e atualização do WORKBOARD. Testes reais de navegador ficam fora do escopo por preferência do usuário.

Estrutura de `dsa` criada em 2026-11-26: [README](dsa/README.md) e [roteiro canônico de 59 capítulos](dsa/capitulos/MAPEAMENTO.md). As quatro ondas e o aceite da Fase 1 curricular estão concluídos: 59/59 publicados e revisados, incluindo núcleo de grafos, 17 grupos de coding patterns, problemas mistos e resolução de entrevista. Evidências e limites em [dsa/README.md](dsa/README.md#aceite-curricular--2026-11-26). Não confundir com as fases técnicas de infraestrutura do `plan.md`, já entregues.

## Fase 2 curricular — concluída e revisada

**83/83 capítulos publicados e revisados em 2026-11-26:** `arch_cpu` (30/30), `compilers` (22/22) e `os_kern` (31/31), produzidos em paralelo por três agentes e integrados pelo revisor central. Os roteiros canônicos registram os slugs, dependências e experimentos: [arch_cpu](arch_cpu/capitulos/MAPEAMENTO.md), [compilers](compilers/capitulos/MAPEAMENTO.md) e [os_kern](os_kern/capitulos/MAPEAMENTO.md). A ordem de estudo continua arquitetura → compiladores (flexível entre estes dois) → SO, mesmo com autoria simultânea.

O revisor central revisou os capítulos ouro, conceitos, exemplos, modelos e entregas seguintes, exigindo correções antes da aprovação. O aceite aplicado ao conjunto exige:

- Cobertura dos blocos obrigatórios abaixo, com ligação explícita entre mecanismos de hardware, tradução do código e políticas do SO.
- Conceitos e exemplo antes da previsão, laboratório específico com entradas manipuláveis, evidência de execução, comparação, alternativas plausíveis e gabarito completo por capítulo.
- Modelos com contratos e limites, casos adversos e referências independentes quando aplicáveis; testes Node e carregamento como scripts clássicos sem dependência de Node no navegador.
- Publicação estática coerente: navegação, recursos locais, sumários, catálogo e um único gabarito fechado ao fim de cada capítulo.
- Registro das evidências e dos limites em cada README e no WORKBOARD. Roteiro ou contagem de páginas isolados não concluem a fase.

Testes reais de navegador e chamadas pagas de geração ficam excluídos por preferência do usuário. Simulações de CPU, compilação, SO e Docker devem declarar o que executam e suas limitações; não equivalem a execução de hardware, kernel ou contêiner reais.

### Evidências do aceite integrado — 2026-11-26

| Verificação | Resultado |
| --- | --- |
| Cobertura | 30 + 22 + 31 capítulos, com todos os slugs do roteiro publicados; nenhum capítulo obrigatório apenas planejado. |
| Autoria e revisão | Três autores em pastas exclusivas; revisor central corrigiu execução, publicação, questões e conceitos, incluindo pipeline, journal parcial e durabilidade versus recriação. |
| Suíte integrada | **475 testes Node, 25 suítes, zero falhas**, em 216 arquivos dos nove livros, infraestrutura e referência do template. |
| Labs em scripts clássicos | 83 apps carregados em VM sem require no browser; auditoria adicional realizou 420 avaliações de defaults e variações de controles, sem falhas pendentes. |
| Publicação | 83 gabaritos únicos, fechados e após limites; navegação entre vizinhos, recursos locais, metadados e exemplos antes das previsões conferidos. |
| Manutenção | maintain-all nos nove livros passou sem reescrever gabaritos; manutenção dos três novos livros idempotente e diff sem erros de whitespace. |

Comando reproduzível da suíte integrada, executado pelo agente:

```sh
node --test _tools/*.test.mjs _shared/*.cjs _template-livro/lab-examples/model.test.cjs \
  comp_net/lib/*.test.js comp_net/capitulos/*/model.test.js \
  prog_conc/capitulos/*/model.test.js paradigms/capitulos/*/model.test.js \
  math_disc/lib/*.test.js math_disc/capitulos/*/model.test.js \
  vv_eng/lib/*.test.js vv_eng/capitulos/*/model.test.js \
  dsa/lib/*.test.js dsa/capitulos/*/model.test.js \
  arch_cpu/lib/*.test.js arch_cpu/capitulos/*/model.test.js \
  compilers/lib/*.test.js compilers/capitulos/*/model.test.js \
  os_kern/lib/*.test.js os_kern/capitulos/*/model.test.js
```

Detalhes de autoria e limites: [Arquitetura](arch_cpu/README.md), [Compiladores](compilers/README.md) e [Sistemas operacionais](os_kern/README.md). O aceite é curricular e estático/Node: não inclui inspeção visual nem execução real de hardware, compilador nativo, kernel, Docker, navegador ou nuvem. Em compiladores, a linguagem restrita e os modelos separados de funções/ABI/linking estão explicitados; os cadernos não compartilham um formato binário executável.

### Conexões entre os três cadernos

Os modelos são independentes e didáticos; os livros não compartilham uma ISA, ABI ou formato de executável real. A sequência abaixo conecta os conceitos, sem pressupor que a saída de um laboratório seja entrada binária do seguinte.

| Mecanismo / artefato | Tradução / administração |
| --- | --- |
| [Chamadas e pilha em arquitetura](arch_cpu/capitulos/10-chamadas-pilha/index.html) | [Frames de funções](compilers/capitulos/08-funcoes-chamadas/index.html) e [convenção de chamada](compilers/capitulos/17-convencao-chamada/index.html) explicam responsabilidades do código. |
| [Objetos](compilers/capitulos/18-objetos-simbolos/index.html), [relocação](compilers/capitulos/19-relocacao-linking/index.html) e [linking dinâmico](compilers/capitulos/20-linking-dinamico-loader/index.html) | [Loader de SO](os_kern/capitulos/18-loader-bibliotecas/index.html) prepara mapeamentos e entrada do processo. |
| [MMU](arch_cpu/capitulos/23-mmu-paginas-protecao/index.html) e [TLB](arch_cpu/capitulos/24-tlb-falta-pagina/index.html) | [Paginação](os_kern/capitulos/08-paginacao-espacos/index.html), [substituição](os_kern/capitulos/09-substituicao-paginas/index.html) e [swap](os_kern/capitulos/10-swap-pressao/index.html) distinguem tradução, residência e política. |
| [Cache de CPU](arch_cpu/capitulos/16-cache-mapeamento-localidade/index.html), [HDD](arch_cpu/capitulos/19-hdd-busca-rotacao/index.html) e [SSD](arch_cpu/capitulos/20-ssd-paginas-blocos/index.html) | [Cache de páginas](os_kern/capitulos/13-cache-paginas/index.html) e [durabilidade](os_kern/capitulos/15-escrita-durabilidade/index.html) separam cópias em RAM, I/O e persistência. |
| [Interrupções e DMA](arch_cpu/capitulos/22-polling-interrupcoes-dma/index.html) | [Drivers e bloqueio de tarefas](os_kern/capitulos/14-drivers-interrupcoes-dma/index.html) conectam conclusão do dispositivo à tarefa pronta. |
| [Reset, firmware e boot](arch_cpu/capitulos/26-boot-firmware/index.html) | [Boot e serviços de SO](os_kern/capitulos/19-boot-servicos/index.html) distinguem máquina inicializada de aplicação pronta. |
| [Tradução aninhada e virtualização](arch_cpu/capitulos/30-virtualizacao-traducao-aninhada/index.html) | [VMs e hipervisores](os_kern/capitulos/20-vms-hipervisores/index.html), [namespaces](os_kern/capitulos/22-namespaces-container/index.html) e [limites de recursos](os_kern/capitulos/23-cgroups-limites/index.html) distinguem mecanismos e fronteiras. |

## Fase 3 curricular — concluída

Em 2026-11-27, **60/60 capítulos publicados no escopo aprovado**: concorrência `prog_conc` 29/29 e redes `comp_net` 31/31, incluindo extensões previstas. Redes conclui fundamentos de enlace/IP/transporte, HTTP/DNS, DHCP/NAT/firewall, TLS/IPv6, Wi-Fi/STP, CDN, falhas/retry e design com rede de contêineres. HTTP/3/QUIC encerra o livro como extensão opcional. [Aceite e limites de Redes](comp_net/README.md#aceite-curricular--livro-concluído).

A validação de fechamento passou com **541 testes Node, 25 suítes, zero falhas**, cobrindo os nove livros e a infraestrutura; o recorte Redes + infraestrutura contém **100 testes (89 do livro)**. Os 23 labs de Redes que usam componentes foram avaliados como scripts clássicos em VM com campos aceitos pelo componente real; quatro IDs de controles incompatíveis foram corrigidos com adaptadores que preservam chamadas anteriores dos modelos. Os 31 gabaritos de Redes são únicos, fechados e posteriores aos limites; navegação, recursos, metadados e manutenção idempotente conferidos. maintain-all passou nos nove livros sem reescrever gabaritos. Sem navegador ou rede reais, conforme preferência do usuário.

Modelos permanecem didáticos: não executam switches, rádio, Docker ou QUIC reais; timers, filas e políticas simplificadas têm contratos nas páginas. A conclusão se refere ao roteiro curricular aprovado e à verificação automatizada disponível, sem afirmar inspeção visual ou operação real. Não há capítulos de Redes apenas planejados.

Continuidade após a Fase 3: **Fase 4 — `db_sys` → `perf_eng`**, já concluída. Primeiro detalhar roteiro e critérios de bancos (modelo relacional, consultas/SQL, índices/planos, isolamento e WAL/recuperação), criar livro e capítulo ouro; depois performance usa a base de redes, arquitetura e dados. `db_sys` foi criado: roteiro de 26 capítulos e 01–26 publicados, com aceite do livro concluído; `perf_eng` concluído:24/24 capítulos publicados e revisados. Sistemas distribuídos, cloud completo e orquestração seguem na Fase 5.

## Livros no repositório

| Fase | Slug | Título (UI) | Status |
| --- | --- | --- | --- |
| 0a | `vv_eng` | Verificação e validação | **7 capítulos** publicados |
| 0b | `math_disc` | Matemática discreta | **9 capítulos** publicados |
| 1 | `dsa` | Estruturas de dados e algoritmos | **59/59** capítulos publicados; estruturas, ordenação e grafos concluídos |
| 0c | `paradigms` | Paradigmas de linguagens | **8 capítulos** publicados |
| 2a | `arch_cpu` | Arquitetura de computadores | **30/30** capítulos publicados e revisados |
| 2b | `compilers` | Compiladores | **22/22** capítulos publicados e revisados |
| 2c | `os_kern` | Sistemas operacionais | **31/31** capítulos publicados e revisados |
| 3 | `prog_conc` | Programação concorrente | **29/29** capítulos publicados |
| 3 | `comp_net` | Redes de computadores | **31/31** capítulos publicados; roteiro concluído |

## Escopos dos livros publicados e planejados

Cada linha descreve o escopo de um caderno, publicado ou futuro. Tópicos entre parênteses viram capítulos ou blocos no README do livro; o status de publicação aparece na tabela anterior e no WORKBOARD.

| Slug proposto | Foco do caderno | Tópicos centrais (não exaustivo) |
| --- | --- | --- |
| [`db_sys`](db_sys/README.md) — 26/26 publicados | Dados e transações | modelo relacional, álgebra/SQL mental, índices, planos, isolamento, WAL, replicação intro |
| [`dist_sys`](dist_sys/README.md) — 24/24 publicados e núcleo aceito | Sistemas distribuídos | tempo e ordem, falhas, partições, réplicas, leader/follower, linearizabilidade × eventual |
| [`dist_ops`](dist_ops/README.md) — 26/26 publicados/revisados e aceitos | Operação distribuída | microservices (limites), cloud computing (IaaS/PaaS/SaaS, regiões/zonas, IAM, redes/armazenamento, elasticidade, serverless, IaC e custos), deploy de contêineres e orquestração/Kubernetes, observability (logs/métricas/traces), SLOs, capacity |
| [`dist_res`](dist_res/README.md) — 16/16 publicados; aceite concluído | Resiliência na prática | timeout, retry, idempotency keys, circuit breaker, bulkhead, backpressure |
| [`dist_cons`](dist_cons/README.md) — 18/18 publicados e aceitos | Coordenação e consenso | quorum, leader election, Raft/Paxos **enxuto**, exactly-once **mitos** |
| `dsa` | Estruturas e algoritmos | complexidade, vetores/listas, hash, árvores, ordenação; **teoria dos grafos aplicada** ([escopo](#escopo-dsa-inclui-teoria-dos-grafos)) |
| `th_cs` — 0/20, [roteiro](FASE6.md) | Teoria da computação | linguagens/autômatos/gramáticas, computabilidade, parada/Rice, P/NP, reduções e NP-completude; prova geral separada de simulação finita |
| `arch_cpu` | Arquitetura | ISA vs microarquitetura, pipeline, registradores, cache, RAM, hierarquia de memória e armazenamento, HDD/SSD, barramentos/controladores, interrupções e DMA, suporte à memória virtual e virtualização, representação de dados, lógica digital/CPU, assembly/chamadas, multicore/SIMD e coerência |
| `os_kern` | Sistemas operacionais | processos, threads, escalonamento, alocação de RAM, paginação/memória virtual e swap, arquivos/diretórios/blocos, cache de páginas, I/O, drivers, proteção/syscalls, boot/loader, persistência sob falhas, VMs/hipervisores, contêineres Linux e Docker/Compose local, segurança de SO |
| `compilers` | Compiladores | scanning, parsing, AST, análise semântica, IR, otimização leve, codegen, convenções de chamada, objetos/relocação/linking |
| `paradigms` | Paradigmas de PL | imperativo, OO, funcional, lógico, concurrency models, tipos estáticos/dinâmicos |
| `sec_eng` — 0/34, [roteiro](FASE6.md) | Segurança | ameaças/fronteiras, cripto aplicada, autenticação/sessão/autorização, OAuth/OIDC, browser, entradas, isolamento, supply chain, privacidade e recuperação |
| `soft_eng` — 0/20, [roteiro](FASE6.md) | Engenharia de software | requisitos/aceites, invariantes, módulos, contratos, compatibilidade/migração, refatoração/legado, revisão/CI, decisões e entrega |
| `vv_eng` | Verificação e validação | pirâmide de testes, TDD leve, property-based, contratos, mutação, revisão |
| [`perf_eng`](perf_eng/README.md) — 24/24 publicados e revisados | Performance | medição, profiling mental, filas, Little, caching, N+1, tail latency |
| `math_disc` | Matemática discreta | lógica, conjuntos, relações, indução; grafos **definições/provas** (algoritmos em `dsa`) |

Livros `dist_*` podem fundir-se num único `dist_sys` grosso e só depois fatiar, se preferir menos pastas.

## Fase 2 — memória, armazenamento e dispositivos

Cobertura curricular obrigatória, implementada e revisada. `arch_cpu` apresenta os componentes e mecanismos; `os_kern` retoma essa base para explicar sua administração pelo sistema operacional. Os três livros foram implementados em paralelo; os blocos abaixo orientaram os roteiros canônicos e o aceite integrado registrado acima.

| Ordem em `arch_cpu` | Bloco | Experimento / evidência esperada |
| --- | --- | --- |
| 1 | Hierarquia: registradores → cache → RAM → SSD/HDD | Comparar capacidade, latência, largura de banda, custo por capacidade e persistência; distinguir memória principal de armazenamento. Usar parâmetros didáticos explícitos, sem fixar números como universais. |
| 2 | RAM e endereçamento | Rastrear endereços e leitura/escrita de bytes e palavras; explicar volatilidade, capacidade e diferença entre endereço e conteúdo. |
| 3 | Cache e localidade | Comparar sequências de acesso e percursos de matriz; contar acertos/faltas num modelo com linhas e capacidade definidas. |
| 4 | Disco rígido (HDD) e SSD | Contrastar busca mecânica/rotação com memória flash e controlador; comparar acesso sequencial e aleatório, latência e transferência. Introduzir páginas/blocos de flash e desgaste, sem confundir com páginas virtuais ou blocos de arquivos. |
| 5 | Comunicação com dispositivos | Rastrear barramentos, controladores, polling, interrupções e DMA; distinguir conclusão de I/O de execução da CPU. |
| 6 | Suporte de hardware à memória virtual | Traduzir endereços com MMU, tabelas de páginas e TLB; distinguir falta de TLB de falta de página. A política de alocação/substituição fica em SO. |

A ordem acima é interna ao bloco de memória e I/O; o roteiro completo de `arch_cpu` também deverá introduzir representação de dados, CPU, instruções e pipeline, garantindo os pré-requisitos de cada experimento.

| Continuação em `os_kern` | Cobertura / evidência esperada |
| --- | --- |
| Gerenciamento de RAM | Alocação, espaços de endereçamento, proteção, paginação e políticas de substituição; explicar memória virtual e swap, inclusive funcionamento sem swap e custo de faltas de página. |
| Arquivos e armazenamento | Arquivos, diretórios, metadados e blocos; relacionar operações lógicas com I/O no dispositivo, distinguindo abstração de arquivo de mecanismo HDD/SSD. |
| Cache de páginas e persistência | Distinguir cache da CPU de cache de páginas do SO; comparar escrita em buffer, envio ao dispositivo e garantias de persistência sob hipóteses explícitas. |
| Gerenciamento de dispositivos | Drivers, interrupções, filas de I/O e uso de DMA; rastrear uma leitura de arquivo e explicar quando uma tarefa bloqueia ou volta a executar. |

Critério de cobertura: RAM, HDD e SSD devem aparecer explicitamente nos capítulos e experimentos correspondentes; menções genéricas a “memória”, “FS” ou “I/O” não bastam para encerrar esses blocos. Esta inclusão amplia o roteiro curricular, sem alterar o plano técnico de infraestrutura em `plan.md`.

## Fase 2 — fundamentos de execução a explicitar

Complemento obrigatório ao bloco de memória e dispositivos. Os roteiros de `arch_cpu`, `compilers` e `os_kern` desdobram estes requisitos; todos os capítulos obrigatórios estão publicados e revisados.

| Ordem de dependência | Livro responsável | Cobertura / experimento esperado |
| --- | --- | --- |
| Representação de dados | `arch_cpu` | Binário/hexadecimal, inteiros sem sinal e complemento de dois, overflow, ponto flutuante, alinhamento e endianness. Interpretar os mesmos bytes sob contratos diferentes e distinguir precisão de faixa. |
| Lógica digital e CPU | `arch_cpu` | Portas e lógica combinacional, ALU, circuitos sequenciais/registradores, clock e ciclo buscar–decodificar–executar. Rastrear um pequeno caminho de dados antes de introduzir pipeline. |
| ISA, assembly e chamadas | `arch_cpu`; retomada em `compilers` | Instruções, registradores, desvios, pilha, stack frames e convenções de chamada. Rastrear chamada/retorno e recursão numa ISA didática; distinguir convenção de chamada de propriedade universal do hardware. |
| Formas de execução paralela | `arch_cpu`; aprofundamento em `prog_conc` | Concorrência versus paralelismo, múltiplos núcleos, SIMD e introdução à coerência de caches. Comparar interleaving com execução simultânea e separar coerência de cache de ordenação de memória. |
| Proteção e entrada no kernel | `arch_cpu` apresenta suporte; `os_kern` explica uso | Modos de privilégio, instruções privilegiadas, exceções, interrupções e syscalls. Rastrear acesso permitido/negado e transição usuário/kernel; distinguir syscall de chamada de função comum. |
| Da fonte ao processo | `compilers` → `os_kern`, com base em `arch_cpu` | Compilação, arquivos objeto, símbolos, relocação, linking e executável em compiladores; loader, bibliotecas compartilhadas e criação do espaço de endereçamento em SO. Seguir uma função entre fonte, objeto, executável e processo. |
| Boot | `arch_cpu` → `os_kern` | Firmware, bootloader, carregamento do kernel e início dos serviços/processos; rastrear sequência didática sem pressupor uma única plataforma ou confundir boot com carregar um aplicativo. |
| Persistência sob falhas | `os_kern`; aprofundamento em `db_sys` | Buffers, escrita ao dispositivo, flush/sincronização, ordenação de escritas e recuperação de sistema de arquivos (journaling e copy-on-write como estratégias). Injetar falha num modelo e explicitar garantias/hardware assumidos; separar retorno da escrita de durabilidade. WAL e transações de banco ficam em `db_sys`. |

## Virtualização, contêineres e operação

A base pertence à Fase 2; uso de contêineres em uma máquina não depende de concluir sistemas distribuídos. Operação em múltiplas máquinas e orquestração aprofundam-se na Fase 5. Docker será exemplo concreto de ferramenta sobre fundamentos apresentados antes; não substitui o estudo dos mecanismos.

| Livro / fase | Cobertura planejada | Experimento / evidência esperada |
| --- | --- | --- |
| `arch_cpu` — Fase 2 | Suporte de hardware à virtualização de CPU/memória, níveis de privilégio e tradução de endereços em dois estágios; distinguir virtualização, emulação e memória virtual. | Rastrear endereço virtual do convidado → físico do convidado → físico do host em modelo pequeno; comparar execução nativa e operação interceptada sem prometer custo fixo universal. |
| `os_kern` — Fase 2 | VMs, host/convidado, hipervisores tipo 1/2, vCPU, memória e dispositivos virtuais; introdução a snapshots e limites de isolamento. | Mostrar dois kernels convidados e recursos compartilhados do host; distinguir snapshot, backup e persistência da aplicação. |
| `os_kern` — Fase 2 | Contêineres Linux: processos, namespaces, cgroups, capabilities e filtros de syscalls (seccomp); comparar VM e contêiner. | Variar visibilidade de processos e limites de CPU/memória em modelo; mostrar compartilhamento do kernel e distinguir isolamento, limitação de recursos e fronteira de segurança. |
| `os_kern` — Fase 2, após processos/arquivos/rede básica | Docker: imagem versus contêiner, camadas e camada gravável, build/Dockerfile, registry, volumes/bind mounts, variáveis de ambiente, processo principal, sinais e encerramento. Compose para composição local. | Rastrear build → imagem → instância; recriar instância e comparar dados na camada gravável e volume; distinguir término, reinício e recriação. Exemplos estáticos/simulados devem declarar que não executam Docker no navegador. |
| `comp_net` — Fase 3, após IP/roteamento/portas | Rede de contêineres: namespaces de rede, interfaces virtuais, bridge, NAT, DNS e publicação de portas — [design integrado no cap. 30](comp_net/capitulos/30-design-rede-minimo/index.html). | Rastrear cliente → porta publicada → processo no contêiner; distinguir porta interna, porta do host e endereço de loopback em cada namespace. |
| `dist_ops` — Fase 5 | Deploy de imagens, configuração/segredos, health checks, limites, logs, versões/rollback e orquestração; Kubernetes como estudo de caso com pods, serviços, scheduling e rollouts. | Comparar falha de processo, contêiner e nó; observar reposição e atualização sob hipóteses explícitas. Distinguir composição local de agendamento em cluster e armazenamento local de persistência distribuída. |
| `sec_eng` — Fase 6, com princípios antecipados em SO | Menor privilégio, execução sem root, riscos de mounts/socket do runtime, procedência de imagens e isolamento de workloads. | Analisar permissões e fronteiras de confiança; explicar por que contêiner não garante segurança absoluta. |

Pré-requisitos: representação/CPU → proteção e memória virtual → processos, arquivos e recursos → VM/contêiner; rede básica para conexão local, rede completa para diagnóstico; núcleo distribuído para orquestração entre nós. Políticas e comandos específicos serão verificados na documentação oficial durante a autoria, sem depender de uma versão de ferramenta no roteiro conceitual.

## Cloud computing — Fase 5, em `dist_ops`

Bloco obrigatório do roteiro futuro de operação distribuída, com conceitos independentes de provedor e exemplos concretos durante a autoria. Pré-requisitos: VMs/contêineres de `os_kern`, redes de `comp_net`, persistência de `db_sys`, falhas/replicação de `dist_sys` e medição/capacidade de `perf_eng`. Uma introdução em SO deverá conectar VMs e contêineres aos serviços de nuvem, sem exigir o bloco avançado para compreender execução local.

| Bloco em ordem de estudo | Cobertura | Experimento / evidência esperada |
| --- | --- | --- |
| Modelos de serviço e responsabilidade | IaaS, PaaS e SaaS; recursos sob demanda, multitenancy e divisão de responsabilidades entre cliente e provedor. | Distribuir responsabilidades de sistema operacional, aplicação, dados e acesso em cenários com diferentes contratos; serviço gerenciado não elimina responsabilidade do cliente. |
| Regiões, zonas e domínios de falha | Localização, disponibilidade, latência e dependências compartilhadas; implantação multizona versus multirregião. | Injetar perda de instância/zona/região num modelo e identificar o que continua funcionando; declarar hipóteses de independência e replicação. |
| Computação e serviços gerenciados | VMs, contêineres gerenciados, bancos/filas gerenciados; controle, manutenção, limites e portabilidade. | Comparar alternativas para uma mesma carga e explicitar trabalho operacional transferido e garantias ainda necessárias. |
| Rede em nuvem | Redes virtuais, sub-redes, rotas, acesso público/privado, regras de tráfego, balanceamento, DNS e conectividade entre ambientes. | Rastrear caminho de uma requisição e separar falha de rota, regra de acesso, resolução de nome e aplicação; retomar fundamentos de `comp_net`. |
| Armazenamento em nuvem | Objetos, blocos e arquivos; persistência, disponibilidade, durabilidade, consistência e acesso. | Escolher modelo para dados de aplicação, volumes e artefatos; simular falha e distinguir replicação de backup. |
| IAM, segredos e responsabilidade compartilhada | Identidades de pessoas/workloads, autenticação, autorização, papéis/políticas, menor privilégio e gestão de segredos. | Avaliar permissões de uma aplicação e negar acessos desnecessários num modelo; introduzir controles antes dos exercícios de deploy. Aprofundamento em `sec_eng`, sem adiar a base de segurança. |
| Elasticidade e capacidade | Escala vertical/horizontal, autoscaling, métricas, quotas, atraso de provisionamento e limites dos serviços dependentes. | Variar carga, atraso e capacidade; observar fila e efeitos de uma política de escala sem pressupor capacidade infinita. |
| Serverless e eventos | Funções, serviços orientados a eventos, ciclo de execução, cold start, limites, retries e idempotência; ligar a `dist_res`. | Simular entrega repetida e falha parcial; preservar efeito de negócio por chave idempotente e distinguir escala automática de ausência de operação/custos. |
| Infraestrutura como código | Recursos declarativos, dependências, estado, planejamento de mudanças, drift e reprodutibilidade; ferramentas como estudos de caso. | Comparar estado desejado e observado, prever mudanças e detectar deriva num modelo sem criar recursos reais. |
| Custos e operação | Uso medido, computação, armazenamento, requisições e transferência de dados/egress; orçamento, observabilidade, SLO, backup/restauração e recuperação. | Estimar custos com tarifas fictícias explícitas, comparar cenários e testar recuperação num modelo; não apresentar preços didáticos como cotações de provedor. |

Critério de cobertura: uma resolução integrada deve justificar arquitetura, acesso, domínio de falha, capacidade, persistência, recuperação e custo sob hipóteses explícitas. Deploy, rollback e orquestração reutilizam o bloco de contêineres de `dist_ops`. Serviços, comandos e garantias específicos de provedores serão verificados na documentação oficial durante a autoria. Labs estáticos devem declarar a simulação; contas, credenciais, recursos pagos e execução real em nuvem não são necessários para o aceite curricular.

## Áreas fundamentais (visão única)

Lista canônica alinhada ao [README.md](README.md#mapa-de-fundamentos-cs--software-engineering) da raiz — mesma taxonomia, mais detalhe por livro aqui.

| Pilar | Por que é “rocha” | Livro(s) |
| --- | --- | --- |
| Algoritmos e estruturas | Complexidade, estruturas e **grafos (algoritmos)** | `dsa` |
| Matemática discreta e lógica | Provas, indução; grafos como matemática discreta | `math_disc` |
| Teoria da computação | Limites do que é computável e classificação de problemas | `th_cs` |
| Arquitetura de computadores | CPU, cache, RAM e HDD/SSD: hierarquia, execução e custos de acesso | `arch_cpu` |
| Sistemas operacionais | Processos, memória, I/O — onde threads e syscalls vivem | `os_kern` |
| Redes | Ponta a ponta, latência, confiabilidade entre máquinas | `comp_net` |
| Concorrência e paralelismo | Estado compartilhado, progresso, transações locais | `prog_conc` |
| Bancos de dados | Persistência, consultas, isolamento, consistência de dados | `db_sys` |
| Sistemas distribuídos | Falha parcial, réplicas, semântica de entrega | `dist_sys`, `dist_*` |
| Segurança | Confidencialidade, integridade, superfície de ataque | `sec_eng` |
| Compiladores e linguagens | Como código vira comportamento; paradigmas e tipos | `compilers`, `paradigms` |
| Engenharia de software | Design sustentável, mudança, colaboração | `soft_eng` |
| V&V | Evidência de correção e confiança em mudanças | `vv_eng` |
| Performance | Medir antes de otimizar; filas e tail latency | `perf_eng` |

Fundamentos **transversais** (capítulos ou seções recolhidas em vários livros): ética profissional, versionamento/CI, leitura de RFC/docs, escrita clara, estimativa e risco.
## Fase 4 curricular — concluída e revisada

Primeiro passo concluído: livro [Bancos de dados](db_sys/README.md), roteiro canônico de 26 slugs e capítulo ouro `01-tabelas-chaves-integridade` publicado. Blocos: fundamentos/SQL (01–09), esquema (10–11), armazenamento/índices/planos (12–16), transações (17–21), recuperação/réplica/design (22–26). Onda 02–04 concluída: esquema, SELECT e NULL, com laboratórios e gabaritos. Onda 05–10 concluída: JOIN, OUTER JOIN, agregações, EXISTS, paginação e normalização. Onda 11–20 concluída: evolução, armazenamento/índices/planos e transações até MVCC. Onda final 21–26 concluída: serializabilidade/invariantes, WAL/durabilidade, checkpoint/recuperação, backup/restauração, replicação introdutória e projeto integrado de reservas. **db_sys26/26, aceite do livro concluído**: 81 testes Node/VM (70 do livro + 11 de infraestrutura), validação estática dos26, recursos/navegação, gabaritos únicos finais fechados e manutenção idempotente. Limites e evidências em [db_sys/README.md](db_sys/README.md). Sem banco ou navegador reais. **A Fase4 está concluída:** perf_eng tem24/24 capítulos publicados e revisados, incluindo cauda, carga aberta/fechada, capacidade/SLOs e projeto integrado. Aceite integrado dos dois livros:50 capítulos e137 testes locais verdes; evidências no aceite final abaixo. Distribuição, consenso e cloud completo continuam na Fase5.


### Performance — início em 2026-11-30

[perf_eng/README.md](perf_eng/README.md) define24 capítulos em quatro ondas: medição/profiling01–06; utilização/filas/controle de demanda07–14; cache/batching/banco/memória/I/O15–20; cauda/carga/capacidade/design21–24. Dependências e objetivos no README e MAPEAMENTO. O capítulo01 é ouro, com tempos sintéticos e confundidores explícitos, não benchmark real. 24/24 publicados e revisados. Fase4 concluída; Fase5 mantém sistemas distribuídos/cloud/consenso.

### Performance — capítulos01–10 concluídos em 2026-11-30

Onda02–10 concluída: latência/vazão, percentis, validade experimental, profiling/caminho crítico, Amdahl/orçamento, utilização/saturação, FCFS, Little e variabilidade. Labs mostram contagens, agendas e fronteiras; gabaritos completos e navegação01–10. Bibliotecas puras `measurement.js`/`queues.js`, testes analíticos e simulação independente por ticks;35 testes Node/VM (24 livro +11 infra), validação estática e manutenção idempotente. [Evidências e limites](perf_eng/README.md). Sem navegador/benchmark reais. Próximos11–14;11–24 apenas planejados, Fase4 ainda em andamento.

### Performance — onda11–20 concluída (2026-12-04)

Pools, admissão/backpressure, cancelamento, retries, cache/localidade, batching, planos/contenção, memória/GC e I/O publicados com labs e gabaritos completos. **perf_eng20/24; Fase4 em andamento.** Restam21–24 (cauda/fan-out, carga aberta/fechada, capacidade/SLOs, projeto integrado). 57 testes locais Node/VM verdes, sem navegador ou benchmark real; hipóteses e limitações no [aceite parcial do livro](perf_eng/README.md).

### Fase4 — aceite integrado final (2026-12-04)

**50/50 capítulos publicados e revisados: db_sys26/26 + perf_eng24/24.** Nenhum capítulo obrigatório apenas planejado. Últimos capítulos21–24 de performance concluídos com conceitos/exemplos antes das previsões, laboratórios manipuláveis, comparação, MC/refutações, aplicação, checkpoints e gabaritos completos. 137 testes Node/VM verdes (126 dos livros +11 infra), validação estática dos50, navegação/recursos/gabaritos finais fechados e manutenção idempotente. [Aceite e limites de performance](perf_eng/README.md) e [bancos](db_sys/README.md). Modelos didáticos sem banco, aplicação, benchmark ou navegador reais; não constituem garantia de capacidade em produção.

**Passo seguinte ao fechamento:** planejar a Fase5 e criar o capítulo ouro. Esse passo foi concluído em 2026-12-14; ver abertura abaixo. Replicação/consistência/consenso, falhas parciais, observabilidade, recuperação, implantação, cloud e custos mantêm o escopo já mapeado. Nenhum livro novo da Fase5 havia sido criado naquele fechamento. Registros das ondas anteriores são históricos.

## Fase 5 curricular — abertura em 2026-12-14

[Roteiro canônico detalhado](FASE5.md): dist_sys24 → dist_res16 + dist_cons18 → dist_ops26, total84 capítulos planejados. Dependências, ondas, objetivos por slug e critérios de aceite por livro/integrado estão explícitos. Somente dist_sys/01-falhas-parciais publicado: **1/84 na fase; aceite ainda pendente**. Os outros livros não foram criados; seus slugs têm caráter de planejamento, não publicação.

Capítulo de abertura: cliente versus estado real, perda do pedido, crash antes do efeito, perda/atraso da resposta e deadline inclusivo. Modelo puro com agenda sintética, sem retry ou rede real. Cinco testes do capítulo mais onze de infraestrutura verdes, incluindo referência independente por ticks para3600 combinações e scripts clássicos em VM. Manutenção, recursos, gabarito final fechado e sumário idempotentes. Próxima onda: dist_sys/02-modelos-sincronia a06-relogios-vetoriais.

### Fase5 — onda02–06 concluída (2026-12-14)

Dist_sys6/24 publicados;6/84 na fase. Sincronia, canais, relógios físicos, Lamport e vetores, com labs, exercícios e gabaritos completos. timing.js e logical.js puros;29 testes locais verdes (18 livro+11infra), canais por ticks e causalidade por fechamento transitivo independente. Seis páginas estáticas, recursos, navegação, gabaritos e manutenção idempotente revisados. Sem navegador/rede reais. Limites no README do livro; demais capítulos/livros e aceite da fase permanecem pendentes. Próxima onda07–10: contratos de consistência.

### Fase5 — onda07–12 concluída (2026-12-14)

**dist_sys12/24;12/84 na fase.** Históricos/linearizabilidade, sequencial, causal, eventual, líder e replicação síncrona/assíncrona publicados com labs e gabaritos completos. Fontes primárias no aprofundamento. Modelos em consistency.js/replication.js;46 testes locais (35 livro+11infra) verdes, referências independentes por permutação e ticks,12 apps em VM. Estática, recursos/navegação/gabaritos e manutenção idempotente verificadas. Sem rede/banco/navegador reais. Limites no README do livro; aceite final ainda pendente. Próxima onda13–16: quóruns, conflitos, anti-entropia e CRDTs. Registros anteriores são históricos.

### Fase5 — onda13–16 concluída (2026-12-14)

**dist_sys16/24;16/84 na fase.** Quóruns, versões/conflitos, anti-entropia e CRDTs publicados com labs e gabaritos completos. convergence.js puro e fontes primárias nos aprofundamentos. Cinquenta e oito testes locais verdes (47 livro+11infra), interseções/traço adverso, reparo por distância, propriedades de merge e contagem por eventos únicos. Dezesseis apps em VM e estática/navegação/recursos/gabaritos/idempotência verificados. Limites no README; sem rede/banco/navegador reais. Próxima onda17–20: partições de dados, hash consistente, migração e CAP. Aceite final ainda pendente; registros anteriores históricos.

### Fase5 — onda17–20 concluída (2026-12-14)

**dist_sys20/24;20/84 na fase.** Particionamento de dados, hash consistente, rebalanceamento e CAP publicados;68 testes locais verdes (57 livro+11infra). Labs/gabaritos completos, comparação com referências independentes para anel/eventos/históricos,20 apps em VM, estática, recursos/navegação e manutenção idempotente. Limites no README do núcleo; nenhuma rede/cluster/navegador real. Próximos21–24: sessões, transações distribuídas, invariantes e projeto integrado. Aceite final pendente; registros anteriores são históricos.

### Fase5 — núcleo dist_sys concluído (2026-12-14)

**dist_sys24/24 publicados/revisados, aceite do livro concluído; Fase5:24/84.** Últimos capítulos: sessões, 2PC, invariantes/coordenação e projeto de reservas.78 testes locais verdes (67 livro+11infra),24 apps em VM, estática, gabaritos, navegação/recursos e manutenção idempotente. Evidências e limites em [dist_sys/README.md](dist_sys/README.md). Projeto final separa identidade de pedido/efeito, ACK perdido, repetição, autoridade, contexto e reconciliação sem prometer protocolo de produção. Sem cluster/rede/navegador reais. Restam dist_res16, dist_cons18 e dist_ops26; próxima abertura sugerida dist_res01–06, com MAPEAMENTO local antes da autoria. Aceite integrado da fase ainda pendente; registros de ondas anteriores são históricos.


### Fase5 — resiliência01–10 (2026-12-15)

**dist_sys24/24 aceito + dist_res10/16 publicados/revisados =34/84 na fase.** Criado dist_res com roteiro local de16 slugs; capítulos01–10 cobrem orçamento/cancelamento/retry/jitter, identidade/atomicidade/retenção, ACK, outbox/inbox, ordem por chave e backpressure com demanda externa explícita.33 testes locais verdes (22 livro+11infra),10 apps clássicos em VM com campos reais e fronteiras, modelos comparados a referências independentes, estática/recursos/navegação/gabaritos/manutenção idempotente. Evidências e limites em [dist_res/README.md](dist_res/README.md). Sem navegador, broker, banco, rede ou cloud reais. Próximos dist_res11–16; aceites de resiliência e integrado da fase pendentes. Dist_cons18 e dist_ops26 continuam planejados e não criados. Os fechamentos anteriores são históricos.


### Aceite de Resiliência — 2026-12-15

Dist_res16/16 publicado/revisado e aceito; dist_sys24/24 aceito, total40/84 na Fase5. Onda11–16 concluída: circuit breaker, bulkheads, sagas/compensação, degradação, falhas correlacionadas e projeto resiliente.46 testes locais verdes (35 livro+11infra),16 apps clássicos em VM com campos reais, estática/recursos/navegação/gabaritos/sintaxe e manutenção idempotente. Evidências e limites em [dist_res/README.md](dist_res/README.md). Sem navegador, banco, broker, cluster ou cloud reais. Próximo: criar dist_cons com18 slugs; depois dist_ops26. Restam44 capítulos e aceite integrado da Fase5, ainda pendente. As ondas acima são registros históricos.


### Primeira onda de Coordenação e consenso — 2026-12-15

Criado dist_cons com roteiro/MAPEAMENTO de18 slugs e01–07 publicados/revisados: acordo/validade/progresso, detectores de falha, eleição, interseção, leases, fencing e limites do consenso.26 testes locais verdes (15 livro+11infra), sete apps clássicos em VM com campos reais/opções/fronteiras; estática, recursos, navegação, índice7/18, gabaritos finais fechados e manutenção idempotente. Evidências e limites em [dist_cons/README.md](dist_cons/README.md). Eleição mínima não é Raft; agenda finita não é prova de FLP; relógios, votos persistentes e emissor de tokens têm hipóteses explícitas. Sem navegador, cluster ou rede reais. Fase5:47/84 publicados,37 capítulos restantes. Próximos dist_cons08–12; aceite do livro e integrado da fase pendentes. Dist_ops26 ainda não criado; entregas acima são históricas.


### Aceite de Coordenação e consenso — 2026-12-16

dist_cons18/18 publicados/revisados e aceitos no escopo curricular. Onda08–18: Paxos, eleição/log/commit/recuperação Raft, leituras lineares, reconfiguração, snapshots, sessões/watches, falhas bizantinas e projeto.49 testes locais verdes (38 livro+11infra),18 apps clássicos em VM, validação estática, recursos/navegação, gabaritos finais fechados e manutenção idempotente. Evidências e limites em [dist_cons/README.md](dist_cons/README.md). Verificadores finitos não implementam os protocolos completos nem certificam produção. Sem navegador, rede ou cluster reais. Fase5:58/84; restam dist_ops26 e aceite integrado. Próxima abertura: roteiro local de operação/cloud e01–06. Registros anteriores são históricos.

## Operação/cloud — abertura em2026-12-16

Dist_ops criado com26 slugs canônicos e01–06 publicados/revisados. Fronteiras, configuração/segredos, observabilidade, SLOs, deploy/rollback e health checks;24 testes locais verdes (13 livro+11infra), seis apps clássicos em VM, estática/recursos/navegação/gabaritos e manutenção idempotente. [Evidências e limites](dist_ops/README.md). Fase5:64/84; próximos07–10;20 capítulos e aceites de operação/integrado pendentes. Modelos finitos, sem navegador, banco, orquestrador ou cloud reais. Registros anteriores são históricos.

## Operação/cloud — orquestração em2026-12-16

Dist_ops10/26 publicados/revisados;07–10 cobrem reconciliação, pods/requests, rede de Service e rollouts.36 testes locais verdes (25 livro+11infra), dez apps em VM, estática/recursos/navegação/gabaritos/manutenção idempotente. [Evidências e limites](dist_ops/README.md). Modelos didáticos sem cluster ou navegador reais; quotas, espaço por nó, caminho de rede e compatibilidade de dados explícitos. Fase5:68/84; próximos11–17;16 capítulos e aceites de operação/integrado pendentes. Entregas anteriores são históricas.


## Operação/cloud — onda11–17 (2026-12-16)

Dist_ops17/26 publicados/revisados: responsabilidade, regiões/zonas, computação, rede, armazenamento, IAM e rotação. Sete labs e gabaritos completos;51 testes locais verdes (40 livro+11infra),17 apps em VM, matrizes/agendas independentes, estática/recursos/navegação/gabaritos e manutenção idempotente. [Evidências e limites](dist_ops/README.md). Fase5:75/84; próximos18–22;9 capítulos e aceites de operação/integrado pendentes. Hub/PWA/quadro atualizados. Sem navegador ou serviços cloud reais; sem commit/push. Registros anteriores são históricos.

## Operação/cloud — onda18–22 (2026-12-16)

Dist_ops22/26 publicados/revisados: autoscaling, serverless/eventos, IaC/estado, drift e custos/quotas. Cinco labs/gabaritos completos;64 testes locais verdes (53 livro+11infra),22 apps clássicos em VM, matrizes/agendas independentes, estática/recursos/navegação/gabaritos e manutenção idempotente. [Evidências e limites](dist_ops/README.md). Fase5:80/84; próximos23–26;4 capítulos e aceites de operação/integrado pendentes. Hub/PWA/quadro atualizados. Sem navegador ou serviços reais; sem commit/push. Registros anteriores são históricos.


## Fase5 curricular — fechamento integrado (2026-12-16)

**84/84 capítulos publicados/revisados e quatro livros aceitos:** dist_sys24, dist_res16, dist_cons18 e dist_ops26. Última onda23–26: backup/restore, disaster recovery, incidentes/runbooks e projeto cloud. Cenário integrado com reserva do último item, ACK perdido, restore de dados/IDs, fencing, acesso, compatibilidade de rollback, capacidade e custo fictício. [Evidências e limites](FASE5.md#aceite-integrado-da-fase5--2026-12-16):214 testes locais Node/VM verdes (203 livros+11infra),84 apps clássicos, validação estática dos84, recursos/navegação/metadados/gabaritos e manutenção idempotente dos quatro livros. Sem navegador, rede, banco, cluster ou cloud reais, sem contas pagas e sem inspeção visual. Não é certificação de produção. Nenhum slug obrigatório planejado; próximo passo é planejar a Fase6 de segurança antes da autoria. Sem commit/push.


## Fase6 curricular — roteiro definido em 2026-12-17

[FASE6.md](FASE6.md) detalha **74 capítulos planejados e0 publicados**: sec_eng34, soft_eng20 e th_cs20. Cada slug tem objetivo e experimento; ondas e aceites incluem evidência, contraexemplos e limites. Segurança é a primeira autoria,01–06, seguida por identidade e browser; engenharia e teoria mantêm trilhas próprias e não dependem de terminar segurança. O documento preserva as três trilhas já previstas no catálogo.

Primeira entrega: criar sec_eng, registrar34 slugs no mapa/metadados/README, curar01 como referência e publicar/revisar01–06 com gabaritos e testes locais. Até isso ocorrer, nenhum livro/slug da Fase6 conta como publicado. Fechamento exige os três livros aceitos e cenário integrado de mudança segura no checkout multi-tenant; detalhes e fontes primárias no roteiro. Sem testes reais de navegador/rede/cloud; simulações não constituem auditoria de segurança ou prova geral de decidibilidade.
