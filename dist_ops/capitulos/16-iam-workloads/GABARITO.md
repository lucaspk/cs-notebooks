# Gabarito — IAM de workloads

## Pré-teste

Não. Autenticação estabelece identidade; autorização ainda avalia ação, recurso e contexto. Validade de credencial não prova que um pedido seja permitido. Também não basta permissão para garantir rede, recurso existente e resultado correto de negócio.

## Previsão

checkout read/orders recebe Allow; write/orders recebe negação implícita. report write/payroll com concessão ampla e Deny recebe negação explícita. Exigir motivo, não apenas sim/não; Allow mais amplo não supera Deny neste subconjunto.

## Comparar cenários

report read/orders é negado implicitamente na política estreita e permitido na ampla. payroll com ampla e Deny é negado explicitamente. checkout read/orders com credencial expirada é bloqueado na autenticação, apesar da concessão aplicável. As três causas exigem correções diferentes.

## Múltipla escolha e justificativa dupla

A correta: restringe sujeito, ação e objeto e trata ciclo de credencial. B usa autenticação como substituto de autorização e concede alterações indevidas. C inverte precedência: Deny explícito aplicável prevalece sobre Allow. Não generalizar o modelo para todas as categorias de políticas reais.

## Aplicação mínima

Exigir identidades separadas, recursos e ações exatos; relatório não precisa escrever orders/payroll se só lê agregados. Descrever vínculo autorizado da workload à role, obtenção temporária e renovação sem inserir chave na imagem. Evidência: auditoria de ações efetivamente necessárias e política efetiva, incluindo negações e escopos extras.

## Checkpoint: explicar

Temporalidade limita janela de uso da credencial; política define poder durante essa janela. Uma credencial curta com ações amplas ainda permite abuso enquanto válida. Precisam ser tratados separadamente escopo, emissão, proteção e revogação/renovação.

## Checkpoint: transferir

Consultar contrato de sessão e caches do produto, política efetiva e latência de propagação, com evidência de pedidos aceitos/negados após mudança. O booleano do modelo não prova revogação instantânea no serviço real. Considerar sessões emitidas e conexões existentes, sem assumir que editar role as encerra.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
