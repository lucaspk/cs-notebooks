# Gabarito — Serverless e eventos

## Pré-teste

Não. Contrato de execução gerenciada não elimina entrega/repetição. A aplicação precisa relacionar identidade da operação e resultado durável, sob hipótese explícita de atomicidade ou protocolo idempotente no destino. Uma instância de função não é a identidade estável do pagamento.

## Previsão

Três tentativas: E1,E2,E1. Com registro, efeitos E1,E2; sem registro, E1,E2,E1. Com490ms, E1 aplica aos480ms mas resposta de500ms não chega no orçamento. Timeout não prova ausência de efeito; a repetição pode duplicar se o destino não proteger a operação.

## Comparar cenários

450ms com um slot frio: E1 expira antes do efeito480ms, E2 aquecida aplica, E1 repetida aquecida aplica. Com490ms E1 já aplica antes do timeout e repetição precisa ser suprimida. Dois slots/450: E1 e E2 frias não aplicam; só E1 repete aquecida e aplica, E2 fica sem efeito.600ms com aquecimento inicial retira400ms da primeira tentativa de cada slot, mas não elimina repetição por resposta perdida.

## Múltipla escolha e justificativa dupla

A correta: separa etapas e reconhece recursos limitados. B ignora intervalo entre efeito e confirmação. C confunde suprimir efeito com suprimir tentativa e preparação; o handler ainda pode executar e consultar o registro. Deduplicação não torna capacidade ou latência ilimitadas.

## Aplicação mínima

Exigir chave por operação de negócio, validade/retenção do registro, atomicidade real ou cooperação idempotente do pagamento externo, orçamento e limite coerente com dependência. Definir observação/reconciliação, repetição limitada e destino de falhas, especialmente E2 sem retry nesta agenda. Não aceitar retorno de sucesso do handler como única prova de liquidação.

## Checkpoint: explicar

Cada slot tem ciclo de preparação próprio; dois slots podem processar E1/E2 na mesma onda, mas ambos frios pagam400ms. Concorrência não aquece magicamente ambientes e pode pressionar dependências. O modelo não fornece latência global da fila nem promete reuso real.

## Checkpoint: transferir

Há uma janela de falha entre marca e chamada: pode registrar sem pagar, ou pagar sem registrar resultado dependendo da ordem. Uma marca isolada não é transação distribuída. Exigir idempotência no provedor, outbox/protocolo e reconciliação de resultado desconhecido, sem atribuir atomicidade ao runtime serverless.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
