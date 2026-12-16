# Gabarito — Consistência eventual

## Pré-teste

Não. Uma divergência transitória é compatível com convergência futura, dadas as hipóteses. Uma garantia exige propagação e resolução, não só uma fotografia.

## Previsão

Em6: A=v1,B=v2. Em7 com maior rank: ambas v2. Última chegada em7: A=v2,B=v1, ainda divergentes e sem novas mensagens previstas.

## Comparar cenários

Partição permanente: não entregam e seguem diferentes. Reconexão: trocam em7 e convergem. Última chegada: a mesma troca produz estados diferentes; falta regra de resolução convergente neste cenário.

## Múltipla escolha e justificativa dupla

B correta. A ignora a hipótese de entrega. C exige imediatismo que o contrato eventual não estabelece.

## Aplicação mínima

Exigir regra idêntica e entrega eventual; regra pode preservar ou descartar informações, mas deve explicitar a escolha. Saldo não negativo ou preservar todas as adições não decorrem só da convergência.

## Checkpoint: explicar

Divergência em5 pode desaparecer em7; partição permanente ou última chegada nesta agenda impedem a convergência prevista. Relacionar conclusão às hipóteses e ao horizonte.

## Checkpoint: transferir

Satisfez igualdade final de estado. Não preservou necessariamente adições concorrentes; redesenhar merge e semântica de negócio, sem confundir convergir com preservar intenção.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
