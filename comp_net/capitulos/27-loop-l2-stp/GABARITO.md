# Gabarito — Loop em camada 2 e árvore de encaminhamento

## Pré-teste (`pretest`)

Não. Switch não decrementa TTL IP e Ethernet não contém esse limite de saltos; uma cópia pode retornar por outro enlace.

## Previsão (`predict`)

Root A: AB/AC ativos, BC bloqueado em C; após processar ondas 0 e 1 não restam cópias. Sem STP e com triângulo completo, duas cópias persistem ao fim das seis ondas. Sem AC, caminho A–B–C continua e o flood termina após alcançar C.

## Comparar (`compare`)

Root B bloqueia AC em C; root C bloqueia AB em B. Retirar qualquer enlace elimina o ciclo físico do triângulo; a topologia vira caminho conectado e broadcast não circula indefinidamente, mesmo sem STP.

## Múltipla escolha (`mc-why`, `mc-others`)

B. A inventa reescrita do TTL pelos switches; C supõe roteamento irrestrito de broadcast; D transforma prevenção de ciclos em aumento de banda, sem explicar seleção de caminhos.

## Transferência (`design`)

Manter links físicos redundantes com árvore de encaminhamento e portas de dados bloqueadas onde necessário; acompanhar raiz, papéis/estados, caminhos e contadores de broadcast após falha. Reconvergência real custa tempo e pode causar interrupção; o lab assume término instantâneo.

## Checkpoint (`checkpoint`)

Redundância é ter caminhos físicos alternativos; árvore lógica usa subconjunto sem ciclos; reconvergência adapta os papéis quando muda a topologia. Porta bloqueada pode estar saudável e receber controle. Ondas só limitam observação; não removem quadros na rede real.
