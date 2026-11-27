# Biblioteca compartilhada — `comp_net`

Módulos sem DOM, testáveis com `node --test`. Capítulos importam no browser via `<script>` ou duplicam o padrão IIFE `model.js`.

| Módulo | Uso previsto | Testes |
| --- | --- | --- |
| `queue.js` | Filas com capacidade, perda (caps. 02–03, 18) | `queue.test.js` |
| `reliability.js` | Sequência/ACK, RTT/RTO, fluxo e congestionamento (caps. 15–18) | `reliability.test.js` |
| `operations.js` | Airtime, flood/STP, CDN, retry, design com contêiner e HTTP/3 (caps. 26–31) | `operations.test.js` |
| `edge.js` | DHCP/lease, NAPT UDP, firewall por estado, decisões TLS e IPv6/ND (caps. 21–25) | `edge.test.js` |
| `applications.js` | Cronologia HTTP e cache/resolução DNS (caps. 19–20) | `applications.test.js` |
| `transport.js` | ICMP, entrega UDP e estados TCP (caps. 12–14) | `transport.test.js` |
| `routing.js` | IPv4, máscara, LPM e trajeto por enlaces (caps. 09–11) | `routing.test.js` |
| `topology.js` | Nós, enlaces, caminho, atraso por salto (caps. 06–11, 22) | `topology.test.js` |

```sh
cd lib && node --test queue.test.js topology.test.js
node --test capitulos/01-pontos-extremos-servico/model.test.js
```
Os IDs dos controles obedecem ao contrato de `PlaygroundComponents.field`. Adaptadores dos capítulos 11/12/20/23 aceitam os IDs HTML com hífen e preservam propriedades anteriores da API Node. O teste de regressão de operations carrega os 23 apps por componentes e valida seus campos com a implementação compartilhada real.
