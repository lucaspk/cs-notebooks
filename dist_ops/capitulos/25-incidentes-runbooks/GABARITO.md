# Gabarito — Incidentes e runbooks

## Pré-teste

Não. Alerta pode silenciar por falha de coleta ou menor tráfego, sem recuperação. Encerramento exige critério de negócio e evidência, comunicação e pendências registradas. Mitigar reduz impacto; descobrir causa raiz e prevenir recorrência podem exigir trabalho posterior, com responsáveis.

## Previsão

Sem verificação, impacto pode ter sido removido mas resolved continua falso: o runbook mantém incidente aberto. Sem compatibilidade, rollback não corrige leitura de dados e mitigated também é falso. Diferenciar estado real fornecido pelo modelo de evidência disponível ao operador.

## Comparar cenários

Capacidade: rollback não resolve; scale resolve sob as hipóteses de quota/capacidade. IAM: restart não muda política, grant estreito resolve. Sem evidência, authorized=false e nenhuma ação altera o serviço neste runbook. Não extrapolar isso para qualquer emergência; contenção pré-autorizada pode ter outras pré-condições.

## Múltipla escolha e justificativa dupla

A correta: conecta mitigação, risco, registro e validação. B repete uma ação sem hipótese e pode destruir evidência ou ampliar impacto. C troca uma falha de acesso por privilégio excessivo; precisa identificar identidade, ação e recurso, incluindo possíveis negações explícitas. O laboratório só cobre ausência de concessão estreita.

## Aplicação mínima

Exigir gatilho observável, papel de comando/comunicação, correlação com mudança e sinais de saturação/acesso, pré-condições de dados/capacidade, ação de escopo reduzido, prazo e escalonamento. Registrar antes/depois, sondas representativas e efeitos pendentes. Pós-incidente sem culpabilização deve produzir ações rastreáveis, com responsável e critério verificável.

## Checkpoint: explicar

A causa é entrada de um experimento com verdade conhecida. Operação real exige hipóteses, comparação de populações, cronologia e evidências incompletas; sinais podem ter causas alternativas. Um trace ou coincidência temporal não é prova completa. O modelo avalia decisão sob hipóteses, não automatiza diagnóstico.

## Checkpoint: transferir

Reconstruir histórico de pedidos e efeitos, consultar IDs, retenção, outbox/inbox e confirmações, verificar possíveis efeitos externos e reconciliar antes de repetir. Limitar retomada para não gerar novo pico. Sondas saudáveis do caminho novo não demonstram completude histórica nem ausência de cobrança duplicada.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
