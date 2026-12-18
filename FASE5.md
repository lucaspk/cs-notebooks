# Fase 5 curricular — roteiro de execução

Estado: **Fase5 concluída no escopo aprovado em 2026-12-16:84/84 publicados/revisados**, dist_sys24/24, dist_res16/16, dist_cons18/18 e dist_ops26/26. Quatro livros aceitos e cenário integrado de fechamento no dist_ops26;214 testes locais verdes. Próximo trabalho curricular: planejar Fase6 de segurança.

Sequência: dist_sys → dist_res e dist_cons → dist_ops. Resiliência e consenso podem correr em paralelo após o núcleo; operação integra ambos. Pré-requisitos: redes, concorrência, bancos e performance; VMs/contêineres de SO para operação. Não é preciso criar contas cloud.

## dist_sys — Sistemas distribuídos (24 capítulos)

| NN | Slug canônico | Objetivo observável |
| --- | --- | --- |
| 01 | `01-falhas-parciais` | Separar efeito no servidor de evidência recebida pelo cliente. |
| 02 | `02-modelos-sincronia` | Distinguir atraso limitado de assincronia. |
| 03 | `03-mensagens-canais` | Rastrear perdas, duplicação e reordenação. |
| 04 | `04-relogios-fisicos` | Explicitar desvio e incerteza de relógios. |
| 05 | `05-causalidade-lamport` | Relacionar happens-before e relógios lógicos. |
| 06 | `06-relogios-vetoriais` | Identificar causalidade e concorrência. |
| 07 | `07-historicos-linearizabilidade` | Buscar uma ordem legal compatível com tempo real. |
| 08 | `08-consistencia-sequencial` | Separar ordem por cliente e tempo real. |
| 09 | `09-consistencia-causal` | Preservar dependências sem impor ordem global. |
| 10 | `10-consistencia-eventual` | Distinguir convergência de leitura atual. |
| 11 | `11-replica-lider` | Rastrear escrita, confirmação e leitura. |
| 12 | `12-replica-sincrona-assincrona` | Comparar confirmação e exposição à perda. |
| 13 | `13-quoruns-leitura-escrita` | Verificar interseção sem presumir linearizabilidade. |
| 14 | `14-versoes-conflitos` | Detectar concorrência e justificar resolução. |
| 15 | `15-anti-entropia` | Rastrear convergência após reconexão. |
| 16 | `16-crdts` | Verificar convergência sob propriedades de merge. |
| 17 | `17-particionamento` | Mapear chaves e identificar hotspots. |
| 18 | `18-hash-consistente` | Quantificar movimento de chaves. |
| 19 | `19-rebalanceamento` | Preservar acesso durante mudança de dono. |
| 20 | `20-cap-particoes` | Explicitar escolha durante partição e suas definições. |
| 21 | `21-sessoes-leitura` | Preservar leitura das próprias escritas e monotonicidade. |
| 22 | `22-transacoes-distribuidas` | Rastrear decisão durável e bloqueio do coordenador. |
| 23 | `23-invariantes-coordenacao` | Decidir quando operações concorrentes exigem coordenação. |
| 24 | `24-design-distribuido-minimo` | Integrar histórico, falha, recuperação e invariante. |

## dist_res — Resiliência distribuída (16 capítulos)

| NN | Slug canônico | Objetivo observável |
| --- | --- | --- |
| 01 | `01-orcamentos-deadlines` | Propagar orçamento fim a fim. |
| 02 | `02-cancelamento-efeitos` | Distinguir desistência e efeito durável. |
| 03 | `03-retries-backoff` | Limitar amplificação com orçamento. |
| 04 | `04-jitter` | Comparar concentração temporal de tentativas. |
| 05 | `05-idempotencia` | Deduplicar por identidade de operação. |
| 06 | `06-deduplicacao-retencao` | Relacionar janela de retenção e repetição tardia. |
| 07 | `07-entrega-ack` | Rastrear falha antes e depois do ACK. |
| 08 | `08-outbox-inbox` | Conectar transação local e publicação. |
| 09 | `09-ordem-particoes` | Delimitar ordenação e concorrência. |
| 10 | `10-backpressure` | Controlar produtores sem esconder fila externa. |
| 11 | `11-circuit-breaker` | Comparar abertura, sondagem e recuperação. |
| 12 | `12-bulkheads` | Isolar recursos e domínios de falha. |
| 13 | `13-sagas-compensacao` | Tratar compensação como nova operação sujeita a falhas. |
| 14 | `14-degradacao-carga` | Preservar funções prioritárias. |
| 15 | `15-falhas-correlacionadas` | Evitar hipóteses falsas de independência. |
| 16 | `16-design-resiliente` | Integrar falhas, efeitos e recuperação. |

