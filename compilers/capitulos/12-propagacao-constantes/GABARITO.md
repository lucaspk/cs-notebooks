# Gabarito — Propagação e dobramento de constantes

## Pré-teste
pretest: Não: x pode ser atribuído de novo, sombreado ou chegar por outro caminho.

## Exemplo trabalhado
worked-observation: A multiplicação só fornece um valor sem efeito externo; const 6 fornece o mesmo. print é a observação que deve permanecer.

## Previsão
predict: x passa de 2 a3; x*3 dobra para 9. O fato antigo é substituído pelo novo, não reutilizado como2.

## Comparação
compare: div permanece quando sua avaliação antecipada falha. Blocos reiniciam os fatos para evitar usar constantes de caminhos que talvez não cheguem ao ponto.

## Transferência
design-transfer: Com2/3 não há constante única. Com2/2 seria possível conhecer2 mediante análise de junção; o algoritmo atual não faz essa análise e pode perder a oportunidade com segurança.

## Checkpoint
checkpoint-explain: Propagar leva fatos aos usos; dobrar executa uma operação conhecida no compilador. 1/0 permanece para falhar no ponto de execução original; laços/junções limitam fatos.

## Múltipla escolha e justificativa dupla
Correta: D.
A: Divisão por zero é observável e não ganha valor arbitrário.
B: Uma execução não cobre todos os caminhos nem entradas.
C: Atribuições e identidades distintas invalidam essa regra global.
D: Correta: fato local e operação segura fornecem a justificativa.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Constprop intrabloco, sem SSA, análise global ou eliminação de ramos. Falhas aritméticas são mantidas, não reportadas como erro estático. Segurança de DCE/fold pressupõe IR produzida pelo frontend, não sequências arbitrárias com leituras indefinidas. Não mede ganho real de CPU.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
