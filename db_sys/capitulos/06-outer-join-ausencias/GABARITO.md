# Gabarito — OUTER JOIN e ausências

## Pré-teste
Não. Um filtro posterior pode remover tanto notas insuficientes quanto linhas com NULL estendido; preservar ocorre no JOIN antes desse filtro.

## Previsão
Limiar 90 em ON: três linhas, uma por Ana/Bia/Caio, todas sem avaliação que satisfaça o ON. Em WHERE: zero linhas. Sem filtro, Bia tem avaliação_id 12 e nota NULL; Caio tem avaliação_id NULL. Nota sozinha não distingue a causa.

## Comparação
Sem filtro: 4 linhas em qualquer limiar. ON >=0: duas de Ana + Bia estendida + Caio estendido =4; ON >=60:3; ON >=90:3. WHERE >=0:2 de Ana; >=60:1 de Ana; >=90:0. Bia é UNKNOWN na comparação de nota; Caio também. WHERE não executa uma segunda preservação depois de descartar linhas.

## Múltipla escolha
A correta. B inventa restauração após WHERE: a preservação já aconteceu. C elimina alunos sem pares; ter aluno na tabela não cria avaliação. Explicar por que o ON deve incluir também o vínculo de identidade.

## Aplicação
LEFT JOIN Avaliações e ON a.id = e.aluno_id WHERE e.id IS NULL. Retorna só Caio, sem filtro de nota no ON. nota IS NULL retornaria Bia e Caio: ausência de valor não é ausência de registro. Não colocar nota>=60 no ON se o objetivo é detectar ausência de qualquer avaliação.

## Checkpoint
Sem par no ON produz uma linha estendida. Reprovada no WHERE é removida sem substituição. Bia possui avaliação 12 sem nota; Caio não possui avaliação. Com ON de nota, Bia pode se tornar sem par qualificado, o que não significa inexistência de qualquer avaliação.

## Transferência
Status pago no ON junto ao vínculo cliente_id preserva todos os clientes e anexa apenas pedidos pagos. No WHERE, clientes sem pedido pago são removidos; é outro objetivo. Não generalizar para qualquer predicado de WHERE.
