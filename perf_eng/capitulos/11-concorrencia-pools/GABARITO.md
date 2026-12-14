# Gabarito — Concorrência e pools

## Pré-teste

Concorrência é sobreposição de tarefas; CPU simultânea é limitada pelos núcleos.

## Previsão

Dois slots:40,40,80,80,120,120; quatro:40,40,50,50,80,80. Sem I/O, dois e oito slots terminam em30.

## Comparação

Com um núcleo o teto de trabalho CPU continua60 ms; slots podem esconder I/O mas não apagar CPU. Mostrar agendas concretas.

## Múltipla escolha e justificativa dupla

A correta: Ele sobrepõe esperas independentes, respeitando o limite de CPU. B confunde slot com núcleo; núcleos continuam2. C apaga CPU indevidamente: cada tarefa ainda consome10 ms.

## Aplicação mínima

Uma solução deve declarar slots/núcleos, preservar seis tarefas e considerar memória por tarefa.

## Checkpoint: explicar

Slots admitem tarefas antes, transferindo espera para o escalonamento da CPU.

## Checkpoint: transferir

Pedir ocupação/filas CPU, memória e GC, limites downstream, vazão útil e distribuição da latência.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
