# Gabarito — Tipos e análise semântica

## Pré-teste
pretest: Sim: nomes, tipos e condições são regras posteriores ao reconhecimento da forma.

## Exemplo trabalhado
worked-observation: A regra de < diz int×int→bool; o tipo não depende de o resultado ser true ou false.

## Previsão
predict: n:int e ok:bool; a fonte passa. ok+1 é inválido porque bool não satisfaz a exigência int de +.

## Comparação
compare: print 1/0 passa no lab semântico; if(false){print y;} falha em nome y. O frontend analisa todos os ramos antes de executar.

## Transferência
design-transfer: Definir quais inteiros convertem para true/false e onde a coerção ocorre. A forma if(expr){...} já é reconhecida; a regra é semântica.

## Checkpoint
checkpoint-explain: 3 e 5:int, então 3<5:bool; true:bool e igualdade entre bool produz bool. Não garante ausência de zero na divisão nem término.

## Múltipla escolha e justificativa dupla
Correta: B.
A: A condição deve ser bool, não int.
B: Correta: / recebe dois int; o teste do divisor zero ocorre na execução.
C: O nome não resolve e falha antes da execução.
D: + exige int, então true+1 é rejeitado em tipos.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Sistema de tipos monomórfico de dois tipos, sem inferência de funções, subtipagem, coerções, generics ou análise de intervalos. Não elimina divisão por zero, overflow, limites de passos ou laços infinitos.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
