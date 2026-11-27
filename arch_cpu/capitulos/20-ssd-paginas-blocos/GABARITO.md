# Gabarito — SSD: páginas, blocos e amplificação

## Pré-teste

pretest: Não emflash com FTL; atualização fora do lugar e remapeamento evitam apagar bloco a cada página.

## Previsão

predict: 8 programações e 1 apagamento; 3 cópias vivas mais 1 nova após 4 iniciais.

## Comparação

compare: No primeiro caso há 3 versões de outros dados para copiar, total 8; no segundo a versão 0 antiga será substituída, nenhuma cópia viva necessária, total 5. Ambos 1 apagamento.

## Transferência

design-transfer: Durabilidade/endurance, amplificação real sob carga, latências, capacidade livre e garantias de perda de energia; o modelo pequeno não fornece esses números.

## Checkpoint

checkpoint-explain: FTL remapeia novas versões e GC realoca páginas vivas. Apagamentos desgastam células; wear leveling distribui desgaste, mas nossa coleta fixa não implementa essa política.

## Limites

checkpoint-limit: FTL simulado com 2 blocos de 2..16 páginas, IDs lógicos 0..P−1 e 64 escritas. Sem wear leveling, ECC, TRIM, paralelismo, cache, persistência de metadata ou falha de energia. Uma reserva é hipótese; não descreve firmware real nem promessa de durabilidade.

## Múltipla escolha e justificativa dupla

Correta: D.

A: A unidade de apagamento do contrato é bloco.

B: A tradução MMU é mecanismo distinto com outro significado de página.

C: GC pode copiar versões vivas e amplificar escritas.

D: Granularidades diferentes motivam FTL e GC.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