## dist_cons — Coordenação e consenso (18 capítulos)

| NN | Slug canônico | Objetivo observável |
| --- | --- | --- |
| 01 | `01-acordo-validade-progresso` | Distinguir safety e liveness. |
| 02 | `02-detectores-falha` | Separar suspeita de certeza. |
| 03 | `03-eleicao-lider` | Rastrear mandatos e líderes concorrentes. |
| 04 | `04-maiorias-intersecao` | Demonstrar interseção sem concluir consenso sozinho. |
| 05 | `05-leases` | Explicitar validade temporal e pausas. |
| 06 | `06-fencing-tokens` | Rejeitar escritor antigo no recurso protegido. |
| 07 | `07-consenso-limites` | Interpretar FLP e sincronia eventual. |
| 08 | `08-paxos-single-decree` | Rastrear promessas e propostas aceitas. |
| 09 | `09-raft-eleicao` | Rastrear termos e votação. |
| 10 | `10-raft-log` | Aplicar compatibilidade e reparo de sufixos. |
| 11 | `11-raft-commit` | Distinguir replicado, comprometido e aplicado. |
| 12 | `12-raft-recuperacao` | Preservar estado persistente após reinício. |
| 13 | `13-leituras-lineares` | Verificar autoridade antes da leitura. |
| 14 | `14-reconfiguracao` | Preservar interseção entre configurações. |
| 15 | `15-snapshots-compactacao` | Recuperar prefixo aplicado e sufixo. |
| 16 | `16-coordenacao-servicos` | Relacionar sessões, watches e fencing. |
| 17 | `17-falhas-bizantinas` | Separar crash de comportamento arbitrário. |
| 18 | `18-design-consenso` | Integrar hipóteses e testemunhas de segurança. |

## dist_ops — Operação distribuída e cloud (26 capítulos)

| NN | Slug canônico | Objetivo observável |
| --- | --- | --- |
| 01 | `01-fronteiras-servicos` | Justificar separação por dados e acoplamento. |
| 02 | `02-configuracao-segredos` | Separar configuração e identidade. |
| 03 | `03-observabilidade` | Correlacionar evidências sem confundir sinais. |
| 04 | `04-slos-error-budget` | Definir população, janela e objetivo. |
| 05 | `05-deploy-rollback` | Planejar versões e reversibilidade de esquema. |
| 06 | `06-health-checks` | Separar startup, readiness e liveness. |
| 07 | `07-orquestracao` | Reconciliar estado desejado e observado. |
| 08 | `08-kubernetes-pods` | Relacionar workloads e capacidade. |
| 09 | `09-kubernetes-rede` | Rastrear descoberta e tráfego. |
| 10 | `10-kubernetes-rollouts` | Explicitar disponibilidade e dados durante atualização. |
| 11 | `11-cloud-responsabilidades` | Comparar IaaS, PaaS e SaaS. |
| 12 | `12-regioes-zonas` | Explicitar domínios de falha. |
| 13 | `13-computacao-gerenciada` | Comparar controle, manutenção e quotas. |
| 14 | `14-redes-cloud` | Rastrear rotas e acesso público ou privado. |
| 15 | `15-armazenamento-cloud` | Distinguir objetos, blocos e arquivos. |
| 16 | `16-iam-workloads` | Avaliar políticas com menor privilégio. |
| 17 | `17-segredos-rotacao` | Preservar acesso durante troca de credenciais. |
| 18 | `18-autoscaling` | Relacionar atraso, métricas e dependências. |
| 19 | `19-serverless-eventos` | Rastrear cold start, repetição e limites. |
| 20 | `20-iac-estado` | Comparar plano e dependências. |
| 21 | `21-drift-reconciliacao` | Detectar diferença entre desejado e observado. |
| 22 | `22-custos-quotas` | Estimar uso com tarifas fictícias. |
| 23 | `23-backup-restore` | Validar recuperação além de replicação. |
| 24 | `24-disaster-recovery` | Relacionar RPO, RTO e falhas de domínio. |
| 25 | `25-incidentes-runbooks` | Diagnosticar e recuperar por evidências. |
| 26 | `26-design-cloud-minimo` | Integrar acesso, capacidade, custo e recuperação. |

