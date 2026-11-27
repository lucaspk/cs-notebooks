# Mapa do caderno — redes de computadores

Numeração canônica. Cada linha = pasta `capitulos/NN-slug/` com `index.html` (+ `model.js`, `app.js`, `model.test.js` quando houver lab).

| NN | Slug | Título curto | Sequência didática README |
| --- | --- | --- | --- |
| 01 | `01-pontos-extremos-servico` | Pontos extremos e serviço | 1 |
| 02 | `02-atraso-quatro-fontes` | As quatro fontes de atraso | 2 |
| 03 | `03-perda-fila-esgotada` | Perda e fila esgotada | 2 |
| 04 | `04-throughput-gargalo` | Throughput e gargalo | 2 |
| 05 | `05-encapsulamento-camadas` | Encapsulamento | 3 |
| 06 | `06-quadro-ethernet-broadcast` | Quadro Ethernet e broadcast | 4 |
| 07 | `07-arp-primeiro-salto` | ARP e primeiro salto | 4 |
| 08 | `08-switch-tabela-mac` | Switch e tabela MAC | 4 |
| 09 | `09-sub-rede-roteador` | Sub-rede e roteador | 5 |
| 10 | `10-tabela-roteamento-lpm` | Roteamento (LPM) | 5 |
| 11 | `11-caminho-pacote-hop` | Caminho pacote a pacote | 5 |
| 12 | `12-icmp-diagnostico` | ICMP e diagnóstico | 5 |
| 13 | `13-udp-portas-demux` | UDP, portas e demux | 6 |
| 14 | `14-tcp-handshake-estados` | TCP: handshake e estados | 6 |
| 15 | `15-seg-ack-ordem` | Sequência, ACK e ordem | 7 |
| 16 | `16-retransmissao-rtt` | Retransmissão e RTT | 7 |
| 17 | `17-janela-fluxo` | Janela de fluxo | 7 |
| 18 | `18-congestionamento-tcp` | Congestionamento (TCP) | 8 |
| 19 | `19-http-request-response` | HTTP request/response | 9 |
| 20 | `20-dns-resolucao-cache` | DNS, cache e TTL | 9 |
| 21 | `21-dhcp-atribuicao` | DHCP | 10 |
| 22 | `22-nat-tabela-conexao` | NAT e tabela de conexão | 10 |
| 23 | `23-firewall-estado` | Firewall com estado | 10 |
| 24 | `24-tls-confidencialidade` | TLS: o que garante | 11 |
| 25 | `25-ipv6-essencial` | IPv6 essencial | 11 |
| 26 | `26-wifi-meio-compartilhado` | Wi‑Fi e meio compartilhado | 12 |
| 27 | `27-loop-l2-stp` | Loop em L2 e STP | 12 |
| 28 | `28-cdn-cache-proximidade` | CDN e cache | 13 |
| 29 | `29-falhas-parciais-retry` | Falhas parciais e retry | 14 (opcional) |
| 30 | `30-design-rede-minimo` | Design mínimo de rede | 14 |
| 31 | `31-http3-quic-essencial` | HTTP/3 e QUIC (essencial) | 15 (opcional) |

Navegação: cada capítulo tem `chapter-navigation` com link anterior/próximo conforme a tabela. O cap. **31** é opcional (sumário pode marcá-lo como extensão); o cap. 30 aponta para o 31 e o 31 fecha sem capítulo seguinte obrigatório.

**Publicação:** 01–31 implementados; roteiro concluído (31 continua extensão opcional). A onda 09–11 liga LAN/ARP/switch à interpretação de ICMP e ao transporte em 12–14. Evidências e limites no README do livro.

Onda 12–14 publicada: ICMP/retorno, UDP/demultiplexação e handshake/fechamento TCP; prepara sequência, retransmissão e fluxo em 15–17.

Onda 15–20 publicada: fluxo confiável TCP, RTT/RTO, pressão no receptor e na rede, síntese HTTP e resolução/cache DNS. Prepara configuração DHCP, NAT e firewall com estado em 21–23.

Onda 21–25 publicada: DHCP/lease, NAPT/associações, firewall/tuplas, TLS/identidade e IPv6/ND. Prepara meio Wi-Fi, loops L2, CDN e síntese operacional em 26–30; 31 é extensão opcional.

Onda final 26–31 publicada: airtime e compartilhamento, árvore STP, cache de borda/revalidação, falhas parciais e retry, design integrado com namespaces/bridge/DNS/publicação de portas e comparação HTTP/1.1–2–3. Fase 3 concluída no escopo aprovado; próximos livros de dados/performance pertencem à Fase 4.
