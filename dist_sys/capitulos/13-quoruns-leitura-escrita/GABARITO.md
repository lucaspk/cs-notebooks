# Gabarito — Quóruns de leitura e escrita

## Pré-teste

Não. Interseção é uma condição de conjuntos; exige protocolo que também trate versões, escritas incompletas e leituras.

## Previsão

Completo padrão: A,B,C e C,D,E, retorna1. W2/R2 padrão: A,B e C,D, retorna0. Parcial W3/R3: primeira1, segunda0, escrita ainda sem W.

## Comparar cenários

W3/R3 não permite conjuntos completos disjuntos; interseção mínima1. No parcial apenas A possui versão1, sem completar W. A leitura seguinte pode não consultar A, mesmo formando R.

## Múltipla escolha e justificativa dupla

B correta sob universo comum. A extrapola para protocolo atômico sem tratar o traço parcial. C confunde segurança de interseção com disponibilidade para reunir respostas.

## Aplicação mínima

Aceitar propostas que explicitem versão, persistência e novas fases, sem declarar que reparo informal já prova linearizabilidade. A leitura poderia consolidar uma versão antes de responder, mas isso exige protocolo/hipóteses próprios.

## Checkpoint: explicar

No exemplo completo há garantia de encontro com uma versão escrita em W nós. No parcial não há esse conjunto completo; leituras1/0 violam comportamento de registrador atômico sem nova escrita.

## Checkpoint: transferir

Nós substitutos podem mudar o universo e criar respostas fora dos conjuntos previstos. Reavaliar identidades, interseções e recuperação; a desigualdade nominal sozinha não basta.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
