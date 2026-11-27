# Gabarito — Ciclos, CPI e tempo de execução

## Pré-teste

pretest: Não; quantidade de instruções, CPI, trabalho e gargalos importam.

## Previsão

predict: 1800 ciclos e 600 ns. A divisão é por 3 ciclos/ns, não multiplicação.

## Comparação

compare: 1000 ns versus 1200 ns. Ao dobrar GHz com CPI e I fixos, tempo cai pela metade; misses e dependências reais podem alterar CPI.

## Transferência

design-transfer: Speedup1.5; redução(1200−800)/1200=1/3, cerca 33.3%. Não confundir speedup 50% com redução 50%.

## Checkpoint

checkpoint-explain: Ciclos/instrução; multiplica por instruções para ciclos. Dividir por GHz dá ns, depois multiplicar por 10^−9 para segundos.

## Limites

checkpoint-limit: Contabilidade agregada, sem medição de relógio, turbo, energia ou variação de CPI. Entradas fictícias e execução correta equivalente são hipóteses; números não descrevem uma CPU comercial.

## Múltipla escolha e justificativa dupla

Correta: A.

A: Tem menor produto I× CPI/f:500 ns.

B: 800 ns é maior que 500; menor I isoladamente não basta.

C: 1000 ns ainda é maior apesar da frequência.

D: Implementações e máquinas podem ter custos diferentes.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
