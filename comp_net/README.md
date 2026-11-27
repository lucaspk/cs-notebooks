# Redes de computadores — playground

**Fase 3** — redes e sistemas distribuídos. Pré-requisitos recomendados: estruturas básicas e sistemas operacionais leves; pode estudar em paralelo com programação concorrente.

Abra `index.html` no navegador para acessar o sumário do livro interativo. Cada capítulo terá sua própria página. Não precisa instalar dependências ou iniciar um servidor (mesmo molde de `prog_conc/`).

Parte do monorepo [cs-notebooks](../README.md) · [catálogo de livros e fundamentos](../LIVROS.md) · sumário geral: [../index.html](../index.html).

**Status:** roteiro aprovado (**30 + 31 opcional**). Infra do livro publicada (`styles.css`, `practice.js`, `index.html`, `TEMPLATE.html`, `lib/`, `build-index.mjs`). Capítulos publicados: **01–31** — roteiro concluído, incluindo a extensão HTTP/3. Cobertura: métricas, enlace/IP/transporte, aplicações, configuração/política, TLS/IPv6, Wi-Fi/STP, CDN e design com contêineres.

## Por que este livro é diferente de um curso “de camadas”

Objetivo: **comportamento observável da Internet**, não decorar o modelo OSI. Cada capítulo cabe na working memory: um fenômeno, uma topologia pequena, previsão antes de “enviar o pacote”, e justificativa que **descarta** alternativas plausíveis.

