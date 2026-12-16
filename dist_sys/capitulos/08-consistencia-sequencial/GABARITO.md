# Gabarito — Consistência sequencial

## Pré-teste

Não: também deve existir uma ordem global que torne todas as leituras legais; ordem local isolada não exclui ciclos entre clientes.

## Previsão

Clientes distintos: r→w passa sequencial e falha linear. Mesmo cliente: leitura0 falha. Dois registradores com(0,1): ax→ay→by→bx é legal; A lê y0, B lê x1.

## Comparar cenários

(0,0) não passa, pelo ciclo. (0,1): ax→ay→by→bx. (1,1): ax→by→ay→bx; as duas escritas precedem as leituras. Ambos os últimos passam sequencial; apenas(1,1) passa linear no tempo real dado.

## Múltipla escolha e justificativa dupla

A correta. B viola a ordem do programa exigida. C refutada por(0,0) no ciclo de dois registradores.

## Aplicação mínima

Exigir uma ordem completa que preserve cada cliente e última escrita por chave. Separar precedências reais adicionais entre clientes.

## Checkpoint: explicar

Todos os logs devem ter explicação comum. O ciclo de leituras0 respeita cada programa isoladamente, mas não cabe em ordem global.

## Checkpoint: transferir

A escrita x precede a leitura y; ler y0 exige essa leitura antes de escrever y; B escreve y antes de ler x; ler x0 exige antes de escrever x. Fecha ciclo impossível.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
