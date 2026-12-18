# Gabarito — IaC e estado

## Pré-teste

Não. APIs independentes podem concluir parcialmente; plano de infraestrutura não fornece transação global nem rollback universal. Revisar ações destrutivas e dependências e prever como observar/remediar estado parcial. Diferenciar sucesso de provisionamento de validade dos dados e do serviço.

## Previsão

Padrão: zero ações, recursos reconhecidos e sem mudança. Substituição com falha da API: db-new criado, API ainda aponta db-old, remoção antiga não executa. Perder vínculo não apaga remoto: pode produzir plano de novas criações e duplicação. Estado de IaC não é conteúdo restaurável do banco.

## Comparar cenários

Sem falha, substituição cria novo banco, atualiza API e remove antigo; isso não migra dados. Com falha, novo permanece, antigo preservado e API não muda. Sem vínculos, cria nova rede/banco/API e pode deixar os antigos fora da gestão. Exigir revisão das identidades e do resultado parcial, não apenas contar ações.

## Múltipla escolha e justificativa dupla

A correta: considera identidade, ordem, risco e retomada. B confunde metadados de gestão com dados de aplicação. C pressupõe compensação automática universal que o contrato não fornece. Uma ação que falha não implica que nenhuma ação anterior tenha ocorrido.

## Aplicação mínima

Exigir evidência do vínculo e plano, espaço para coexistir, cópia/backfill/log de mudanças e validação de dados antes de trafegar no novo banco, reversibilidade após escritas e critério de retirar antigo. Retomada requer observar remoto e estado atual antes de planejar; não reaplicar cegamente assumindo tudo antigo ou tudo novo.

## Checkpoint: explicar

O nome lógico precisa estar associado à identidade remota. Sem vínculo, o mecanismo pode interpretar recurso desejado como ausente e propor criação adicional. Importar/recuperar vínculo exige verificar objeto correto e configuração; não basta trocar um nome no código para recuperar dados.

## Checkpoint: transferir

Planos antigos podem sobrescrever mudanças ou criar/remover objetos com pressupostos vencidos. Lock e controle de versão evitam alguns escritores simultâneos no estado; novo plano precisa observar alterações remotas. Não garantem atomicidade do conjunto de APIs ou eliminam mudanças feitas fora do mecanismo.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
