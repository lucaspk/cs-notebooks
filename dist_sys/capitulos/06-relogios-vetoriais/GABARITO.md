# Gabarito — Relógios vetoriais

## Pré-teste

É necessário preservar metadados de dependência; escalares sozinhos podem ser compatíveis com históricos diferentes.

## Previsão

a/f antes; c/f concorrentes; c/e antes. Ativar b→e dá e=[3,1], pois max([2,0],[0,1])=[2,1], depois incrementa A.

## Comparar cenários

Sem mensagem, b=[0,1] e e=[3,0] concorrentes. Com mensagem, b<e=[3,1]. Mesmo evento é reflexo da identidade, não concorrência com ele próprio.

## Múltipla escolha e justificativa dupla

B correta. A usa ordem lexicográfica, que não é ordem causal; C confunde contagem de eventos com tempo físico e ignora componentes.

## Aplicação mínima

Exigir igualdade explicitamente, ≤ em todas e < em alguma para antes; simétrico para depois; demais incomparáveis. Não tratar vetores como timestamps físicos nem usar soma.

## Checkpoint: explicar

Máximo incorpora dependências conhecidas pelo emissor; incremento próprio registra novo evento depois do estado combinado.

## Checkpoint: transferir

São incomparáveis e representam alterações concorrentes sob protocolo válido. Ainda é preciso regra de merge/invariante de negócio; vetor não escolhe qual conteúdo é correto.

Critério: exigir relação entre evidência, regra e hipótese. Aceitar desenhos alternativos justificados; resposta parcial nomeia o resultado mas precisa explicar a condição que o sustenta.
