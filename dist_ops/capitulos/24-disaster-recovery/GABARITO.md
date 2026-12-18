# Gabarito — Disaster recovery

## Pré-teste

RPO trata a janela de dados perdida; RTO trata tempo para voltar ao serviço. Distinguir objetivos de negócio de valores observados no exercício. Um backup com atraso pequeno pode restaurar lentamente; serviço que volta rápido pode ter dados muito antigos.

## Previsão

Warm: perda1≤2 e tempo7≤10, atende ambos. Pilot: perda2≤2 mas tempo11>10. R1/B não sobrevive ao evento regional e portanto não recupera; perda/tempo não são zero, são indisponíveis. O custo fixo não altera a sobrevivência.

## Comparar cenários

Backup com RTO20 atende tempo17, mas perda5 ainda excede RPO2. R1/B sobrevive à perda R1/A e pode recuperar conforme a estratégia; perda regional atinge origem e destino. Falha de acesso impede todas as estratégias, mesmo com máquinas sobreviventes.

## Múltipla escolha e justificativa dupla

A correta: separa metas e resultados, com dependências e risco. B confunde independência de zona com de região. C trata um objetivo como mecanismo capaz de impor prazo. Os números deste laboratório não são SLA, probabilidade de desastre ou recomendação de fornecedor.

## Aplicação mínima

Exigir classificação de dados e tolerâncias, ponto consistente, réplica/cópia fora do domínio afetado, capacidade/quota, IAM/chave/configuração disponíveis, isolamento do escritor antigo, roteamento e validação de negócio. Failback deve reconciliar mudanças, definir nova autoridade e evitar concorrência entre primários. Medir e registrar resultados contra as metas.

## Checkpoint: explicar

Provisionamento contribui ao tempo de recuperação, enquanto idade do ponto é determinada pela política de cópia/replicação e disponibilidade do log. Alterar um termo da duração não torna uma cópia antiga atual. Otimização precisa indicar qual meta foi afetada e quais termos permaneceram.

## Checkpoint: transferir

Falta cadeia independente de obtenção de chave, autorização, artefatos/configuração e mecanismo de recuperação, além de capacidade, dados e rota. Localizar dependências ocultas no plano de controle e testar a recuperação pelo caminho alternativo. Uma região de destino no diagrama não prova que há um serviço recuperável.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
