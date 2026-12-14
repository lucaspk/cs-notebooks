# Gabarito — Medir antes de otimizar

## Pré-teste

Faltam carga/entrada, fronteira/unidade, correção funcional, aquecimento, ordem, condições externas, repetições e métrica. Um resultado isolado não identifica causalidade nem capacidade de produção.

## Previsão

Deriva0: A10/B8 ms, razão1,25 nas duas ordens. Deriva1 alternada: A17/B16 e razão1,0625. Em blocos: A13,5/B17,5 e razão27/35≈0,7714. B tem serviço menor por construção, mas isso não impede média observada maior. O ranking não separa a versão da deriva.

## Comparação

Deriva0 incluindo frio: quatro chamadas dão A20/B18; vinte dão A12/B10. Cada versão paga40 ms de frio no total, diluído em n chamadas. Excluindo frio, instrumentação10 produz A20/B18: diferença ainda2 ms, razão cai de1,25 para20/18≈1,1111. Mais amostras não elimina deriva crescente. Excluir frio muda a pergunta, não melhora automaticamente a experiência real.

## Múltipla escolha e justificativa dupla

A correta: A13,5/B17,5 em blocos com deriva1 contrasta com serviço10/8. B confunde média condicionada pela ordem com serviço isolado. C confunde repetição com controle de viés: em blocos, B fica cada vez mais tarde quando n cresce.

## Aplicação mínima

Verificar mesmas linhas/semântica antes de comparar desempenho. Fixar carga e fronteira, decidir se frio faz parte do objetivo, controlar cache/concorrência, balancear ordem e repetir sob condições descritas. Reportar amostras, métrica/unidade, variabilidade e limites; aceitar só se mantiver correção e atender objetivo declarado sem regressões relevantes. Alternativas de desenho são válidas se justificarem confundidores e critérios.

## Checkpoint: explicar

Serviço é a parcela interna definida; observado inclui frio/deriva/instrumentação. Média soma apenas amostras incluídas e divide pela quantidade. Razão A/B compara médias, não percentagem de tempo poupado diretamente. Partidas frequentes exigem avaliar frio; serviço contínuo pode exigir regime aquecido, ainda documentando custo inicial.

## Checkpoint: transferir

Estratificar/fixar entradas equivalentes, validar saída e taxa de sucesso e explicitar tratamento de erro/timeout. Não comparar operação completa com falha rápida como se fossem o mesmo resultado. Medir fronteira e distribuição adequadas ao objetivo; não declarar vitória apenas por uma média agregada sob cargas diferentes.

Critério geral: exigir evidência numérica para conclusões do lab e hipóteses explícitas para propostas. A fórmula não oferece inferência estatística sobre sistema real.
