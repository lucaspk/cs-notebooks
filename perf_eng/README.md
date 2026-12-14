# Engenharia de performance — playground

**Fase4 curricular · 24/24 publicados e revisados; aceite concluído.** Capítulo ouro: [01 — Medir antes de otimizar](capitulos/01-medir-antes-otimizar/index.html). Todos os capítulos01–24 estão disponíveis no sumário. A Fase4 está concluída no escopo aprovado, junto com db_sys26/26.

Pré-requisitos: custo/estruturas em dsa, CPU/memória/I/O em arch_cpu/os_kern, concorrência em prog_conc, transporte em comp_net e consultas/índices/transações em db_sys. Cada capítulo reapresenta seus termos. O livro prepara capacidade/SLOs e operação distribuída na Fase5; não exige infraestrutura cloud paga.

## Ondas e dependências internas

1. **01–06 · Medir e explicar:** fronteira/unidade, latência/vazão, percentis, validade experimental, profiling e ganho global. Bloco01–06 concluído;07–10 também publicados.
2. **07–14 · Demanda e espera:** utilização antes de fila; fila antes de Little/variabilidade; depois pools, admissão, timeout e retries. Little exige fronteira, população e janela coerentes; não aplicar estacionariedade a cenário instável sem declarar limites.
3. **15–20 · Reduzir demanda:** cache/localidade, batching/N+1, planos/contenção, memória/GC e I/O. Custos fixos e variáveis explícitos; não substituir correção por menor latência.
4. **21–24 · Validar o serviço:** cauda/fan-out, carga aberta/fechada e omissão de espera, capacidade sob objetivo e projeto integrado. Reusar distribuições, filas e fronteiras; separar rejeições, erros e sucessos.

## Roteiro canônico

| Cap. | Slug | Evidência de aprendizagem |
| --- | --- | --- |
| 01 | `01-medir-antes-otimizar` | Comparar versões sob carga, aquecimento e condições declaradas. |
| 02 | `02-latencia-throughput` | Separar tempo por requisição de vazão por janela. |
| 03 | `03-distribuicoes-percentis` | Calcular percentis sem esconder caudas na média. |
| 04 | `04-experimentos-variabilidade` | Controlar ordem, repetição e confundidores antes de concluir. |
| 05 | `05-profiling-caminho-critico` | Separar tempo de parede, CPU e espera no caminho crítico. |
| 06 | `06-amdahl-orcamento` | Estimar ganho global e priorizar a parcela limitante. |
| 07 | `07-utilizacao-saturacao` | Relacionar demanda por recurso à capacidade e saturação. |
| 08 | `08-fila-servidor` | Simular chegada, serviço, espera e conclusão. |
| 09 | `09-lei-little` | Relacionar população, vazão e tempo em fronteira consistente. |
| 10 | `10-variabilidade-filas` | Comparar rajadas e serviços variáveis com médias iguais. |
| 11 | `11-concorrencia-pools` | Justificar limite de concorrência e custo de espera. |
| 12 | `12-backpressure-admissao` | Limitar trabalho admitido e distinguir espera de rejeição. |
| 13 | `13-timeouts-cancelamento` | Distinguir desistência do cliente e liberação do recurso. |
| 14 | `14-retries-amplificacao` | Contar tentativas e demanda adicional após falha. |
| 15 | `15-cache-hit-miss` | Calcular custo médio sem ignorar misses e aquecimento. |
| 16 | `16-cache-capacidade-localidade` | Relacionar conjunto de trabalho, política e taxa de acerto. |
| 17 | `17-n-mais-um-batching` | Comparar viagens, bytes e trabalho por lote. |
| 18 | `18-banco-planos-contencao` | Distinguir acesso caro de espera por recurso compartilhado. |
| 19 | `19-memoria-alocacao-gc` | Relacionar alocação, retenção e pausas sob modelo declarado. |
| 20 | `20-io-banda-latencia` | Separar custo fixo, volume, sobreposição e gargalo. |
| 21 | `21-tail-fanout` | Relacionar conclusão conjunta a dependências lentas. |
| 22 | `22-carga-aberta-fechada` | Identificar omissão de espera em geradores que se autorregulam. |
| 23 | `23-capacidade-slos` | Escolher carga sustentável sob limite de latência e erro. |
| 24 | `24-design-performance-minimo` | Integrar hipótese, medição, gargalo e validação de resultado. |

## Critérios de aceite

Cada capítulo: conceitos e exemplo antes da previsão, um fenômeno manipulável, comparação controlada, alternativas com justificativa dupla, aplicação, checkpoint/transferência e GABARITO completo no collapse final fechado. Hipóteses, unidades, população/fronteira e limites explícitos; nunca converter custo abstrato em tempo real sem modelo justificado.

