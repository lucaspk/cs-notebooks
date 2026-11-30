# Gabarito — NULL e lógica de três valores

## Pré-teste
Não conseguir confirmar idade >= 18 não demonstra idade < 18. Falta a idade; ausência deve permanecer distinta de um valor abaixo do limiar. Aceitar formulação sem a palavra UNKNOWN.

## Previsão
p OR NOT p mantém Ana, Caio e Davi, que têm idade conhecida: TRUE OR FALSE ou FALSE OR TRUE dão TRUE. Para Bia, UNKNOWN OR UNKNOWN dá UNKNOWN e é descartado. Informar 20 torna p TRUE para Bia e a expressão composta TRUE: quatro pessoas passam. Não confundir ausência com FALSE.

## Comparação
age = NULL: UNKNOWN para as quatro linhas, nenhuma passa. IS NULL: TRUE só para Bia; IS NOT NULL: TRUE para Ana, Caio e Davi. age >= 18: Ana TRUE, Bia UNKNOWN, Caio e Davi FALSE. NOT: Ana FALSE, Bia UNKNOWN, Caio e Davi TRUE. Limiar 0: idades conhecidas, inclusive zero, passam; Bia permanece UNKNOWN, sem converter ausência em zero. Comparar com a idade informada separadamente.

## Múltipla escolha
A correta. B erra o NOT de UNKNOWN e a regra de WHERE: FALSE não é mantido. C inventa conversão para zero e mecanismo de privacidade que não fazem parte da semântica apresentada. Exigir justificativa de ambas as erradas.

## Aplicação mínima
WHERE NOT (age >= 18) OR age IS NULL. Entram Bia, Caio e Davi. Para Bia: UNKNOWN OR TRUE = TRUE; para Caio/Davi TRUE OR FALSE = TRUE. Ana tem FALSE OR FALSE. Incluir ausentes para revisão não demonstra que são menores: identificar motivo da inclusão evita classificação indevida. Aceitar condição equivalente com justificativa explícita.

## Checkpoint
Comparações com NULL, inclusive = NULL, dão UNKNOWN; IS NULL testa a ausência e dá TRUE/FALSE. p OR NOT p com p UNKNOWN permanece UNKNOWN. WHERE descarta UNKNOWN e FALSE, portanto observar descarte não distingue as duas causas.

## Transferência
Leitura conhecida >=10: alarme confirmado; leitura conhecida <10: abaixo do limiar; IS NULL: medição ausente, requer política de falha/alerta própria. Zero é conhecido e abaixo de 10. Não afirmar que ausência é segura nem que deve ser convertida automaticamente a zero. Aceitar política conservadora de alarme para ausência se rotulada como falta de dados, não medida confirmada.
