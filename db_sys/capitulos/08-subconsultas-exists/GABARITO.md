# Gabarito — Subconsultas e EXISTS

## Pré-teste
Quais alunos pede existência e identidade de aluno: uma linha por aluno, supondo Alunos com chave. Listar matrículas pede fatos individuais, podendo ter várias linhas por aluno.

## Previsão
Com extra e BD correlacionado: EXISTS Ana,Bia; JOIN Ana,Ana,Bia; NOT EXISTS Caio. Sem correlação: BD existe globalmente, então EXISTS mantém Ana,Bia,Caio e NOT EXISTS fica vazio. JOIN não correlacionado com extra tem3×3=9 pares no curso BD.

## Comparação
BD correlacionado EXISTS1,2 e NOT EXISTS3; SO correlacionado EXISTS1 e NOT EXISTS2,3; ZZ correlacionado EXISTS vazio e NOT EXISTS1,2,3. Sem correlação: BD/SO têm EXISTS todos e NOT EXISTS vazio; ZZ inverte. EXISTS e NOT EXISTS particionam as linhas externas, sem sobreposição. Extra altera pares no JOIN, não existência em BD.

## Múltipla escolha
A correta. B confunde teste booleano com expansão de pares. C confunde pelo menos uma linha com exatamente uma. SELECT 1 não muda essa regra.

## Aplicação
SELECT a.id,a.nome FROM Alunos a WHERE NOT EXISTS (SELECT 1 FROM Matrículas e WHERE e.aluno_id=a.id AND e.curso='SO'); retorna Bia,Caio. Sem correlação, como existe SO para Ana, NOT EXISTS é falso para todos. Exigir o vínculo externo e curso no predicado interno.

## Checkpoint
Correlação usa valor da linha externa; existência verifica se a subconsulta resulta em alguma linha. SELECT1 projeta uma constante e não exige uma só linha. JOIN é útil para apresentar colunas e fatos correspondentes da direita, preservando multiplicidade quando necessária.

## Transferência
WHERE EXISTS (SELECT 1 FROM Pagamentos p WHERE p.pedido_id=pedido.id AND p.status='confirmado'). NOT EXISTS com o mesmo vínculo e status seleciona sem confirmado, inclusive pedidos sem nenhum pagamento ou só com pendentes. Não procurar apenas existência de qualquer pagamento no sistema.
