# Gabarito — Desvios e laços

## Pré-teste

pretest: Não: é preciso demonstrar condição alcançável e progresso. Um limite de simulação só interrompe o traço.

## Previsão

predict: Quatro DEC, quatro JNZ, MOV e HALT:10 instruções.

## Comparação

compare: O teste vem depois do DEC: zero torna-se−1 e continua−2, etc. Não alcança zero; é estrutura de teste no fim, não um while com teste prévio.

## Transferência

design-transfer: Testar JNZ R0 corpo antes de um HALT: MOV R0 n; JNZ R0 3; HALT; DEC R0; JNZ R0 3; HALT. Para 0 para no primeiro HALT; para positivos entra e termina.

## Checkpoint

checkpoint-explain: R0 é variante natural, reduz 1 e para em 0 se começa positivo. Com 0 o DEC antes do teste cruza a fronteira e afasta-se.

## Limites

checkpoint-limit: Até 64 passos; registradores inteiros didáticos sem wrap automático, portanto o caso negativo difere de registrador finito real. Não mede predição de desvios ou tempo; destino absoluto é escolha da ISA.

## Múltipla escolha e justificativa dupla

Correta: A.

A: R0=2 e 1 retornam; R0=0 segue ao HALT.

B: Executar a instrução de desvio não implica tomar o desvio.

C: JNZ pode sobrescrever o PC incrementado.

D: Contagem total de instruções mistura operações distintas.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
