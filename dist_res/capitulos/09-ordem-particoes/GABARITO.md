# Gabarito — 09 · Ordem e partições

## Pré-teste

Não. Retirada e aplicação são eventos diferentes; paralelismo e durações variáveis podem inverter os efeitos.

## Previsão

Por chave, worker1 termina a1 em4/a2 em5 e a=2. Worker2 termina a2 em1/a1 em4 e a=1. Alternado com worker1 põe a1/a2 em partições distintas e também termina a=1.

## Comparar cenários

S1 tem empate a1/a2 em1 resolvido pela ordem original, portanto a=2. S4 expõe a=1. Um caso favorável não garante serialização para outras durações.

## Múltipla escolha e justificativa dupla

A correta dentro das hipóteses. B permite mesma entidade em filas diferentes. C garante ordem de retirada, mas não ordem de conclusão/aplicação.

## Aplicação mínima

Exigir chave estável por conta e aplicação serial ou checagem de número de sequência com espera/reparo. Uma chave quente limita paralelismo; aumentar partições não divide automaticamente uma única entidade com dependências.

## Checkpoint: explicar

Entrada lista intenção; retirada entrega trabalho; início consome worker; término aplica efeito neste lab. a e b não compartilham estado nem dependências, portanto podem intercalar sem alterar a sequência local de cada uma.

## Checkpoint: transferir

Preservar o prefixo aplicado, pausar/drenar trabalho antigo e transferir autoridade/roteamento com contexto de sequência; não aplicar novo sufixo enquanto houver efeitos antigos capazes de chegar depois. Exigir protocolo, não apenas novo hash.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos que respeitem o contrato e explicitem os limites. Resultado sem argumento é parcial; extrapolar este modelo para garantia universal não atende ao objetivo.
