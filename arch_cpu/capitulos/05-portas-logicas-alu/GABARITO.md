# Gabarito — Portas lógicas e ALU

## Pré-teste

pretest: Soma propaga carry entre posições; OR avalia posições independentemente.

## Previsão

predict: Soma retida 0 e carry 1; XOR retém 14 e não propaga carry.

## Comparação

compare: 3+5=8, XOR=6. O carry da posição 0 afeta posição 1 na soma; XOR ignora carry.15+1 atravessa quatro posições e sai carry.

## Transferência

design-transfer: 3+1 deve dar 4, enquanto 3 OR 1 dá 3. Incluir entradas com bits 1 sobrepostos revela carry.

## Checkpoint

checkpoint-explain: Ambos têm bit baixo 0; a soma gera carry 1 para a próxima posição, XOR não. Resultado aritmético 2 vs 0.

## Limites

checkpoint-limit: ALU combinacional sem atraso de propagação, consumo ou flags específicas de ISA; 1..16 bits. Não é simulador elétrico, e os resultados não significam execução de instrução em uma CPU real.

## Múltipla escolha e justificativa dupla

Correta: A.

A: 16 módulo 16 é 0 e sobra carry.

B: OR e soma são circuitos distintos.

C: Ambos operandos participam da operação.

D: 10000 precisa de 5 bits; carry é separado da palavra.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
