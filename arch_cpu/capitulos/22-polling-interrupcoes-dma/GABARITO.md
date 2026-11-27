# Gabarito — Polling, interrupções e DMA

## Pré-teste

pretest: Não. Interrupção avisa evento; transferência por CPU ou DMA é outra escolha.

## Previsão

predict: Dez sondagens, observação em 100 ciclos; 74 ciclos CPU contados. Interrupção observa 95 com 68 ciclos CPU; DMA observa 95 com 8 ciclos CPU.

## Comparação

compare: Cópia CPU cresce em polling/interrupção; DMA permanece com 8 ciclos CPU no contrato. D permanece fixo por escolha de entrada; o modelo não promete independência física entre quantidade de bytes e duração do dispositivo.

## Transferência

design-transfer: Configuração fixa pode exceder economia de cópia. No contrato DMA são 8 ciclos CPU, interrupção 5 para 1 byte; hardware real exige medir.

## Checkpoint

checkpoint-explain: Dispositivo/sondagem determinam quando conclusão é vista; CPU contador mede operações de controle/cópia. Sem um escalonamento completo, não somar nem comparar como wall clock.

## Limites

checkpoint-limit: Custos fictícios, até 65536 bytes, sem filas/cache coerente I/O/mapeamento DMA/contenda. Não é cronograma completo; D representa dispositivo fixado pelo usuário. Teoria de drivers, bloqueio e permissões fica em SO.

## Múltipla escolha e justificativa dupla

Correta: B.

A: DMA pode concluir com interrupção.

B: O controlador move dados; CPU configura e recebe conclusão.

C: DMA ainda usa memória/interconexão, apenas fora da cópia por CPU.

D: Há custo de configuração explícito.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
