# Gabarito — Dependências e normalização

## Pré-teste
Não. Atualizar só uma cópia pode deixar docentes diferentes no mesmo curso. A regra curso→docente exige concordância em todas as linhas válidas.

## Previsão
Tabela única, atualização parcial: (1,BD,Nina) e (2,BD,Lia) violam curso→docente; atualização no catálogo separado muda o único fato de BD e ambas as matrículas consultadas mostram Nina. Decomposição ruim na base original reconstrói5 tuplas:3 originais mais(1,BD,Rui) e(1,SO,Lia), espúrias.

## Comparação
Atualização completa da tabela única remove conflito, mas exige manter ambas as cópias; parcial deixa conflito. Estrutura separada requer uma atualização de Cursos. Excluir SO na tabela única perde o fato de Rui; separada mantém Cursos(SO,Rui) sem matrícula. Criar REDES sem aluno é rejeitado no modelo único com chave de matrícula não nula; separado aceita o catálogo sem criar matrícula. Decomposição correta produz3 originais e zero espúrias; ruim5 e duas espúrias. Essa seção sempre usa a base original, não o estado após operação.

## Múltipla escolha
A correta: o curso comum é chave no catálogo e determina o docente. B ignora que associações entre valores também são informação. C contradiz a base: aluno1 tem BD e SO, com docentes diferentes; junção por aluno cruza indevidamente esses fatos. Refutar ambas.

## Aplicação
Produtos(produto,nome_produto), chave produto; Itens(pedido,produto,quantidade), chave(pedido,produto), referência produto→Produtos.produto. JOIN pelo produto reconstrói cada item e seu nome; quantidade permanece no item porque depende do par. Não transferir quantidade para Produtos nem nome para uma tabela ligada só por pedido.

## Checkpoint
Dependência funcional deve valer para todos os estados legítimos por regra; ausência de conflito na amostra não prova a regra. Atualização parcial cria divergência; excluir último vínculo pode apagar fato independente; inserir fato sem vínculo pode exigir dado inventado. Sem checar recomposição, projeções podem perder associações e JOIN pode criar tuplas espúrias. Relação original viola2FN pela dependência parcial de docente em curso; nas duas relações propostas, determinantes não triviais são superchaves sob hipóteses declaradas, satisfazendo BCNF.

## Transferência
Não: vários docentes por curso invalidam curso→docente. Separar Cursos(curso,...) de Atribuições(curso,docente), com chave composta(curso,docente) e referência ao curso. Chave apenas curso em Atribuições bloquearia segundo docente. Não deduzir nova dependência aluno→docente da amostra.
