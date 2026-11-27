# Gabarito — Ciclo buscar–decodificar–executar

## Pré-teste

pretest: Precisa de uma ISA que defina operação, operandos, estado e progressão do PC.

## Previsão

predict: R0=12; quatro instruções incluindo HALT. Alterar dado imediato não muda o número de passos.

## Comparação

compare: R0 permanece 3 até PC 2; só a ADD usa R1. PC percorre 0, 1, 2, 3 em ambos casos.

## Transferência

design-transfer: R0 passa 3→7→11 com R1=4; são cinco instruções. A segunda ADD usa o R0 já atualizado.

## Checkpoint

checkpoint-explain: Registradores/PC são estado visível ao programa; decodificação é mecanismo de interpretar a instrução. Este traço resume a execução e não define microarquitetura.

## Limites

checkpoint-limit: ISA textual didática, instruções de uma célula, aritmética inteira limitada e no máximo 64 passos. Sem encoding binário, caches, tempos, interrupções ou pipeline. HALT é uma escolha didática; não é instrução de usuário portátil.

## Múltipla escolha e justificativa dupla

Correta: C.

A: A ISA é didática e usa índices de células, sem largura física estipulada.

B: Clock não é configurado pelo valor de PC.

C: PC identifica a célula de instrução seguinte.

D: Resultado vai ao registrador de destino conforme operação.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
