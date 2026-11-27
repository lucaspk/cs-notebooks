# Gabarito — De máquina local a cloud

## Pré-teste

Não. Configuração de acesso, identidades e dados continuam exigindo decisões do cliente e contrato claro.

## Exemplo trabalhado

Administrar runtime não decide quais dados colocar, quem pode acessá-los e como usar a aplicação. Responsabilidades são por camada e contrato.

## Previsão

IaaS: cliente; PaaS: provedor no contrato. Código da app, dados/uso e configuração de acesso continuam cliente.

## Comparação

Não. A matriz mantém dados/uso e identidades/configuração com cliente; contrato real pode dividir tarefas adicionais.

## Transferência

PaaS é candidata sob o contrato modelado. Ainda avaliar requisitos, limites, dados/acesso, recuperação, observabilidade e custos; a matriz não é recomendação de produto.

## Checkpoint

Processo executa; contêiner organiza processos/isolamento no kernel; VM fornece ambiente com kernel convidado; cloud oferece contratos de consumo/administração que podem usar qualquer dessas peças.

## Múltipla escolha e justificativa dupla

Correta: C.

- A: Backup depende do serviço e configuração, não da palavra cloud.
- B: Contêiner pode executar numa máquina local.
- C: É a leitura por camada e contrato.
- D: No contrato didático IaaS o SO permanece cliente; contratos devem ser examinados.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Classificação genérica e matriz inventada para ensino; não descreve termos de um provedor, preço, SLA ou responsabilidades legais. Algumas atividades são compartilhadas no mundo real; ler contrato. Cloud completo pertence à Fase5, não é aceito apenas por esta introdução.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
