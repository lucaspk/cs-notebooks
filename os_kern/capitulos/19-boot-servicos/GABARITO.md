# Gabarito — Boot e serviços

## Pré-teste

Não. Carga de aplicação usa o SO ativo. Boot é inicialização do ambiente de sistema.

## Exemplo trabalhado

A ordem mostra kernel e init anteriores já concluídos. Disponibilidade de uma aplicação é diferente de inicialização do SO.

## Previsão

Falha init: firmware, bootloader, kernel concluídos. Falha api: esses mais init e storage concluídos; API não pronta em ambos.

## Comparação

O primeiro estágio é a falha selecionada. Não existe reinício automático no modelo; dependeria de política explícita de supervisor/recuperação.

## Transferência

Investigar dependências/carga/configuração da aplicação e serviços, sem presumir falha nas primeiras fases do boot. Identificar o último estágio comprovadamente funcional.

## Checkpoint

Criar processo não implica serviço aceitando trabalho; condição de prontidão precisa ser verificada. Compose local retomará started versus healthy.

## Múltipla escolha e justificativa dupla

Correta: B.

- A: Aplicativos reutilizam ambiente ativo.
- B: São etapas com objetivos e contextos distintos.
- C: Causas podem estar muito depois de firmware.
- D: A cadeia coloca kernel antes de init.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Grafo linear obrigatório, sem secure boot, variantes de firmware, initramfs real, recuperação ou paralelismo de serviços. Etapas abstratas não impõem uma implementação universal ou gerenciador específico.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
