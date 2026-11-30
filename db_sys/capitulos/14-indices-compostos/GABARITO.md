# Gabarito — Índices compostos e cobertura

## Pré-teste

Não: a ordem lexicográfica muda agrupamentos e faixas contíguas.

## Previsão

Tenant-dia:4 candidatas,4 resultados,4 buscas; dia-tenant:12,4,4. Payload elimina buscas de tabela sem alterar candidatas.

## Comparação

Dia1:8 candidatas na ordem tenant-dia e24 na inversa; dia3:4/12; dia5:0/0. Resultado8/4/0. id coberto sempre; valor só com payload. Tenant muda IDs, não quantidades.

## Múltipla escolha e justificativa dupla

A correta. B ignora prefixos. C confunde payload com coluna de ordenação.

## Aplicação mínima

Chaves(cliente_id,instante,id), payload status; projeção coberta sob hipóteses, mas mais armazenamento/manutenção e possível verificação de visibilidade no banco real.

## Checkpoint: explicar

Faixa limita entradas visitadas, residual descarta dentro dela, tabela fornece campos faltantes. Payload não reordena.

## Checkpoint: transferir

Cobertura de valores não implica cobertura da prova de visibilidade; o modelo omite versões e mecanismos do SGBD. Não prometer zero acessos reais sem verificar plano/garantias.

Critério geral: uma conclusão sem evidência do cenário é parcial; resposta completa distingue regra, estado observado e limite do modelo. Exemplos alternativos são aceitos quando respeitam as hipóteses declaradas.
