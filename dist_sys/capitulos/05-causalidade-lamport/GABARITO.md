# Gabarito — Causalidade e Lamport

## Pré-teste

Não. Uma ordem total pode incluir eventos sem dependência causal.

## Previsão

a→d→f, portanto a antes de f; c/f concorrentes. Nos dois pares há timestamp crescente, que não distingue causa de concorrência.

## Comparar cenários

Desligar a→d torna a/f concorrentes sem alterar os contadores (1 e 3). Ativar b→e estabelece b antes de e sem mudar e=3: max(2,1)+1=3.

## Múltipla escolha e justificativa dupla

C correta. A usa a recíproca falsa; B confunde contador lógico com tempo físico.

## Aplicação mínima

Aceitar os dois grafos com contadores 1,2,3 em cada processo. Arestas de mensagem ou metadados causais adicionais distinguem os históricos.

## Checkpoint: explicar

Local incrementa; recebimento escolhe máximo e incrementa; transitividade preserva menor. c/f são contraexemplo: 2<3 sem caminho.

## Checkpoint: transferir

Desempate impõe ordem de apresentação entre eventos concorrentes. Compatibilidade com causalidade não equivale a identidade com a relação causal.

Critério: exigir relação entre evidência, regra e hipótese. Aceitar desenhos alternativos justificados; resposta parcial nomeia o resultado mas precisa explicar a condição que o sustenta.
