# Gabarito — 04 · Maiorias e interseção

## Pré-teste

Não. Um nó comum pode votar duas vezes ou perder estado; o protocolo precisa usar a interseção para transportar uma restrição sobre as decisões.

## Previsão

3/3 deslocamento2 intersecta em c, limite inferior1. 2/2 deslocamento0 intersecta em a,b mas limite0; deslocamento2 não intersecta. O limite geral é o mesmo nos dois pares2/2.

## Comparar cenários

4/2 soma6 sempre intersecta pelo menos1. 2/3 soma5 permite disjunção: Q1 a,b e Q2 c,d,e com deslocamento2. Igualdade não satisfaz a desigualdade estrita necessária.

## Múltipla escolha e justificativa dupla

A correta: interseção é parte do argumento, não toda a semântica do protocolo. B contradiz a contagem:3+3>5. C é falsa: a relação entre conjuntos é independente da latência, embora obter respostas dependa dela.

## Aplicação mínima

Exemplo3/3: qualquer par tem nó comum e até dois indisponíveis ainda deixam3 para uma etapa se comunicarem. Exigir regra persistente de valor/mandato, além de não concluir progresso se os três restantes não conseguem se comunicar.

## Checkpoint: explicar

|Q1∩Q2|=|Q1|+|Q2|−|Q1∪Q2| e união≤5, logo interseção≥q1+q2−5; como cardinalidade não é negativa, usa max0. Um par que coincide não demonstra que todos os pares coincidem.

## Checkpoint: transferir

Não. O universo deixou de ser o mesmo; maiorias separadas podem ser disjuntas. É preciso protocolo de transição/reconfiguração com regra de interseção apropriada, tratado mais adiante.

Critério de correção: exigir condição, evidência do histórico e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
