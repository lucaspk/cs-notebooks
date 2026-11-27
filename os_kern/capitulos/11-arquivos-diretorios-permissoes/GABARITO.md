# Gabarito — Arquivos, diretórios e permissões

## Pré-teste

Não. É necessário atravessar os diretórios com permissão de busca e satisfazer a permissão final.

## Exemplo trabalhado

Listar nomes e resolver um nome dentro do diretório são operações diferentes; este caminho exige busca x.

## Previsão

Negado em /srv/data por falta de busca x, apesar de report permitir leitura ao grupo.

## Comparação

Grupo pode ler mas não escrever no arquivo 640. Outros não têm busca nos diretórios 750, logo não chegam ao arquivo por esse caminho.

## Transferência

Falta de x na classe aplicável em algum diretório, além de permissões do arquivo. Investigar credenciais reais, ACLs e outras políticas fora deste modelo.

## Checkpoint

Dono rw-, grupo r--, outros ---. Alterar arquivo não concede busca nos diretórios anteriores. Identificar exatamente qual componente e verificação falham.

## Múltipla escolha e justificativa dupla

Correta: C.

- A: Diretórios também são verificados.
- B: Escrever diretório não é requisito para travessia de leitura.
- C: Busca permite resolver componente do caminho.
- D: A checagem usa uma classe aplicável, não soma de classes.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Não há root, ACLs, grupos suplementares, troca de dono, symlinks, mount flags nem políticas MAC. A classe de usuário é fixa em todos os componentes. O modelo não altera permissões reais.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
