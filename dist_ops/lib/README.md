# Modelos puros — operação distribuída e cloud

`operations.js` expõe `DistributedOperations` no browser e API Node guardada por `module.exports`. Sem dependências, rede ou persistência; cada chamada cria seu próprio estado.

| Função | Parâmetros e defaults | Contrato / unidade |
| --- | --- | --- |
| boundaries | split=true, shared=false, async=false, down=true | Grafo checkout→estoque/auditoria. Interrupção só do canal remoto da auditoria; intenção local atômica assumida. |
| secrets | source=reference/image; principal=checkout/report; scope=narrow/wide; valid=true; logging=false | Default reference/checkout/narrow. Resolver, cópia carregada, validade no banco e superfícies de exposição; nenhum valor secreto. |
| telemetry | propagate=true, keep=true, label=route/request | Quatro pedidos fixos em ms. Reter trace R2 não muda contagem completa. Cardinalidade da amostra. |
| slo | window=all/recent; target=9900/9950/9990; metric=combined/status; limit=200/500 | Defaults all/9900/combined/200. Strings de select; pontos-base, ms e eventos. Bom=sem erro e latência≤limite na métrica combinada. Inteiros para comparar saldo. |
| rollout | schema=expand/contract; writer=dual/new; action=mixed/new/rollback | Defaults expand/dual/rollback. Estado Ana, tentativa Bia atômica, leituras de versões. Falha de escrita não altera dados. |
| probes | startup=true, coupled=false, deadlock=false | Ticks0–14; início com idade4, startup6 falhas, liveness3. Banco indisponível5–8, travamento persistente desde10 opcional. |

Todos retornam `rows` para o componente e estado estruturado para análise/testes. Booleanos são estritos, selects só aceitam strings das opções. Sem mutação das entradas ou compartilhamento de resultados entre chamadas. Linhas do rollout variam com os leitores selecionados; todas possuem quatro colunas.

Limites: verificador arquitetural; credencial/validade como oráculos; registros sintéticos; janelas históricas fixas; uma transação com backfill prévio; automato ideal de probes. Não implementar produtos, IAM, banco, Kubernetes ou telemetria reais. Detalhes e fontes em cada capítulo. Testes confrontam matrizes e conjuntos independentes, não só o resultado do adaptador.

## Orquestração e Kubernetes

`orchestration.js`: global browser `DistributedOrchestration` e export Node guardado. API pura sem dependências/rede; novos resultados a cada chamada. Adaptadores07–10 mantêm o domínio separado da montagem do componente.

| Função | Parâmetros/defaults | Contrato / unidade |
| --- | --- | --- |
| reconcile | desired=3 (1–4), quota=3 (1–4), controller=true, reachable=true | A/B iniciais; B excluída; quatro passagens com até uma criação, quota de admissão e nova identidade/cache vazio. Sem observação, aguarda. |
| placement | replicas=3 (1–5), cpu=400/700, memory=384/640, sidecar=true, pin=false | Selects strings, defaults400/384. Auxiliar regular100m/128 MiB. Nós A/B com1000m/1024 MiB livres, first-fit; pin só A. Não representa requests de init/overhead/pod-level. |
| service | dns=true, selector=estoque/estque, target=8080/9090, ready=true, allow=true | Selects strings, defaults estoque/8080. P1 pronto opcional, P2 não pronto; ambos escutam8080. Primeiro bloqueio lógico; configuração continua visível mesmo se DNS falhar. |
| rolling | strategy=surge/replace/parallel, capacity=3/4/5, healthy=true, compatible=true | Defaults surge/4; selects strings. Políticas (surge,indisponíveis)=(1,0),(0,1),(1,1). Três v1 iniciais, no máximo20 passagens, criação/exclusão instantâneas, readiness na passagem seguinte. |

`rows` tem quatro colunas. Estados estruturados permitem conferir saldos/identidades, seleção/endpoints e cada passagem de rollout. Inteiros aceitam números ou representação decimal inteira não vazia; selects/booleanos são estritos. Término de rollout é separado do contrato de dados e não executa retorno automático.

Testes independentes: capacidade por nó via pisos por recurso, conjuntos de backends e caminho por condições, busca de estados com ações criar/remover/ficar pronto sem a preferência serial do modelo. Matrizes finitas não certificam Kubernetes real, convergência geral ou capacidade de negócio. Consulte limites/fontes nos capítulos07–10.

## Cloud e acesso

`cloud.js`: global `DistributedCloud`, export Node guardado; puro, sem dependências/rede. Todas as funções retornam estado e `rows` com quatro colunas. Selects/booleanos estritos; inteiros numéricos ou strings decimais inteiras dentro dos limites.

| API | Entradas/defaults | Contrato |
| --- | --- | --- |
| responsibility | mode=paas (iaas/paas/saas), patch=false, access=true | Matriz fictícia de donos; lacuna de SO independente de concessão excessiva. |
| domains | layout=zones (single/zones/regions), failure=zone (none/zone/region), data=regional (zonal/regional/replicated) | Três instâncias; falha R1/A ou R1; serviço exige ≥2 unidades e cópia atual acessível. |
| compute | mode=platform (vm/platform), desired=4, quota=4, capacity=3 (inteiros1–6), kernel=false | Plataforma fictícia não suporta módulo próprio; se compatível admite mínimo dos três números. |
| network | path=nat (public/nat/endpoint), direction=outbound (outbound/inbound), route=true, address=false, policy=true | IPv4 lógico; NAT só iniciação de saída, endpoint só objetos; prioridade rota/iniciação/endereço/política. |
| storage | kind=object (object/block/file), need=objects (objects/database/shared), backup=false, deletion=true | Interfaces estreitas sem adaptadores; backup isolado v1 antes de v2/exclusão opcional. |
| iam | principal=checkout (checkout/report), action=read (read/write), resource=orders (orders/payroll), wide=false, deny=false, valid=true | Concessão estreita checkout:read:orders; ampla todos; Deny payroll prevalece; validade independente. |
| rotation | publish=2 (1–4), refresh=3 (1–5), revoke=4 (1–5), overlap=true | Ticks0–5; preparar v2 em1; empate preparar→publicar→reler→revogar→conectar; releitura única. |

