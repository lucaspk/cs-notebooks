# Gabarito — Versões e conflitos

## Pré-teste

Não. Hora de parede pode ordenar edições sem relação causal; é preciso contexto de leitura e metadados causais.

## Previsão

Base antiga: fronteira A,B. Siblings guarda ambas; rank escolhe A, perdendo pera; merge contém três itens e vetor[3,1]. Com B atualizada: só B permanece e contém as duas adições, qualquer que seja o rank.

## Comparar cenários

Rank muda de A para B e passa a perder maçã. Siblings e união não mudam. Com B atualizada, A é dominada e não participa do desempate.

## Múltipla escolha e justificativa dupla

C correta. A confunde chegada e causalidade. B ignora a componente B, que é maior na outra versão.

## Aplicação mínima

Exigir semântica explícita para adição e remoção. União serve ao caso de apenas adicionar, mas poderia ressuscitar item removido; prever contexto/tags ou outro protocolo em vez de declarar regra universal.

## Checkpoint: explicar

Dominada está no histórico de uma sucessora; siblings representam alterações concorrentes que ainda precisam de política. Ordenar fisicamente não prova supersessão causal.

## Checkpoint: transferir

Inspecionar vetores/contexto, conteúdo de siblings e política de resolução. Corrigir clock pode reduzir erro temporal, mas não decide qual intenção concorrente é aceitável descartar.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
