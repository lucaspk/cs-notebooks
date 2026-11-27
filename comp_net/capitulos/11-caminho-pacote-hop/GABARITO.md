# Gabarito — O pacote a cada salto

## Pré-teste (`pretest`)

Não. O primeiro quadro destina-se ao MAC da interface LAN de R1, vizinho de A. O servidor está em outro enlace.

## Previsão (`predict`)

TTL 2: R1 encaminha com 1 e R2 descarta. TTL 3: R1 encaminha com 2, R2 com 1 e B recebe. No trânsito: R1-trânsito → R2-trânsito.

## Comparar (`compare`)

TTL insuficiente termina em R2; enlace interrompido perde o quadro no trânsito, sem chegada a R2. Sem rota termina em R1. Timeout isolado não distingue essas causas nem garante recepção de diagnóstico.

## Múltipla escolha (`mc-why`, `mc-others`)

D. A atribui decremento a switch L2; B confunde próximo salto com destino IP; C atravessa limites de enlace com o mesmo MAC remoto.

## Transferência (`design`)

Não. Sem NAT, MACs distintos já são esperados a cada enlace. Compare IP origem/destino e portas se disponíveis para investigar tradução; TTL e checksum podem mudar sem NAT.

## Checkpoint (`checkpoint`)

S só encaminha L2; decremento pertence aos roteadores IP. Mínimo 3 para dois roteadores. Rota é decisão de encaminhamento, não prova de enlace ativo ou caminho de retorno.
