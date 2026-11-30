# Gabarito — SELECT: projeção e filtro

## Pré-teste
Não. WHERE pode usar age mesmo se SELECT exibir somente course. Separar critério de inclusão da apresentação.

## Previsão
Mínimo 21: só Davi, ID 4, curso BD, uma linha. Sem filtro: quatro linhas [BD, SO, BD, BD] na apresentação didática. DISTINCT course resulta em duas linhas, BD e SO, sem ordem SQL garantida.

## Comparação
Mínimo 18 passa IDs 1,3,4; sem filtro passa 1,2,3,4. course sem DISTINCT tem 3/4 linhas; com DISTINCT tem 1/2. name tem 3/4 com ou sem DISTINCT neste conjunto; linha completa também, pois IDs são únicos. DISTINCT compara a tupla projetada inteira. Não modifica a tabela base.

## Múltipla escolha
A correta: cada linha aprovada contribui BD. B aplica a semântica de conjunto da projeção relacional ao SELECT SQL sem DISTINCT. C confunde coluna de filtro com colunas de saída. Exigir as duas refutações e o número de linhas.

## Aplicação mínima
SELECT name FROM Alunos WHERE age >= 21; resultado Davi. Consulta não modifica Alunos. DISTINCT name pode juntar homônimos distintos, pois descarta identidade e conserva apenas nome; usar ID quando for necessário distinguir pessoas.

## Checkpoint
WHERE escolhe linhas; SELECT define colunas de saída; DISTINCT elimina repetições da tupla selecionada. Linha completa com ID único permanece distinta, então não há redução neste conjunto. Não afirmar que SQL ordena por ID automaticamente.

## Transferência
Cada linha representa uma venda; projetar cidade com DISTINCT colapsa vendas diferentes e perde multiplicidade. Lista de cidades distintas é apropriada para saber quais cidades foram atendidas, não quantas vendas ocorreram. Não exige conhecer sintaxe de agregação ainda.
