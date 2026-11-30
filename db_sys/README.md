# Bancos de dados — playground

**Fase 4 curricular · 26/26 publicados e revisados.** Capítulo ouro: [01 — Tabelas, chaves e integridade](capitulos/01-tabelas-chaves-integridade/index.html). Todos os capítulos do roteiro estão disponíveis no sumário; aceite do livro concluído.

Pré-requisitos: estruturas e custo em `dsa`, concorrência e anomalias em `prog_conc`; páginas e persistência em `os_kern` ajudam no bloco físico. Cada capítulo reapresenta os termos necessários. O livro prepara `perf_eng` e depois sistemas distribuídos na Fase 5.

## Ordem e ondas

1. **01–04:** identidade, esquema, consultas simples e NULL.
2. **05–11:** composição de consultas, cardinalidade, agregação, paginação e desenho do esquema.
3. **12–16:** armazenamento, índices e planos com custos declarados.
4. **17–21:** atomicidade, isolamento, locks, MVCC e serializabilidade.
5. **22–26:** log, recuperação, restauração, introdução à réplica e projeto integrado.

Próximo caderno: **perf_eng**. Preparar roteiro, critérios de aceite e capítulo ouro de medição; o livro ainda não foi criado. A Fase4 curricular permanece em andamento até concluir performance.

## Roteiro e objetivos

| Cap. | Slug | Objetivo observável |
| --- | --- | --- |
| 01 | `01-tabelas-chaves-integridade` | Distinguir identidade, referência e validade ao inserir uma linha. |
| 02 | `02-modelo-relacional-esquema` | Separar esquema, instância, domínio e relações. |
| 03 | `03-select-projecao-filtro` | Prever linhas e colunas de uma consulta simples. |
| 04 | `04-null-logica-tres-valores` | Prever filtros com valores desconhecidos. |
| 05 | `05-joins-cardinalidade` | Explicar multiplicação e ausência de correspondências. |
| 06 | `06-outer-join-ausencias` | Preservar linhas sem correspondência e posicionar filtros. |
| 07 | `07-agrupamento-agregacoes` | Distinguir filtros de linhas e de grupos. |
| 08 | `08-subconsultas-exists` | Relacionar existência, correlação e multiplicidade. |
| 09 | `09-ordem-limite-paginacao` | Definir paginação determinística e comparar offset e cursor. |
| 10 | `10-dependencias-normalizacao` | Reconhecer anomalias e decompor preservando informação. |
| 11 | `11-restricoes-evolucao` | Planejar mudança de esquema com dados existentes. |
| 12 | `12-paginas-organizacao` | Relacionar registros, páginas e custo de leitura. |
| 13 | `13-indice-btree` | Comparar busca por árvore e varredura. |
| 14 | `14-indices-compostos` | Escolher ordem das colunas para um acesso. |
| 15 | `15-planos-seletividade` | Justificar acesso sequencial ou indexado pelas estimativas. |
| 16 | `16-algoritmos-join` | Comparar nested loop, hash e merge sob restrições. |
| 17 | `17-transacoes-atomicidade` | Definir fronteiras de commit e rollback. |
| 18 | `18-isolamento-anomalias` | Relacionar históricos a garantias de isolamento. |
| 19 | `19-locks-deadlocks` | Identificar ciclos de espera e estratégia de recuperação. |
| 20 | `20-mvcc-snapshots` | Explicar visibilidade de versões e conflitos de escrita. |
| 21 | `21-serializabilidade` | Distinguir snapshot de execução equivalente a serial. |
| 22 | `22-wal-durabilidade` | Aplicar ordem log antes da página e commit durável. |
| 23 | `23-checkpoint-recuperacao` | Reconstruir estado após falha com hipóteses explícitas. |
| 24 | `24-backup-restauracao` | Relacionar cópia, log e ponto de recuperação. |
| 25 | `25-replicacao-introducao` | Distinguir persistência local de visibilidade em réplica. |
| 26 | `26-design-banco-minimo` | Integrar esquema, consulta, índice e transação em requisitos. |

## Critérios de aceite

