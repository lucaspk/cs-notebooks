# Gabarito — DHCP: adquirir e renovar um endereço

## Pré-teste (`pretest`)

Não. OFFER é proposta; REQUEST e ACK confirmam a concessão, seguida de verificação de conflito. Servidor ausente após aquisição não invalida lease ainda vigente.

## Previsão (`predict`)

Com alcance completo: T1=40, ACK e vencimento 120. Só broadcast: T1 sem ACK, T2=70 com ACK, vencimento 150. Sem servidores: T1 e T2 sem ACK, expira em 80 e cessa uso. Conflito: DECLINE no instante 0, sem uso do IP.

## Comparar (`compare`)

Os dois mantêm lease após T1; em T2 apenas o cenário broadcast recebe ACK. Lease 160 dá T1=80, T2=140; vencimentos 240 após renovar em T1, 300 após T2 ou 160 sem renovação.

## Múltipla escolha (`mc-why`, `mc-others`)

B. A confunde falha da tentativa com vencimento; C confunde proposta com concessão e ignora prazo; D atribui ao DNS uma função de DHCP.

## Transferência (`design`)

Leases curtos reciclam endereços mais cedo, mas aumentam renovações e dependência da disponibilidade do servidor; longos reduzem esse tráfego e mantêm endereços ocupados por mais tempo. Examinar IP/máscara/rota e concessão, separar teste por IP de consulta ao DNS configurado.

## Checkpoint (`checkpoint`)

OFFER propõe; ACK confirma. Renovação procura servidor original por unicast; rebinding pode procurar outro apto por broadcast. Lease válido permite uso local configurado, sem provar rota, DNS ou serviço. Conflito: DECLINE e não usar endereço. Expiração sem ACK: cessar uso e reiniciar aquisição.
