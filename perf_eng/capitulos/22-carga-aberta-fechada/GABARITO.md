# Gabarito — Carga aberta e fechada

## Pré-teste

Não. Ele envia só após resposta e think time; a taxa oferecida diminui.

## Previsão

Aberto:fim80,P9545,vazão100. Fechado:fim115,P9510,vazão8000/115. As chegadas e populações temporais diferem.

## Comparação

Serviço2 aberto:respostas2 sem fila; fechado chega a cada7. Serviço10 aberto acumula fila; fechado continua sem fila por esperar.

## Múltipla escolha e justificativa dupla

B correta: O gerador fechado se autorregulou e deixou de oferecer as mesmas chegadas. A confunde mudança de carga com redução do tempo de serviço, que continua10 ms. C usa populações distintas para afirmar que o sistema suporta a taxa aberta.

## Aplicação mínima

Exigir agenda aberta, relógio desde oferta, população e falhas; fechado é válido para clientes que realmente aguardam resposta antes de nova ação.

## Checkpoint: explicar

O gerador altera o estímulo quando a resposta demora, excluindo demanda que um processo aberto continuaria gerando.

## Checkpoint: transferir

Agendado/envio/chegada/conclusão, taxa oferecida, pausas e bloqueio do cliente, timeouts e recusas. Não reconstruir latência observada só com o ideal.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