Cada capítulo oferece contexto e exemplo antes da previsão, experimento controlável, comparação, alternativas justificadas, aplicação e checkpoint, com gabarito fechado no fim. Modelos puros browser/Node, recursos locais e navegação para páginas publicadas. Uma regra verificável por capítulo; limites e hipóteses de custo, isolamento e persistência explícitos.

O aceite do livro exige 26 capítulos publicados, regressão dos modelos, validação estática, manutenção idempotente e revisão de cobertura. Aceite atingido no fechamento dos26, conforme evidências abaixo. Bloom: compreender/aplicar nos fundamentos; analisar/avaliar nos planos e garantias; criar no design final.

## Limites e validação inicial

O primeiro laboratório simula uma inserção em duas tabelas em memória: não executa SQL, não persiste dados nem implementa concorrência ou um SGBD. Não generalizar suas regras para todos os dialetos SQL. Sem testes reais de navegador, conforme preferência do usuário. A validação automática cobre regras de integridade, ausência de mutação e carregamento como scripts clássicos.

Autoria e coordenação: [AGENTS.md](../AGENTS.md), [WORKBOARD.md](../WORKBOARD.md). Roteiro canônico em [MAPEAMENTO.md](capitulos/MAPEAMENTO.md). Manutenção pelo agente; site estático compatível com Pages e abertura local.

## Onda 02–04 — concluída em 2026-11-28

Esquema/instância/domínio e tuplas distintas versus chave; filtro/projeção/multiplicidade com DISTINCT; NULL, UNKNOWN, NOT/OR e IS NULL no WHERE. Três capítulos com gabaritos completos e laboratório. Modelos em `lib/relational.js`, carregados antes dos adaptadores; `SELECT` e predicados são famílias fixas, sem parser SQL ou SGBD real. A ordem mostrada serve à leitura e não promete ordem SQL. A regra de WHERE não é generalizada para CHECK.

Validação da onda: 24 testes Node (13 do livro e 11 de infraestrutura), incluindo enumeração de consultas, tabelas verdade completas, limites e VM de scripts clássicos com campos reais. Validação estática dos quatro capítulos, navegação 01–04, gabaritos únicos fechados e manutenção idempotente. Sem testes reais de navegador. Na entrega de 28/11, faltavam 05–26 e todo o caderno `perf_eng`; o estado atual está na seção seguinte.

## Onda 05–10 — concluída em 2026-11-29

JOIN/cardinalidade, preservação no LEFT JOIN versus WHERE, COUNT/SUM/AVG e HAVING, EXISTS correlacionado, ordem/paginação e dependências/normalização. Seis laboratórios com gabaritos completos; navegação contínua 01–10. Domínio em `lib/query-design.js`, com adaptadores browser/Node por capítulo.

Evidências: 38 testes Node (27 do livro + 11 de infraestrutura), incluindo enumeração independente de pares/agregações, fronteiras de nota, existência/complemento, paginação com empates e mudanças e recomposição com tuplas espúrias. Os seis apps carregam como scripts clássicos em VM, com campos reais validados; controles ativos exercitados. Validação estática dos dez capítulos, recursos locais, navegação bidirecional, gabaritos únicos finais fechados e manutenção idempotente. Sem testes reais de navegador ou banco.

Limites: consultas fixas sem parser SQL; custo e planos não medidos. Paginação sem snapshot, uma mudança entre páginas e chaves dos itens existentes imutáveis. Normalização sob dependências declaradas, sem inferi-las da amostra; prova didática de junção sem perda e distinção entre recomposição da base original e simulação de operação. Na entrega até o capítulo10, faltavam 11–26 e `perf_eng`; o progresso atual está na seção seguinte.

## Onda 11–20 — concluída em 2026-11-29

Publicados: evolução de esquema, páginas, B+ tree, índices compostos/cobertura, planos/seletividade, algoritmos de JOIN, atomicidade, isolamento, locks/deadlocks e MVCC/snapshots. Dez labs com contexto/exemplo antes da previsão, comparação, MC justificada, aplicação e checkpoint; gabaritos completos e navegação contínua 01–20.

