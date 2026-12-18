# Gabarito — Autoscaling

## Pré-teste

Não. Os pedidos recusados saíram do sistema sem resultado útil; não há fila nem repetição automática aqui. Réplicas futuras só mudam capacidade para pedidos futuros. Recuperação requer contrato de cliente/retry ou fila, com orçamento e idempotência próprios.

## Previsão

Criações iniciam em t3 e ficam prontas em t4. Recusa4 em t2 e4 em t3, total8. Sinal atendido mantém alvo2 e recusa4 também em t4, total12. Exigir a relação entre amostra atrasada, decisão e prontidão, não apenas total final de réplicas.

## Comparar cenários

Atraso1: decisão reage em t4 e novas ficam prontas t5, depois do pico, recusas12. Boot2 com atraso0 também só fica pronto t5 e recusa12. Backend4 no padrão mantém atendimento limitado a4 mesmo com quatro réplicas; recusa12. Ter recursos na aplicação não remove teto da dependência.

## Múltipla escolha e justificativa dupla

A correta: considera sinal, tempo e gargalo. B transforma aumento futuro em desfazer recusa passada sem mecanismo de recuperação. C ignora backend compartilhado; com teto4, adicionar réplicas não eleva atendimento além de4 por tick. Não inferir algoritmo de produção deste controle simplificado.

## Aplicação mínima

Exigir métrica de entrada/fila/latência adequada, atraso observado, capacidade inicial/margem e limites com quotas/dependências. Explicar excesso por rejeição/degradação/fila limitada e critérios de redução com estabilização e drain. Redução é proposta de transferência, não recurso executado pelo laboratório.

## Checkpoint: explicar

Se o controlador considerar apenas prontas, repetirá o mesmo déficit durante o boot e poderá pedir capacidade redundante. Prontas e pendentes representam estados distintos do mesmo pedido de escala. Em implementação concorrente também é necessário tratar observação atrasada e identidade de ações.

## Checkpoint: transferir

Medir pedidos oferecidos e recusados no ponto de admissão, filas e latência percebida, além da CPU dos processos. CPU baixa pode refletir bloqueio ou rejeição anterior; não prova folga no caminho completo. Nomear população, janela e atrasos para não misturar métricas de instâncias e de serviço.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
