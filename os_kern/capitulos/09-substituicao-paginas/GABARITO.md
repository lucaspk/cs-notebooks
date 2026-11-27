# Gabarito — Substituição de páginas

## Pré-teste

Não. FIFO usa ordem de entrada; recência de uso pertence a LRU.

## Exemplo trabalhado

A regra FIFO registra chegada, não último acesso; renovar posição implementaria outra política.

## Previsão

Mais: 10, contra 9. O objetivo é confrontar a hipótese com o rastro completo.

## Comparação

FIFO 9, LRU 10 nessa sequência; LRU não domina FIFO em toda sequência/capacidade. Vazia: zero acertos e faltas, sem quadro ocupado.

## Transferência

Não. Pode melhorar muitas cargas, mas é necessário medir/avaliar sequências; a política admite anomalias. Não extrapolar também para tempo total sem custo das faltas.

## Checkpoint

1,2,1: terceira referência acerta; FIFO mantém 1 mais antiga por entrada, LRU marca 1 mais recente. Com próxima 3 e dois quadros as vítimas diferem.

## Múltipla escolha e justificativa dupla

Correta: B.

- A: Não há essa dominância; o padrão com 3 favorece FIFO.
- B: A sequência concreta dá 9 e 10.
- C: Falta de residência e proteção são conceitos diferentes.
- D: Isso contradiz sua regra de chegada.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Até 64 referências a páginas 0–31 e 1–8 quadros. Todas as páginas são válidas e recuperáveis; não há escrita suja, I/O, TLB, prefetch ou custo real. LRU exata não representa automaticamente o algoritmo de um kernel específico.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
