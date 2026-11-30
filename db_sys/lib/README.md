# lib/ — db_sys
Lógica de domínio reutilizada entre capítulos fica aqui em funções puras, com testes node --test.
Exponha uma API IIFE no browser e module.exports no Node. Carregue o script de lib antes de model.js; no browser não use require().
model.js adapta a API para o capítulo. Wiring DOM pertence a ../../../_shared/lab-kit.js.
Evite copiar uma função que já exista em lib/. Um modelo exclusivo pode permanecer no capítulo.

## Modelos publicados

`relational.js`: schema avalia uma proposta de três linhas e um domínio; select aplica filtro/projeção/DISTINCT a quatro linhas fixas; nulls avalia predicados de três valores e retenção em WHERE. Expõe RelationalLab no browser e module.exports no Node. Testes em relational.test.cjs; não interpreta SQL nem acessa um banco. Cada chamada aloca resultados independentes.

`query-design.js`: join conta pares chave/cartesiano; outer separa preservação no ON e filtragem no WHERE; aggregate distingue COUNT(*)/COUNT(valor), SUM/AVG, WHERE/HAVING e vazio global; exists contrasta existência/correlação e multiplicidade; paginate captura fronteira e simula offset/cursor com empate e uma mudança; normalize simula anomalias e recomposição segura/espúria da base original. Exporta QueryDesignLab e module.exports. Testes em query-design.test.cjs. Dados pequenos e resultados novos a cada avaliação; sem SQL/banco real.

`storage.js`: evolução protege/repara/valida legado; pages agrupa registros fixos e conta cache; btree constrói índice estático e percorre faixa; composite distingue prefixo/residual/cobertura; plan compara estimativa/realidade sob custo declarado; joinAlgorithms produz pares por nested/hash em lotes/merge. Exporta StorageLab. Testes em storage.test.cjs.

`transactions.js`: atomicity contrapõe commit conjunto e autocommit; isolation apresenta quatro históricos sob políticas declaradas; locks executa aquisição/espera/commit/abort de dois recursos; mvcc calcula visibilidade, escrita própria, conflito e retenção conservadora. Exporta TransactionsLab. Testes em transactions.test.cjs. Os contratos não são implementações nem garantias universais de produtos SQL.

`storage-apps.test.cjs` carrega os dez apps 11–20 como scripts clássicos em VM, valida campos reais e trata valores de select como strings. Os adaptadores 12/13/20 convertem somente selects numéricos; 12/16 mapeiam IDs com hífen à API de domínio. Não colocar require incondicional no browser.


`recovery-design.js`: serializable deriva conflitos de históricos e distingue rotina incorreta de isolamento; wal impõe log antes da página com imagens de undo/redo; recovery usa outro protocolo, no-steal e checkpoint quiescente, refazendo apenas vencedores; backup verifica base/cadeia/alvo sem publicar estado parcial; replication separa confirmação, recebimento durável, aplicação e barreira; design integra conservação do estoque, identificação do pedido e custo de acesso. Exporta RecoveryDesignLab. Testes em recovery-design.test.cjs; recovery-apps.test.cjs cobre os seis apps21–26 como scripts clássicos com campos reais/selects string. Checkpoints, durabilidade e réplicas são hipóteses didáticas, não implementações de produto. Cada avaliação aloca resultados novos.
