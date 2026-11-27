# Gabarito — Processo principal e sinais

## Pré-teste

Não. Ela precisa receber/tratar, ter prazo suficiente e cumprir protocolo de persistência.

## Exemplo trabalhado

Ele pode se tornar o principal que recebe sinal e não encaminhá-lo ao filho; a aplicação não inicia a limpeza esperada.

## Previsão

Com entrega: gracioso em 4. Sem entrega: forçado em 6, sem garantia de limpeza.

## Comparação

Com prazo 6 é forçado em 6. Com prazo 8 conclui em 8, porque igualdade é aceita explicitamente; em sistemas reais há temporização e corrida.

## Transferência

Processo principal, árvore de processos, encaminhamento/tratamento do sinal, bloqueios na limpeza e reaping. Prazo maior não resolve sinal que nunca chega.

## Checkpoint

Interromper pode ser gracioso/forçado; restart retoma a mesma instância/camada após parar/iniciar; recreate usa outra instância e camada nova. Dados externos e durabilidade têm contratos próprios.

## Múltipla escolha e justificativa dupla

Correta: C.

- A: Seleção de imagem não garante rotina de parada.
- B: Detach é relação com terminal, não handler da app.
- C: São as duas condições conjuntas do laboratório.
- D: Envio sem recepção/tratamento não conclui limpeza.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Sinais e handlers são booleanos, sem PID1 real, filhos, zombie reaping, falha durante limpeza ou política de restart. Não fixa sinal/timeout universal do Docker; estes são configuráveis. Fronteira temporal de igualdade é convenção do modelo.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
