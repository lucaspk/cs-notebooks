# Gabarito — TLB miss e falta de página

## Pré-teste

pretest: Não; um cache miss pede consulta à fonte, que pode encontrar o dado. TLB/tabela segue essa distinção.

## Previsão

predict: Zero hits, três caminhadas, zero faults; cada página existe, mas a TLB só guarda uma tradução.

## Comparação

compare: TLB de duas entradas permite um hit; sem página 1 há um fault em ambos os tamanhos. Mais entradas de TLB não tornam uma página ausente presente.

## Transferência

design-transfer: Conjunto de páginas maior que TLB ou baixa localidade de tradução; não atribuir automaticamente a swap. Tamanho de página e layout podem influir.

## Checkpoint

checkpoint-explain: Faults são caminhadas cuja página não está no conjunto presente; toda falta começa com TLB miss, mas nem todo miss termina em falta.

## Limites

checkpoint-limit: Páginas 0..255, TLB 1..16 entradas LRU, conjunto presente fixo, sem atendimento de falta, ASIDs, invalidação, permissões ou latência. Não prevê eventos de uma CPU real nem cache de dados.

## Múltipla escolha e justificativa dupla

Correta: D.

A: A caminhada bem-sucedida é completada pelo modelo de hardware; não gera page fault.

B: Hit reutiliza tradução sem falta.

C: Repetição pode ser hit normal.

D: Falta de página é evento para tratamento pelo SO.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
