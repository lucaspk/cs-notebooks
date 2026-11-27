# Gabarito — Cache: associatividade e substituição

## Pré-teste

pretest: Não: uma entrada antiga pode ter sido acessada agora. Inserção e último uso são históricos diferentes.

## Previsão

predict: LRU expulsa 1; FIFO expulsa 0. Totais LRU 2 hits/3 misses, FIFO 1 hit/4 misses.

## Comparação

compare: Na mesma capacidade a política muda vítimas. Com uma via ambas substituem a única linha; nesse rastro todos acessos são misses, inclusive o 0 repetido após 1.

## Transferência

design-transfer: Ambas 16 bytes. Mapeamento difere e pode mudar conflito; manter capacidade permite estudar associatividade com menos confusão, mas não garante melhoria para todo traço.

## Checkpoint

checkpoint-explain: Não há garantia universal; depende do traço e pode sofrer varreduras. Modelo ignora custo de implementar recência e hierarquia real.

## Limites

checkpoint-limit: Leituras e até 64 endereços; até 16 conjuntos e 8 vias; LRU ideal/FIFO sem custos. Aumentar vias mantendo conjuntos aumenta capacidade; não atribuir todo ganho exclusivamente à associatividade.

## Múltipla escolha e justificativa dupla

Correta: A.

A: LRU usa último acesso para escolher expulsão.

B: Hit reutiliza linha existente sem nova inserção.

C: Outras linhas permanecem até substituição necessária.

D: FIFO usa inserção e não é alterado por hit.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
