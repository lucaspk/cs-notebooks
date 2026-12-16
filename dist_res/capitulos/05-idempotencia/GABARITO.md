# Gabarito — 05 · Idempotência

## Pré-teste

Não. Valores iguais podem representar compras diferentes; intenção requer identidade estável definida pelo contrato.

## Previsão

Atomic1 efeito e replay; split2; none2. Em atomic com mesmo ID e valor20, conflito, mantendo1 efeito. A mudança de parâmetros não substitui silenciosamente o pedido anterior.

## Comparar cenários

IDs distintos e valores iguais:2 efeitos legítimos. Mesmo ID com valores10/20:1 efeito e conflito em atomic. Payload igual não identifica intenção; payload diferente não autoriza reusar chave.

## Múltipla escolha e justificativa dupla

C correta. A perde o registro em crash e não liga confirmação ao efeito. B elimina intenções distintas e não protege contra reuso indevido de chave com parâmetros diferentes.

## Aplicação mínima

Exigir chave por escopo autenticado, registro durável, resposta repetível, conflito explícito e atomicidade com efeito. Para concorrência, indicar unicidade/serialização e estado em andamento, sem afirmar que um Map em memória resolve produção.

## Checkpoint: explicar

Resultado#1 é referência ao mesmo efeito e não soma uma nova alteração. Split: efeito#1 confirmado → crash → registro ausente → retry confirma#2. Persistência só da chave antes do efeito também exigiria recuperação do estado incompleto.

## Checkpoint: transferir

Não: a transação local não inclui automaticamente o provedor. Precisa de identidade também no provedor, reconciliação/consulta de resultado e protocolo que trate crash entre os efeitos; não prometer exactly-once irrestrito.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos que respeitem o contrato e explicitem os limites. Resultado sem argumento é parcial; extrapolar este modelo para garantia universal não atende ao objetivo.