## Ondas e dependências

- dist_sys: 01–06 falhas/tempo; 07–10 contratos de consistência; 11–16 réplicas/conflitos; 17–20 distribuição/partições; 21–24 sessões/transações/projeto. 01–24 concluídos; aceite do núcleo em dist_sys/README.md.
- dist_res: 01–06 orçamento/repetição; 07–10 mensageria/fluxo; 11–16 isolamento/compensação/projeto.01–16 concluídos; aceite do livro concluído, evidências em dist_res/README.md. Requer dist_sys/01–03 e contratos 07–10; integração final após 24.
- dist_cons: 01–18 concluídos e aceitos; hipóteses/coordenação, protocolos e leitura/reconfiguração/projeto. Evidências em dist_cons/README.md. Operação26/26 também concluída. Requer causalidade, quóruns e falhas do núcleo. FLP trata impossibilidade de término determinístico garantido no modelo assíncrono com falha; não impossibilidade prática de qualquer consenso.
- dist_ops: 01–06 concluídos/revisados (fronteiras/acesso/observabilidade/deploy); 07–10 concluídos/revisados (orquestração, pods, rede e rollouts); 11–17 concluídos/revisados (cloud, domínios, computação, rede, dados, IAM e rotação); 18–22 concluídos/revisados (elasticidade, eventos, IaC, drift e custos); 23–26 concluídos/revisados (recuperação/projeto). Base de IAM e segredos deve estar apresentada antes de atividades de deploy dependentes desses termos.

## Aceite por livro e integrado

Cada página: objetivo único, termos e exemplo antes da previsão, lab manipulável com hipótese explícita, comparação controlada, MC com refutação de cada distração, aplicação, checkpoints e gabarito completo fechado no fim. Nenhum capítulo planejado conta como publicado. Roteiro local/MAPEAMENTO serão criados para cada novo livro antes da autoria.

Modelos puros compatíveis com scripts clássicos e Node, validação de entradas e unidades; testes locais verificam invariantes, casos adversos e referências independentes quando aplicável. Manutenção, links, navegação e gabaritos devem passar e ser idempotentes. Sem execução real de cloud, cluster, navegador ou benchmarks.

Núcleo: rastros explicam cliente versus estado real, causalidade, históricos e contratos; interseção de quóruns não é prova automática de linearizabilidade; CAP distingue disponibilidade formal de SLO e exige partição explícita. CRDTs declaram hipóteses de operações/merge e entrega.

Resiliência: um efeito de negócio deve sobreviver a duplicação e recuperação; deduplicação tem identidade, atomicidade e retenção explícitas. Não prometer exactly-once irrestrito.

Consenso: separar segurança de progresso, estado persistente e volátil, mandato e commit/aplicação; explorar falha antes/depois de persistir e partição com líder antigo. Simulador limitado não constitui implementação certificada do protocolo.

Operação: projeto final justifica fronteiras, IAM, domínio de falha, capacidade, dados, rollout/rollback, SLO, recuperação e custo. Kubernetes/provedores específicos devem ser conferidos na documentação oficial durante a autoria; tarifas didáticas são fictícias.

Fechamento da fase exige os quatro aceites e um cenário integrado com invariante de negócio, histórico de falhas, orçamento, decisão de coordenação, observabilidade, restore e custo. Aceite concluído em2026-12-16; evidências e limites no fechamento abaixo.


## Aceite do núcleo dist_sys — 2026-12-14

24/24 publicados e revisados.78 testes locais verdes (67 livro+11infra),24 apps em VM como scripts clássicos, campos reais e fronteiras; validação estática, recursos, navegação, gabaritos únicos finais fechados e manutenção idempotente. Projeto24 integra identidade/efeito, ACK perdido, retry, autoridade, partição, reconciliação, teto global e contexto de leitura. Limites e evidências em dist_sys/README.md. Sem rede, cluster ou navegador reais. Aceite integrado da fase permanece pendente: restam60 capítulos dos outros três livros e cenário de operação/restore/custos.


## Onda dist_res01–10 — 2026-12-15

