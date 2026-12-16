# Gabarito — 13 · Sagas e compensação

## Pré-teste

Não. São commits locais distintos; é necessário executar ações explícitas de compensação ou concluir o fluxo.

## Previsão

Com retomada desativada: reserved=false, charged=true, refunded=false, shipped=false, net=10, pending=true e status=incomplete. Liberação ocorreu, estorno ainda não.

## Comparar cenários

Falha pagamento: sem cobrança, reserva liberada e saldo0, compensado sem estorno. Falha expedição: cobrança exige estorno. Sem falha: reservado e cobrado, shipped=true, saldo10 e completed; não há compensação, portanto a falha do estorno é irrelevante.

## Múltipla escolha e justificativa dupla

A correta: preservar intenção e progredir ou intervir. B ignora o saldo10 ainda cobrado. C destrói auditoria e não devolve dinheiro; compensar é nova ação, não apagar fatos.

## Aplicação mínima

Exigir estados e contratos por participante, política de retomada, idempotência e monitoramento. Efeitos irreversíveis pedem ordenação/validação prévia ou ação corretiva específica; não prometer atomicidade global.

## Checkpoint: explicar

A liberação é independente do estorno nesta agenda; seu sucesso não certifica os demais participantes. Enquanto estorno pendente, estoque está livre e cobrança permanece líquida em10.

## Checkpoint: transferir

Não se desfaz a observação do destinatário. Pode enviar comunicação corretiva vinculada à compra e expor estado atualizado, com identidade e controle de duplicatas; isso não apaga o primeiro e-mail.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
