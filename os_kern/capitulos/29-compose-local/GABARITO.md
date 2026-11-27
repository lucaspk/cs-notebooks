# Gabarito — Compose local

## Pré-teste

Não. Prontidão e conectividade/configuração precisam ser verificadas, além de processo ativo.

## Exemplo trabalhado

A app só inicia quando o healthcheck do banco passa em 5; atraso 1 passa a ser contado a partir daí, chegando em 6.

## Previsão

Started: início 0, tentativa 1 falha antes de pronto 5. Healthy: início 5, tentativa 6 atende se conectividade existe.

## Comparação

Não. Banco pronto não implica nome/rota/porta acessíveis da app. Resultado é falha de conectividade, exigindo hipótese distinta.

## Transferência

localhost aponta ao ambiente da app; precisa usar endpoint e rede apropriados para db e sua porta interna. Esperar mais não corrige destino errado. Diagnóstico detalhado fica em redes.

## Checkpoint

Ordem controla criação; prontidão valida condição de aceitar trabalho; falha posterior exige tratamento durante operação. Um healthcheck de partida não transforma a dependência em permanentemente disponível.

## Múltipla escolha e justificativa dupla

Correta: A.

- A: Prontidão e conectividade são condições distintas.
- B: Processo iniciado pode ainda inicializar serviço.
- C: Loopback é local ao namespace/ambiente.
- D: O modelo não é orquestração distribuída nem HA.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Dois serviços e uma requisição, readiness fixo, sem YAML executado, healthcheck real, retry, DNS ou tráfego. Opção connected agrupa condições para separar categoria de erro; não diagnostica qual parte da rede falhou. Nenhum Docker/Compose real é iniciado.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