Criado o caderno de resiliência com16 slugs canônicos e10 publicados/revisados. Orçamentos e cancelamento versus efeito, retries/jitter, chave e parâmetros com commit atômico, retenção semiaberta, ACK e redelivery, outbox/inbox, ordem de aplicação e conservação da demanda.33 testes locais verdes (22 livro+11infra),10 apps em VM com campos reais, validação estática/recursos/navegação/gabaritos e manutenção idempotente. Evidências, fontes e hipóteses em dist_res/README.md. Sem broker/banco/navegador/cloud reais. Próximos11–16; faltam50 capítulos na fase e cenário integrado. O aceite do núcleo acima é um registro histórico da entrega24/24.


## Aceite de dist_res — 2026-12-15

16/16 capítulos publicados/revisados, aceite do livro concluído. Onda11–16 acrescenta isolamento, sondagem, compensação com retomada, prioridades, domínios de falha e projeto com resposta perdida/retenção/outbox/inbox.46 testes locais verdes (35 livro+11infra),16 apps em VM e estática/manutenção idempotente; evidências e limites em dist_res/README.md. Sem navegador ou serviços reais. Fase5:40/84; próximo dist_cons01–07 após criar livro e MAPEAMENTO dos18 slugs. Restam44 capítulos e o cenário integrado. Os estados anteriores desta seção de entregas são históricos.


## Onda dist_cons01–07 — 2026-12-15

Livro criado com18 slugs locais, sete publicados/revisados: acordo/validade/progresso, suspeita por heartbeat, eleição mínima com voto persistente, interseção, leases, fencing e alcance de FLP.26 testes locais verdes (15 livro+11infra), sete apps em VM, estática/recursos/navegação/gabaritos/índice7/18/manutenção idempotente. Evidências e limites em dist_cons/README.md. Sem execução real de navegador, rede ou cluster. Fase5:47/84; próximos08-paxos-single-decree,09-raft-eleicao,10-raft-log,11-raft-commit,12-raft-recuperacao. Restam37 capítulos e aceites de consenso/integrado; dist_ops26 ainda não criado. As ondas anteriores são registros históricos.

## Aceite de dist_cons — 2026-12-16

18/18 publicados/revisados, nenhum slug apenas planejado.49 testes locais verdes (38 livro+11infra),18 apps em VM, estática/recursos/navegação/gabaritos e manutenção idempotente. Regras de Paxos/Raft, recuperação, autoridade de leitura, duas maiorias, snapshot coerente e limites BFT; projeto18 separa decisão interna, efeito e fencing. [Evidências e limites](dist_cons/README.md). Sem implementação completa dos protocolos, cluster ou navegador real. Fase5:58/84; dist_ops26 e aceite integrado permanecem pendentes. O roteiro de consenso termina18, sem extensão artificial19/20.

## Operação/cloud — abertura01–06 em2026-12-16

Livro criado com mapa/metadados26; seis capítulos publicados/revisados e20 planejados. Fronteiras, configuração/segredos, observabilidade, SLOs/error budget, deploy/rollback e probes.24 testes locais verdes (13 livro+11infra), seis apps clássicos em VM, estática/recursos/navegação/gabaritos e manutenção idempotente. [Evidências e limites](dist_ops/README.md). Sem navegador ou serviços reais. Fase5:64/84; próximo dist_ops07–10; aceites de operação e integrado pendentes. Registros anteriores são históricos.

## Operação/cloud — onda07–10 em2026-12-16

Dist_ops10/26 publicados/revisados; reconciliação, pods/requests, rede de Service e rollout com disponibilidade e dados.36 testes locais verdes (25 livro+11infra), dez apps clássicos em VM, matrizes/saldos e busca independente de estados de rollout. Estática10, recursos/navegação/gabaritos, índice10/26 e manutenção idempotente. [Evidências e limites](dist_ops/README.md). Modelos finitos sem API, tráfego, cluster ou navegador reais. Fase5:68/84; próximos11–17;16 capítulos e aceites de operação/integrado pendentes. Registros anteriores são históricos.


## Operação/cloud — onda11–17 (2026-12-16)

Dist_ops17/26 publicados/revisados: responsabilidade, regiões/zonas, computação, rede, armazenamento, IAM e rotação. Sete labs e gabaritos completos;51 testes locais verdes (40 livro+11infra),17 apps em VM, matrizes/agendas independentes, estática/recursos/navegação/gabaritos e manutenção idempotente. [Evidências e limites](dist_ops/README.md). Fase5:75/84; próximos18–22;9 capítulos e aceites de operação/integrado pendentes. Hub/PWA/quadro atualizados. Sem navegador ou serviços cloud reais; sem commit/push. Registros anteriores são históricos.

## Operação/cloud — onda18–22 (2026-12-16)

