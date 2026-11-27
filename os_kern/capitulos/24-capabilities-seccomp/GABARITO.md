# Gabarito — Capabilities e seccomp

## Pré-teste

Não. Filtro só deixa a chamada prosseguir para os demais controles.

## Exemplo trabalhado

Controles são condições conjuntas; permissão em um não remove negação nos outros.

## Previsão

Ambos negados, por causas distintas: falta de privilégio e negação do filtro. Só com todas as condições necessárias pode permitir.

## Comparação

Leitura dispensa capability extra neste contrato e pode permitir se filtro/recurso permitem. Negar recurso bloqueia, mostrando que filtro não autoriza acesso.

## Transferência

Remover acessos desnecessários e analisar identidade, capabilities, mounts, filtro e autoridade do socket; usar read-only quando cabível. Segurança exige fronteiras de confiança explícitas, não só a etiqueta contêiner.

## Checkpoint

Identidade participa da autorização, namespace define visão, capability concede privilégio específico, seccomp restringe chamadas e recurso tem política própria. Combinação define autoridade efetiva; nenhum isoladamente garante segurança.

## Múltipla escolha e justificativa dupla

Correta: D.

- A: Amplia autoridade e superfície de ataque.
- B: UID não garante isolamento e pode elevar autoridade.
- C: Visibilidade não substitui acesso/filtro.
- D: Reduz privilégios sob análise de requisitos.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Autorização booleana didática, sem sets de capabilities/permitted/effective, user namespaces, sysctls, LSM ou argumentos reais de syscall. Regras de mount/raw exigem contexto em Linux real. UID0 aqui não restaura capabilities removidas; não é uma reprodução de todos os caminhos de credenciais do kernel.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
