# Gabarito — Desvios e penalidades no pipeline

## Pré-teste

pretest: Não; previsibilidade e penalidade do pipeline podem diferir, além de outros custos.

## Previsão

predict: 5 erros esperados e 20 ciclos extras. Reduzir erro pela metade e dobrar penalidade conserva este produto.

## Comparação

compare: Extras caem 20→10; ao dobrar p voltam 20. Modelo depende do produto fmp e não prova qual arquitetura real vence.

## Transferência

design-transfer: Comparar N novo, f, m, p e CPI base, além de frequência e memória. Reduzir f isoladamente não garante menor tempo.

## Checkpoint

checkpoint-explain: É valor esperado de um modelo estatístico agregado; execução individual tem contagem inteira. A tabela não pretende listar erros reais.

## Limites

checkpoint-limit: Expectativa linear com CPI base 1; sem enchimento, correlação de erros, cache, custos de acertos ou preditor real. Parâmetros fictícios; não mede segurança especulativa nem duração física.

## Múltipla escolha e justificativa dupla

Correta: D.

A: Se f=0, não há desvios nem erros de desvio.

B: CPI inclui base e frequência, não só penalidade.

C: Penalidade foi definida para erros, não para acertos.

D: Conta desvios, erros condicionais e custo por erro.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
