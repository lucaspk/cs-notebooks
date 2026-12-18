# Gabarito — Observabilidade

## Pré-teste

Não. Agregados indicam frequência/impacto; investigação exige registros correlacionados e hipóteses verificáveis. Correlação não é causalidade.

## Previsão

Continuam quatro requisições e uma falha,25%. Somem spans consultáveis de R2; seu log permanece. A ausência de trace é limitação da coleta/retenção, não evidência de ausência da operação.

## Comparar cenários

Sem propagação, T2 só liga checkout; estoque/log ficam em T9. Por ID há quatro séries em vez de duas por rota, crescendo com pedidos. Propagação muda relação entre eventos; dimensão muda agrupamento agregado.

## Múltipla escolha e justificativa dupla

A correta: sinais orientam hipóteses. B confunde ausência de evidência retida com ausência de execução. C deduz um componente e uma causa que o registro não distingue; estoque pode estar em espera por várias razões.

## Aplicação mínima

Exigir população completa para contador, unidade de latência, dimensões limitadas e IDs em eventos. Evitar credenciais e dados pessoais. Declarar retenção, perdas e viés; investigar espera/recursos/dependências do estoque antes de concluir defeito de banco.

## Checkpoint: explicar

IDs permitem localizar um pedido específico em eventos. Uma série por pedido cresce sem limite com o tráfego e encarece agregação; rotas normalizadas limitam grupos sem abandonar IDs em traces/logs.

## Checkpoint: transferir

Não: seleção dependente da latência introduz viés. Comparar com métricas de borda para todos os pedidos elegíveis e conhecer política de retenção e perdas. Não tratar média amostrada como percentil ou SLI de toda a população.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar as hipóteses e preservar o contrato. Não aceitar extrapolação de uma agenda finita como garantia de produção.
