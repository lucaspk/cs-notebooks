# Gabarito — Snapshots e compactação

## Pré-teste

Não. Sem estado e metadados coerentes, remover o prefixo pode destruir a única informação de recuperação. Compactação também não substitui backup independente.

## Previsão

Corte2: estado15, índice2, termo2; add2 produz17. Estado antigo10 com índice2 produz12, pois add5 foi omitido do replay.

## Comparar cenários

Todos os cortes corretos com sufixo compatível chegam17. Sem compatibilidade no corte2, resta15 e é necessário receber entrada3 de fonte válida antes de atingir17.

## Múltipla escolha e justificativa dupla

A correta. B anuncia como incluída uma operação ausente do estado. C não reconstrói a máquina nem permite verificar o termo da âncora.

## Aplicação mínima

Exigir gravação completa, validação/publicação atômica de manifesto/estado e só depois descarte do prefixo coberto. Snapshot deve incluir configuração e metadados necessários ao contrato, inclusive identidade retida quando aplicável.

## Checkpoint: explicar

Uma entrada recebida pode não estar comprometida e ainda ser substituída; materializá-la no snapshot como estado definitivo rompe o contrato de recuperação.

## Checkpoint: transferir

Não há essa garantia. Descartar sufixo incompatível evita aplicá-lo sobre uma história diferente; o nó deve receber continuidade válida, sem inventar comandos ou promover dados antigos.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
