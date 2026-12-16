# Modelos puros — coordenação

`coordination.js` expõe `DistributedCoordination` no browser e export Node guardado. IIFE sem dependência externa; carregar antes de model.js. Adaptadores exportam inspect (resultado completo) e evaluate (linhas com quatro colunas). Estado novo por avaliação, sem armazenamento, rede ou relógio de parede. Booleanos são estritos; inteiros, enums e fronteiras são validados.

| API | Entradas e unidades | Contrato / resultado |
| --- | --- | --- |
| agreement | a/b0..1; left/right none/0/1/2 em string | Verifica decisões declaradas: acordo, validade por origem e duas decisões observadas; none é ausência |
| detector | interval1..4, timeout1..8, delay0..8, observe0..16; crashed booleano | Heartbeat inicial recebido em0; demais a cada intervalo; chegada antes do timeout no mesmo instante; suspeita se idade≥timeout |
| election | split/durable/restart booleanos; policy majority/local | a consulta ab ou abc; c consulta cde; mandato2 fixo; só c reinicia; configuração fixa exige3 votos, regra local é contraexemplo |
| quorums | first/second1..5, offset0..4 | Q1 é prefixo de abcde, Q2 circular; interseção concreta e limite max(0,q1+q2−5) |
| leases | lease2..10, pause0..10, transit0..8; policy once/recheck/authority | Checa1, envia1+pausa, chega+trânsito; validade antiga[0,L); B concede/escreve emL antes de A no empate |
| fencing | gate atomic/split/none; oldfirst/forget booleanos | A1 grava10, B2 grava20; split checa ambos contra0 antes de aplicar; reinício opcional perde max mas mantém valor |
| limits | environment async/eventual; delay/horizon1..12, gst0..10; policy wait/guess | Mensagem enviada0 chega D ou min(D,GST+1); se recebida ambos decidem0; sem chegada espera ou decide0/1; agenda finita sem crash |

Instantes são unidades didáticas. Em detector o último heartbeat recebido mede evidência local, enquanto crashed é o oráculo real do experimento. Em election o voto durável deve ser gravado antes de responder por hipótese; logs/mandatos novos não são executados. Fencing compara token≥max e permite múltiplas operações na mesma época; o emissor não é implementado. A perda seletiva de max modela persistência incorreta deliberada.

Em leases o recurso conhece validade temporal e relógio compatível apenas no modo authority. Em limits GST não é conhecido por participantes; a agenda assume que mensagem pendente é entregue até GST+1. O modelo não é demonstração por bivalência, execução infinita justa ou solução de consenso com crash. Consultar o texto e a referência original para o alcance de FLP.

Testes usam enumeração de históricos/subconjuntos, agendas por ticks e tabelas independentes. Apps carregam biblioteca/model/app em VM sem module/require e validam campos pelo renderer compartilhado real. Sem navegador ou protocolo reais.


## Protocolos e composição (08–18)

`protocols.js`: global `ConsensusProtocols`, sem dependência da biblioteca01–07, mesmas regras de exportação/estado novo. Adaptadores dos capítulos expõem inspect/evaluate. Booleans estritos; inteiros e enums validados. Nenhuma API faz I/O. Campos safe/linear nos resultados indicam satisfação da regra/contrato verificado, não prova de segurança universal do sistema.

| API | Parâmetros | Escopo |
| --- | --- | --- |
| paxos | chosen/ignore/preempt booleanos | a ou ab aceitam X@1; bc prometem2; proposta2 carrega maior aceitação relatada; c pode prometer3 antes de Accept2 |
| vote | term4..6, lastterm1..3, index1..5, reachable0..2 | B se auto-vota; A/C no termo4, log final(2,3); A votouA, C vazio; maioria2/3 |
| log | variant conflict/extra; match/heartbeat booleanos | Líder termo5: a@1,b@2,c@3; seguidor sufixo x@2,y@2 ou c@3,d@4; prev2 com termo2 ou1; mensagem vazia não trunca |
| commit | target2..3, acks1..5; unsafe/apply booleanos | Líder3; log1@1,2@2,3@3; commit inicial1; maioria3 e termo atual para avanço direto |
| recovery | loss none/vote/all; rebuild booleano | Termo4/votoA/log2; snapshot1=10 e add5; perda e replay incorreto deliberados |
| reads | mode barrier/local; quorum booleano, applied2..4 | Write20 no índice4 já concluída, valor10 antes; barreira fresca e commit no termo atual dados por hipótese |
| reconfigure | acks abc/cde/bcd/abde/abcde; mode joint/old/new | Configurações abc e cde, duas maiorias2 na transição; modos isolados não são regra conjunta |
| snapshot | cut1..3; atomic/compatible booleanos | Prefixos10,15,17; publica corte coerente ou estado anterior; sufixo compatível reaplica apenas índices após corte, commit3 dado |
| service | expired/reread/fence booleanos | Cache10, alterações20/30, watch convencional; A1 após B2 só no ramo expirado |
| byzantine | n3..7, f1..2, q1..n | Mínimo de corretos na interseção e votos disponíveis sem maliciosos; sem protocolo BFT |
| design | quorum/durable/fence/dedupe/retry booleanos | Admite registro só com maioria+disco; entrega R uma/duas vezes, deduplica efeito e verifica titular antigo independentemente |

O app17 seleciona scenario entre4-1-3,4-1-2,3-1-3,7-2-5,7-2-4,7-2-6 e traduz para n/f/q; não permite combinação fora do domínio. Índices de log começam em1. Todas as agendas são finitas, sem relógio de parede. Consulte os limites de cada página e o aceite no README do livro.
