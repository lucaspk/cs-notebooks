# Gabarito — Raft: log

## Pré-teste

Não. Heartbeat pode validar a fronteira e propagar commit, mas ausência de entradas não é conflito nem autorização para apagar sufixo.

## Previsão

Sai o sufixo x@2,y@2; fica a@1,b@2,c@3. Com heartbeat, o log conflitante permanece porque nenhuma entrada3 foi enviada para comparar.

## Comparar cenários

No variante extra, c@3 já existe e d@4 permanece. Fronteira incorreta rejeita sem alteração. O líder usa a recusa para tentar um ponto anterior; o seguidor não inventa o prefixo faltante.

## Múltipla escolha e justificativa dupla

A correta. B apagaria sufixos sem conflito demonstrado, inclusive sob mensagens atrasadas. C altera estado antes de validar a âncora e pode destruir log válido.

## Aplicação mínima

RPC repetida não duplica c; prefixo compatível permite reconhecer a entrada. Fronteira ausente ou termo divergente retorna recusa sem alteração. Exigir registros e condições, não apenas o log final.

## Checkpoint: explicar

A fronteira comprova onde o trecho novo se encaixa. A comparação das entradas determina onde há divergência efetiva e começa o truncamento.

## Checkpoint: transferir

Sob as regras corretas, um líder válido preserva entradas comprometidas. Apagá-las sugere falha em eleição/freshness, commit ou persistência; não deve ser normalizado como simples catch-up.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
