# Gabarito — IPC e bloqueio

## Pré-teste

Não no contrato bloqueante: a escrita fica pendente até haver espaço. Descarte seria outra política.

## Exemplo trabalhado

Ela retira 1 e a escrita pendente insere 2 no espaço liberado. O tamanho volta a um, com dado diferente.

## Previsão

Buffer [2], sem escritor pendente: a leitura retirou 1 e concluiu a escrita de 2.

## Comparação

Ambos terminam vazios sem bloqueio. No primeiro o consumidor bloqueia e recebe diretamente; no segundo 7 é enfileirado antes de ser lido.

## Transferência

Backpressure: produtor pode esperar, limitando acumulação, mas aumentando latência e afetando a aplicação. Avaliar outra política exige explicitar descarte, durabilidade e capacidade.

## Checkpoint

R,W3: R fica pendente em vazio; W3 entrega diretamente e torna consumidor pronto. Kernel administra a espera; retorno à execução ainda depende de CPU.

## Múltipla escolha e justificativa dupla

Correta: A.

- A: O canal oferece uma interface e estados de bloqueio bem definidos.
- B: Espaços privados continuam distintos.
- C: A operação fica pendente e só conclui quando a leitura permite inserir ou entregar o item.
- D: A operação fica pendente, sem descarte.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Itens inteiros até 99 substituem bytes; não há EOF, fechamento, sinais, escritas parciais, múltiplos produtores nem garantias de atomicidade POSIX. O modelo separa fila e espera, não implementa pipe no navegador.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
