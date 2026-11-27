# Gabarito — ISA: registradores e load/store

## Pré-teste

pretest: Não neste modelo: carga copia valor. Outra escrita é necessária para mudar a origem.

## Previsão

predict: RAM final 8, 10; R0=10, R1=2. O índice 0 não foi sobrescrito.

## Comparação

compare: Com ST, o destino recebe 7 ou 10. Sem ST, R0 muda para 7 ou 10, mas RAM permanece inicial; carga e cálculo não escrevem na memória por si.

## Transferência

design-transfer: LD R0 0; ST R0 2; HALT, com pelo menos três células. Copia valor sem limpar origem.

## Checkpoint

checkpoint-explain: LD lê o conteúdo no endereço 3 e exige célula existente; MOV grava o imediato 3 sem acessar RAM.

## Limites

checkpoint-limit: Células inteiras, não endereços por byte, quatro registradores, memória até 64 células e 64 passos. ISA exclusivamente didática; políticas de cache, permissões e persistência não são simuladas aqui.

## Múltipla escolha e justificativa dupla

Correta: D.

A: Não existe alias automático entre registrador e célula carregada.

B: MOV altera apenas registrador.

C: PC controla instruções, não escreve dados por si.

D: ST é a operação de escrita de memória desta ISA.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
