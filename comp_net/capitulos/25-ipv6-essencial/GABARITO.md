# Gabarito — IPv6: endereço, próximo salto e vizinhança

## Pré-teste (`pretest`)

Não. Resolve-se o endereço de enlace do próximo salto; para destino remoto esse salto é o roteador. A distinção entre destino IP final e próximo salto continua em IPv6.

## Previsão (`predict`)

Local: próximo salto 2001:db8:1::20, NS ff02::1:ff00:0020. Remoto: próximo salto fe80::1, NS ff02::1:ff00:0001. Sem rota padrão, local ainda funciona e remoto para antes de ND. O IP de destino remoto permanece no pacote.

## Comparar (`compare`)

Sem cache e sem resposta, resolução falha e não há envio de dados. Cache utilizável dispensa NS/NA nesta execução; desligar resposta a ND não simula host fisicamente fora do ar. Hop Limit 1 local chega sem roteador; remoto esgota no roteador.

## Múltipla escolha (`mc-why`, `mc-others`)

B. A inventa ARP/broadcast em IPv6; C confunde destino final com próximo salto de enlace; D torna uma tradução entre famílias obrigatória, embora IPv6 possa operar nativamente.

## Transferência (`design`)

Conferir endereço e prefixo configurado on-link; verificar rota padrão e roteador no enlace; examinar cache/troca NS/NA e Hop Limit suficiente. Depois investigar rotas e política no restante do caminho. Ausência de NAT não autoriza entrada: firewall continua aplicando política por estado, protocolo e endpoints.

## Checkpoint (`checkpoint`)

128 bits; :: comprime grupos zero uma vez; /64 identifica prefixo configurado no exemplo; link-local alcança vizinhos no enlace; NS procura vizinho e NA responde; Hop Limit limita roteadores. Pacote conserva IPv6 do destino final e quadro usa MAC do próximo salto, que pode ser roteador.
