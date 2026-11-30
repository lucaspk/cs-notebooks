# Gabarito — Algoritmos de JOIN

## Pré-teste

Não: hash ou entradas ordenadas podem reduzir trabalho de busca, preservando os mesmos pares.

## Previsão

Memória1:3 lotes,12 probes, mais3 construções. Duplicar ambas dá4 linhas chave2 de cada lado e16 pares.

## Comparação

Todos produzem o mesmo multiconjunto de IDs; hash reduz probes ao caber inteiro; merge remove custo de sort se ordenação prévia. Sem alterar pares.

## Múltipla escolha e justificativa dupla

A correta. B inventa DISTINCT; C confunde posição com condição por chave.

## Aplicação mínima

Merge candidato com ambas ordenadas; hash com direita pequena. Medir cardinalidades, memória, ordenação, páginas, distribuição e saída; não escolher apenas pela etiqueta.

## Checkpoint: explicar

Mais lotes exigem reler esquerda no modelo. Ordenação prévia reduz preparo, sem mudar pares.

## Checkpoint: transferir

A saída de grupos de tamanhos m,n tem m×n pares; localizar chave rapidamente não elimina o custo de produzir fatos exigidos.

Critério geral: uma conclusão sem evidência do cenário é parcial; resposta completa distingue regra, estado observado e limite do modelo. Exemplos alternativos são aceitos quando respeitam as hipóteses declaradas.
