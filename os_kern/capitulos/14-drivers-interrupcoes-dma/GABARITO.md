# Gabarito — Drivers, interrupções e DMA

## Pré-teste

Não. Ela pode tornar a tarefa pronta, que ainda disputa CPU.

## Exemplo trabalhado

O kernel precisa programar operação e buffers e tratar conclusão. Transferência sem cópia por CPU não é ausência total de administração.

## Previsão

Polling 14/14; IRQ 6/14; DMA 3/11, pelas fórmulas explícitas.

## Comparação

Polling sobe para 22 de CPU; IRQ fica 6 e DMA 3. As durações aumentam em todos. Não confundir trabalho ocupado com tempo transcorrido.

## Transferência

A thread pode estar bloqueada aguardando serviço/fila do dispositivo, liberando CPU. Medir fila, latência, throughput e cache, sem inferir causa só por CPU.

## Checkpoint

Kernel verifica cache, cria requisição, driver programa controlador/DMA, thread bloqueia; dispositivo transfere e interrompe; kernel valida conclusão, marca dados e torna tarefa pronta; escalonador concede CPU depois.

## Múltipla escolha e justificativa dupla

Correta: A.

- A: É a separação entre movimentação de dados e controle.
- B: Driver/kernel ainda configuram.
- C: Serviço do dispositivo continua existindo.
- D: Prontidão não é execução.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Uma requisição, sem fila efetivamente simulada, concorrência, IOMMU, erros ou cache de CPU. As constantes não são medições. DMA e interrupção são abstrações e nenhum dispositivo real é acessado.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
