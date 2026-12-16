# Gabarito — 02 · Cancelamento e efeitos

## Pré-teste

Não. Fechar a interface ou desistir da resposta não transmite nem executa uma reversão do estado remoto.

## Previsão

Chegadas5,4,3. Atraso3 confirma; atrasos2/1 impedem. A fronteira chegada=efeito pertence ao cancelamento neste modelo.

## Comparar cenários

Com chegada3, cooperação impede e ausência de cooperação confirma. Desistência6 torna chegada7 tardia mesmo com cooperação. Chegar antes só ajuda quando o servidor verifica o sinal.

## Múltipla escolha e justificativa dupla

C correta. A confunde espera local com rollback. B infere ausência do pedido a partir de um sinal que não contém tal evidência.

## Aplicação mínima

Exigir identidade estável, estados consultáveis (pendente/confirmada/cancelada) e uma transição segura antes do commit. Para reserva confirmada, propor liberação explícita idempotente sujeita a autorização e regras de negócio.

## Checkpoint: explicar

Cliente desiste em2, sinal chega5, servidor teria que observá-lo antes de4 e o efeito já é durável. A resposta perdida mantém a incerteza do cliente mesmo quando o estado global didático é conhecido.

## Checkpoint: transferir

Estorno ou devolução são novas operações, não apagamento do passado. Devem ter identidade e reconciliação para não estornar repetidamente em retries; podem ficar pendentes ou falhar.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos que respeitem o contrato e explicitem os limites. Resultado sem argumento é parcial; extrapolar este modelo para garantia universal não atende ao objetivo.
