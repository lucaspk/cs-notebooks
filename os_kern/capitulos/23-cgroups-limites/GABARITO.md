# Gabarito — cgroups e limites

## Pré-teste

Não. É teto/orçamento, não reserva. Contenção, prontidão e escalonamento também importam.

## Exemplo trabalhado

A restrição ancestral continua ativa. No caso de um worker sem irmãos, o menor orçamento limita o uso.

## Previsão

Quota40; três períodos;40 em 0–40,40 em 100–140,10 em 200–210. Transcorrido210.

## Comparação

Com pai 60, quota 60 e duração 130; com pai 30, quota 30 e duração 230. Mudanças refletem renovações de períodos e não alteração do trabalho útil.

## Transferência

Teto efetivo, limites ancestrais, uso contabilizado, eventos de pressão/recuperação e swap. RAM física global livre não elimina restrição local. Não diagnosticar OOM só por um sintoma.

## Checkpoint

PID controla visão de identificadores; quota limita orçamento de execução; teto RAM restringe uso/aciona políticas de pressão. Um não implica os outros e os três compartilham kernel.

## Múltipla escolha e justificativa dupla

Correta: A.

- A: Orçamento limita, mas não reserva nem remove contenção.
- B: É justamente a função modelada.
- C: É consequência da quota por período.
- D: Hierarquia continua restringindo descendentes.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

cgroup v2 simplificado: períodos 100 alinhados, um worker e nenhum irmão, CPU sem contenção. Não modela pesos, burst, time slice, memory.high, reclaim ou algoritmo OOM. Exceder o teto é condição de pressão, sem prometer erro específico universal.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
