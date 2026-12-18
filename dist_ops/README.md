# Operação distribuída e cloud

**Fase5 curricular · 26/26 publicados e revisados; aceite do livro concluído em 2026-12-16.** Última onda23–26: backup/restore, disaster recovery, incidentes/runbooks e projeto cloud. Fase5 concluída no escopo aprovado:84/84 capítulos e quatro aceites, com cenário integrado no26. [Evidências do fechamento](#aceite-final--2026-12-16).

[Livro estático](index.html) · [Mapa canônico](capitulos/MAPEAMENTO.md) · [Roteiro da fase](../FASE5.md) · [Quadro de trabalho](../WORKBOARD.md)

## Objetivo e dependências

Operar um serviço implica escolher fronteiras e contratos, publicar mudanças reversíveis, observar impacto e recuperar dados dentro de limites de tempo e custo. Este livro liga essas decisões a contêineres, orquestração e cloud sem exigir contas, credenciais ou recursos pagos.

Pré-requisitos: VMs, contêineres e persistência de `os_kern`; transporte/DNS de `comp_net`; transações e recuperação de `db_sys`; latência, filas e população de medição de `perf_eng`; falhas parciais de `dist_sys` e contratos de repetição/efeito de `dist_res`. Consenso de `dist_cons` sustenta a discussão de autoridade e continuidade. Identidade, política e segredo são apresentados no02, antes de deploy e estudos de IAM/rotação16–17. Conceitos de pods/controllers só serão exigidos após a introdução07–08.

## Sequência e objetivos

| NN | Slug | Tema | Objetivo observável | Estado |
| --- | --- | --- | --- | --- |
| 01 | `01-fronteiras-servicos` | Fronteiras de serviços | Justificar separação por dados e acoplamento. | Publicado/revisado |
| 02 | `02-configuracao-segredos` | Configuração e segredos | Separar configuração e identidade. | Publicado/revisado |
| 03 | `03-observabilidade` | Observabilidade | Correlacionar evidências sem confundir sinais. | Publicado/revisado |
| 04 | `04-slos-error-budget` | SLOs e error budget | Definir população, janela e objetivo. | Publicado/revisado |
| 05 | `05-deploy-rollback` | Deploy e rollback | Planejar versões e reversibilidade de esquema. | Publicado/revisado |
| 06 | `06-health-checks` | Health checks | Separar startup, readiness e liveness. | Publicado/revisado |
| 07 | `07-orquestracao` | Orquestração | Reconciliar estado desejado e observado. | Publicado/revisado |
| 08 | `08-kubernetes-pods` | Kubernetes: pods | Relacionar workloads e capacidade. | Publicado/revisado |
| 09 | `09-kubernetes-rede` | Kubernetes: rede | Rastrear descoberta e tráfego. | Publicado/revisado |
| 10 | `10-kubernetes-rollouts` | Kubernetes: rollouts | Explicitar disponibilidade e dados durante atualização. | Publicado/revisado |
| 11 | `11-cloud-responsabilidades` | Cloud: responsabilidades | Comparar IaaS, PaaS e SaaS. | Publicado/revisado |
| 12 | `12-regioes-zonas` | Regiões e zonas | Explicitar domínios de falha. | Publicado/revisado |
| 13 | `13-computacao-gerenciada` | Computação gerenciada | Comparar controle, manutenção e quotas. | Publicado/revisado |
| 14 | `14-redes-cloud` | Redes cloud | Rastrear rotas e acesso público ou privado. | Publicado/revisado |
| 15 | `15-armazenamento-cloud` | Armazenamento cloud | Distinguir objetos, blocos e arquivos. | Publicado/revisado |
| 16 | `16-iam-workloads` | IAM de workloads | Avaliar políticas com menor privilégio. | Publicado/revisado |
| 17 | `17-segredos-rotacao` | Segredos e rotação | Preservar acesso durante troca de credenciais. | Publicado/revisado |
| 18 | `18-autoscaling` | Autoscaling | Relacionar atraso, métricas e dependências. | Publicado/revisado |
| 19 | `19-serverless-eventos` | Serverless e eventos | Rastrear cold start, repetição e limites. | Publicado/revisado |
| 20 | `20-iac-estado` | IaC e estado | Comparar plano e dependências. | Publicado/revisado |
| 21 | `21-drift-reconciliacao` | Drift e reconciliação | Detectar diferença entre desejado e observado. | Publicado/revisado |
| 22 | `22-custos-quotas` | Custos e quotas | Estimar uso com tarifas fictícias. | Publicado/revisado |
| 23 | `23-backup-restore` | Backup e restore | Validar recuperação além de replicação. | Publicado/revisado |
| 24 | `24-disaster-recovery` | Disaster recovery | Relacionar RPO, RTO e falhas de domínio. | Publicado/revisado |
| 25 | `25-incidentes-runbooks` | Incidentes e runbooks | Diagnosticar e recuperar por evidências. | Publicado/revisado |
| 26 | `26-design-cloud-minimo` | Design cloud mínimo | Integrar acesso, capacidade, custo e recuperação. | Publicado/revisado |

Ondas:01–06 fronteiras/acesso/observabilidade/publicação;07–10 reconciliação e Kubernetes;11–17 modelos cloud, falhas, computação, rede, dados e acesso;18–22 elasticidade, eventos, IaC e custos;23–26 recuperação e projeto. A publicação acompanha essa sequência e não transforma capítulos planejados em links ativos.

## Abertura01–06 — revisão e evidências

Cada página apresenta conceitos e exemplo antes da previsão, laboratório com campos rotulados e tabela, comparação, múltipla escolha com refutação, aplicação, checkpoints e gabarito único fechado ao final, após limites. Experimentos:

- 01: dependências de checkout/estoque/auditoria, donos de dados e intenção durável; monólito modular versus rede.
- 02: permissão de obter referência, cópia na imagem, validade no banco e exposição por diagnóstico são decisões separadas.
- 03: contador completo de borda, correlação por contexto, retenção de um trace e cardinalidade de uma agenda fixa.
- 04: união de erros/lentidão, população e janela explícitas, orçamento em pontos-base e burn rate.
- 05: uma escrita transacional, esquema expandido/contraído e leitores v1/v2; diferenciar recusa, ausência de campo e dado obsoleto.
- 06: agenda de probes, proteção de inicialização, retirada de tráfego e limiar consecutivo de reinício.

Validação local em2026-12-16: `node --test _tools/*.test.mjs _shared/*.cjs dist_ops/lib/*.test.cjs dist_ops/capitulos/*/model.test.cjs` — **24 verdes:13 do livro+11 de infraestrutura**. Sete testes de domínio percorrem combinações completas de controles, conjuntos independentes de pedidos e tabelas de leitura/reinício; seis apps carregados como scripts clássicos em VM Node com campos do componente real, defaults/opções e comparação com modelo Node. Validação estática dos seis, recursos/navegação, metadados26, índice6/26 e20 itens planejados, gabaritos finais únicos fechados, sintaxe e manutenção idempotente verificadas. Sem navegador, banco, orquestrador ou cloud reais.

## Limites dos modelos

Os laboratórios são verificadores finitos, não um ambiente de produção. Intenção durável, transação local, IAM e validade são hipóteses fornecidas. Não há SDK de telemetria, coleta real, banco, backfill, tráfego ou kubelet. Probes usam ticks instantâneos e retirada ideal de tráfego; agendamento real e conexões em curso não são simulados. Tarifas são fictícias. Fontes primárias estão vinculadas nos capítulos; os números e agendas são próprios.

Aceite final registrado abaixo, integrando fronteiras, IAM, domínios de falha, capacidade, armazenamento, rollout/rollback, SLO, restauração e custo. As seções de ondas anteriores são registros históricos. Segurança aprofundada segue em `sec_eng`, Fase6.

## Onda07–10 — revisão em2026-12-16

Quatro capítulos com contexto/exemplo antes da previsão, componentes compartilhados, comparação, MC/refutações, aplicação/checkpoints e gabarito completo único fechado depois dos limites:

- 07: intenção, observação e quatro passagens de reconciliação; acesso à API, quota e nova identidade/cache vazio.
- 08: pods e contêineres regulares, requests CPU/memória por nó, colocação first-fit e restrição de elegibilidade; agendado não implica pronto.
- 09: DNS → ClusterIP/port → selector/readiness → caminho permitido → listener; configuração separada do primeiro bloqueio observado.
- 10: agenda de troca com três réplicas, espaço extra e mínimo disponível; falta de progresso, prontidão e compatibilidade de dados independentes.

Validação: `node --test _tools/*.test.mjs _shared/*.cjs dist_ops/lib/*.test.cjs dist_ops/capitulos/*/model.test.cjs` — **36 verdes:25 do livro+11 de infraestrutura**. Oito novos testes de domínio com matrizes completas, saldos por recurso/nó e busca independente de todos os estados de rollout para verificar possibilidade de término, além de invariantes por passagem. Dez apps clássicos em VM com campos reais/opções/fronteiras; estática dos dez, recursos/navegação06→07→10, metadados26, índice10/26 com16 planejados desativados, gabaritos/sintaxe e manutenção idempotente SHA256. Sem navegador, tráfego, API ou cluster reais.

Limites adicionais: controlador de contagem com criação/exclusão instantâneas; scheduler didático sem filtros reais/volumes/init/overhead; rota lógica sem DNS/CNI/proxy reais e política efetiva assumida; rollout serial sem término demorado, minReadySeconds ou relógio de progresso. Disponibilidade igual a readiness é hipótese do modelo. O teto de pods não é limite absoluto de recursos reais com pods em término. A condição de falta de progresso não executa rollback automático. Livro ainda sem aceite final; capítulos11–26 e aceite integrado permanecem pendentes.

## Onda11–17 — revisão em2026-12-16

Sete capítulos publicados/revisados com conceitos e exemplo antes da previsão, comparação controlada, MC com refutação de cada distrator, aplicação, checkpoints de explicação/transferência e gabarito completo único fechado depois dos limites. Laboratórios:

- 11: fronteira IaaS/PaaS/SaaS, dono por camada e independência entre patch de SO e concessão de acesso.
- 12: colocação zonal/regional, sobreviventes, duas unidades exigidas e cópia de dados acessível; geografia não elimina falhas administrativas.
- 13: compatibilidade do contrato, manutenção, quota e capacidade independentes; admissão não certifica SLO.
- 14: caminho lógico IPv4 direto/NAT/endpoint, iniciador, rota/endereço/política e primeiro bloqueio; endpoint só para objetos, IAM/TLS separados.
- 15: interfaces de objetos/blocos/arquivos e histórico v1→backup opcional→v2→exclusão; recuperação de v1 não preserva v2.
- 16: identidade/ação/recurso, concessão estreita/ampla, negação implícita/explícita e credencial temporária; subconjunto de IAM, não avaliador do produto.
- 17: preparar destino, publicar referência, reler cache e revogar v1 em seis ticks; sobreposição/empates explícitos e novas conexões separadas de sessões existentes.

Validação: `node --test _tools/*.test.mjs _shared/*.cjs dist_ops/lib/*.test.cjs dist_ops/capitulos/*/model.test.cjs` — **51 verdes:40 do livro+11 de infraestrutura**. Oito novos testes de domínio percorrem matrizes, contagem independente por localização, admissão por enumeração, tabela de requisitos de rede, histórico retido, conjuntos de concessão e todas as agendas de rotação contra intervalos de validade/cache. Dezessete apps clássicos em VM com campos reais/opções/fronteiras. Estática dos17, navegação10→11→17, recursos, índice17/26 com9 planejados desativados, gabaritos únicos finais fechados, sintaxe e manutenção idempotente SHA256 verificados.

Limites: contratos e valores fictícios; dados já atuais/roteáveis, capacidade e validade fornecidas, políticas simplificadas, uma releitura e uma conexão nova por tick. Não há promessa de SLA, auditoria de segurança, execução de IAM/NAT/storage/gerenciador ou certificação de produto. Fontes primárias Microsoft/AWS vinculadas nos capítulos. Sem navegador, contas, rede, banco ou serviços cloud reais e sem inspeção visual. Livro17/26;18–26 e aceites de operação/integrado permanecem pendentes. Próximos18–22; Fase5:75/84.

## Onda18–22 — revisão em2026-12-16

Cinco capítulos com contexto/exemplo antes da previsão, laboratórios por componentes, comparação controlada, MC com refutação, aplicação, checkpoints e gabarito completo único final fechado:

- 18: carga oferecida/atendida, atraso de métrica e prontidão, pendentes descontadas, expansão limitada e gargalo do backend. Sem redução nesta janela ou fila para pedidos recusados.
- 19: slots, preparação/reuso assumido, orçamento do chamador, efeito antes da resposta, repetição de E1 e registro atômico de identidade+efeito; E2 não possui retry nesta agenda.
- 20: vínculos de estado, dependências, substituição com coexistência e aplicação parcial. Banco novo não recebe dados automaticamente; antigos sem vínculo podem continuar existentes.
- 21: configuração, estado lembrado e remoto distintos; observar, restaurar ou adotar. Ausência do objeto é diferente de zero réplicas e plano sem observação pode ocultar drift.
- 22: unidades e período de tarifas fictícias, soma em centavos, alerta de orçamento, quota e capacidade separados; previsão do pedido não é fatura.

Validação: `node --test _tools/*.test.mjs _shared/*.cjs dist_ops/lib/*.test.cjs dist_ops/capitulos/*/model.test.cjs` — **64 verdes:53 do livro+11 de infraestrutura**. Oito novos testes de domínio com matrizes completas, referência de escala por contagem de instantes de criação, tabela independente de efeitos/prazos e IDs, ordem/retomada parcial, três estados de drift e unidades/aritmética/limites de custo.22 apps clássicos em VM usando campos reais, defaults/opções/fronteiras. Estática dos22, recursos/navegação17→18→22, metadados26/índice22/26 e4 planejados desativados, gabaritos únicos finais fechados, sintaxe e manutenção idempotente SHA256 verificados.

Limites: modelos próprios, sem HPA, runtime serverless, provider/estado real, fatura ou bloqueio de gastos. Escala só expande nesta janela; orçamento de invocação é do chamador, não parâmetro de produto; duas invocações iniciais e até uma repetição de E1; coexistência de bancos não migra dados; leitura de drift fornecida; preços/período inventados. Fontes oficiais Kubernetes/AWS/HashiCorp vinculadas nos capítulos. Sem navegador/cluster/cloud reais ou inspeção visual. Livro22/26, Fase5:80/84;23–26 e aceites de operação/integrado pendentes.

## Aceite final — 2026-12-16

**26/26 capítulos publicados e revisados; nenhum slug só planejado.** Onda23–26 acrescenta recuperação de histórico além de replicação, ponto consistente e dependência de chaves, metas RPO/RTO e domínios, resposta coordenada a incidentes e projeto integrado de reserva. Contexto/exemplo precedem previsão; labs manipuláveis, comparações, MC/refutações, aplicações/checkpoints e gabaritos completos únicos fechados após limites.

Validação do livro/infra: **74 testes locais verdes (63 do livro+11infra)**, incluindo26 apps clássicos em VM sem require e campos do componente real, defaults, opções e fronteiras. Os seis novos testes de domínio verificam todas as combinações de cópia/acesso/ponto, metas de recuperação contra soma independente das etapas, decisões de mitigação e um ledger independente em2.560 configurações do projeto. Gabaritos, navegação22→23→26, recursos, metadados26, índice26/26 sem itens planejados, sintaxe e manutenção idempotente por SHA256 verificados. [Aceite integrado da fase](../FASE5.md#aceite-integrado-da-fase5--2026-12-16):214 testes locais verdes nos quatro livros e infraestrutura, estática dos84 capítulos.

O projeto26 assume fronteiras checkout/estoque/auditoria, reserva serial, ID+efeito atômicos, cópia consistente em R2 e fencing no recurso. Varia separadamente perda de IDs no restore, acesso, compatibilidade de rollback, capacidade e orçamento. Aplicação e gabarito exigem justificar IAM estreito, dependências, rollout/rollback, janela SLI, RPO/RTO e componentes de custo omitidos. Sondas saudáveis não implicam estoque correto; restauração local não reverte cobrança externa. O24 trata tempo e ponto recuperáveis; o26 não calcula duração regional e suas seis sondas cobrem apenas a janela posterior à recuperação.

Não há implementação completa de consenso, transação distribuída, backup, IAM, Kubernetes ou produto cloud. Consistência do corte, autoridade e capacidade são contratos fornecidos. Tarifas e agendas próprias, sem garantia de SLA. Sem testes reais de navegador, rede, cluster, banco ou cloud, sem contas/recursos pagos e sem inspeção visual. Segurança aprofundada permanece na Fase6; primeiro definir roteiro e critérios antes de criar capítulos.
