# Gabarito — Políticas de escrita da cache

## Pré-teste

pretest: Não em write-back; a versão mais nova pode estar apenas numa linha dirty.

## Previsão

predict: Respectivamente 1, 2, 2. No terceiro caso cada miss de escrita faz bypass.

## Comparação

compare: Write-back sem R1 tem zero escritas inferiores, mas dirty=true: o trabalho foi adiado, não eliminado. Write-through continua com 2; o modelo não força flush ao final.

## Transferência

design-transfer: Nada suficiente: cache CPU, buffers SO/controlador e garantias do dispositivo precisam de contrato de flush/ordenação. Escrita em RAM não implica persistência.

## Checkpoint

checkpoint-explain: Through/back define propagação de escrita em linha residente; allocate/não allocate define o que fazer quando bloco não está na cache. Eixos podem combinar-se.

## Limites

checkpoint-limit: Cache de uma linha e 64 operações R/W por bloco; sem buffer de escrita, valores, coerência, flush ou armazenamento persistente. Contagem de transferências é abstrata, não mede bytes nem segundos.

## Múltipla escolha e justificativa dupla

Correta: B.

A: Linha pode estar válida e dirty ao mesmo tempo.

B: É responsabilidade de writeback, não teste de corrupção.

C: Dirty é modificado; não significa erro.

D: Memória inferior nem foi atualizada necessariamente, e RAM não é SSD.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
