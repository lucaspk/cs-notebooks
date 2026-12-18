# Sistemas distribuídos — playground

Fase 5 curricular. **24/24 publicados e revisados no escopo aprovado.** Núcleo concluído: falhas/tempo, consistência, replicação, conflitos, distribuição, CAP, sessões, transações e invariantes. Aceite do livro concluído; Fase5 concluída:84/84 capítulos e quatro aceites; dist_ops26/26. [Cenário integrado, evidências e limites](../FASE5.md#aceite-integrado-da-fase5--2026-12-16).

Pré-requisitos: redes, concorrência e bancos; performance reforça deadlines e filas. Habilita resiliência, consenso e operação/cloud. [Sumário](index.html) · [Slugs e sequência](capitulos/MAPEAMENTO.md) · [Roteiro completo, ondas e aceite](../FASE5.md).

## Ordem didática e prática

01–06 falhas/tempo → 07–10 contratos → 11–16 replicação/conflitos → 17–20 distribuição/partições → 21–24 sessões/transações/projeto. Cada objetivo está no sumário e FASE5. Mix: pré-teste, exemplo, previsão, lab, comparação, MC com justificativa dupla, aplicação e checkpoints.

Próximo livro sugerido: resiliência (dist_res), começando por orçamento, cancelamento e repetição; roteiro em FASE5.md. O capítulo 01 diferencia perda do pedido, crash antes do efeito, perda da resposta e resposta atrasada; exibe o estado real separadamente da observação disponível ao cliente. Timeout inclusivo: resposta no deadline ainda é recebida. Aumentar o prazo não produz informação quando a resposta nunca chega.

## Aceite e limites

**Aceite concluído em 2026-12-14:** 24 páginas curadas e modelos testados, com projeto integrado em24. Validação estática, navegação, recursos, gabaritos finais fechados e manutenção idempotente aprovados.78 testes locais verdes (67 livro+11infra), incluindo24 apps clássicos em VM com campos reais. Sem inspeção visual em navegador nem cluster/rede reais, conforme escopo aprovado. O modelo 01 tem uma tentativa, efeito atômico durável e canal de resposta com perda ou atraso; não executa RPC, retry, recuperação, consenso ou banco real. O relógio é uma agenda global didática, não relógio compartilhado disponível aos participantes.

Manutenção pelo agente: `node _tools/maintain-book.mjs dist_sys` e `node _tools/refresh-workboard.mjs`. Lógica exclusiva fica no capítulo; timing.js, logical.js, consistency.js, replication.js, convergence.js, placement.js e coordination.js concentram modelos reutilizados.

## Onda 02–06 — concluída em 2026-12-14

Cinco páginas com termos/exemplos anteriores às previsões, laboratórios, comparação, MC/refutações, aplicação, checkpoints e gabaritos completos finais fechados. Sincronia: limites e GST versus agenda; canais: ordem, perda e repetição; relógios físicos: intervalos e hipóteses inválidas; Lamport/vetores: grafo e comparação causal.

Validação local:29 testes verdes (18 livro +11 infraestrutura), incluindo referência de canal por ticks, limites temporais, intervalos válidos e fechamento transitivo independente para todos os144 pares/configurações do grafo. Seis apps como scripts clássicos em VM com campos reais. Validação estática dos seis, recursos/navegação e manutenção idempotente. Sem navegador/rede reais.

Limites adicionais: modelo temporal finito sem detector perfeito; FIFO didático não retransmite e deduplicação ilustrativa não é durável; offsets constantes, sem sincronização dinâmica; grafo lógico fixo de dois processos e seis eventos, sem reinício. Lamport menor não prova causa; concorrência causal não implica simultaneidade física. Nenhum desses modelos prova correção de um serviço real.

## Onda 07–12 — concluída em 2026-12-14

Históricos/linearizabilidade, consistência sequencial, causal e eventual; replicação com líder e políticas síncronas/assíncronas. Seis páginas com exemplo anterior à previsão, labs, comparação, MC/refutações, aplicação, checkpoints e gabaritos finais completos. Fontes primárias vinculadas no aprofundamento dos capítulos.

Validação do livro/infra: **46 testes locais verdes (35 livro+11infra)**. Busca comparada a permutações independentes em108 históricos/contratos; prefixos causais verificados para todos os atrasos e cortes do modelo; convergência com resolução/partição; aplicação de log por ticks e conservação de prefixos em falhas. Doze apps carregados como scripts clássicos em VM, campos reais e opções/fronteiras. Estática dos12, recursos/navegação/gabaritos finais fechados, sintaxe e manutenção idempotente verificadas. Sem navegador, banco ou rede reais.

Limites: verificador com até8 operações completas sobre registradores x/y, sem operações pendentes; causalidade de duas criações imutáveis, sem sobrescrita ou sessão móvel; convergência em duas escritas com rank fictício e uma troca; replicação sem eleição, split-brain, fencing ou perda conjunta de cópias. ACK remoto exige sobrevivência da cópia durável assumida, e persistência não implica aplicação imediata. Modelos finitos não certificam implementação real.

## Onda 13–16 — concluída em 2026-12-14

Quóruns de leitura/escrita, versões/conflitos, anti-entropia e CRDTs. Quatro páginas com exemplos anteriores às previsões, labs por componentes, comparação, MC/refutações, aplicação, checkpoints e gabaritos completos finais fechados. Referências primárias de Dynamo e CRDTs nos aprofundamentos.

**58 testes locais verdes (47 livro+11infra)**: quóruns completos e traço parcial que permite regressão sem protocolo adicional; fronteira causal antes do desempate físico; reparo comparado a distâncias no grafo, orçamento e duplicação; merge de G-Counter associativo/comutativo/idempotente, contagem por eventos únicos e violação de teto global. Dezesseis apps em VM como scripts clássicos, campos reais/opções/fronteiras; estática dos16, recursos, navegação bidirecional, gabaritos finais e manutenção idempotente verificadas. Sem rede/banco/navegador reais.

Limites novos: cinco nós fixos, sem sloppy quorum ou protocolo atômico completo; duas edições de adição com contexto íntegro; cinco registros imutáveis sem exclusão/tombstone, sem árvore de Merkle; contador somente de incremento, IDs fixos e estado preservado. União não resolve remoções, rank físico não prova causalidade, convergência não impõe teto de negócio. Restam17–24 e o aceite final do livro/fase.

## Onda 17–20 — concluída em 2026-12-14

Particionamento de dados, hash consistente, migração e CAP. Quatro páginas curadas com contexto/exemplo antes da previsão, labs por componentes, comparação, MC com refutações, aplicação, checkpoints e gabaritos completos finais fechados. Fontes primárias nos aprofundamentos.

**68 testes locais verdes (57 livro +11 infraestrutura)**. placement.js verifica cobertura/carga e roteamento de consultas, sucessor por distância circular e movimento de chaves, migração contra log independente de eventos e CAP contra verificador de históricos completos. Vinte apps clássicos em VM com campos reais, opções/fronteiras; validação estática dos20, recursos, navegação bidirecional, gabaritos e manutenção idempotente. Sem navegador, cluster ou rede reais.

Limites:12 posições, hash determinístico e pesos de carga iguais, sem réplicas; tokens virtuais não garantem balanceamento. Migração de uma chave com barreira e troca de autoridade ideais, sem recuperação de crash; não prova disponibilidade durante cópia/pausa. CAP usa uma escrita e leitura em duas réplicas; compatibilidade de um prefixo não prova protocolo geral. Resposta eventual não é deadline, erro não completa leitura, reparo não apaga violação já observada. Restam21–24 e aceite final do núcleo; demais livros da fase continuam planejados.

## Onda 21–24 e aceite do núcleo — concluídos em 2026-12-14

Garantias de sessão (RYW/leituras monotônicas), 2PC com falhas antes/depois da decisão, invariantes com autoridade/direitos e projeto de reservas. Quatro capítulos com conceitos/exemplos anteriores às previsões, labs, comparação, MC/refutações, aplicação, checkpoints e gabaritos completos únicos finais fechados. Nenhum slug do núcleo apenas planejado.

**78 testes locais verdes (67 livro +11infra)**. coordination.js testa elegibilidade por inclusão de prefixos, decisões e bloqueio no 2PC, contraexemplo de abort heurístico, enumeração de admissões/direitos e projeto com perda de ACK, repetição, partição, reconciliação e leitura contextual. Vinte e quatro apps como scripts clássicos em VM, opções/fronteiras e campos compartilhados reais; análise estática dos24, navegação bidirecional, recursos, sintaxe, gabaritos e manutenção idempotente SHA256. Comando: `node --test _tools/*.test.mjs _shared/*.cjs dist_sys/lib/*.test.cjs dist_sys/capitulos/*/model.test.cjs`.

Limites finais: sessões têm cadeia escalar sem ramificações; 2PC tem dois participantes sem crash e coordenador com armazenamento íntegro, não replica o coordenador nem fornece isolamento; direitos são estáticos sem transferência. Projeto24 presume atomicidade e durabilidade do efeito/resultado/dedupe e autoridade fixa; não trata crash, eleição, retenção, outbox ou pagamentos. Reconciliação não desfaz confirmações e não reexecuta pendências. Modelo compatível em um traço não prova protocolo geral.

O núcleo habilita [dist_res](../dist_res/README.md) (16/16 publicados e aceitos), [dist_cons](../dist_cons/README.md) (18/18 publicados e aceitos) e dist_ops (26 planejados, livro ainda não criado). O aceite integrado da Fase5 exige resiliência, consenso, operação/cloud e cenário de falhas/restore/custos; continua pendente. As seções das ondas anteriores são registros históricos.
