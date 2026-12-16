# Gabarito — Serviços de coordenação

## Pré-teste

Não. Um aviso pode exigir releitura e não ser um fluxo completo de alterações; o contrato específico da API precisa ser conhecido.

## Previsão

Cache30 e A1 rejeitada. Desativar releitura deixa cache10, mas fencing continua rejeitando A1; são mecanismos distintos.

## Comparar cenários

Sem releitura há cache antigo. Sem fencing e com expiração, A1 é aceita depois de B2. Sessão ativa não inclui B e permite A no prefixo; isso não prova segurança após uma troca futura.

## Múltipla escolha e justificativa dupla

A correta. B confunde notificação com registro completo de eventos. C atribui ao coordenador controle automático sobre requisições de recursos externos.

## Aplicação mínima

Exigir leitura/registro sem janela perdida conforme API, rearme de watches convencionais, revalidação na reconexão e fencing no destino para titularidade. Não implementar apenas um callback que confia em cache eterno.

## Checkpoint: explicar

A mensagem pode estar em trânsito ou a thread antiga pode continuar executando. O coordenador não revoga atomicamente o estado de todos os destinos; estes precisam rejeitar autoridade antiga.

## Checkpoint: transferir

Não. Watch não resolve resultado incerto de uma operação externa. Usar identidade, consulta de resultado e deduplicação conforme contrato, preservando a distinção entre estado observado e efeito executado.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
