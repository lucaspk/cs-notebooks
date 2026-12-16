# Gabarito — Particionamento de dados

## Pré-teste

Não. Frequência e custo podem diferir muito por chave; mesma cardinalidade não implica mesma carga.

## Previsão

Faixas4,24,4; hash4,4,24. Intervalo4–7: uma partição por faixas e três por hash. Igualdade5–5: uma em ambos.

## Comparar cenários

Sem extra, quatro chaves/pedidos por partição. Com20 extras, pico24 em ambos os métodos; só muda o dono. Intervalo por hash espalha consulta, igualdade permite roteamento direto.

## Múltipla escolha e justificativa dupla

B correta. A exige subdivisão/replicação de leitura ou outro mecanismo, ausente. C ignora perda de localidade do intervalo no hash.

## Aplicação mínima

Exigir regra de dono, consulta alvo e risco de skew. Subdividir um cliente pode distribuir carga, mas exige fan-out/agregação; cache/replicação de leitura envolve invalidação e não divide automaticamente escritas.

## Checkpoint: explicar

Particionamento divide grupos; replicação copia dados. Cardinalidade conta chaves, carga conta frequência vezes custo.

## Checkpoint: transferir

O predicado de tempo não determina dono por usuário. O plano precisa consultar múltiplas partições e combinar resultados, ainda que cada uma armazene o mesmo volume.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