Dist_ops22/26 publicados/revisados: autoscaling, serverless/eventos, IaC/estado, drift e custos/quotas. Cinco labs/gabaritos completos;64 testes locais verdes (53 livro+11infra),22 apps clássicos em VM, matrizes/agendas independentes, estática/recursos/navegação/gabaritos e manutenção idempotente. [Evidências e limites](dist_ops/README.md). Fase5:80/84; próximos23–26;4 capítulos e aceites de operação/integrado pendentes. Hub/PWA/quadro atualizados. Sem navegador ou serviços reais; sem commit/push. Registros anteriores são históricos.

## Aceite integrado da Fase5 — 2026-12-16

**Fase5 concluída no escopo aprovado:84/84 publicados/revisados**, com quatro aceites: [dist_sys24](dist_sys/README.md), [dist_res16](dist_res/README.md), [dist_cons18](dist_cons/README.md) e [dist_ops26](dist_ops/README.md#aceite-final--2026-12-16). Nenhum slug obrigatório apenas planejado. O estado de entregas anteriores acima é histórico.

Cenário integrado em [dist_ops26](dist_ops/capitulos/26-design-cloud-minimo/index.html): A/B disputam o último item, A perde confirmação, ocorre falha regional, restaura-se snapshot pós-commit e A repete. Um escritor antigo tenta novo débito. O exercício compõe contratos dos quatro livros, sem executar seus simuladores como um protocolo único:

| Critério | Evidência e limite |
| --- | --- |
| Invariante e história (`dist_sys`) | Reserva serial aceita apenas A; sem coordenação A/B violam estoque. Distingue aceitação, efeito e resposta perdida. |
| Repetição e orçamento (`dist_res`) | Um retry A com mesmo ID; ID+efeito atômicos e identidade restaurada no mesmo corte. Sem uma dessas condições duplica. Retenção suficiente é hipótese; orçamento de tentativas é explicitamente finito. |
| Autoridade (`dist_cons`) | Fencing no recurso recusa escritor antigo; sem ele há débito indevido. Não implementa eleição, protocolo de commit ou emissor real. |
| Operação, acesso e rollout (`dist_ops`) | Fronteiras/dono de dados e auditoria durável; IAM/rota/chave como condição conjunta. Compatibilidade v1 é requisito para rollback; quota≥4 e réplicas prontas são hipóteses. Aplicação exige justificar esses contratos. |
| Observabilidade e SLO | Seis sondas pós-recuperação, objetivo didático100%, orçamento de erro zero. Com2 réplicas falham2; com3 passam6, mesmo quando dados estão incorretos. Não representa janela completa do desastre ou SLO de produção. |
| Restore e DR | Snapshot coerente inclui estoque/pedidos/IDs em R2; sem IDs, repete efeito; sem domínio/acesso, não recupera. Cap23 separa réplica/histórico; cap24 compara ponto e tempo com RPO/RTO. |
| Custo | Tarifas fictícias:5 UM/réplica+8 cópia remota+2 telemetria. Padrão25≤30; orçamento20 falha. Cópia local mais barata perde o evento regional. Componentes omitidos precisam ser estimados no projeto real. |

Validação integrada: **214 testes locais Node/VM verdes (203 dos livros+11infra)**. Comando executado: `node --test _tools/*.test.mjs _shared/*.cjs dist_sys/lib/*.test.cjs dist_sys/capitulos/*/model.test.cjs dist_res/lib/*.test.cjs dist_res/capitulos/*/model.test.cjs dist_cons/lib/*.test.cjs dist_cons/capitulos/*/model.test.cjs dist_ops/lib/*.test.cjs dist_ops/capitulos/*/model.test.cjs`. Inclui84 apps clássicos em VM com campos reais/defaults/opções/fronteiras. Validação estática dos84, metadados/índices completos, navegação, recursos, gabaritos únicos finais fechados, sintaxe e manutenção dos quatro livros idempotente por SHA256.

Limites: verificadores finitos e hipóteses de atomicidade, persistência, autoridade e isolamento; não certificam protocolos ou arquitetura de produção. Efeitos externos sobrevivem ao restore local e exigem consulta/reconciliação antes de repetir. Não há execução real de navegador, banco, rede, cluster ou cloud, contas pagas ou inspeção visual. Próximo passo curricular: planejar Fase6 de segurança com objetivos, dependências, slugs e critérios de aceite antes da autoria; nenhuma fase nova foi iniciada neste fechamento.
