# Gabarito — 04 · Jitter

## Pré-teste

Não. A mesma duração para todos mantém as ondas alinhadas, embora mais espaçadas.

## Previsão

Fixo: oito retries por tick em cada uma das duas ondas. Full jitter não garante pico1; há poucas posições discretas e as esperas podem coincidir.

## Comparar cenários

Semente1: fixo pico4, full pico2. Outras sementes geram outras agendas e podem continuar concentradas. A observação é finita; justificar distribuição em produção exige medir várias condições e limites.

## Múltipla escolha e justificativa dupla

B correta. A promete ausência de colisão que o próprio exemplo refuta. C confunde redistribuição de chegadas com aumento de serviço.

## Aplicação mínima

Exigir limites e observação da demanda agregada, sem prometer espalhamento perfeito. Mesma semente reiniciada em todos pode recriar a sincronização; uma política deve separar sequências por cliente e controlar a carga total.

## Checkpoint: explicar

O número é clientes×rodadas nos dois modos; só mudam os instantes. A primeira chamada comum em0 não entra no pico, portanto a métrica não mede toda a rajada da frota.

## Checkpoint: transferir

Dispersar o início periódico ou a reconexão dentro de uma janela permitida; respeitar deadline de negócio e ordem de dependências. Jobs com hora contratual fixa podem precisar de admissão e capacidade reservada em vez de atraso arbitrário.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos que respeitem o contrato e explicitem os limites. Resultado sem argumento é parcial; extrapolar este modelo para garantia universal não atende ao objetivo.
