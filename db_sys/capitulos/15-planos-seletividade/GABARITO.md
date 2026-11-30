# Gabarito — Planos, estatísticas e seletividade

## Pré-teste

Não: comparar custo de índice, dados, localidade/cache e seletividade; poucas linhas pode ajudar mas não prova vantagem.

## Previsão

Prevê44 e escolhe índice, realiza405 contra100. Estimativa10% prevê405 e escolhe scan100. Os custos reais das duas alternativas não mudam só por corrigir estimativa.

## Comparação

Real10% agrupado dá3+2+10×4=45, coberto dá5. Estimativa alta/real baixa pode escolher scan enquanto índice seria menor. Separar erro de cardinalidade e fórmula de custo.

## Múltipla escolha e justificativa dupla

A correta. B inventa conhecimento antecipado perfeito; C omite folhas e dados.

## Aplicação mínima

Comparar plano previsto/realizado e distribuições; atualizar/qualificar estatísticas se necessário e conferir localidade. Forçar índice não corrige diagnóstico nem garante custo estável.

## Checkpoint: explicar

Escolha usa informação disponível antes; avaliação usa realização. Estimativa correta não prova peso de I/O ou cache real.

## Checkpoint: transferir

Dependência entre filtros invalida suposição de independência: observar cardinalidade conjunta e mecanismo de estatística adequado. Não inferir que índice está quebrado.

Critério geral: uma conclusão sem evidência do cenário é parcial; resposta completa distingue regra, estado observado e limite do modelo. Exemplos alternativos são aceitos quando respeitam as hipóteses declaradas.
