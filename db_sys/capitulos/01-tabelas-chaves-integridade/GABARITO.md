# Gabarito — Tabelas, chaves e integridade

## Pré-teste

Não basta conseguir ler. Uma matrícula de aluno inexistente viola a relação pretendida; legibilidade do arquivo não estabelece validade. Aceitar parcialmente a distinção entre armazenamento e correção, mesmo sem o nome chave estrangeira.

## Previsão

ID 10 já existe: chave primária violada. Aluno 2 e curso BD são válidos. Com restrições ativas, rejeita toda a tentativa e mantém apenas (10, 1, BD). Desativadas, aceita (10, 2, BD): duas linhas com ID 10 e violação ainda indicada. A tabela original não é substituída por uma atualização.

## Comparar cenários

(11, 2, BD): aceita, duas linhas, todas as regras satisfeitas. (10, 2, BD): rejeita por identidade duplicada. (11, 99, BD): rejeita por aluno inexistente. (11, 2, vazio ou espaços): rejeita pela regra de curso preenchido. Em cada rejeição sobra apenas a linha inicial. Desativar restrições permite armazenar aluno 99, mas não cria Alunos(99) nem corrige a referência. Resposta completa deve separar decisão de aceitação e diagnóstico de violações.

## Múltipla escolha e justificativa dupla

A correta: ID 10 é a chave primária e já está ocupado, independentemente das demais colunas. B inventa unicidade de curso que o esquema não declarou: várias matrículas em BD são permitidas. C confunde existir em Alunos com ter matrícula: Alunos(2, Bia) está no estado inicial. Exigir justificativa das duas erradas; letra isolada é insuficiente.

## Aplicação mínima

Adicionar unicidade composta de (aluno_id, curso), mantendo ID como chave primária e aluno_id como chave estrangeira. Inserir (11, 1, BD) hoje é aceito; com essa restrição adicional duplicaria (1, BD) e seria rejeitado. Unicidade composta não verifica existência do aluno: (11, 99, BD) pode ser único e ainda órfão. Aceitar descrição equivalente, sem exigir sintaxe SQL.

## Checkpoint: explicar

Primária: ID 10 duplicado; estrangeira: aluno_id 99 sem Alunos correspondente; regra de preenchimento: curso vazio. Identidade da linha, validade de referência e condição local são verificações distintas. Tentativa rejeitada preserva (10, 1, BD), sem inserção parcial; isso não prova transações de múltiplas operações.

## Checkpoint: transferir

Pedidos.id único e não nulo; cliente_id referencia Clientes.id; total numérico com total >= 0. A instância vazia não muda a referência: pedido (7, 99, 20) falha porque cliente 99 não existe, embora ID 7 seja novo e 20 não negativo. Desativar regras permite gravar, mas deixa pedido órfão; não cria cliente nem preserva integridade. Não inventar unicidade de cliente_id: um cliente pode ter vários pedidos.
