# Gabarito — Kubernetes: rollouts

## Pré-teste

Sim. Readiness é um sinal configurado e pode não detectar incompatibilidade semântica, esquema ou efeitos persistentes. Disponibilidade de pods e correção do contrato são condições distintas.

## Previsão

Capacidade3, surge1 e indisponíveis0: não pode criar nem remover, portanto bloqueia. Capacidade4 permite criar um extra, esperar prontidão e retirar antigo, mantendo ao menos três prontos por toda a agenda.

## Comparar cenários

Capacidade3 com0 extras/1 indisponível: troca saudável conclui, mínimo dois prontos. Se v2 nunca fica pronta, após remover uma v1 e criar uma v2 ficam duas antigas prontas e uma nova não pronta; não há ação permitida para avançar. Padrão saudável com compatibilidade falsa conclui troca de pods, mas não atende contrato de dados.

## Múltipla escolha e justificativa dupla

A correta: separa capacidade, disponibilidade e semântica. B transforma teste de prontidão em prova de compatibilidade que ele não contém. C atribui rollback automático ao reporte de falta de progresso; essa decisão requer operador ou automação adicional e plano de dados.

## Aplicação mínima

Exigir limites numéricos coerentes e espaço de criação, contrato do probe e compatibilidade durante coexistência e retorno. Dimensionar dois pods depende de carga, latência, dependências e capacidade efetiva. Escritas de v2 podem impedir retorno de v1; prever expansão/migração/contração e recuperação, sem tratar troca de binário como estorno.

## Checkpoint: explicar

Três pods ocupam toda capacidade de3. Com indisponíveis0 não se pode remover antes que substituto esteja disponível; é preciso espaço para coexistir, ou aceitar outro contrato de disponibilidade. Capacidade em regime permanente difere da margem de transição.

## Checkpoint: transferir

Não. Exclusão não libera tudo instantaneamente; pods em término podem manter recursos e conexões, e o comportamento real tem detalhes além da agenda. Planejar margem, drain, prazos de encerramento e observar pods/recursos em término, sem tratar surge como teto absoluto de uso.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
