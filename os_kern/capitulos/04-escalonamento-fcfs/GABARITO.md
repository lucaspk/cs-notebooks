# Gabarito — Escalonamento FCFS

## Pré-teste

Não em FCFS: uma tarefa longa já atendida não é preemptada pela chegada curta.

## Exemplo trabalhado

B chega em 1, começa em 5 e executa 2. Espera=5−1=4; retorno=7−1=6.

## Previsão

C conclui em 8 e espera 5; chegada 2, execução 7–8.

## Comparação

B executa 1–3, C 3–4; A 0–1. A redução do burst inicial diminui o tempo na fila das demais.

## Transferência

Os pequenos aguardam o serviço longo já iniciado. A política respeita ordem, mas pode piorar a resposta dos curtos; alterar política depende dos requisitos e de possibilidade de preempção.

## Checkpoint

0:1,4:2 executa A 0–1, ocioso 1–4, B 4–6. Ambas têm espera zero; CPU ociosa não é espera de uma tarefa que ainda não chegou.

## Múltipla escolha e justificativa dupla

Correta: C.

- A: Burst é só CPU útil.
- B: Espera exclui a execução útil.
- C: Retorno inclui espera e CPU desde chegada.
- D: Conclusão é um instante; retorno subtrai chegada.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Até oito tarefas, um burst inteiro de 1–64 por tarefa, chegadas 0–64, uma CPU e custo de despacho zero. Não há I/O, prioridades, multiprocessamento ou previsão de desempenho do SO real.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
