# Gabarito — Privilégio, exceções e syscalls

## Pré-teste

pretest: Não; nome/chamada de função não substitui mecanismo controlado de entrada e permissões.

## Previsão

predict: Call permanece em usuário; syscall entra no kernel como solicitação; control entra no kernel por exceção de privilégio, sem autorizar a operação original.

## Comparação

compare: Control em usuário provoca exceção; no kernel executa normalmente. Syscall é síncrona e solicitada; timer é assíncrono. Ambos entram em um tratador no kernel.

## Transferência

design-transfer: Validar acesso, tamanho e permissão no espaço do chamador, além de argumentos; entrar em kernel não torna ponteiro do usuário confiável.

## Checkpoint

checkpoint-explain: Timer é evento assíncrono externo; divisão inválida é exceção síncrona ligada à instrução. Ambos podem exigir contexto salvo, mas causa e retomada diferem.

## Limites

checkpoint-limit: Dois modos didáticos e cinco eventos; não reproduz arquitetura de rings, vetores, retorno, mascaramento ou nesting. Modelo entra no tratador, não executa kernel real. Falha não significa que a instrução privilegiada original foi autorizada.

## Múltipla escolha e justificativa dupla

Correta: A.

A: Há fronteira de proteção e mecanismo de entrada definido.

B: Nomes não controlam modo de execução.

C: Há syscalls de muitos serviços, nem todas I/O.

D: Call não altera memória virtual por essa definição.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
