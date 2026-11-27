# Gabarito — MMU: páginas e proteção

## Pré-teste

pretest: Não; espaços virtuais e tabelas diferentes podem mapear endereços iguais a frames distintos.

## Previsão

predict: Leitura traduz a 13; escrita gera proteção. VPN 2 e offset 1 em ambos.

## Comparação

compare: Leitura permitida; escrita negada por proteção; com entrada ausente qualquer acesso àquela página falha por ausência. Falta não implica automaticamente leitura de swap.

## Transferência

design-transfer: Usar tabelas distintas: VPN 3→frame 1 para um e→frame 7 para outro, dando PA 5 e 29. É preciso também proteção das tabelas e impedir acesso físico direto.

## Checkpoint

checkpoint-explain: A página pode estar não alocada, ser inválida, demand-zero ou exigir outro tratamento; SO e estado da entrada determinam a ação, não só o evento.

## Limites

checkpoint-limit: Até 64 páginas em tabela simples, P=1..4096 bytes didáticos e permissões apenas de escrita. Não modela hierarquia de tabelas, bits de acesso, usuário/kernel, cache ou política de swap. Todos os frames presentes são tratados como RAM.

## Múltipla escolha e justificativa dupla

Correta: C.

A: VA 13 pode virar PA 5.

B: Tradução localiza o dado; não reinterpreta seu conteúdo.

C: Página e frame têm mesmo tamanho no contrato; muda a base.

D: A tabela existe para permitir associação diferente.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
