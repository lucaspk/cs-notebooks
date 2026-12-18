# Gabarito — Segredos e rotação

## Pré-teste

Não. Destino, referência e caches têm estados distintos. Atualizar somente um pode causar recusa de novas conexões ou prolongar uso de versão antiga. Exigir mecanismo e evidência de atualização de cada consumidor, sem presumir propagação instantânea.

## Previsão

Padrão não tem falha: v1 aceita até cliente migrar e v2 já preparada. Revogação em2 causa falha só em2, pois cache muda em3. Releitura em1 copia v1 antes de publicar v2; como só há uma releitura, continua v1 e falha em4/5 após revogar.

## Comparar cenários

Sem sobreposição no padrão falham1/2, entre preparação que remove v1 e releitura3. Publicar/reler/revogar em2 passa com sobreposição, pois a ordem definida atualiza cache antes da revogação. Na produção etapas não são uma transação global: múltiplos clientes, atraso e falhas parciais podem deixar versões antigas.

## Múltipla escolha e justificativa dupla

A correta: separa preparação, descoberta e uso, e exige confirmação antes de revogar. B ignora cache do cliente e estado do destino. C ignora indisponibilidade e a necessidade de v2 utilizável; em emergência pode ser aceitável interromper, mas é decisão explícita de risco, não garantia de continuidade.

## Aplicação mínima

Exigir inventário dos dez clientes, suporte do destino a sobreposição/identidades alternadas, publicação e releitura/renovação observáveis, testes de conexão nova, prazo de retirada e tratamento de sessões antigas. Com comprometimento, reduzir janela ou revogar imediatamente pode aceitar interrupção; registrar dono, critérios e recuperação sem prometer continuidade incondicional.

## Checkpoint: explicar

Antes da publicação copia versão antiga; depois da revogação deixa intervalo de recusa. Releitura precisa ocorrer após versão publicada e antes de perder aceitação da antiga, com evidência. Repetição periódica poderia recuperar após algum atraso, mas não existe nesta agenda e não garante ausência de janela de falha.

## Checkpoint: transferir

Não. Testar nova autenticação não encerra sessão existente. Verificar contrato do destino sobre revogação, TTL, encerramento/renegociação e pools, e evidência de sessões antigas removidas. O modelo não representa conexão persistente; não afirmar contenção de comprometimento apenas por recusa de nova conexão.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
