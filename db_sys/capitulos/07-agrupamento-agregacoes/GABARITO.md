# Gabarito — Agrupamento e agregações

## Pré-teste
Há três registros de venda, mas somente dois valores conhecidos. A média conhecida é (10+20)/2=15; dividir por três suporia valor zero no ausente, o que não foi informado.

## Previsão
A:3/2/30/15; B:2/1/5/5; C:1/0/NULL/NULL para COUNT(*), COUNT(valor), SUM, AVG. WHERE>=10 conserva vendas 1 e 3; B e C deixam de ter linhas e não são grupos no GROUP BY. NULL é descartado como UNKNOWN, não convertido a zero.

## Comparação
Sem WHERE e HAVING>=1: A,B,C; >=3: A. Com WHERE>=10 e HAVING>=1: A com 2 linhas; >=3: nenhum. Filtro>=30: nenhuma venda. GROUP BY equipe: nenhum grupo mesmo com HAVING>=0. Global Todos: um resumo count0, known0, sumNULL, avgNULL, passa HAVING>=0; HAVING>=1 o remove.

## Múltipla escolha
A correta. B aplica exclusão de NULL ao COUNT(*) que conta linhas. C inventa substituição por zero e usa denominador errado. Refutar ambas, usando os valores 10 e20.

## Aplicação
GROUP BY equipe HAVING COUNT(*)>=2, sem WHERE de valor: A e B. Para pelo menos duas vendas com valor conhecido, HAVING COUNT(valor)>=2: somente A. O segundo predicado não é o controle de HAVING do laboratório; é uma proposta no papel com conceitos já definidos.

## Checkpoint
WHERE remove linhas antes de agregar; HAVING decide sobre resumos. COUNT(*) conta registros; COUNT(valor) ignora valores NULL. Um grupo só com NULL tem count(*) positivo, count(valor)0, sumNULL, avgNULL. Ausência de grupo é diferente de grupo sem valores conhecidos.

## Transferência
COUNT(*) audita três registros recebidos; COUNT(medição)=2 é denominador de AVG das conhecidas. Excluir ausentes antes da auditoria oculta incompletude de dados. Não concluir que média conhecida representa automaticamente todos os eventos reais.
