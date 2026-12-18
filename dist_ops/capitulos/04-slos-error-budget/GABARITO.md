# Gabarito — SLOs e error budget

## Pré-teste

Sim. Sucesso funcional, correção e tempo são dimensões distintas; o indicador precisa refletir o contrato e explicitar quais eventos são elegíveis.

## Previsão

18 ruins,10 de orçamento,−8 de saldo;982 bons,98,2%, burn1,8. Nos recentes,2 erros também são lentos:6+6−2=10. Somar categorias sem interseção contaria pedidos repetidos.

## Comparar cenários

Recentes:10/200 ruins=5%, orçamento2, saldo−8 e burn5. Janela completa só status:10 erros e saldo0 com99%; aparenta cumprir, mas abandona latência. Não aceitar redefinição silenciosa como melhoria de serviço.

## Múltipla escolha e justificativa dupla

A correta: contrato observável e política transparente. B exclui justamente falhas elegíveis, viciando denominador e resultado. C muda o significado do indicador sem corrigir experiência; eventual revisão exige acordo explícito, não maquiagem.

## Aplicação mínima

Exigir compras reais elegíveis, janela definida, bom=sucesso dentro de um limite, objetivo e fonte de borda. Política deve nomear responsáveis e ações quando consumo exceder limite, como conter risco e priorizar recuperação. Não deduzir uma política universal de uma única amostra; evidenciar impacto e limitações.

## Checkpoint: explicar

Eventos são discretos; o orçamento é tolerância matemática fracionária. Zero eventos ruins cabe, um não. Não arredondar0,2 para1 nem prometer falha parcial de uma requisição.

## Checkpoint: transferir

Não. Sondas não pertencem à população acordada; misturá-las dilui impacto sem melhorar compras. Medir sondas separadamente e manter o mesmo conjunto elegível no numerador e denominador.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar as hipóteses e preservar o contrato. Não aceitar extrapolação de uma agenda finita como garantia de produção.
