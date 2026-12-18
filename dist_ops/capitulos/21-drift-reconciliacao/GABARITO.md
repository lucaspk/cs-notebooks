# Gabarito — Drift e reconciliação

## Pré-teste

Não. Memória de remoto e intenção têm finalidades distintas. Refresh-only pode registrar uma alteração sem legitimá-la na configuração ou revertê-la na infraestrutura. Exigir três valores e decidir qual fonte de autoridade deve prevalecer para aquele campo.

## Previsão

Refresh-only com observação: config2, estado4, remoto4; diferença persiste. Restaurar com observação:2/2/2. Adotar com observação:4/4/4, com edição explícita da configuração. Não atribuir edição do código ao ato de observar.

## Comparar cenários

Sem refresh, restauração vê memória2 igual à intenção2, não age e deixa remoto4. Objeto excluído com refresh e restauração gera criação para2. Adotar ausência é recusado; não há objeto/valor existente a incorporar. Identidade do objeto recriado e dados precisam de tratamento real além da contagem.

## Múltipla escolha e justificativa dupla

A correta: separa descoberta, decisão e alteração, inclusive autorização. B dá a refresh efeito de edição que ele não tem. C usa informação obsoleta como prova de atualidade. Um plano pode estar vazio por falta de observação e ainda haver diferença real.

## Aplicação mínima

Exigir motivo e dono da emergência, leitura remota recente, decisão de manter/retornar, configuração versionada quando autorizada e validação dos três estados ao final. Evitar dois mecanismos escrevendo o mesmo campo sem contrato; não automatizar retorno cego que destrói a correção operacional emergencial.

## Checkpoint: explicar

O estado só registra informação da última sincronização; mudança externa pode ocorrer depois. Igualdade de dois documentos locais não estabelece atualidade do remoto. Observar exige acesso e contrato do provider; falha de leitura não deve ser confundida com objeto ausente.

## Checkpoint: transferir

Definir dono do campo e fronteira entre base gerida por IaC e alvo dinâmico do autoscaler, com mecanismo suportado para não sobrescrever o outro. Revisar limites e políticas compartilhadas. Ignorar toda diferença sem critério oculta mudanças indevidas; restaurar cada diferença pode desfazer escala necessária.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
