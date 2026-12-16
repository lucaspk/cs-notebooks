# Gabarito — 10 · Backpressure

## Pré-teste

Não. Pode deslocar espera para produtores e outras filas; é preciso observar a demanda completa.

## Previsão

Backpressure:18=12+2+4+0. Rejeição:18=12+2+0+4. Buffer:18=12+6+0+0; pico8. Pendentes externas versus rejeitados distinguem os dois controles limitados.

## Comparar cenários

Serviço3/capacidade4 serve18 e não acumula. Capacidade1 limita admissão a1 por tick, serve6 e deixa12 externos em backpressure. A ordem admissão→serviço e a capacidade explicam a utilização menor.

## Múltipla escolha e justificativa dupla

B correta. A oculta espera a montante e demanda descartada. C remove evidência de perda e não altera a capacidade nem a conservação.

## Aplicação mínima

Exigir capacidade/taxa, comportamento quando sem crédito e métricas de espera/cancelamento/rejeição. Se produtor desacelera geração de fato, separar demanda desejada de gerada; não confundir fila externa invisível com ausência de demanda.

## Checkpoint: explicar

18−12=6. Esse saldo deve estar em filas internas/externas ou rejeições; nenhuma política pode fazê-lo desaparecer sem mudar os dados de entrada ou atendimento.

## Checkpoint: transferir

Não há evidência suficiente de estabilidade fim a fim. Medir tarefas externas, idade/latência total, geração, taxa de serviço, rejeições e cancelamentos. Crescimento contínuo fora do servidor também é acúmulo e precisa de admissão/orçamento.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos que respeitem o contrato e explicitem os limites. Resultado sem argumento é parcial; extrapolar este modelo para garantia universal não atende ao objetivo.
