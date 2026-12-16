# Gabarito — 16 · Design resiliente

## Pré-teste

Não: pedido pode ter confirmado sem resposta. Inbox controla repetição de evento por identidade; não reconstitui automaticamente a identidade de negócio perdida no produtor.

## Previsão

Inicial:1 pedido,2 publicações,1 efeito,0 intenções pendentes e resposta de replay recebida pelo cliente. TTL4 expira no instante6 e cria2 pedidos,4 publicações,2 efeitos com inbox. A igualdade no fim da retenção já não é válida.

## Comparar cenários

Sem registro atômico:2 pedidos/4 publicações/2 efeitos. Sem inbox:1 pedido/2 publicações/2 efeitos. Sem retomada:1 pedido/1 publicação/1 efeito,1 intenção pendente; houve entrega inicial nesta agenda, mas o relay não prova nem marca conclusão. Segurança pode estar preservada com progresso administrativo incompleto.

## Múltipla escolha e justificativa dupla

A correta: mesmo ID se deduplica; IDs diferentes continuam diferentes. B exigiria vínculo de negócio e restrição adicional no produtor. C não existe: inbox não reverte commits de outro serviço.

## Aplicação mínima

Exigir contrato e evidência para cada mecanismo; TTL compatível com retries/replays/restore; consulta/reconciliação de ambiguidades; métricas de pendências/idade/rejeição. Lab executa retenção, admissão temporal e outbox/inbox via biblioteca. Breaker, pools, sagas, degradação e domínios são analisados com experimentos anteriores, não um pipeline integrado fictício.

## Checkpoint: explicar

Marcador perdido ou expirado permite criar novo pedido. Deadline apenas impede novo envio: com deadline5/retry6, mantém1 pedido e efeito com relay/inbox, mas cliente continua sem resultado. Não é seguro criar nova identidade sem consultar a operação anterior.

## Checkpoint: transferir

Exigir contrato idempotente do provedor ou journal/reconciliação por ID estável, consulta diante de resposta ambígua e compensação específica quando aplicável. Não assumir commit atômico entre banco local e provedor; monitorar pendências e exceções.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
