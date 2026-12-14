# Gabarito — Banco: planos e contenção

## Pré-teste

Não. Resposta inclui espera; CPU, I/O e bloqueio precisam de medidas separadas.

## Previsão

Scan/lock:trabalho80,espera30,resposta50,fim80. Index/lock:20,7.5,12.5,20. Scan sem lock:80,0,20,20.

## Comparação

Index30 fica mais caro que scan20; o nome não determina custo. Com lock a espera cresce com concorrentes; sem lock permanece0 por hipótese ideal.

## Múltipla escolha e justificativa dupla

B correta: 30 ms; os20 ms restantes são serviço. A omite a espera acumulada pelos locks. C omite os20 ms de serviço por consulta.

## Aplicação mínima

Exigir plano/cardinalidade e tempo de lock separados; mudanças devem preservar resultado e isolamento, sem simplesmente apagar lock.

## Checkpoint: explicar

Cada liberação ocorre antes, antecipando todos os seguintes no encadeamento FCFS.

## Checkpoint: transferir

Plano e linhas estimadas/reais, acesso a páginas/I/O, tempo CPU, espera lock, bloqueadores e duração das transações.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
