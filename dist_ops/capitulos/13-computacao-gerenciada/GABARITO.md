# Gabarito — Computação gerenciada

## Pré-teste

Não. Quota limita uso permitido; capacidade é disponibilidade efetiva e pode faltar abaixo do teto. Algumas reservas possuem contratos próprios, que não foram fornecidos. Distinguir autorização para consumir de compromisso de fornecimento.

## Previsão

Três admitidas, déficit1 por capacidade. Quota6 mantém três. Módulo exigido torna a plataforma incompatível e admite zero; não é uma falha transitória resolvida por aumentar quota. Manutenção da base e compatibilidade são dimensões diferentes.

## Comparar cenários

Capacidade4 e quota4 admitem quatro quando compatível. Com módulo, plataforma admite zero; VM admite quatro. Reduzir quota a2 na VM admite duas mesmo com quatro vagas. Identificar cada gargalo pelo cenário controlado, sem atribuir toda recusa à plataforma.

## Múltipla escolha e justificativa dupla

A correta: combina contrato e recursos. B transforma manutenção transferida em recurso infinito e ignora quotas. C confunde teto administrativo com reserva física imediata; aprovação de quota não garante capacidade nem prazo de atendimento de pedidos.

## Aplicação mínima

Aceitar plataforma para API se runtime, rede e dados forem compatíveis, com responsabilidade de código/configuração explícita. Agente com módulo exige contrato que o permita, como a VM fictícia. Exigir evidência de quota, disponibilidade/capacidade reservada quando aplicável e margem de atualização; não prometer disponibilidade apenas com mínimo numérico.

## Checkpoint: explicar

Primeiro verificar suporte à exigência. Se suportada, comparar pedido com ambos os tetos e identificar mínimo ou empate. Eventos reais precisam informar motivo: ausência de instância não é evidência suficiente para decidir entre quota, capacidade e erro de contrato.

## Checkpoint: transferir

Admissão só conta instâncias. Gargalo de banco, carga e filas podem impedir throughput/latência. Medir caminho completo e controlar concorrência/backpressure; quatro processos podem apenas ampliar contenção. O modelo não certifica o SLO.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
