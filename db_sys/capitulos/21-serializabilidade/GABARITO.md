# Gabarito — Serializabilidade e invariantes

## Pré-teste

Não. Snapshot define visibilidade; serialização exige equivalência a uma ordem serial. A regra aqui exige A+B>=1 e a rotina precisa preservá-la quando executada sozinha.

## Previsão

A leitura de B por T1 antes da escrita de T2 gera1→2; leitura de A por T2 antes da escrita de T1 gera2→1. Snapshot aceita0/0. A política serializável aborta T2 e o retry mantém B=1, final0/1. Serial já produz0/1 sem abort.

## Comparação

Na rotina independente, não há conflito cruzado, mas ambas desativam e final0/0. Serializabilidade protege a composição de transações corretas; não é verificador automático do domínio.

## Múltipla escolha e justificativa dupla

A correta: há duas dependências de leitura cruzadas e retry muda a decisão. B ignora write skew entre itens distintos; C confunde serializabilidade com correção da rotina, contrariada pelo histórico independente.

## Aplicação mínima

Delimitar leitura/decisão/escrita, usar garantia serializável ou protocolo de guarda validado, repetir tudo em conflito e usar chave idempotente/outbox para efeitos externos. Não repetir só o último UPDATE com decisão antiga.

## Checkpoint: explicar

Snapshot é fronteira de versões; itens distintos podem não colidir na escrita e ainda criar dependências de leitura cruzadas. O ciclo1→2→1 impede aceitar este histórico por conflitos.

## Checkpoint: transferir

Declarar a regra conjunta, operações e conflitos possíveis, procurar garantia documentada/validação das leituras ou guarda comum. Testar um contraexemplo conceitual de duas decisões sobre o mesmo estado não basta para provar um produto universalmente.

Critério geral: resposta completa declara hipótese, usa evidência do cenário e distingue resultado de garantia. Alternativas de projeto são aceitas quando justificam os invariantes e tratam as falhas indicadas.
