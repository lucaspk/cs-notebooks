# Gabarito — Anti-entropia e reparo

## Pré-teste

Não. Só haverá igualdade depois da transferência/reconciliação necessária, se o protocolo de reparo e conectividade permitirem.

## Previsão

0: conjuntos iniciais. 1: A={a,b,c,e},B={a,b,c,d},C={d,e}. 2: todas cinco atualizações. Duplicar mantém conjuntos, mas dobra o total de registros transmitidos neste modelo.

## Comparar cenários

Orçamento3 converge em2; orçamento1 só em4. C isolada mantém{e}, enquanto A/B chegam a{a,b,c,d}, mesmo em6. A entrega eventual entre componentes deixou de ocorrer.

## Múltipla escolha e justificativa dupla

A correta. B atribui reparo de dados à conectividade. C extrapola reparo de uma leitura para chaves não lidas e réplicas não consultadas.

## Aplicação mínima

Exigir detecção de diferenças, limite de transferência e revisita para evitar fome. Exclusões precisam de contexto/tombstone e regra segura de retenção; não modeladas aqui.

## Checkpoint: explicar

Cada seleção usa estado anterior, não os recebimentos da mesma rodada. Atualização recém-chegada só pode ser reenviada na próxima.

## Checkpoint: transferir

Read repair só atua onde leituras passam. Investigar reconciliação de fundo, inventário de diferenças e política de retorno da réplica, incluindo contexto de exclusões.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
