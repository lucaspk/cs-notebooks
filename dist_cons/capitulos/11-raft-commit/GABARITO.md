# Gabarito — Raft: commit

## Pré-teste

Não sempre. Sob Raft, a regra de avanço por contagem exige termo atual para a entrada N, além da maioria. A entrada pode estar comprometida por outro argumento, mas essa contagem isolada não basta.

## Previsão

Alvo2 deixa commit1. Alvo3 com três ACKs permite commit3, mas lastApplied permanece1 até o executor avançar.

## Comparar cenários

Dois ACKs não formam maioria5; três formam. Apply não altera a condição de commit; só executa até o limite já comprometido.

## Múltipla escolha e justificativa dupla

A correta. B ignora a restrição de termo e o histórico de líderes. C usa execução antecipada como evidência de consenso, invertendo o contrato; um nó só não forma maioria.

## Aplicação mínima

Exigir sucesso após compromisso conforme contrato, e aplicação antes de expor estado correspondente. ACK perdido pode deixar resultado incerto para o cliente; identidade/deduplicação são necessárias para retry com efeito único.

## Checkpoint: explicar

O compromisso é de um prefixo ordenado. Provar compromisso de3 preserva suas predecessoras; não transforma o termo de2 em3.

## Checkpoint: transferir

A premissa de persistência antes de responder. O quórum em memória não oferece a mesma garantia após crash; contagem numérica sem semântica do ACK é insuficiente.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
