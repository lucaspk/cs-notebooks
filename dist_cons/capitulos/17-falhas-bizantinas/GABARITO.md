# Gabarito — Falhas bizantinas

## Pré-teste

Não. A maioria crash assume comportamento obediente e persistente; equivoco exige hipóteses e regras adicionais.

## Previsão

Para4,1,3: interseção mínima2 e pelo menos1 correto. Com q2, mínimo0 e nenhum correto garantido; autenticar os votos não muda isso.

## Comparar cenários

3,1,3 tem corretos na interseção mas não alcança q sem o malicioso. 4,1,3 satisfaz ambas as condições geométricas; 4,1,2 permite certificados sem correto comum.

## Múltipla escolha e justificativa dupla

A correta. B ignora que o próprio dono de uma chave pode assinar duas mensagens. C substitui fases, regras de voto, mudança de vista e análise de progresso por uma conta necessária mas insuficiente.

## Aplicação mínima

Exigir ameaça e hipótese correspondentes, incluindo armazenamento/autenticação e teto f. Raft/Paxos crash não passam a BFT apenas por habilitar TLS; limites e procedimentos de recuperação precisam ser explícitos.

## Checkpoint: explicar

A primeira garante correto em toda interseção, sob regra de votos adequada. A segunda permite coletar votos mesmo se todos os bizantinos se calarem; rede ainda pode impedir progresso.

## Checkpoint: transferir

TLS autentica canal, não impede equivoco do endpoint comprometido. Esclarecer se é apenas crash, se existe componente confiável, qual segurança/progresso é prometida e qual modelo temporal está assumido.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
