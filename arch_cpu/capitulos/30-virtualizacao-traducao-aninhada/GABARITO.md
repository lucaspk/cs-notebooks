# Gabarito — Virtualização e tradução aninhada

## Pré-teste

pretest: Não. Memória virtual pode existir sem VM; virtualização de máquina cria ambiente convidado com recursos mediado pelo hipervisor.

## Previsão

predict: GPA 5, HPA 25; total 10+2 × 20=50 ciclos didáticos.

## Comparação

compare: Primeira tradução segue até GPA 5; a segunda falha por ausência no host. O custo configurado muda independentemente dos endereços; não é uma medição de VM real.

## Transferência

design-transfer: Sim:para VM1, página GPA 1→frame 6 dá HPA 25; para VM2→frame 9 dá HPA 37. Hipervisor separa tabelas/permissões e controla acesso real.

## Checkpoint

checkpoint-explain: CPU/estado/dispositivos também são recursos compartilhados; é preciso mediar instruções/eventos sensíveis e entradas/saídas do convidado. A tabela só trata endereços; modelo não executa esse controle.

## Limites

checkpoint-limit: Dois estágios didáticos, tamanho P comum, tabelas simples de até 64 entradas, sem TLB aninhada, permissões completas, dispositivos ou hipervisor real. Custo nativo + interceptações × custo é hipótese editável. Sem emulação de ISA, contêineres ou execução real de VM; SO aprofundará recursos, kernels e snapshots.

## Múltipla escolha e justificativa dupla

Correta: B.

A: 20 é parâmetro didático de interceptação, não uma garantia de hardware.

B: Há dois domínios físicos e duas autoridades no modelo.

C: A tradução aninhada pode remapear GPA para outro HPA.

D: Tradução de endereço e execução de outra ISA resolvem problemas distintos.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
