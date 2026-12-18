# Gabarito — Backup e restore

## Pré-teste

Não. Replicação corrente pode propagar exclusão, corrupção lógica ou mudança indevida. Retenção histórica e isolamento precisam cobrir o evento de risco. Mesmo uma cópia histórica exige acesso, consistência e validação; ter uma réplica não demonstra nenhuma dessas propriedades.

## Previsão

Snapshot t2 recupera O1; log completo até t3 acrescenta O2. Primário/réplica vazios não apagam a cópia isolada por hipótese. Exigir o ponto exato e os pedidos confirmados que ele contém; não dizer apenas que o backup funcionou.

## Comparar cenários

Snapshot t5 é vazio e não atende ao objetivo de recuperar pedidos. Sem chave a cópia pode existir mas ser inacessível; sem integridade a recuperação é recusada; sem isolamento ela não sobrevive à exclusão neste contrato. Habilitar log não corrige nenhuma dessas condições nem retrocede a partir de t5.

## Múltipla escolha e justificativa dupla

A correta: comprova restauração e valida o contrato de negócio. B confunde réplica corrente com histórico retido. C confunde integridade com adequação temporal: o snapshot pode representar fielmente um banco vazio após a exclusão. Nenhuma prova resulta só do nome ou idade do arquivo.

## Aplicação mínima

Exigir pedidos, deduplicação, outbox/inbox, esquema e configurações necessários; definir quais componentes compartilham corte atômico e quais exigem reconciliação. Incluir autorização/chave sobreviventes, isolamento, cópia validada, destino sem tráfego e verificação de contagens/invariantes antes de liberar. Registrar perdas conhecidas e decisão de negócio.

## Checkpoint: explicar

A operação pode recuperar corretamente o ponto t2 e mesmo assim perder O2 confirmado em t3. O requisito precisa tolerar essa perda ou exigir log/cópia mais recente e consistente. Integridade física, ponto recuperável e completude dos efeitos são verificações diferentes.

## Checkpoint: transferir

Se pedido existe mas seu ID de deduplicação não, o retry pode aplicar novo efeito. Restaurar estoque, pedidos e registros de identidade num corte coerente, com retenção cobrindo a repetição, ou reconciliar antes de aceitar tráfego. Efeito externo já ocorrido não é desfeito pela restauração local; pode exigir consulta e reconciliação própria.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
