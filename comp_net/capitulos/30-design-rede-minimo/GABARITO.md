# Gabarito — Design mínimo: do nome ao processo no contêiner

## Pré-teste (`pretest`)

Não. Publicação traduz IP/porta até a interface do namespace; socket ligado só a 127.0.0.1 interno não aceita o tráfego destinado a essa interface.

## Previsão (`predict`)

Caminho: DNS público→198.51.100.7:443→192.0.2.2:8443→172.18.0.2:443→socket na interface do contêiner→TLS. /24 comporta dez clientes. Sem publicação falta tradução do host. Com bind loopback a aplicação não aceita naquela interface, mesmo havendo tradução e política permitindo.

## Comparar (`compare`)

Peer usa api:443 diretamente na bridge e não depende de porta publicada. Sem bridge comum, o DNS interno/alcance pressuposto deixa de atender. /29 tem seis endereços de host; duas reservas deixam quatro clientes: quatro cabem, cinco não.

## Múltipla escolha (`mc-why`, `mc-others`)

C. A confunde loopbacks isolados; B impõe desvio externo desnecessário; D atribui ao DNS de endereço escolha automática de porta, que não ocorre aqui.

## Transferência (`design`)

Exemplo: /26 possui 62 endereços de host; reservar gateway .1 e host .2 deixa 60 para 50 clientes. DNS público aponta à borda, DNAT público443→host8443→api443; liberar só serviço necessário; bind interno em interface alcançável; TLS termina no serviço ou em proxy explicitamente identificado. Observar resposta DNS, rota/tuplas traduzidas, decisões do firewall, socket e resultado HTTP/autorização. Capacidade de endereços não dimensiona banda, CPU ou réplicas.

## Checkpoint (`checkpoint`)

Namespace separa pilha e loopback; veth liga interfaces virtuais; bridge interliga enlaces; DNS interno resolve participantes na rede apropriada; publicação mapeia porta de host à interna. Aceitar socket/TLS valida caminho/identidade sob hipóteses, sem decidir autorização nem garantir performance.