Princípios (alinhados ao [molde pedagógico do playground](../README.md#molde-pedagógico-todos-os-livros-e-capítulos)):

1. **Fim a fim primeiro** — A pergunta “o que acontece entre o navegador e o servidor?” aparece no cap. **01** (sem ensinar HTTP ainda) e volta como **síntese** no cap. **19**; o cap. **31** mostra como a pilha evoluiu.
2. **Uma variável por experimento** — Mudar só MTU, só perda, só janela, só tamanho de fila; não misturar dez knobs.
3. **Tempo e fila visíveis** — Atraso não é fórmula solta: propagação, transmissão, fila e processamento aparecem na linha do tempo do lab.
4. **Pacote como personagem** — Encapsulamento, desencapsulamento e “quem decide o próximo salto” são animados ou passo a passo, não só diagrama estático.
5. **Sintoma ≠ causa** — Tabelas de confusões comuns (lentidão ≠ congestionamento; perda ≠ sempre Wi‑Fi ruim; `ECONNREFUSED` ≠ firewall em todo caso).
6. **Teoria recolhida** — RFCs, quadros de bits e história ficam em `<details>`; o fluxo principal é previsão → lab → comparar → MC com justificativa dupla.

### O que deliberadamente fica para depois (ou só em “aprofundar”)

- BGP e política de roteamento global (só esboço no cap. 29 se couber).
- Detalhe de algoritmos wireless (OFDMA, etc.).
- QUIC além do essencial comparativo (migration, spin bit, versões de congestionamento) — o cap. **31** cobre HTTP/3·QUIC para contraste com caps. 13–19 e **24**, não substitui TCP.
- Simulação de datacenter (ECMP, bufferbloat avançado) — tópicos avulsos futuros.

Isso mantém o caderno **sólido para desenvolver e operar sistemas distribuídos no dia a dia**, sem virar enciclopédia.

## Organização do livro

- `index.html`: sumário (**30 capítulos** + **31 opcional**; regenerar com `capitulos/_tools/build-index.mjs` quando existir).
- `capitulos/MAPEAMENTO.md`: tabela canônica slug ↔ roteiro didático.
- Cada capítulo: pasta em `capitulos/` com HTML, lab e `model.js` testável com `node --test`.
- `styles.css`: aparência compartilhada (reutilizar/estender o de `prog_conc` onde fizer sentido).
- `practice.js`: persistência no `localStorage` (`playground_comp_net__<slug>`).
- `capitulos/README.md` e `capitulos/TEMPLATE.html`: convenções (a espelhar de `prog_conc` na implementação).

Os tipos de prática e a sequência sugerida estão no [molde pedagógico](../README.md#molde-pedagógico-todos-os-livros-e-capítulos).

Testes: `node --test lib/queue.test.js lib/topology.test.js comp_net/capitulos/*/model.test.js` (a partir da raiz do repo: `node --test comp_net/lib/*.test.js comp_net/capitulos/*/model.test.js`)

## Capítulo inicial (01)

| Cap. | Slug | Mix |
| --- | --- | --- |
| 01 | `01-pontos-extremos-servico` | pré-teste, teaser URL, exemplo, previsão, lab, comparar, MC, contexto, design, checkpoint |

Checklist do molde: cap. 01 cumpre objetivo único, pré-teste, previsão antes do lab, MC com justificativa dupla, design mínimo, checkpoint.

## Roteiro completo (01–31 publicados)

| Cap. | Slug | Objetivo (uma frase) | Mix de prática |
| --- | --- | --- | --- |
| 01 | `01-pontos-extremos-servico` | Distinguir rede como entrega entre aplicações; **teaser** opcional de linha do tempo “URL → ?” só para prever (remontar no cap. 19) | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 02 | `02-atraso-quatro-fontes` | Decompor RTT em propagação, transmissão, fila e processamento; prever o que domina | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 03 | `03-perda-fila-esgotada` | Explicar perda por fila cheia vs enlace com erro; prever taxa de entrega | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 04 | `04-throughput-gargalo` | Calcular throughput limitado pelo elo mais lento (modelo do tubo) | pré-teste, exemplo trabalhado, lab, MC, design mínimo |
| 05 | `05-encapsulamento-camadas` | Empilhar e despilhar cabeçalhos sem confundir “camada” com “caixa física” | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 06 | `06-quadro-ethernet-broadcast` | Ver domínio de broadcast e endereço MAC no mesmo enlace | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 07 | `07-arp-primeiro-salto` | Resolver “próximo IP na LAN” em MAC antes do primeiro roteador | pré-teste, exemplo trabalhado, lab, MC, checkpoint |
| 08 | `08-switch-tabela-mac` | Prever flood vs unicast após switch aprender portas | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 09 | `09-sub-rede-roteador` | Particionar endereços: mesma sub-rede local; atravessar roteador quando não | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 10 | `10-tabela-roteamento-lpm` | Escolher rota por longest prefix match com entradas sobrepostas | pré-teste, exemplo trabalhado, lab, MC, checkpoint |
| 11 | `11-caminho-pacote-hop` | Seguir um pacote salto a salto (decisão L2 vs L3 em cada tipo de nó) | pré-teste, previsão, lab, comparar, checkpoint |
| 12 | `12-icmp-diagnostico` | Interpretar eco, tempo excedido e destino inalcançável (não só “pinga”) | pré-teste, previsão, lab, MC, checkpoint |
| 13 | `13-udp-portas-demux` | Multiplexar por porta/IP; datagrama pode chegar fora de ordem ou sumir | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 14 | `14-tcp-handshake-estados` | Montar e derrubar conexão; síntese perdida e meia abertura | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 15 | `15-seg-ack-ordem` | Reordenar e detectar buraco com número de sequência e ACK cumulativo | pré-teste, previsão, lab, MC, checkpoint |
| 16 | `16-retransmissao-rtt` | Ligar timeout a RTT estimado; retransmissão duplicada vs necessária | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 17 | `17-janela-fluxo` | Limitar envio pela janela do receptor (não confundir com congestionamento) | pré-teste, previsão, lab, tradeoffs, checkpoint |
| 18 | `18-congestionamento-tcp` | Reagir a perda/cheia: reduzir taxa e reconvergir (modelo simplificado) | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 19 | `19-http-request-response` | **Síntese top-down:** cronologia de uma página (DNS, TCP, TLS, request, response) com o que caps. 02–18 ensinaram | pré-teste, lab guiado, comparar, contexto, checkpoint |
| 20 | `20-dns-resolucao-cache` | Resolver nome com cache, TTL e falha autoritativa vs recursiva | pré-teste, previsão, lab, MC, checkpoint |
| 21 | `21-dhcp-atribuicao` | Obter IP/gateway na LAN; renovar lease; conflito de endereço | pré-teste, previsão, lab, MC, checkpoint |
| 22 | `22-nat-tabela-conexao` | Traduzir endereço/porta de saída; por que servidor atrás de NAT exige traverso | pré-teste, previsão, lab, comparar, design mínimo |
| 23 | `23-firewall-estado` | Permitir tráfego iniciado de dentro; bloquear pacote órfão sem estado | pré-teste, previsão, lab, MC, checkpoint |
| 24 | `24-tls-confidencialidade` | Separar confidencialidade, integridade e autenticação do servidor (handshake enxuto) | pré-teste, lab, comparar/MC, prós/contras, checkpoint |
| 25 | `25-ipv6-essencial` | Endereço mais longo, sem ARP; vizinho discovery em uma frase + lab mínimo | pré-teste, comparar IPv4/6, lab, checkpoint |
| 26 | `26-wifi-meio-compartilhado` | Contenção no ar vs switch com fio; latência sob carga no mesmo AP | pré-teste, previsão, lab, comparar/MC, checkpoint |
| 27 | `27-loop-l2-stp` | Tempestade de broadcast com loop; STP bloqueia porta (visão operacional) | pré-teste, previsão, lab, MC, checkpoint |
| 28 | `28-cdn-cache-proximidade` | Reduzir RTT servindo cópia perto do cliente; cache hit vs miss | pré-teste, previsão, lab, contexto, checkpoint |
| 29 | `29-falhas-parciais-retry` | Timeout, partição parcial, retry idempotente (ponte com sistemas distribuídos) | pré-teste, comparar, MC, design mínimo |
| 30 | `30-design-rede-minimo` | Dado requisito (NAT, HTTPS, N usuários), propor topologia e justificar trade-offs | contexto, design, checkpoint (menos teoria) |
| 31 | `31-http3-quic-essencial` | *(opcional)* Comparar HTTP/1.1, HTTP/2 (HOL) e HTTP/3 sobre QUIC/UDP; TLS acoplado sem repetir caps. 14–18 | pré-teste, previsão, lab comparativo, MC, checkpoint |

Uma etapa da ordem didática pode render vários capítulos (por exemplo ARP + switch, ou seq/ack + retransmissão). O roteiro completo fica aqui; cada página cobre só o fenômeno daquele experimento.

## Abordagem híbrida (não é OSI nem Kurose puro)

| Fase | Capítulos | Estilo | Por quê |
| --- | --- | --- | --- |
| **Gancho mensurável** | 01–04 | Fim a fim sem pilha | Motivação e métricas (atraso, perda, gargalo) sem chute em waterfall |
| **Pilha de baixo para cima** | 05–18 | Bottom-up | Cada lab exige saber *onde está o pacote* e *quem encaminha* |
| **Síntese e operação** | 19–30 | Top-down na prática | HTTP, DNS, edge, segurança, CDN — “por que demorou?” com ferramentas |
| **Extensão** | 31 (opcional) | Comparar evoluções | HTTP/3·QUIC depois de TCP, TLS e HTTP; ecoa `prog_conc` cap. 29 |

Regra: **não** abrir HTTP como ensino antes do cap. 19 (exceto teaser de previsão no 01). **Não** jogar STP/CDN antes da síntese HTTP se isso atrasa o payoff do navegador.

## Ordem didática sugerida

Avançar com **topologias minúsculas** (dois hosts, um switch, um roteador) e **perguntas operacionais**: onde o pacote está agora? quem encaminha? o que mudou se eu dobrar o RTT?

### Sequência de experimentos

1. **Serviço entre aplicações e noção de enlace.** Dois pontos extremos trocam mensagens; distinção útil entre “rede entrega datagramas” e “aplicação interpreta bytes”. Teaser opcional: linha do tempo “abri um site” **só para prever** — promessa de remontar no cap. 19 e contrastar no 31. Sem TCP ainda.

2. **Desempenho mensurável na prática.** Atraso (quatro componentes), perda por fila, throughput limitado pelo gargalo. Fórmulas só depois da previsão errada/acertada no lab.

3. **Camadas como contrato, não como lista OSI.** Encapsulamento; cada hop vê um cabeçalho específico. Comparar “camada lógica” com “dispositivo físico” (roteador não “faz TCP”).

4. **LAN: Ethernet, ARP, switch.** Broadcast, tabela MAC, aprendizado. Primeiro salto L3→L2 na mesma sub-rede.

5. **Inter-rede: sub-redes, roteamento, caminho.** Máscara, gateway padrão, tabela e LPM. Animar um pacote atravessando limites L2.

6. **UDP e multiplexação.** Portas, demux no receptor, perda e ordem como propriedades do serviço — não “erro do programador” por padrão.

7. **TCP confiável.** Handshake, estados, seq/ack, retransmissão, janela de fluxo. Um mecanismo por capítulo; só então congestionamento simplificado.

8. **Aplicações que você usa todo dia.** Cap. **19** = síntese HTTP (waterfall de ponta a ponta). Cap. **20** = DNS aprofundado. Amarrar com caps. 2–18: “por que demorou?”.

9. **Edge da rede operacional.** DHCP, NAT, firewall com estado. Sintomas clássicos de misconfiguração no lab.

10. **Segurança e evolução sem dogma.** TLS (o que garante e o que não garante), IPv6 essencial, Wi‑Fi compartilhado vs fio.

11. **LAN em escala e entrega de conteúdo.** Loop L2/STP, CDN. Foco em “o que quebra em produção”.

12. **Falhas parciais e design (fechamento).** Retries, idempotência, desenho mínimo de rede — prepara sistemas distribuídos; ecoa `prog_conc` cap. 29.

13. **HTTP/3 e QUIC (extensão opcional).** Mesmo recurso, três colunas: várias TCP (1.1), uma TCP + HOL em stream (2), QUIC sobre UDP com TLS integrado (3). Uma variável: *qual barra trava as outras?*

### Como avançar (perguntas-guia)

Antes de publicar o próximo capítulo, o estudante (e o autor) deve conseguir responder:

1. **Onde está o pacote agora** e qual dispositivo decide o próximo salto?
2. **Qual fila ou qual elo** explica o atraso ou a perda que vimos?
3. **Qual camada** expõe o sintoma (app vs transporte vs rede) — e onde está a causa?
4. **O que mudaria** se trocássemos UDP por TCP, ou NAT por IP público, mantendo o resto igual?

## Confusões comuns (material para MC e comparar cenários)

| Confusão | O que o experimento deve deixar claro |
| --- | --- |
| **Lentidão = “rede ruim”** | Pode ser DNS, TLS, fila no servidor, janela pequena ou gargalo de banda — medir antes de culpar o Wi‑Fi. |
| **Perda = sempre wireless** | Filas cheias e policers descartam também; retransmissão TCP mascara com atraso, não com mensagem mágica. |
| **Mais banda = sempre menos RTT** | Propagação e distância não somem; CDN e cache mudam *quem* responde, não a velocidade da luz. |
| **Roteador “entende” URL ou socket** | Encaminha por IP/prefixo; NAT/firewall é outra caixa com estado e regras. |
| **TLS = “rede criptografada” completa** | Protege o canal cliente↔servidor que negociou; não substitui auth na API, validação de input nem logs. |
| **`ping` ok mas site não abre** | ICMP pode passar enquanto TCP/443 ou DNS falham — camadas e regras diferentes. |
| **Broadcast “vaza” como roteamento** | Domínios L2 terminam no roteador; confundir isso gera loops e planos de endereço errados. |
| **HTTP/3 = “rede sem TCP”** | Ainda há confiabilidade e congestionamento no QUIC; UDP é transporte, não “perda aceita”. Caps. 14–18 continuam válidos. |
| **QUIC substitui TLS** | Integra handshakes, mas confidencialidade/integridade/auth do cap. 24 continuam o quadro mental. |

Referências úteis para teoria recolhida (não substituem o lab): [Computer Networking: A Top-Down Approach](https://gaia.cs.umass.edu/kurose_ross/) (Kurose & Ross), [Wireshark samples](https://wiki.wireshark.org/SampleCaptures), documentação [MDN HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) e [Cloudflare Learning](https://www.cloudflare.com/learning/).

## Tipos de laboratório previstos (por capítulo)

| Família de lab | Capítulos típicos | Ideia |
| --- | --- | --- |
| **Linha do tempo / fila** | 02–04, 18 | Slider de taxa, tamanho de fila, ver atraso e descarte |
| **Topologia clicável** | 06–11, 22–23 | Clicar “enviar”; highlight hop a hop |
| **Tabela (MAC, rota, NAT, fw)** | 08, 10, 22, 23 | Editar entrada e prever encaminhamento |
| **Segmentos TCP** | 14–18 | Lista de segmentos; drag reorder; ACK interativo |
| **Waterfall HTTP** | 19–20, 28 | Barras DNS/TCP/TLS/TTFB comparando cenários |
| **HTTP 1.1 / 2 / 3 lado a lado** | 31 | Mesmo asset; paralelismo de conexões vs multiplex vs QUIC; perda num stream |

Cada `model.js` deve ser **determinístico e testável** com `node --test`, como em `prog_conc/`.

## Próximo passo curricular

Livro concluído: 31/31 publicados, com 31 como extensão opcional. Revisões futuras seguem feedback específico; não há onda de capítulos obrigatórios pendente. A próxima fase curricular é `db_sys` → `perf_eng` (Fase 4), ainda sem livros criados. Falhas/retry e comunicação por serviços daqui preparam sistemas distribuídos e operação na Fase 5; segurança aprofundada permanece na Fase 6.

## Aceite da onda IPv4 (09–11)

Três capítulos publicados com previsão, exemplo, laboratório manipulável, comparação, MC justificada, transferência, checkpoint e gabarito fechado ao final. Pré-requisitos: LAN/ARP/switch dos capítulos 06–08; ligações com proteção e interfaces de rede em SO. Saída curricular: entender encaminhamento antes de investigar mensagens ICMP e transporte.

- **09:** máscara/prefixo, rede calculada, entrega direta ou gateway e configuração inválida.
- **10:** prefixos sobrepostos, fronteira /25, rota padrão opcional e ausência de rota.
- **11:** trajeto A–switch–R1–R2–B, MAC por enlace, IPs finais preservados, TTL e perda/ausência de rota como causas distintas. Controle de eventos revela o trajeto gradualmente.

Validação: `node --test comp_net/lib/*.test.js comp_net/capitulos/*/model.test.js` — **32 testes verdes**, incluindo referência independente por strings de bits para LPM, prefixos /0–/32, TTL 1–255 e apps como scripts clássicos em VM sem require. Finalização e manutenção estática do livro; sem navegador real.

Limites: modelo determinístico, sem rede real, ARP já resolvido no trajeto, saídas abstratas no LPM, um gateway na decisão local. Sem NAT, protocolos dinâmicos, ECMP, fragmentação, checksums ou mensagens ICMP geradas. Não confundir cálculo de bloco com atribuição válida de qualquer endereço: exemplos de envio são unicast; /31 e broadcast só são calculados, sem sua semântica operacional. A onda final 26–31 também foi concluída, com 31 opcional.


## Aceite da onda ICMP e transporte (12–14)

Três capítulos com contexto independente, exemplo, previsão, lab manipulável, comparação, MC justificada, aplicação mínima, checkpoint e gabarito fechado ao final. Pré-requisitos: entrega por enlace, rotas e TTL dos capítulos 09–11. Ligação com SO: sockets pertencem ao contexto do host e processos; estados locais e respostas de rede não comprovam conclusão de tarefa na aplicação. Saída: base para sequência/ACK, retransmissão e janela de fluxo em 15–17.

- **12:** eco, tempo excedido e rede inalcançável; geração de diagnóstico separada do que retorna à origem. Timeout tem causas múltiplas.
- **13:** IP/porta selecionam entre sockets UDP não conectados; mensagens preservadas, perda, reordenação e duplicação na rede simulada; sem socket correspondente não há entrega à aplicação.
- **14:** handshake com estados em cada ponta, perda de SYN/SYN+ACK/ACK, uma recuperação opcional, recusa explícita por RST e fechamento ordenado por direção até TIME-WAIT. Não confundir handshake pendente com a definição técnica de conexão half-open.

Validação: `node --test _tools/*.test.mjs _shared/*.cjs comp_net/lib/*.test.js comp_net/capitulos/*/model.test.js` — **54 testes verdes**, sendo **43 do livro**. Combinações de ICMP/retorno, agendas UDP por IP/porta/perda, estados TCP, recuperação e fechamento; três novos apps como scripts clássicos em VM sem require, incluindo variações dos controles. Finalização dos três, gabaritos únicos fechados ao final, navegação/recursos e manutenção idempotente. Sem testes reais de navegador.

Limites: modelos determinísticos sem sockets ou rede reais; ICMP sem RTT e sem todos os códigos/regras de supressão; UDP com sockets específicos não conectados, sem wildcard, reuseport ou checksum; TCP sem payload, relógio real, RTO/backoff, abertura simultânea ou políticas de timeout completas. Fechamento sem perdas, 2×MSL comprimido em evento. Retransmissão configurável só representa um timeout didático e a cópia de um segmento, não um algoritmo de temporização. Capítulos 26–31 também publicados; 31 opcional.


## Aceite da onda TCP, HTTP e DNS (15–20)

Seis capítulos publicados com conceitos antes das previsões, exemplos calculados, labs manipuláveis, comparações, alternativas justificadas, transferência, checkpoint e gabarito fechado ao fim. **Fase 3; onda 15–20 concluída**. Pré-requisitos: encaminhamento, UDP e estados TCP dos capítulos 09–14. A onda prepara configuração automática, NAT e firewall em 21–23; camadas e sintomas continuam separados para os livros de sistemas distribuídos da Fase 5.

| Capítulo | Evidência manipulável | Limite principal |
| --- | --- | --- |
| 15 | Buraco, ACK cumulativo, cópia repetida e liberação contígua | Quatro segmentos fixos, buffer fora de ordem suficiente, sem wrap/SACK |
| 16 | Estimador SRTT/RTTVAR, piso de RTO, timeout/backoff e ambiguidade de Karn | Histórico válido e um novo segmento, no máximo uma retransmissão, sem timestamps |
| 17 | Leitura da aplicação, ocupação do buffer e rwnd antes/depois do envio | Rodadas abstratas com anúncio/ACK imediatos, cwnd fixa ampla, sem persist timer |
| 18 | Slow start e crescimento aditivo idealizados, excesso/perda e reinício após timeout | Orçamento por rodada sem fila persistente; não é Reno/CUBIC/BBR completo nem mede goodput |
| 19 | DNS/TCP/TLS, requisição/primeiro byte, corpo, cache DNS e reuso de conexão | Um objeto serial, TLS 1.3 de 1 RTT ideal, banda efetiva fixa, sem navegador/cache HTTP reais |
| 20 | Recursor/autoridade, cache positivo/negativo/falhas, TTL e alteração de IP | Um nome/tipo/classe, tempos instantâneos, falha retida por 5 s fixos sem backoff/serve-stale |

Validação: `node --test _tools/*.test.mjs _shared/*.cjs comp_net/lib/*.test.js comp_net/capitulos/*/model.test.js` — **72 testes verdes**, sendo **61 do livro**. ACK contra conjunto independente de bytes em sequências pequenas; conservação de buffer; fronteiras RTT/RTO e expiração DNS; soma independente da cronologia HTTP; seis apps em VM como scripts clássicos sem require. Finalização dos seis, navegação de 14 até 20, gabaritos únicos fechados ao final, recursos/metadados e manutenção idempotente verificados. Sem testes reais de navegador ou rede.

Referências principais nos capítulos: RFC 9293, 6298, 5681, 9110, 1034, 2308 e 9520. DNS distingue inexistência de falha e modela cache de ambas; valores sintéticos e simplificações não pretendem descrever todo comportamento de um resolvedor ou implementação TCP. Capítulos **26–31 também publicados**, com 31 opcional.


## Aceite da onda 21–25 — configuração, política e IPv6

**Fase 3; onda 21–25 concluída.** Cinco capítulos publicados e revisados, com contexto e exemplo antes da previsão, laboratório manipulável, comparação, MC com justificativa de cada alternativa, transferência, checkpoint e gabarito único fechado ao final. Pré-requisitos: LAN/ARP, encaminhamento, portas, HTTP e DNS (06–20). A configuração e a política de borda preparam diagnóstico e design em 26–30; a distinção de identidade/canal prepara segurança aprofundada na Fase 6 e operação distribuída na Fase 5.

| Capítulo | Experimento e evidência | Limite consciente |
| --- | --- | --- |
| 21-dhcp-atribuicao | DISCOVER/OFFER/REQUEST/ACK, T1/T2, renovação, rebinding, expiração e DECLINE por conflito | Aquisição inicial respondida; uma tentativa por marco e um ciclo de renovação; sem relay ou rede real |
| 22-nat-tabela-conexao | NAPT de clientes com mesma porta local, pool finito, tradução reversa, expiração e encaminhamento estático | UDP, associação independente do destino, sem filtro remoto; timeout didático 30 s, firewall separado |
| 23-firewall-estado | Tupla reversa, entrada antes da saída, origem divergente, expiração e exceção de serviço | Um fluxo UDP, timer didático 30 s; correspondência não autentica usuário nem conteúdo |
| 24-tls-confidencialidade | Cadeia/nome/validade obrigatórios, registro adulterado, metadados e servidor enganoso | Decisões sintéticas sem criptografia/certificados reais; handshake completo, sem 0-RTT/retomada |
| 25-ipv6-essencial | Parser 128 bits, compressão, prefixo on-link, rota padrão, NS/NA, cache e Hop Limit | Um enlace e um roteador; sem RA/SLAAC reais, estados completos ND ou IPv4 embutido |

Validação: `node --test _tools/*.test.mjs _shared/*.cjs comp_net/lib/*.test.js comp_net/capitulos/*/model.test.js` — **85 testes verdes, 74 do livro**. Propriedades de unicidade/capacidade, tabelas de verdade da política e TLS, fronteiras de expiração, vetores independentes de IPv6 e todas as posições de compressão; cinco apps como scripts clássicos em VM Node, defaults e variações dos controles. Finalize dos cinco, validação estática de recursos/rótulos/navegação, manutenção idempotente e gabaritos únicos finais fechados. Sem navegador ou tráfego reais, conforme preferência do usuário.

Biblioteca pura browser/Node: `lib/edge.js`. Nenhum laboratório opera DHCP, NAT, firewall ou TLS reais. As garantias e os tempos pertencem aos modelos declarados nas páginas; valores de 30 s não são recomendações de configuração. Roteiro **01–31 integralmente publicado**, com 31 opcional.


## Aceite curricular — livro concluído

**Fase 3: Redes 31/31 e concorrência 29/29.** Em 2026-11-27, os seis capítulos finais foram publicados e revisados com contexto/exemplo, previsão, laboratório manipulável, comparação, MC com justificativa dupla, transferência, checkpoint e gabarito fechado ao final. Pré-requisitos da onda: enlace, rotas, TCP/UDP, HTTP, DNS, política e TLS dos capítulos 06–25; namespaces de SO para o aprofundamento do design.

| Capítulo | Evidência e fronteira de aprendizagem | Limite consciente |
| --- | --- | --- |
| 26-wifi-meio-compartilhado | Tempo no ar, overhead, carga externa, espera e comparação com enlaces independentes | Rodízio determinístico sem colisões; não é escalonamento real Wi-Fi |
| 27-loop-l2-stp | Flood que persiste no triângulo e árvore conectada para qualquer raiz/falha de enlace | STP já convergido, sem BPDUs/timers; ondas só limitam observação |
| 28-cdn-cache-proximidade | HIT/MISS, frescor, versão antiga, revalidação 304/200 e private/no-store | Um objeto, custo serial separado do relógio de validade, sem cache privado/streaming |
| 29-falhas-parciais-retry | Timeout antes/depois de executar, trabalho tardio, perda de retorno e deduplicação | Registro atômico ideal por chave, sem crash ou retenção limitada; backoff constante |
| 30-design-rede-minimo | Capacidade, reservas, DNS, DNAT, namespace/veth/bridge, publicação, bind e TLS | Caminhos e políticas sintéticos; não executa Docker nem dimensiona desempenho |
| 31-http3-quic-essencial | HTTP/1.1 serial ou dois sockets, HOL TCP/HTTP2 e independência de streams QUIC | Extensão opcional com conexões prontas; sem cwnd, QPACK, handshake ou fallback real |

Validação de Redes: `node --test _tools/*.test.mjs _shared/*.cjs comp_net/lib/*.test.js comp_net/capitulos/*/model.test.js` — **100 testes verdes, 89 do livro**. Oráculos de soma/conservação de airtime, árvore conectada/flood finito, fronteiras de cache e custo de corpo, contagem de efeitos com falhas, endereços enumerados por bloco e agendas comparativas por protocolo. Seis novos apps e todos os 23 apps que usam componentes carregados como scripts clássicos em VM, com campos aceitos pela implementação compartilhada real. Corrigidos IDs de quatro controles em 11/12/20/23; APIs anteriores dos modelos preservadas. Oito gabaritos legados foram reposicionados após limites, sem alterar critérios.

Fechamento integrado: **541 testes Node, 25 suítes, zero falhas** nos nove livros e infraestrutura. maintain-all passou sem reescrever gabaritos; 31 gabaritos únicos finais fechados, recursos, navegação e metadados conferidos; manutenção de Redes idempotente por hashes. Sem navegador, tráfego real, commit ou push. A ausência de inspeção visual real permanece um limite da validação, conforme preferência do usuário.

O escopo de rede de contêineres mapeado em LIVROS.md está no capítulo 30, com acesso externo, LAN e par na bridge e distinção explícita de cada loopback/porta. Persistência e recuperação da deduplicação aprofundam-se em bancos e sistemas distribuídos; orquestração/Kubernetes e cloud completo continuam na Fase 5. Nenhum capítulo apenas planejado neste roteiro.