Aceite do livro exige24 publicados/revisados, modelos puros testados com referências/invariantes relevantes, scripts clássicos browser/Node, recursos locais, navegação e metadados corretos, gabaritos únicos e manutenção idempotente. **Atingido em 2026-12-04.** Evidências e limites no aceite final abaixo; Fase4 concluída com db_sys26/26.

## Entrega inicial — 2026-11-30

01-medir-antes-otimizar concluído: carga equivalente, fronteira por chamada, aquecimento por versão, deriva de ordem e custo de instrumentação. Fórmula determinística mostra inversão do ranking e distingue serviço isolado de observação. Modelo exclusivo no capítulo; mover domínio reutilizável para lib quando houver compartilhamento real.

Validação: quatro testes do livro, incluindo matrizes contra somas analíticas independentes, exemplos de inversão de ranking, fronteiras, ausência de mutação e app clássico em VM com campos reais/selects string. Com infraestrutura:15 testes. Finalize, validação estática, gabarito final fechado, recursos, sintaxe, manutenção idempotente e diff verdes.

Limites: não executa benchmark/profiler/SQL nem mede máquina real. Tempos sintéticos, sem ruído, intervalos de confiança, concorrência ou inferência estatística. Repetição reproduz a fórmula; não demonstra estabilidade de um produto real. Sem testes reais de navegador, por preferência do usuário. As técnicas de medição são conteúdo curricular, não obrigação de executar benchmarks nesta autoria.

Autoria: [AGENTS.md](../AGENTS.md), [WORKBOARD.md](../WORKBOARD.md), [MAPEAMENTO](capitulos/MAPEAMENTO.md). Próximos11-concorrencia-pools,12-backpressure-admissao,13-timeouts-cancelamento,14-retries-amplificacao. 11–24 somente planejados; sem commit/push nesta entrega.

## Onda02–10 concluída — 2026-11-30

- **02–04:** latência desde chegada versus serviço/vazão útil, percentis nearest-rank e agregação, ordens experimentais com deriva e perturbação correlacionada.
- **05–07:** CPU/parede/caminho crítico, Amdahl com custo novo e orçamento, demanda por recurso e gargalo por capacidade.
- **08–10:** agenda FCFS, integral de população/Little com bordas e comparação de rajadas/serviços variáveis sob trabalho total preservado.

Cada capítulo apresenta conceitos e exemplo antes da previsão, laboratório com entradas rotuladas, comparação, MC justificada, aplicação, dois checkpoints e gabarito completo final fechado. O capítulo01 só ganhou navegação para02. Navegação bidirecional01–10;10 retorna ao sumário, sem ativar11–24.

Domínios em `lib/measurement.js` e `lib/queues.js`, IIFEs browser/Node com adaptadores por capítulo. Testes usam contagem independente de conclusões, inversão da distribuição empírica, simulação discreta por ticks e integral direta de presença. Verificam bordas, erros, conservação, casos inválidos e ausência de estado compartilhado. Os dez apps são exercitados como scripts clássicos em VM sem require, com a validação real dos campos e selects como strings.

Comando: `node --test _tools/*.test.mjs _shared/*.cjs perf_eng/lib/*.test.cjs perf_eng/capitulos/*/model.test.cjs` — **35 testes verdes (24 do livro +11 de infraestrutura)**. Manutenção, validação estática dos10, recursos, sintaxe, gabaritos e idempotência conferidos. Sem testes reais de navegador ou benchmarks, conforme solicitado.

Limites adicionais: lote finito não prova estabilidade/capacidade; pendentes são excluídas da média de conclusões; percentis seguem método declarado e não dão garantia futura; ABBA não remove perturbações alinhadas; profiling é um grafo fixo sem coleta real; Amdahl assume parcelas disjuntas; utilização é demanda oferecida e não ocupação acima de100%; Little depende de população/fronteira/janela coerentes; a variabilidade determinística não demonstra ranking universal nem fórmula estacionária. Limites específicos permanecem em cada página. **10/24 publicados; aceite do livro e da Fase4 ainda pendente.**

## Onda11–20 concluída — 2026-12-04

Publicados os dez capítulos: pools com CPU limitada e espera I/O; admissão com rejeição versus espera externa; timeout versus cancelamento; retries e amplificação; cache frio e custo de lookup; LRU/FIFO e localidade; N+1/batching; planos versus contenção; alocação/retenção/coleta; latência versus banda e profundidade de I/O.

