# Gabarito — JOIN e cardinalidade

## Pré-teste
Não: aluno e curso exigem uma linha por par correspondente; Ana contribui duas e Bia uma. Não confundir entidade com linha do resultado.

## Previsão
Com extra: Ana 3, Bia 1, Caio 0, total 4. Produto cartesiano: 3 alunos × 4 matrículas = 12. Alterar o vínculo muda quais pares são válidos, sem mudar as tabelas de entrada.

## Comparação
Sem extra: chave 3 e cartesiano 9; com extra: chave 4 e cartesiano 12. Filtrando BD, sem extra restam duas matrículas, chave 2 e cartesiano 6; com extra restam três, chave 3 e cartesiano 9. No vínculo por chave, contar 2/1/0 com extra e BD. Caio tem zero por chave mesmo com matrículas em outras linhas.

## Múltipla escolha
A correta: matrículas 10 e 11 formam dois pares com aluno 1. B confunde repetição de identidade no resultado com alteração ou violação da tabela base; Alunos permanece único por ID. C inventa uma garantia de cardinalidade que INNER JOIN não tem. Refutar ambas.

## Aplicação
Selecionar aluno.id, aluno.nome, matrícula.id e matrícula.curso, com aluno.id = matrícula.aluno_id. Matrícula.id distingue os dois fatos no mesmo curso. DISTINCT nome pode colapsar fatos e homônimos; não é correção do vínculo.

## Checkpoint
Sem extra: 2+1+0=3. Sem correspondência contribui zero. Unicidade à esquerda não impede várias referências à direita, portanto não limita o resultado a uma linha por aluno.

## Transferência
Cliente 7 contribui três pares e cliente 8 zero. ON Clientes.id = Pedidos.cliente_id. Evitar relação apenas por coincidência de posição ou produto cartesiano.
