# Gabarito — 06 · Deduplicação e retenção

## Pré-teste

Não. A segurança depende de ainda reconhecer o ID ou rejeitar sua reapresentação; a mera passagem do tempo não apaga o efeito.

## Previsão

L4 replay/1; L5 novo/2; L6 novo/2. Com parâmetros alterados, L4 conflito/1 e L6 novo/2, porque o contrato de comparação também desapareceu com o registro.

## Comparar cenários

TTL5 produz2, TTL7 produz1, sem expiração produz1. Maior retenção consome estado por mais tempo; horizonte finito não cobre replay arbitrariamente tardio sem outra regra.

## Múltipla escolha e justificativa dupla

A correta. B confunde envio de ACK com impossibilidade de redelivery futura. C reduz colisões entre intenções novas, mas não reconhece reapresentação do mesmo UUID.

## Aplicação mínima

Exigir números coerentes e margem para replay operacional. Exemplo: retries1 dia, fila até3, replay até30 exige política para todo esse horizonte, ou rejeição de identidades antigas verificável. Restrição de unicidade permanente por operação pode substituir cache, com custo e escopo explícitos.

## Checkpoint: explicar

O mesmo UUID ainda chega de novo; sem marcador ou restrição de negócio, o servidor não distingue efeito anterior de primeira execução. Não é colisão entre UUIDs distintos.

## Checkpoint: transferir

Pode confirmar efeitos repetidos porque o saldo e a memória de operações ficaram inconsistentes. Restaurar também dedupe/inbox e respeitar a fronteira transacional, ou reconciliar por identidade antes de retomar replay.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos que respeitem o contrato e explicitem os limites. Resultado sem argumento é parcial; extrapolar este modelo para garantia universal não atende ao objetivo.
