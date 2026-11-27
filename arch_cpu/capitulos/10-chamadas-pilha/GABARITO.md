# Gabarito — Chamadas, pilha e retornos

## Pré-teste

pretest: A segunda chamada sobrescreveria oretorno da primeira; empilhar preserva a ordem de retorno.

## Previsão

predict: [2, 5], com 5 no topo; R0 final 4. O exemplo recursivo seguinte tem outra pilha: [2, 8, 8].

## Comparação

compare: R0 final 12; pilha e PC iguais aos da entrada 1. O argumento altera o dado, não os endereços seguintes às CALL.

## Transferência

design-transfer: Não. Seria preciso instruções/contrato para reservar stack frame e salvar/restaurar R1, além de convenção de quem salva e passa argumentos. O laboratório não simula essa parte.

## Checkpoint

checkpoint-explain: Cada chamada recursiva precisa retorno e estado locais distintos; aqui CALL pode ser recursiva e guarda retornos, mas não há frames de locais nem ABI real; até 16 retornos.

## Limites

checkpoint-limit: Pilha explícita de até 16 endereços; sem bytes, SP físico, parâmetros automáticos ou frame completo. Registradores compartilhados; 64 passos. A convenção de chamada discutida é contrato de software, não garantia universal de CALL ou CPU.

## Múltipla escolha e justificativa dupla

Correta: B.

A: RET corresponde a um nível por vez.

B: Pilha usa LIFO e 5 é retorno da chamada mais recente.

C: Isso seria FIFO e quebra aninhamento.

D: Valor de resultado e endereço de retorno são conceitos diferentes.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
