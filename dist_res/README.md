# Resiliência distribuída — playground

Fase 5 curricular. **16/16 capítulos publicados e revisados; aceite do livro concluído.** Orçamentos, cancelamento, retries, jitter, idempotência/retenção, entrega/ACK, outbox/inbox, ordem, backpressure, circuit breaker, bulkheads, sagas, degradação, domínios de falha e projeto resiliente. Fase5 concluída:84/84 capítulos e quatro aceites; dist_ops26/26. [Cenário integrado, evidências e limites](../FASE5.md#aceite-integrado-da-fase5--2026-12-16).

Pré-requisitos: falhas parciais, canais e contratos de consistência de [dist_sys](../dist_sys/README.md); transações/durabilidade de bancos e filas/latência de performance. Habilita isolamento, compensação, coordenação e operação/cloud. [Sumário](index.html) · [Slugs canônicos](capitulos/MAPEAMENTO.md) · [Fase5 e aceite](../FASE5.md).

## Sequência e próxima onda

01–06: orçamento fim a fim → sinal de cancelamento versus efeito → retries limitados → dispersão → identidade/atomicidade → horizonte de retenção.07–10: responsabilidade de ACK → intenção/outbox e efeito/inbox → ordem por chave e paralelismo → fluxo e demanda externa.

11–16: circuito e sondagem → pools e reservas → compensações e pendências → prioridade e contrato reduzido → domínios comuns/capacidade pós-falha → auditoria de uma compra ambígua. Todos os16 slugs do MAPEAMENTO têm páginas e gabaritos completos. Livro seguinte: [dist_cons](../dist_cons/README.md), com18/18 publicados e aceitos, conforme FASE5.md. O aceite integrado da fase também depende de consenso e operação/cloud.

## Onda01–10 — concluída em 2026-12-15

Dez páginas com conceitos e exemplo trabalhado antes da previsão, controles rotulados, tabela de eventos/resultados, comparação, MC com justificativa/refutação, aplicação, checkpoints e gabarito completo único fechado após limites. Layout usa os componentes compartilhados, sem controles avulsos. Fontes primárias da Amazon Builders’ Library, RabbitMQ, catálogo original de Chris Richardson e Reactive Streams vinculadas nos capítulos.

**33 testes locais verdes (22 livro +11 infraestrutura)**: oráculos independentes por slots de tempo, agenda de cancelamento, retries por ticks, tabela de cortes de ACK, publicações/consumo, workers por ticks e filas com identidades de itens. Matrizes de parâmetros, fronteiras inclusivas/semiabertas, repetição tardia, conflitos, isolamento de estado e entradas inválidas. Dez apps como scripts clássicos em VM Node com renderização dos campos pela implementação compartilhada real, defaults e todas as opções/fronteiras numéricas. Validação estática, recursos, navegação bidirecional, sumário10/16, gabaritos finais fechados, sintaxe e manutenção idempotente verificados.

Comando executado pelo agente: `node --test _tools/*.test.mjs _shared/*.cjs dist_res/lib/*.test.cjs dist_res/capitulos/*/model.test.cjs`. Manutenção: `node _tools/maintain-book.mjs dist_res` e `node _tools/refresh-workboard.mjs`. Sem navegador, broker, banco, cluster ou cloud reais, conforme preferência do usuário. Não houve inspeção visual real.

## Hipóteses e limites

- Tempo global didático e custos determinísticos; deadline inclusivo. Interrupção cooperativa antes do commit é assumida, não mecanismo de produção. Cancelar espera não reverte efeito.
- Retries de uma única camada, erros sem efeito antes da recuperação; full jitter usa gerador reproduzível e não certifica qualidade estatística nem redução universal de pico. Frotas e agendas são finitas.
- Idempotência cobre dois envios sequenciais e um efeito local. Atomicidade/persistência de efeito+ID+parâmetros+resultado são hipóteses. Falha no modo split expõe a janela. Concorrência, autenticação, unicidade de negócio e efeitos externos exigem protocolo adicional.
- TTL vale em[0,TTL), sem renovação; após expiração o exemplo aceita o ID como novo e pode duplicar. Retenção sem expiração não implica custo zero. Restore não é executado.
- Broker durável ideal; uma reentrega após reinício sem nova falha. ACK do consumidor é separado de publisher confirm. Não há garantia de exactly-once universal.
- Outbox exige commit conjunto de negócio/intenção e relay retomado para progresso; pode republicar. Inbox exige commit conjunto de marcador/efeito no consumidor. Efeito externo não entra automaticamente na transação local.
- Ordenação usa quatro eventos/duas partições sem falha; retirada FIFO e aplicação serial são hipóteses distintas. Não simula uma implementação de Kafka/RabbitMQ.
- Backpressure conta intenções externas e admite antes de servir em cada tick, sem nova admissão no mesmo tick. O serviço não ganha capacidade; buffer externo pode crescer. Não executa protocolo real de sinalização.

APIs puras e domínios em [lib/README.md](lib/README.md). Modelos finitos e casos compatíveis não certificam um serviço de produção.

## Aceite do livro — concluído em 2026-12-15

16/16 publicados e revisados, sem slug obrigatório apenas planejado. A onda11–16 tem conceitos e exemplo antes da previsão, controles compartilhados, tabelas de evidência, comparação, MC com refutação de cada distrator, aplicação, checkpoints e gabarito único final fechado. O capítulo16 pede invariante, contratos de identidade/prazo/retenção, evidência de efeito, retomada e revisão de recursos/compensação/domínios. Seu lab reutiliza a biblioteca de outbox; os outros mecanismos são examinados nos respectivos capítulos, sem fingir um pipeline que execute todos juntos.

**46 testes locais verdes (35 do livro +11 de infraestrutura)**. Os16 apps carregam como scripts clássicos em VM sem require, verificando campos reais, opções e fronteiras. As sete verificações de isolamento/projeto usam agendas de tentativas, contabilidade de classes, tabelas de estados e ledger independente de IDs; cobrem limites temporais, todas as combinações de falha/retomada, demanda e capacidade, entradas inválidas e estado novo por avaliação. Permanecem as referências independentes da onda01–10. Estática dos16 capítulos, recursos, navegação bidirecional, índice16/16, gabaritos completos únicos/finais/fechados, sintaxe e manutenção idempotente por SHA256 verdes.

Comando de teste e manutenção: os mesmos da onda01–10 acima, agora abrangendo os16 capítulos e as três bibliotecas. Sem testes reais de navegador ou serviços externos; não houve inspeção visual. Fontes primárias adicionais: Microsoft Architecture Center e Google SRE, vinculadas nos capítulos. O aceite é curricular e dos modelos locais, não uma certificação de produção.

Limites adicionais: breaker serial de falhas consecutivas e sondagem única por tick; pools sem empréstimo/fila e sem cancelamento automático; saga com falha antes do efeito, journal assumido e retomada perfeita do estorno; degradação por orçamento determinístico sem garantia de SLO; zonas/capacidades ideais sem estimativa de probabilidades. O projeto assume pedido+outbox atômicos e varia separadamente o registro da idempotência; prazo limita envio, não retorno. Expiração de ID pode criar novo pedido; inbox não une identidades de negócio distintas. Relay sem retomada deixa intenção pendente mesmo quando publicação inicial chegou. Pagamento externo, concorrência, crashes adicionais e restore exigem protocolo extra.

**Próximo passo:** criar dist_ops e publicar01–06. O livro de consenso tem18/18 publicados e aceitos; restam26 capítulos de operação/cloud na Fase5, mais o aceite integrado. O fechamento de resiliência não encerra a fase.
