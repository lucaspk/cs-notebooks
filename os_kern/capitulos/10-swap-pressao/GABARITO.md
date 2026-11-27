# Gabarito — Swap e pressão de memória

## Pré-teste

Não. Proteção, tradução, arquivos mapeados e demanda continuam. A limitação afeta recuperação/preservação de páginas anônimas sob pressão.

## Exemplo trabalhado

A cópia persistente de origem já permite recarregar; swap preserva páginas sem esse backing simples.

## Previsão

Descarta 2, usa 1 de swap e déficit 0; sem swap descarta 2, usa 0 e déficit 1.

## Comparação

Não. Demanda 7 cabe; nenhum descarte, nenhuma página para swap e déficit zero. Configuração não significa ocupação.

## Transferência

Working set, páginas anônimas/sujas, cache recuperável, limites de cgroup, swap e frequência/custo das faltas. Pausa não prova swap por si; medir antes de concluir.

## Checkpoint

Páginas do arquivo podem ser carregadas e descartadas/recarregadas da origem; tradução e proteção permanecem. Páginas anônimas modificadas exigem RAM ou outra estratégia de preservação, sujeitas a limites.

## Múltipla escolha e justificativa dupla

Correta: C.

- A: MMU/tabelas independem da existência de swap.
- B: Persistência em dispositivo tem custos diferentes.
- C: Há backing recuperável já existente.
- D: Política de pressão depende do SO e configuração.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Modelo agregado de páginas, não um OOM killer real; não implementa compressão, page locking, writeback, overcommit ou working set temporal. HDD/SSD são backing, não RAM; custos e refaltas não são medidos.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
