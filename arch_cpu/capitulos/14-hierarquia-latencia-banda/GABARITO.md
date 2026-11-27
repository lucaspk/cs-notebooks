# Gabarito — Hierarquia: latência e banda

## Pré-teste

pretest: Só a parcela de transferência cai pela metade; latência fixa continua.

## Previsão

predict: 228 ns e 6528 ns. Transferência 128 ns; latência 100 ou 6400 ns.

## Comparação

compare: 356→6656 ns com W16; W32 leva 6528 ns. Quando latência domina, reduzir 128 ns de transferência pouco muda o total.

## Transferência

design-transfer: A transferência total é igual; a primeira paga 1024L e a segunda L. Ganho depende de L e W; sistema real pode sobrepor requisições.

## Checkpoint

checkpoint-explain: Permite manter mais dados/cache na memória e evitar requisições; muda frequência de acesso aos níveis, não a latência intrínseca do dispositivo.

## Limites

checkpoint-limit: Modelo serial com parâmetros fictícios em ns e bytes/ns. Sem filas, concorrência, prefetch, protocolos ou custos de CPU. q e B são agregados independentes: para q=0 use também B=0 ao representar ausência de acesso.

## Múltipla escolha e justificativa dupla

Correta: B.

A: Cache tem capacidade limitada e cópias substituíveis.

B: São propriedades independentes que afetam a escolha e o custo.

C: SSD usa armazenamento não volátil; RAM principal usual é volátil.

D: Banda mede vazão após iniciar; latência é atraso inicial.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
