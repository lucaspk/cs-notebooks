# Gabarito — 11 · Circuit breaker

## Pré-teste

Não. A rejeição é uma decisão local e não evidencia reparo remoto. É preciso sondagem ou outra observação explicitamente definida.

## Previsão

Rejeita2,3,5,6. Sondagem4 falha e impõe nova espera até7; o estado local não conhece a recuperação5 sem observá-la. Chamadas0,1,4,7,8,9; seis remotas, três sucessos.

## Comparar cenários

Desativado faz10 chamadas, cinco sucessos em5–9. Com espera1 faz10 chamadas, cinco sucessos: há sondagem a cada tick depois de abrir, sem ticks bloqueados. Menor espera pode perder a proteção nesta agenda.

## Múltipla escolha e justificativa dupla

B correta: sucesso da sondagem fecha e zera falhas. A apenas permite testar, não prova saúde. C não consulta a dependência e não mede recuperação.

## Aplicação mínima

Exigir escopo por dependência, regra de falha, limite e estados observáveis. Evitar considerar recusa de negócio como defeito de transporte sem contrato; orçamento e fallback devem ser explícitos.

## Checkpoint: explicar

Em0 fica fechado com uma falha;1 abre;2/3 bloqueia;4 sonda e reabre;5/6 bloqueia;7 fecha após sucesso. A espera protege a dependência e retarda a descoberta: troca causal, não garantia de disponibilidade.

## Checkpoint: transferir

Não: mil processos podem lançar mil sondagens. Propor limite de concorrência, dispersão de tempo e métricas agregadas; coordenação de sondagens tem custo e depende do projeto.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
