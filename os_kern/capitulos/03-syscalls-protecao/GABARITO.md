# Gabarito — Syscalls e proteção

## Pré-teste

Não. O nome da função não determina privilégio. Ela pode usar uma syscall internamente, mas a chamada comum preserva o modo.

## Exemplo trabalhado

Entrada controlada dá acesso à implementação do serviço, não autorização irrestrita. O kernel ainda rejeita argumentos e recursos inválidos.

## Previsão

Não. read entra controladamente e retorna erro de validação; instrução privilegiada é barrada pela proteção de execução.

## Comparação

Não neste modelo: validade só participa de read. A instrução privilegiada depende do modo, e read válido tem serviço aceito em ambos os modos modelados.

## Transferência

A biblioteca oferece função; a implementação pode executar syscall, validada no kernel. Se dados não estão disponíveis, a thread pode bloquear; nenhuma dessas etapas implica necessariamente processo diferente.

## Checkpoint

Função aritmética no mesmo modo; leitura via entrada controlada; tentativa de instrução privilegiada em usuário. Identificar causa e caminho de retorno.

## Múltipla escolha e justificativa dupla

Correta: C.

- A: Troca de modo pode retornar à mesma thread.
- B: Função comum preserva o modo.
- C: O serviço valida argumentos e pode falhar.
- D: Código do kernel precisa proteger recursos e limites.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

O descritor é o único argumento validado no simulador. Não há buffers, credenciais, ABI real, proteção de memória nem syscall real; kernel mode é uma opção didática, não autorização para executar instruções no navegador.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
