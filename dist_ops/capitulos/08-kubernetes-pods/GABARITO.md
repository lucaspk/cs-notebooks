# Gabarito — Kubernetes: pods

## Pré-teste

Não. O pod precisa caber inteiro em um nó elegível e satisfazer recursos/restrições simultaneamente. Capacidade total pode estar fragmentada ou em nós não elegíveis.

## Previsão

500m e512 MiB por pod. P1/P2 em A, P3 em B; saldo A0/0, B500m/512 MiB. Restrição a A mantém P1/P2 e deixa P3 Pending, sem usar B.

## Comparar cenários

CPU700m com auxiliar:800m/512 MiB; um por nó, terceiro Pending por CPU. Memória640 com auxiliar:500m/768 MiB; um por nó, terceiro Pending por memória. Saldos não podem ser combinados entre nós.

## Múltipla escolha e justificativa dupla

A correta: recursos simultâneos e elegibilidade no mesmo nó. B ignora indivisibilidade do pod e fragmentação. C confunde request com limit; o experimento só trata admissão/agendamento, não impõe teto nem simula uso real.

## Aplicação mínima

Exigir requests de aplicação+auxiliar, saldo por nó e restrições explícitas. Investigar eventos de agendamento e recursos/restrições, sem deduzir causa apenas de Pending. Após agendar, latência depende de carga, limites, concorrência e dependências; requer outro modelo/medição.

## Checkpoint: explicar

O auxiliar consome requests no mesmo pod/nó. Sem ele, CPU/memória agregados diminuem. Isso altera colocação mesmo sem mudar o binário da aplicação; não implica que removê-lo preserve função ou observabilidade.

## Checkpoint: transferir

Resta só P3 em B. Réplicas não garantem espalhamento nem capacidade de recomposição após perder nó. Planejar domínios de falha, distribuição explícita e capacidade sobrevivente; o algoritmo deste capítulo não implementa essas políticas.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
