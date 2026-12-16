# Modelos puros — resiliência

`reliability.js` expõe `DistributedReliability`; `messaging.js` expõe `DistributedMessaging`; `isolation.js` expõe `DistributedIsolation` e depende de messaging.js no projeto final (carregar messaging antes no browser). IIFE com export Node guardado, sem dependências externas. Os adaptadores model.js exportam inspect (estado e linhas) e evaluate (linhas da tabela). Cada chamada cria seu próprio estado; não há rede, armazenamento real ou relógio de parede.

| API | Entradas e unidades | Regra / resultado |
| --- | --- | --- |
| deadline | deadline1..30, pre0..10, service1..15, reserve0..4; policy propagate/reset | Ida/volta1; orçamento desconta pré-trabalho/ida/reserva; commit cooperativo só se cabe; resposta no limite é sucesso |
| cancellation | effect1..12, cancel0..10, delay0..8, cooperate booleano | Sinal em cancel+delay; empate precede commit; efeito durável não reverte |
| retry | attempts1..5, base1..4, work1..4, deadline1..40, recover0..30; mode fixed/exponential | Falha se início anterior a recover; esperas com teto8; só começa tentativa completa que cabe no prazo; para no sucesso |
| jitter | clients2..8, rounds1..4, base1..4, seed1..99; mode fixed/full | Chamadas duram1; tetos min(16,base×2^r); full escolhe inteiro0..teto; pico exclui chamadas iniciais |
| idempotency | identity same/distinct, changed booleano, mode atomic/split/none, crash booleano | Dois envios; atomic liga efeito/ID/parâmetros/resultado; split perde registro se falha inicial; conflito não altera efeito |
| retention | ttl1..12, late1..16, pinned/changed booleanos | Registro inicial0, válido em[0,ttl); pinned impede expiração; marcador ausente aceita novo efeito |
| delivery | mode before/after; crash none/before-effect/after-effect/after-ack; lost/dedupe booleanos | Corte acompanha sequência ACK/efeito; se ACK não recebido, uma reentrega perfeita após reinício |
| outbox | mode direct/outbox; crash none/before-commit/after-commit/after-publish; retry/consumercrash/inbox booleanos | Negócio/intenção atômicos; relay repete pendente; falha após consumo acrescenta uma entrega; inbox deduplica efeito local |
| ordering | routing key/split, workers1..2 por partição, slow1..8 | Quatro eventos, duas partições, workers FIFO; aplica no término; empate por índice original |
| pressure | arrivals0..8, service1..6, capacity1..12, ticks1..12; policy buffer/reject/backpressure | Gera→admite→serve, sem readmissão no tick; conserva demanda; pico antes do serviço |


| breaker | threshold1..4, cooldown1..6, recover0..12, ticks1..16; enabled booleano | Uma solicitação por tick desde0; abre ao limiar; sonda em abertura+cooldown; falha reabre e sucesso fecha |
| bulkheads | mode shared/isolated; capacity3..8, reserved1..2, slow1..10, deadline1..10 | Lote A,A,A,A,B,B em0, admissão antes de concluir; isolado reserva B e deixa C−R para A; sem fila/cancelamento |
| saga | fail none/payment/shipping; compensate/refundfail/retry booleanos | Reserva, cobrança10 e expedição; compensações visíveis; estorno pode ficar pendente mesmo com reserva liberada |
| degradation | mode full/priority/shed; budget1..24, critical1..8, optional0..8 | Núcleo custa1 e opcional2; admissão indivisível por janela; omissões e rejeições contabilizadas |
| correlated | placement packed/spread; failure node/zone/none; demand1..12, capacity1..6, common booleano | Três réplicas; falha de zona a versus nó0; dependência comum atinge todas; serviço=min(demanda,capacidade viva) |
| design | deadline1..12, retry3..12, ttl1..12; atomic/inbox/relay booleanos | Commit inicial2, resposta perdida; retry no prazo; registro em[2,2+ttl); cada pedido executa outbox com corte após publicar; inbox por ID |

Inteiros fora dos limites, enums desconhecidos e flags não booleanas são rejeitados. Defaults estão nas assinaturas e nos controles de cada app. Instantes/custos são unidades didáticas, não milissegundos medidos. Casos sem crash ainda podem sofrer perda de ACK, conforme controle.

No jitter, gerador32 bits usa x=(1664525×x+1013904223) mod2^32 e espera=x mod(teto+1). Reproduz uma agenda; não pretende gerar amostras estatísticas independentes perfeitas. No delivery o ACK inicial pode se perder, mas o final da recuperação não. Outbox/inbox são contratos locais assumidos, não implementação de transação distribuída.

Testes independentes usam slots/agenda de eventos, referência de retry por ticks, tabelas de prefixos, workers por ticks e filas de itens únicos. Testes de app carregam bibliotecas/model/app em VM sem module/require e validam os campos reais do componente compartilhado. Sem navegador real.

O projeto distingue atomic (registro do ID com negócio) da atomicidade pedido+intenção, que permanece assumida em todos os modos. O estorno da saga falha antes de aplicar e não modela ambiguidade de resposta. A biblioteca valida domínios, não mede execução real.
