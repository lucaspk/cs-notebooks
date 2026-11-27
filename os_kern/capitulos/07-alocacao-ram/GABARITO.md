# Gabarito — Alocação de RAM

## Pré-teste

Não: três buracos de 4 somam 12 e nenhum comporta 10.

## Exemplo trabalhado

First fit para na primeira região suficiente de 8. Best fit busca o menor buraco suficiente, o de 4.

## Previsão

Falha; total livre continua 12, porque nenhum buraco individual comporta 10 e a falha não altera regiões.

## Comparação

First fit já rejeita 6 e também falha no 5, com três buracos de 4; best fit conserva um buraco de 6 e atende, deixando 1. Isso é um caso, não prova de superioridade universal.

## Transferência

Distribuição de pedidos, padrões de liberação, tamanho e quantidade de sobras, custo de busca e taxa de falhas ao longo da carga; um exemplo favorável não decide a política.

## Checkpoint

Externa: buracos entre alocações incapazes de atender contiguidade. Interna: reserva maior que conteúdo efetivamente pedido dentro da unidade. Neste modelo as sobras dos buracos são externas.

## Múltipla escolha e justificativa dupla

Correta: A.

- A: O pedido exige região contígua e máximo buraco é 4.
- B: A soma livre é 12.
- C: Compactação não integra a política nem o modelo.
- D: Pedido rejeitado não reserva espaço.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Até 12 buracos e 12 pedidos de 1–128 unidades abstratas. Não há endereços físicos, alinhamento, metadados do alocador, frees ou compactação; best fit é busca linear e não uma promessa de desempenho.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
