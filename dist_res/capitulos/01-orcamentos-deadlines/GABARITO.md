# Gabarito — 01 · Orçamentos e deadlines

## Pré-teste

Não. Durações locais reiniciadas acumulam espera e não limitam o percurso completo. É necessário incluir o tempo gasto, o restante e as hipóteses de cancelamento.

## Previsão

Propagada: início3, orçamento4, cancela em7, sem efeito. Reiniciada: orçamento8, efeito em9, resposta10, sem sucesso do cliente. Com serviço4: efeito7/resposta8 em ambas.

## Comparar cenários

Serviço5, reserva0: orçamento5, efeito8, resposta9, cliente fora do prazo. Reserva1: orçamento4, interrompe em7 sem efeito. O trânsito de volta consome a unidade não reservada.

## Múltipla escolha e justificativa dupla

B correta: conserva a conta fim a fim. A soma durações novas e aceita trabalho tardio. C pode ampliar consumo de recursos e não preserva o teto original.

## Aplicação mínima

Exigir uma soma com todas as parcelas e orçamento não negativo. Exemplo: prazo20, API3, ida ao banco1, retorno1 e reserva final2 deixam13 para o banco. Com zero não iniciar trabalho útil que não cabe; declarar erro/cancelamento e o contrato do efeito.

## Checkpoint: explicar

No exemplo reiniciado, efeito9 e resposta10 são posteriores ao deadline8. Mesmo efeito8 não basta se o retorno custa1. Receber no próprio limite conta como sucesso neste lab.

## Checkpoint: transferir

Sem cooperação o timeout não impede efeito tardio; será necessário consultar estado por identidade ou compensar. Relógios não alinhados impedem interpretar timestamps crus como orçamento comum sem hipóteses; usar duração restante contabilizada e mecanismos de propagação apropriados.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos que respeitem o contrato e explicitem os limites. Resultado sem argumento é parcial; extrapolar este modelo para garantia universal não atende ao objetivo.
