# Domínio de performance

Funções puras compartilhadas; cada resultado é novo. Scripts IIFE expõem `PerformanceMeasurement` e `PerformanceQueues` no browser e `module.exports` no Node. O HTML carrega a biblioteca antes do adaptador `model.js`; nenhum require é executado no browser. Campos e renderização usam os componentes de `_shared`, fora do domínio.

| Biblioteca | API | Uso |
| --- | --- | --- |
| measurement.js | latency | Lote com servidores independentes, janela (0,T], erros e média das conclusões |
| measurement.js | distribution, percentile | Dados em ms; nearest-rank declarado; vazio sem estimativa |
| measurement.js | experiment | Ordem e confundidores determinísticos; sem inferência estatística |
| measurement.js | profiling | Grafo fixo pré → A/B → pós; CPU separada de espera |
| measurement.js | amdahl | Baseline100 ms, fração original, custo novo e orçamento |
| measurement.js | utilization | Demanda oferecida por recurso; teto necessário, não SLO |
| queues.js | schedule | Agenda FCFS com chegadas inteiras ordenadas e serviços positivos; empates por índice |
| queues.js | queue | Gerador de lote regular, espera/resposta e ocupação finita |
| queues.js | little | Integral exata de presença e produto das médias concluídas, com bordas explícitas |
| queues.js | variability | Pares regulares/rajadas e serviços s±d; quantidade e soma preservadas |

Os tempos de agenda são ms; taxa de saída usa req/s, exceto `little.x`, em req/ms para multiplicar por resposta em ms. A área de presença é req·ms. `rows` é apresentação tabular, enquanto demais propriedades conservam valores numéricos sem arredondamento. `null` representa ausência de amostras; não substituir por zero. Amdahl pode retornar `Infinity` como teto ideal quando toda a baseline é otimizável; a UI explica ausência de teto finito.

Testes `measurement.test.cjs` e `queues.test.cjs` comparam resultados com contagens analíticas, quantil empírico, simulação por ticks e integral direta. Testes por capítulo também carregam biblioteca/modelo/app como scripts clássicos sem require, validam campos reais e exercitam controles. A lógica exclusiva do capítulo01 permanece naquele capítulo. Não introduzir relógio real, rede ou DOM nessas funções.

## Controle de demanda e recursos — capítulos11–20

`demand.js` expõe `PerformanceDemand`: `pools`, `admission`, `timeout`, `retries`. `resources.js` expõe `PerformanceResources`: `cache`, `locality`, `batching`, `database`, `memory`, `io`. Todos recebem um objeto opcional, aplicam defaults e retornam medidas numéricas, agenda nova e `rows` com quatro colunas. Ver entradas/limites nos controles de cada capítulo; combinações incoerentes são rejeitadas, inclusive retained>allocation. Tempos em ms; memória em MiB; payload batching em KiB; banda de I/O em MiB/ms. `sequence` aceita1–60 chaves ASCII alfanuméricas com hífen/underscore, separadas por vírgulas; cache começa vazio a cada chamada.

Admissão: capacity inclui serviço+fila; conclusões no instante liberam antes da chegada; defer preserva ofertas e mede espera desde a oferta, com fila externa sem limite. Timeout: prazo absoluto, empate é sucesso, cancelamento ideal remove vencidos e interrompe ativo sem custo. Retry: attempts inclui a primeira, failures por cliente fixas, deslocamento de jitter cliente×índice da tentativa no intervalo; não há feedback de sobrecarga. Heap: só coleta quando a próxima alocação excederia capacidade; se vivo+alocação não cabe, para o lote sem contar essa operação. I/O: slots liberam na conclusão, prontidão após latência fixa e transferência serial em ordem; depth não multiplica banda.

Testes de domínio usam populações por instante, conservação CPU, orçamento de tentativas, referência LRU/FIFO por timestamps, objetos individuais para memória e ticks para I/O. Esses testes verificam as simulações e não medem um sistema real.

## Serviço integrado — capítulos21–24

`service.js` expõe `PerformanceService` (`fanout`, `load`, `scenario`, `capacity`, `design`). `fanout` calcula distribuição teórica de máximo de dois pontos; não gera amostras. `load` produz agendas aberta ou fechada de um cliente e compara chegada efetiva com agenda ideal. `scenario` é um lote aberto FCFS multisservidor com admissão limitada e deadlines, sem cancelamento. `capacity` usa scenario em seis taxas,100 ofertas por taxa, e escolhe o maior valor aprovado na grade. `design` compara baseline fixa de serviço10/um servidor com candidato sob a mesma carga.

`error` é fração0–1 de todas as ofertas sem sucesso (rejeição ou timeout); `p95` inclui todas as admitidas e é null quando não há amostra; `goodput` é sucessos por segundo até a drenagem final. Taxa oferecida/teto ideal são req/s, tempos ms, trabalho ms de serviço agregado. Folga estrita offeredRate<idealCapacity é guarda necessária, sem prova de estabilidade. Fronteiras inclusivas no deadline e objetivo P95; conclusões liberam capacidade antes de chegadas no mesmo instante. Campo HTML max-error é adaptado para maxError no modelo, respeitando IDs válidos sem expor regras ao DOM.