Cada página tem conceitos e exemplo antes da previsão, lab com controles rotulados, comparação, MC com justificativa e refutação, aplicação, checkpoints de explicação/transferência e gabarito completo no collapse final fechado. Navegação contínua01–20, com20 retornando ao sumário. 21–24 permanecem indisponíveis. A única mudança em01–10 foi o vínculo de10 para11.

Domínios puros em `lib/demand.js` e `lib/resources.js`, com adaptadores browser/Node. Validação: `node --test _tools/*.test.mjs _shared/*.cjs perf_eng/lib/*.test.cjs perf_eng/capitulos/*/model.test.cjs` — **57 testes verdes (46 do livro +11 de infraestrutura)**. Referências independentes por relógio de acesso/inserção para LRU/FIFO, objetos vivos/mortos para heap, ticks para I/O; invariantes de capacidade, trabalho, orçamento e bordas. Vinte apps clássicos em VM, campos compartilhados reais, validação estática, recursos, gabaritos, navegação e manutenção idempotente. Sem navegador ou benchmark real.

Limites desta onda: pool não inclui memória/context switch ou contenção de I/O; adiar conserva uma fila externa ilimitada, sem protocolo de feedback; cancelamento é imediato e não implica rollback; falhas de retry são fixas e jitter é determinístico, sem feedback de sobrecarga. Cache tem dados imutáveis e entradas uniformes, sem TTL/invalidação. Batching preserva resultado e snapshot por hipótese. Planos têm custos informados e paralelismo sem lock é ideal; não remover sincronização necessária. GC ideal tem pausa fixa e não libera vivo. I/O usa canal serial de banda constante e latências sobrepostas, sem simular dispositivo real.

**20/24 publicados; livro e Fase4 ainda não concluídos.** Próxima onda:21-tail-fanout,22-carga-aberta-fechada,23-capacidade-slos,24-design-performance-minimo. O aceite integrado depende desses quatro capítulos e da revisão final.

## Aceite final — 2026-12-04

**24/24 capítulos publicados e revisados; nenhum slug apenas planejado.** Onda final21-tail-fanout,22-carga-aberta-fechada,23-capacidade-slos,24-design-performance-minimo concluída. Distribuição conjunta versus marginais no fan-out; gerador aberto/fechado e demanda omitida; grade de carga com P95/erros/folga; projeto comparativo com contrato, hipótese, intervenção e critério de aceite. Cada página tem lab manipulável, exemplo antes da previsão, comparação, MC/refutações, aplicação, checkpoints e GABARITO completo final fechado. Navegação01–24;24 retorna ao sumário. Capítulo20 só ganhou vínculo para21.

`lib/service.js` é puro browser/Node. Validação do livro e infraestrutura: **67 testes verdes (56 livro +11 infra)**. Referências independentes: enumeração conjunta de todos os estados dos ramos; chegadas analíticas abertas/fechadas; simulação por ticks com conclusão/admissão/serviço para filas multisservidor. Orçamento conta todas as ofertas, sem dupla contagem; timeout não cancela serviço e P95 inclui admitidas lentas, não apenas sucessos. Ensaios verificam também falhas, fronteiras inclusivas e guarda de folga estrita. Os24 apps carregam como scripts clássicos em VM sem require com campos reais e opções/fronteiras.

**Aceite integrado da Fase4:50/50 capítulos** (`db_sys`26 + `perf_eng`24), **137 testes locais verdes (126 dos livros +11 infra)**. Comando: `node --test _tools/*.test.mjs _shared/*.cjs db_sys/lib/*.test.cjs db_sys/capitulos/*/model.test.cjs perf_eng/lib/*.test.cjs perf_eng/capitulos/*/model.test.cjs`. Validação estática, recursos, navegação, gabaritos únicos fechados após limites e manutenção idempotente conferidos nos dois livros. Sem testes reais de navegador, banco ou benchmark.

Limites finais: fan-out é uma distribuição teórica de dois pontos, independente ou perfeitamente correlacionada, sem overhead; gerador fechado tem um cliente e think time, sem correção estatística de coordinated omission. Diferença para agenda ideal é contrafactual, não latência observada de requisições inexistentes. Capacidade usa seis taxas e100 ofertas por ensaio; folga no teto ideal é condição escolhida, não prova de estabilidade. O projeto preserva resultado por hipótese, não executa aplicação nem verifica dados. Não há carga aleatória, inferência estatística ou garantia de produção. Permanecem os limites específicos de01–20 descritos acima e em cada página.

Próximo planejamento curricular: **Fase5 — sistemas distribuídos, operação e cloud**, com consistência/replicação/consenso, falhas parciais, observabilidade, recuperação, implantação e custos. Escopo em [LIVROS.md](../LIVROS.md); a criação de livros e capítulos da Fase5 é trabalho futuro. Registros anteriores de ondas são históricos.
