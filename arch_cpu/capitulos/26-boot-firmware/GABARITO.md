# Gabarito — Boot: firmware ao kernel

## Pré-teste

pretest: Não; é necessário estabelecer estado de hardware e inicializar o SO antes dos serviços de usuário.

## Previsão

predict: Quatro:reset, firmware, loader, kernel. Falta iniciar primeiro processo/serviços de usuário.

## Comparação

compare: Firmware ainda inicializa e escolhe o boot; loader prepara e transfere ao kernel; após a inicialização do kernel, o espaço de usuário inicia serviços. A ordem expressa dependências, não duração.

## Transferência

design-transfer: Não se pode assumir serviço do SO local disponível; o encadeamento não chegou a usuário. Pode haver recursos de gerenciamento externos, fora do modelo.

## Checkpoint

checkpoint-explain: Vetor/reset, firmware, método de carregamento e verificação de imagem variam. O modelo fixa responsabilidades e dependências sem exigir BIOS/UEFI universal.

## Limites

checkpoint-limit: Sequência linear conceitual, sem simulação de firmware, verificação criptográfica, dispositivos, init concreto ou tempo. Não afirma que toda plataforma usa bootloader separado; SO aprofunda loader, processos e serviços.

## Múltipla escolha e justificativa dupla

Correta: B.

A: Firmware faz inicialização da plataforma, não papel de aplicativo.

B: São responsabilidades e momentos diferentes.

C: Implementações variam e não há identidade universal.

D: Processos são criados sem novo boot da máquina.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
