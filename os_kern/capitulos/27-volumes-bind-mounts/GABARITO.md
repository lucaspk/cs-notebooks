# Gabarito — Volumes e bind mounts

## Pré-teste

Não. Seu ciclo pode ser separado da instância, mas remoção explícita, falha do disco e políticas de administração podem eliminá-lo.

## Exemplo trabalhado

A montagem ocupa o caminho e apresenta o conteúdo externo; a base fica oculta naquele caminho, não é reescrita.

## Previsão

Volume retido mostra 9; camada da nova instância mostra 7. A diferença é a localização do estado, não a sintaxe do nome.

## Comparação

Escrita é negada; recriação encontra 3; remoção externa deixa sem recurso. Read-only da montagem não torna o volume indeletável por administrador.

## Transferência

Se escrita é necessária, escopo do caminho, permissões, dependência da estrutura host e risco de alterar arquivos sensíveis. Preferir acesso mínimo; avaliar distribuição/portabilidade e backup.

## Checkpoint

Recriação depende de manter externo; energia depende de sincronização/contrato persistente; disco exige cópia em domínio independente. Volume por si responde só parte do ciclo.

## Múltipla escolha e justificativa dupla

Correta: B.

- A: Outros acessos/políticas podem permitir alteração.
- B: Ciclo de vida e domínio de falha continuam relevantes.
- C: Bind expõe caminho, não é operação automática de cópia de imagem.
- D: O cenário reaproveita o volume; remoção é uma ação distinta.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Uma célula por armazenamento; read-only também serve como política didática para a camada. Não modela inicialização automática de volume vazio, propagação de mounts, permissões Linux, drivers remotos ou remoção real. Persistência modelada contra recriação não é prova de durabilidade.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
