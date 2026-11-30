# Gabarito — Índice B+ tree

## Pré-teste

Páginas internas de um índice guiam até a região desejada; ordenação permite reduzir percurso.

## Previsão

30,31,32,33,34,35;4 páginas. Largura0 retorna30 com3 páginas. Fanout2 em16 folhas dá5 páginas na descida, sem mudar a chave30.

## Comparação

Fanout4: descida3, intervalo4 páginas; fanout2: descida5, intervalo6; fanout8: descida3, intervalo4. Fora do domínio resulta vazio mas ainda há uma descida. Cruzar folha pode acrescentar leitura.

## Múltipla escolha e justificativa dupla

A correta. B ignora separadores/folhas ordenadas. C atribui à raiz os registros completos que o modelo nem armazena.

## Aplicação mínima

Índice por data permite descida e faixa; se a projeção pedir campo fora dele, buscar dados e contabilizar páginas/cache. Não afirmar cobertura só por haver índice.

## Checkpoint: explicar

Fanout pode reduzir altura. Total de páginas em faixa soma caminho interno e folhas visitadas, podendo exceder a descida.

## Checkpoint: transferir

Faixa ampla percorre muitas folhas e pode acrescentar acessos à tabela; índice e manutenção têm custo, não vantagem universal.

Critério geral: uma conclusão sem evidência do cenário é parcial; resposta completa distingue regra, estado observado e limite do modelo. Exemplos alternativos são aceitos quando respeitam as hipóteses declaradas.