Testes de domínio confrontam inventários/conjuntos e intervalos independentes; apps carregados como scripts clássicos em VM sem require. Sem API real de provedor, SLA, tarifa real, replicação, disponibilidade observada ou sessão persistente. Limites/fontes completos nos capítulos11–17. Não ampliar as regras deste contrato para todas as ofertas cloud.

## Elasticidade, eventos e gestão declarativa

`elasticity.js`: global `DistributedElasticity` e export Node guardado. Funções puras com estado novo por avaliação e `rows` de quatro colunas. Sem provider, cobrança ou infraestrutura reais.

| API | Entradas/defaults | Contrato |
| --- | --- | --- |
| autoscale | metric=offered (offered/served), lag=0 (0–2), boot=1 (1–2), max=4 (2–6), backend=12 (strings4/12) | Carga2,2,8,8,8,2,2,2; duas réplicas iniciais,2 pedidos/réplica/tick. Amostra t−1−lag; alvo limitado2..max; desconta pendentes. Só expansão, excesso recusado sem fila. |
| events | concurrency=1 (1–2), budget=600 (strings450/490/600), warm=false, acklost=true, dedup=true | E1/E2, até uma repetição só de E1; slots frios+400ms, efeito80ms, resposta100ms após início do handler. Orçamento do chamador inclui init. Registro+efeito atômicos assumidos. |
| plan | bound=true, replace=false, fail=false | Objetos antigos existem; estado sem vínculos tenta criar novos. Substituição ordenada: criar banco, atualizar API, remover antigo. Falha na API preserva ações anteriores, sem migração/rollback automático. |
| drift | change=manual (none/manual/deleted), refresh=true, mode=restore (restore/adopt/refresh-only) | Configuração e memória iniciais2; remoto2/4/null. Observação não edita intenção; adotar exige remoto observado existente. Uma decisão, sem controle contínuo. |
| costs | replicas=3 (1–6), hours=10 (1–24), storage=20 (0–100), egress=10 (0–100), quota=4 (1–6), budget=30 (1–100) | Centavos fictícios50/instância-h,2/GiB-período,10/GiB-saída; total do pedido, alerta orçamentário sem bloqueio e quota independente. |

Inteiros aceitam números ou strings decimais inteiras nos limites; selects/flags estritos. Testes cobrem matrizes, contabilidade por tick, tabelas de efeito/prazo, dependências e estados parciais, três fontes de informação do drift e aritmética/unidades. Não é implementação de HPA/Lambda/Terraform, não executa import/lock/refresh real ou bloqueio de gastos. Reutilização de ambiente, capacidade e atomicidade são hipóteses didáticas explícitas. Sem teste real de navegador/cloud.

## Recuperação e projeto integrado

`recovery.js`: global `DistributedRecovery`, export Node guardado; puro, sem dependências. Adaptadores23–26 e `rows` de quatro colunas. Booleanos/selects estritos; inteiros aceitam números ou strings decimais nos intervalos.

| API | Entradas/defaults | Contrato |
| --- | --- | --- |
| backup | isolated/key/valid=true, point=before (before/after), logs=false | O1@1, snapshot@2, O2@3, exclusão propagada@4, snapshot vazio@5. Log independente até3; restauração útil exige ponto anterior, sobrevivência, acesso e integridade. |
| disaster | strategy=warm (backup/pilot/warm), scope=remote (local/remote), failure=region (zone/region), access=true, rpo=2 (0–10), rto=10 (1–30) | Minutos fictícios: detectar2+preparar12/6/2+rota1+validar2; perda5/2/1; custo2/5/9 UM. Destino local R1/B não sobrevive à região R1. |
| incident | cause=deploy (deploy/capacity/iam), action=rollback (rollback/scale/grant/restart), evidence/compatible/verify=true | Quatro ticks; evidência autoriza ação; rollback só mitiga regressão compatível, scale saturação, grant falta de read:orders. Mitigado e validado separados. |
| design | coordinated/dedup/restoreids/fenced/remote/access/compatible=true, replicas=3 (1–4), budget=30 (1–100) | A/B disputam último item; ACK A perdido; snapshot pós-commit; restore/retry e token antigo. Seis sondas pós-recuperação,2/réplica; custo em centavos500/réplica+800 remoto ou200 local+200 telemetria. |

Seis testes de domínio: histórico independente de pedidos, soma de etapas e matrizes de objetivos, tabela de decisão de incidentes, ledger independente em128 combinações×4 capacidades×5 orçamentos, contraexemplos e validação/isolamento. Quatro apps clássicos em VM completam a validação. Contratos de armazenamento, IAM, consistência e fencing são hipóteses; o projeto não chama nem implementa protocolos dos outros livros. Restore não reverte efeitos externos; sondas não verificam invariantes nem medem todo o desastre. Não há produto, tarifa ou recuperação real.
