# Gabarito — Barramentos e controladores

## Pré-teste

pretest: Não necessariamente; interconexão compartilhada e arbitragem podem limitar vazão agregada.

## Previsão

predict: Cada 32 custa 4, total 12 ciclos. Uma 96 custa 2+6=8 ciclos.

## Comparação

compare: 12 contra 10 ciclos com W=16. Com W=32, dois pedidos custam 8: quatro ciclos de overhead permanecem. Banda não remove custo fixo.

## Transferência

design-transfer: Arbitragem/prioridades, chegadas no tempo, filas e sobreposição ou largura por canal. Sem isso não se conclui justiça nem latência individual.

## Checkpoint

checkpoint-explain: Interpretar/comandar operações específicas, manter estado/filas do dispositivo e sinalizar conclusão; barramento é caminho/protocolo de transporte.

## Limites

checkpoint-limit: Até 64 transferências de 1..65535 bytes, tempo contínuo em ciclos (pode ser fracionário), FIFO serial sem arredondar beat. Não descreve PCIe/DDR nem latência ou prioridades reais; sem custo de dispositivo.

## Múltipla escolha e justificativa dupla

Correta: A.

A: Cada transação paga H; reduzir quantidade remove pagamentos.

B: O modelo cobre ocupação da interconexão, não o serviço completo.

C: Banda e latência são unidades/propriedades distintas.

D: H permanece parâmetro independente de W.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
