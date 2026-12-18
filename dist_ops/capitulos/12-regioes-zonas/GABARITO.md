# Gabarito — Regiões e zonas

## Pré-teste

Não. Se todas dependem da mesma zona, a falha desse domínio elimina as três. A multiplicidade só ajuda contra falhas menores ou independentes das dependências realmente usadas. Exigir localização e tipo de falha, não apenas número de processos.

## Previsão

Falha R1/A: sobrevivem R1/B e R1/C, duas unidades; cópia R1/B acessível e serviço disponível sob hipóteses. Falha R1: zero instâncias e nenhum dado regional acessível, serviço indisponível. Zonas de uma região não protegem contra perda regional completa.

## Comparar cenários

Duas regiões e perda R1: uma instância em R2; dados regionais ficam inacessíveis. Replicados em R2 tornam dados acessíveis, mas uma unidade ainda não atende demanda de duas. Três zonas com dados só R1/A e perda dessa zona: compute suficiente, dados ausentes; serviço indisponível.

## Múltipla escolha e justificativa dupla

A correta: usa conjunção das condições de serviço. B ignora falha correlacionada e capacidade residual. C confunde disponibilidade do dado com capacidade de execução: disco/cópia não executa as duas unidades exigidas pelo contrato.

## Aplicação mínima

Exigir ao menos duas unidades na região sobrevivente e cópia de dados com contrato explícito de atualização/recuperação; provavelmente mais de três instâncias ou escala com capacidade reservada. Nomear dependências regionais, quotas, roteamento, identidade e tempo de ativação. Não aceitar capacidade futura garantida apenas por uma intenção de escalar.

## Checkpoint: explicar

A aplicação pode continuar executando em outras zonas, mas não obter estado indispensável. O serviço depende de compute e dados; proteger apenas uma camada mantém gargalo de falha. Dados não ficam automaticamente multi-zona porque os processos ficaram.

## Checkpoint: transferir

Domínio administrativo/lógico: credencial ou automação com poder sobre ambas as regiões. Isolamento de permissões, proteção de exclusão e cópias recuperáveis em outro domínio podem reduzir risco; geografia sozinha não impede corrupção ou exclusão autorizada replicada.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
