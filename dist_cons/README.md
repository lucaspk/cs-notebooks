# Coordenação e consenso — playground

Fase5 curricular. **18/18 capítulos publicados e revisados; aceite do livro concluído em 2026-12-16.** Contratos, detectores, eleição, quóruns, leases/fencing, limites, Paxos single-decree, regras de Raft, leituras, reconfiguração, snapshots, serviços e falhas bizantinas. Fase5 concluída:84/84 capítulos e quatro aceites; dist_ops26/26. [Cenário integrado, evidências e limites](../FASE5.md#aceite-integrado-da-fase5--2026-12-16).

Pré-requisitos: [dist_sys](../dist_sys/README.md), especialmente canais, causalidade, quóruns, partições e invariantes; [dist_res](../dist_res/README.md), especialmente efeitos, identidade e recuperação. Habilita Paxos/Raft e coordenação segura para a operação/cloud de dist_ops. [Sumário](index.html) · [Slugs canônicos](capitulos/MAPEAMENTO.md) · [Roteiro e aceite da fase](../FASE5.md).

## Sequência e próxima onda

01–07: contrato de decisão → suspeita e evidência → configuração e voto persistente → interseção de conjuntos → validade temporal e aplicação → token e estado no recurso → alcance das hipóteses e dos experimentos.

08–12: promessas/aceitações de uma instância → RequestVote e freshness → fronteira e conflito de log → commit por termo e aplicação → crash/restart e replay.13–18: autoridade de leitura → duas maiorias na transição → fronteira de snapshot → sessões/watch/fencing → interseção com nós arbitrários → contrato integrado. Todos os18 slugs têm páginas e gabaritos. O roteiro deste livro termina18; não há capítulos19/20 planejados. Continuidade: [dist_ops](../dist_ops/README.md), com26 slugs em FASE5.md,01–22 publicados/revisados e próximos23–26.

## Onda01–07 — concluída em 2026-12-15

Sete capítulos com objetivo pequeno, contexto e exemplo antes da previsão, controles rotulados compartilhados, tabela de evidência, comparação, MC com justificativa e refutação de cada distrator, aplicação, checkpoints e gabarito completo único fechado ao final. Fontes primárias: Fischer/Lynch/Paterson, Chandra/Toueg, Ongaro/Ousterhout e artigo original de Martin Kleppmann, vinculadas nos capítulos. Modelos próprios têm escopo separado dos resultados/protocolos das referências.

**26 testes locais verdes (15 do livro +11 de infraestrutura)**. Oito testes de domínio: enumeração de propostas/decisões; agenda por ticks para heartbeat/timeout; tabela independente de votos e eleitos; todos os subconjuntos de cinco nós para limite de interseção; replay temporal de concessão/aplicação; ledger esperado de fencing/TOCTOU/reinício; entrega por ticks antes/depois de estabilização; domínios inválidos e isolamento entre avaliações. Sete apps como scripts clássicos em VM Node sem require, conferindo campos reais do componente compartilhado, defaults, todas as opções e fronteiras numéricas. Validação estática dos sete, recursos, navegação bidirecional, índice7/18 com planejados desativados, gabaritos únicos/finais/fechados, sintaxe e manutenção idempotente verificadas.

Comando executado pelo agente: `node --test _tools/*.test.mjs _shared/*.cjs dist_cons/lib/*.test.cjs dist_cons/capitulos/*/model.test.cjs`. Manutenção: `node _tools/maintain-book.mjs dist_cons` e `node _tools/refresh-workboard.mjs`. Sem navegador, cluster, rede, banco ou cloud reais. Não houve inspeção visual. Este é o registro histórico da primeira onda; aceite atual abaixo.

## Hipóteses e limites

- O capítulo01 verifica dois processos corretos e decisões fornecidas pelo estudante. Não implementa algoritmo nem demonstra término universal; a validade adotada é por origem de proposta.
- Heartbeats têm intervalo e atraso fixos, sem perda/reordenação, com recepção antes da avaliação no mesmo instante. Estado real só é conhecido pelo modelo. Falso positivo no prefixo não classifica formalmente toda uma classe de detector.
- A eleição é uma regra mínima no mesmo mandato2, com cinco votantes, duas candidaturas e reinício só de c. Não é Raft: não há auto-voto obrigatório, log/freshness, incremento de mandato ou timeout aleatório. Regra de maioria local e perda de voto são contraexemplos deliberados.
- Interseção é geometria de conjuntos com configuração fixa. Não demonstra que um participante preserva a decisão; é necessário estado persistente e regra de compatibilidade. No capítulo04, reconfiguração não está simulada; o14 compara maiorias antiga/nova, sem implementar a mudança completa.
- Leases usam relógio global ideal. A verificação temporal protegida conhece a expiração e é atômica com a escrita no destino, por hipótese. Sem limites de relógio/margens essa segurança não se transfere automaticamente ao serviço real.
- Fencing assume emissor monotônico correto e varia a validação/persistência do destino. Token igual é permitido, portanto deduplicação de operações é outro contrato. Um recurso externo que ignora tokens não ganha proteção.
- O capítulo07 executa uma agenda finita sem crash e negociação ideal; não é prova de FLP nem implementação tolerante a falhas. O texto distingue o teorema, progresso com hipóteses adicionais e evidência finita. GST é uma hipótese do modelo, não inferência dos participantes.

APIs e unidades em [lib/README.md](lib/README.md). Restam26 capítulos de operação/cloud na Fase5 e o aceite integrado.


## Aceite do livro — 2026-12-16

**18/18 concluídos no escopo curricular aprovado**, incluindo a onda final08–18. Páginas com conceitos e exemplo antes da previsão, laboratório compartilhado, comparação, MC com justificativa e refutação individual, aplicação, checkpoints e gabaritos completos únicos, fechados e finais. Navegação bidirecional verificada,07 ligado a08 e18 devolve ao sumário. Índice18/18 sem links planejados desativados.

**49 testes locais verdes:38 do livro +11 da infraestrutura.** Vinte testes de domínio e18 apps clássicos em VM. A onda final inclui tabelas de promessas/preempção, votos persistentes/freshness, reparo de sufixo sem truncamento por heartbeat, commit condicionado ao termo, disco/replay, barreira/aplicação da leitura, certificados de duas configurações, snapshot por replay independente e cache/autoridade. Enumeração de todos os certificados e subconjuntos bizantinos até n7 confere a interseção mínima sem usar a fórmula como oráculo; ledger de pedidos repetidos e épocas antigas confere o projeto. Todos os controles, opções e extremos dos apps conferidos com o renderer compartilhado real. Validação estática dos18, recursos, metadados, gabaritos, sintaxe e manutenção idempotente por SHA256 verdes.

Comando: `node --test _tools/*.test.mjs _shared/*.cjs dist_cons/lib/*.test.cjs dist_cons/capitulos/*/model.test.cjs`. Manutenção pelo agente: `node _tools/maintain-book.mjs dist_cons` e `node _tools/refresh-workboard.mjs`. Sem navegador, rede, cluster, disco ou cloud reais; aparência não foi inspecionada em navegador.

### Limites da onda final e do aceite

- Paxos é uma agenda de duas rodadas para uma instância; sem multi-Paxos, aprendizagem distribuída ou prova de todas as agendas. Ignorar a aceitação relatada é contraexemplo deliberado.
- Raft está decomposto em verificadores de regras, não um simulador único do protocolo. Eleição usa uma candidatura; log usa uma RPC de termo5; commit usa contagens duráveis fornecidas; recuperação usa um snapshot e duas entradas. Não há timer, rede ou crash durante I/O real. A entrada extra do seguidor é de termo4, anterior ao líder5, preservando a possibilidade do histórico.
- Perda de termo/voto/log e publicação incoerente de snapshot são violações explícitas de hipóteses. Replay sobre estado já materializado é um bug deliberado da aplicação. Comprometer uma entrada não certifica atomicidade com efeito externo.
- Leitura recebe barreira fresca, compromisso no termo atual e readIndex como premissas; aguarda aplicação. Não implementa ReadIndex, leases nem eleição de um novo líder. Retorno local correto por acaso não certifica autoridade.
- Reconfiguração verifica duas maiorias, mas não ordena entradas de configuração nem implementa catch-up. Snapshot executa apenas estado/fronteira/sufixo; persistência de configuração e deduplicação é obrigação do projeto escrito.
- Sessões e watches são uma agenda própria inspirada no guia ZooKeeper, sem executar o produto. Releitura/registro sem lacuna e validação de tokens no destino são hipóteses.
- BFT calcula condições geométricas e disponibilidade de votos sob identidades autenticadas. Não implementa PBFT, criptografia, mudança de vista ou prova universal de limites. O app oferece seis configurações válidas, incluindo7/2/5; a API permite todos os q de1 até n.
- O projeto18 integra contratos com admissão ideal que conhece maioria e durabilidade. Outbox/TTL, restore e operações externas são requisitos escritos, não implementações escondidas. Aceite pedagógico não é certificação de produção.

Próximo passo: criar dist_ops e o MAPEAMENTO local dos26 slugs; abrir01–06 (fronteiras, configuração/segredos, observabilidade, SLOs, deploy e health checks). Fase5 segue58/84 e só encerra após operação/cloud e cenário integrado de falhas, orçamento, autoridade, observabilidade, recuperação e custo.
