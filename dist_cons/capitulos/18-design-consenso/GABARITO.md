# Gabarito — Design de consenso

## Pré-teste

Não. Consenso ordena decisões internas sob suas hipóteses; atomicidade com um destino externo é contrato adicional, assim como identidade e autoridade.

## Previsão

Com tudo ativo: duas tentativas, um efeito, A1 rejeitada. Sem deduplicação: duas tentativas e dois efeitos, apesar do registro interno estar comprometido.

## Comparar cenários

Sem fencing, R continua com um efeito, mas A1 é aceita. Sem maioria, o verificador não admite registro nem envia efeitos; a recusa protege segurança sacrificando disponibilidade.

## Múltipla escolha e justificativa dupla

A correta. B estende o domínio do log para uma API sem protocolo comum. C confunde identidade do pedido com época de autoridade; IDs distintos não detectam titular antigo.

## Aplicação mínima

Exigir invariante observável, maioria/configuração, persistência antes de ACK, aplicação e barreira de leitura, transição segura, snapshot coerente, ID estável e efeito atômico deduplicado. Tratar TTL, ACK perdido, restauração e fencing persistente; reconhecer que o lab não implementa o desenho completo.

## Checkpoint: explicar

Deduplicação junta tentativas da mesma operação lógica. Fencing compara épocas de autoridade, inclusive entre operações distintas. Um não implica o outro.

## Checkpoint: transferir

Faltam comprovar prefixo durável válido, configuração/maiorias e transição segura, ausência ou bloqueio de escritores antigos, continuidade de tokens e retenção de identidades. Não aceitar uma restauração isolada como autorização para esquecer decisões ou prometer efeito único.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
