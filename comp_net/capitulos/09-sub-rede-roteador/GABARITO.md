# Gabarito — Sub-rede e roteador

## Pré-teste (`pretest`)

Não. Falta o prefixo/máscara; endereçamento classless não permite deduzir a rede apenas do primeiro octeto.

## Previsão (`predict`)

Com /24: redes 10.0.0.0 e 10.0.1.0, próximo salto 10.0.0.1. Com /16: ambas 10.0.0.0, próximo salto 10.0.1.20. O IP de destino não muda.

## Comparar (`compare`)

/16 amplia o conjunto considerado local, mas não cria conectividade. Gateway 10.0.2.1 fora da rede /24 não é diretamente alcançável no modelo.

## Múltipla escolha (`mc-why`, `mc-others`)

B. A troca o destino Ethernet para o gateway, preservando o destino IP. A confunde próximo salto com destino final; C pede ARP remoto; D atribui decisão IP ao switch L2.

## Transferência (`design`)

Roteador com uma interface em cada sub-rede e gateways locais nos hosts; switches só encaminham quadros dentro do enlace. Aceitar redes ligadas por interfaces/VLANs separadas, sem exigir VLAN para o caso mínimo.

## Checkpoint (`checkpoint`)

Destino final permanece 10.0.1.20; próximo salto é vizinho. 10.0.1.130/25 tem rede 10.0.1.128 e máscara 255.255.255.128. Gateway remoto não serve sem outra rota que o torne alcançável.
