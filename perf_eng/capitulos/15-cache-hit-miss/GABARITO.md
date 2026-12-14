# Gabarito — Cache: hits, misses e custo

## Pré-teste

Não. Precisamos de lookup, custo dos misses e população que inclui aquecimento.

## Previsão

A,B:42 contra40. Sequência padrão:46 contra120,4 hits e2 misses, média46/6.

## Comparação

Quatro chaves únicas:4 misses; quatro A:1 miss e3 hits. Lookup é pago quatro vezes em ambos.

## Múltipla escolha e justificativa dupla

B correta: lookup + (1−h)×O, incluindo lookup nos misses. A omite origem nos misses e lookup nesses acessos. C inverte o efeito de reduzir misses; o custo é uma soma ponderada.

## Aplicação mínima

Exigir conta por acesso e contrato de atualização/invalidação que preserve semântica.

## Checkpoint: explicar

O trecho quente exclui os misses de carregamento que a tarefa curta paga proporcionalmente mais.

## Checkpoint: transferir

Frescura, invalidação, TTL, consistência e tolerância a dado antigo; ganho não substitui correção.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
