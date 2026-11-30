# Gabarito — Checkpoint e recuperação

## Pré-teste

Não. Página recente pode incluir alteração não confirmada se houver steal. Aqui no-steal impede isso: apenas vencedores chegam a páginas persistentes.

## Previsão

Com falha5/base2 examinar3/4/5, redo3, ignorar5, final70/80. Base4 examina só5 e mantém70/80. Menos varredura, mesma semântica.

## Comparação

Gravar vencedores antes da falha não muda70/80: redo de atribuições é idempotente. Checkpoint4 não pode estar concluído se o prefixo durável termina3; laboratório informa configuração inválida.

## Múltipla escolha e justificativa dupla

A correta: T2 tem COMMIT4 e T3 não tem commit. B refaz indevidamente perdedor, que levaria A60; C ignora cadeias exigidas por bases antigas e outros consumidores.

## Aplicação mínima

Parar em fronteira sem transações ativas, forçar todas as páginas confirmadas e persistir marcador/base. Log ainda pode ser necessário para backup/réplica; retenção atende todos os consumidores, não apenas recuperação local.

## Checkpoint: explicar

T3 só existe no log e memória, nunca na página sob no-steal. Com steal seria necessário protocolo de undo/versões e metadados apropriados; não se pode simplesmente ignorar o registro.

## Checkpoint: transferir

Checkpoint fuzzy pode exigir iniciar redo antes do marcador e tratar transações ativas/páginas sujas. Verificar protocolo e metadados reais, sem generalizar este checkpoint forçado/quiescente.

Critério geral: resposta completa declara hipótese, usa evidência do cenário e distingue resultado de garantia. Alternativas de projeto são aceitas quando justificam os invariantes e tratam as falhas indicadas.
