# Gabarito — Round Robin e contexto

## Pré-teste

Não. O contexto preserva posição e estado; resta apenas o burst não executado. Há custo de administração.

## Exemplo trabalhado

B e C chegaram até essa fronteira e entram na fila antes de A ser reenfileirada, conforme a convenção declarada.

## Previsão

Cinco despachos, oito unidades de duração e oito de CPU útil.

## Comparação

Quantum 2: três despachos, tempo 8; quantum 5: um despacho, tempo 6. O trabalho útil permanece 5. Esta contagem inclui cobrança no primeiro e no mesmo processo.

## Transferência

Resposta inicial e proporção de CPU útil, além de retornos e justiça. Testar diferentes cargas/custos; não usar uma única tarefa para prometer resposta para todas.

## Checkpoint

Cada burst restante só diminui pela quantidade útil executada até chegar a zero. Preempção preserva o restante; soma dos segmentos úteis é a soma dos bursts originais.

## Múltipla escolha e justificativa dupla

Correta: D.

- A: Mais despachos podem aumentar duração.
- B: O custo configurado continua existindo.
- C: Tarefas curtas podem ultrapassar as longas.
- D: É a definição da política, sem prometer outras métricas.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Quantum/custo são unidades abstratas inteiras e o custo por despacho não é custo medido de um kernel. Não há afinidade, cache, prioridades, migração ou I/O; chegadas durante o custo são enfileiradas, mas a tarefa já selecionada é mantida.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
