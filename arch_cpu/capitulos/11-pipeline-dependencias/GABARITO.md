# Gabarito — Pipeline e dependências de dados

## Pré-teste

pretest: Não. A dependência de dados deve ser satisfeita por espera ou encaminhamento do valor correto.

## Previsão

predict: Com forwarding 7 ciclos e 1 bolha; sem forwarding 8 ciclos e 2 bolhas. Duas instruções independentes levariam 6.

## Comparação

compare: ADD→ADD:6 ou 8; LD→ADD:7 ou 8. Na carga, o valor só está pronto após MEM; sem forwarding ambas esperam WB.

## Transferência

design-transfer: A instrução independente ocupa o intervalo e elimina a bolha load-use, se não houver outra dependência. Três instruções passam em 7 ciclos; o programa fez trabalho útil adicional.

## Checkpoint

checkpoint-explain: Não: IF até WB são 5 ciclos. Após encher e sem bolhas, pode concluir uma por ciclo, que é vazão, não latência individual.

## Limites

checkpoint-limit: Pipeline ideal de 5 estágios, emissão única, in-order; instruções ADD/LD/NOP e registradores R0..R7. Não calcula valores, não modela misses, hazards WAR/WAW, execução fora de ordem, predição ou pipeline de CPU comercial. WB pode alimentar ID no mesmo ciclo.

## Múltipla escolha e justificativa dupla

Correta: C.

A: EX calcula o endereço da carga; o dado só chega de MEM.

B: O contrato não tem replay/correção especulativa: a EX precisa do operando correto.

C: A EX consumidora no ciclo seguinte seria cedo demais.

D: Dependência permanece; encaminhamento muda disponibilidade.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