Domínio puro em `lib/storage.js` e `lib/transactions.js`. Adaptadores normalizam IDs de controles com hífen e valores numéricos vindos de select, preservando a API Node. Não se deve copiar IDs camelCase para campos do componente compartilhado. Os testes carregam scripts clássicos sem require no browser e validam campos pela implementação real; valores de select são strings como no DOM.

Evidências: **61 testes Node (50 do livro + 11 de infraestrutura)**. Incluem alocação independente de páginas, intervalos da B+, pares dos três JOINs, matrizes de custos/isolamento, interrupções de transferência, ciclos de locks e visibilidade/retenção de versões. Validação estática dos vinte capítulos, recursos/navegação bidirecional, gabaritos únicos finais fechados, sintaxe e manutenção idempotente. Sem testes reais de navegador, banco, kernel ou dispositivo.

Limites: migração ideal sem DDL/deploy real; páginas fixas/cache sem evicção; B+ estática sem splits; custos abstratos e hash em lotes sem Grace hash real; atomicidade sem durabilidade de energia; isolamento por contratos explícitos e históricos pequenos; locks de dois recursos; MVCC/GC conservador sem detalhes de produto. Não atribuir as políticas simuladas a todo SGBD nem tratar unidades de custo como benchmark. Na entrega até20, faltavam21–26. Esses seis foram concluídos na onda final abaixo; `perf_eng` permanece planejado e Fase4 em andamento.


## Fechamento 21–26 — 2026-11-29

**26/26 capítulos publicados e revisados, nenhum slug obrigatório só planejado.** Serializabilidade e invariantes, WAL/durabilidade, checkpoint/recuperação, backup/restauração, replicação introdutória e design integrado. Cada capítulo tem contexto e exemplo antes da previsão, comparação, alternativas com justificativa dupla, aplicação, checkpoint/transferência e gabarito completo fechado ao final. Navegação contínua01–26 e retorno ao sumário no26.

Biblioteca pura `lib/recovery-design.js`: grafo de conflitos e write skew, prefixo de log e ordem WAL, recuperação redo-only sob no-steal, cadeia de restauração, posições de recebimento/aplicação e reserva com guarda/deduplicação. Os capítulos22 e23 usam protocolos diferentes declarados: steal com undo/redo no22; no-steal com redo de vencedores no23. Não misturar suas regras.

Validação final: **81 testes Node/VM, 70 do livro + 11 de infraestrutura**, pelo comando `node --test _tools/*.test.mjs _shared/*.cjs db_sys/lib/*.test.cjs db_sys/capitulos/*/model.test.cjs`. Fronteiras de log/flush, checkpoints válidos/impossíveis, todas as bases/alvos/lacunas da restauração, posições/políticas/barreiras de réplica e conservação/idempotência das reservas. Seis novos apps clássicos em VM sem require, campos reais e selects como strings, todos os controles exercitados. Validação estática dos26, sintaxe, recursos locais, navegação bidirecional, gabaritos únicos finais fechados, manutenção idempotente e diff verdes.

Cobertura aceita: fundamentos e consultas01–09; dependências, normalização e evolução10–11; páginas, índices, planos e JOIN físico12–16; atomicidade, isolamento, locks, MVCC e serializabilidade17–21; durabilidade, recuperação, backup, réplica e integração22–26. O projeto26 distingue restrições, transação, retry, acesso e persistência; índices não são tratados como garantia de correção.

Limites finais: históricos pequenos; sem SSI/ARIES ou SQL real; checkpoints quiescentes e páginas atômicas; cópias consistentes e recebimento durável por hipótese; sem corrupção, eleição/failover ou consenso. RPO/RTO são conceitos explicados, não métricas de tempo deduzidas de contagens. Projeto simula dois pedidos e um retry, sem cobrança externa. Sem testes reais de navegador ou banco, conforme preferência do usuário. Modelos não substituem documentação e validação de um SGBD escolhido.

O livro prepara performance; não encerra sozinho a Fase4. Próximo passo: roteiro e capítulo ouro de `perf_eng`. Replicação distribuída, consenso, cloud e operação aprofundada permanecem na Fase5.
