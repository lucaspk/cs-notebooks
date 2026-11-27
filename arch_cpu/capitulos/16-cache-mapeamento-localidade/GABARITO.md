# Gabarito — Cache: mapeamento e localidade

## Pré-teste

pretest: Uma linha carregada contém vários bytes vizinhos; isso permite localidade espacial.

## Previsão

predict: 1 hit no endereço 1 e 3 misses.8 expulsa bloco 0; a última leitura 0 precisa recarregar.

## Comparação

compare: Primeiro rastro tem 1 miss e 3 hits; segundo 4 misses. Com B=8, segundo tem 2 misses e 2 hits, por agrupar pares em linhas.

## Transferência

design-transfer: Layout, dimensões, tamanho de elemento, B, S e associatividade, além da ordem de acesso; localidade não garante ausência de conflito.

## Checkpoint

checkpoint-explain: Bloco3, deslocamento 1, conjunto 1, tag 1; endereço é tag×S×B+conjunto×B+deslocamento=8+4+1.

## Limites

checkpoint-limit: Até 64 acessos, cache vazia, somente leituras, linhas sem dados, latências não modeladas. Mapeamento por divisão/módulo funciona também para parâmetros didáticos não potência de dois; não implica particionamento real de bits nesses casos.

## Múltipla escolha e justificativa dupla

Correta: D.

A: Mesmo deslocamento não implica mesmo bloco.

B: Mapeamento depende de parâmetros, não só paridade do endereço.

C: Expulsão da cache não apaga o dado na memória principal.

D: Conjunto é bloco mod 2, tag distingue blocos.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
