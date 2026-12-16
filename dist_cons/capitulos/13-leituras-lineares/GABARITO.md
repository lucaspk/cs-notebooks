# Gabarito — Leituras lineares

## Pré-teste

Não. Autoimagem de liderança pode estar antiga; a leitura precisa de evidência compatível com seu contrato e aplicação suficiente.

## Previsão

Ainda falta lastApplied≥4. Confirmação de autoridade sem execução do prefixo não atualiza valor10 para20.

## Comparar cenários

Barreira sem quórum aguarda; com quórum e aplicado4 retorna20; atalho em2 retorna10 e viola o histórico de tempo real descrito.

## Múltipla escolha e justificativa dupla

A correta. B não detecta liderança perdida. C ignora atraso da máquina e pode expor estado anterior ao índice exigido.

## Aplicação mínima

Exigir nome/contrato, leitura linear esperando ou falhando sob falta de autoridade, e leitura antiga explicitamente permitida em outro modo. Timeout é ausência de conclusão, não prova de que escrita anterior falhou.

## Checkpoint: explicar

Quórum confirma uma condição de liderança/ordem. Aplicação é trabalho local distinto, limitado por commit e agendamento do executor.

## Checkpoint: transferir

Não. Lease precisa de hipótese de deriva, pausas, validade e margens, além de protocolo correto. Este modelo não demonstra essas condições e não pode substituí-las por um checkbox.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
