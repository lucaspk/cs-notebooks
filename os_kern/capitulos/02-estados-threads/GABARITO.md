# Gabarito — Estados e threads

## Pré-teste

Não. Pode bloquear, liberando CPU para outra thread. Espera ativa seria uma escolha diferente.

## Exemplo trabalhado

Acordar satisfaz a condição de espera e coloca A na fila de prontas. O despachante ainda precisa conceder CPU.

## Previsão

A pronta, B executando. run:A é rejeitado porque a CPU está ocupada; seria necessário preempt:B ou bloqueio/término de B.

## Comparação

wake:B é rejeitado porque B não está bloqueada. Não cria threads nem muda o estado; ao fim padrão A executa e B está pronta.

## Transferência

Worker bloqueado e thread de interface executando, ou ambos prontos alternando CPU. Paralelismo requer execução simultânea em recursos distintos.

## Checkpoint

run:B,io:B,run:A,wake:B,preempt:A deixa A/B prontas; nenhuma ocupa CPU. Explicar cada transição.

## Múltipla escolha e justificativa dupla

Correta: A.

- A: Condição satisfeita restaura elegibilidade, não posse da CPU.
- B: Conclusão de I/O não é término do programa.
- C: Pilhas e registradores continuam próprios.
- D: Uma CPU admite uma executante por vez neste modelo.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Modelo com duas threads, uma CPU e eventos explícitos; não simula locks, sinais, escalonador Linux nem bloqueio de processo inteiro. Um despertar real pode resultar de várias fontes; o rastro não mede tempo.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
