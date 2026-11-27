# Gabarito — CDN: proximidade, frescor e revalidação

## Pré-teste (`pretest`)

Não. Miss e revalidação podem consultar origem. A cópia pode continuar fresca pela política durante algum tempo após atualização; proximidade e atualidade são dimensões diferentes.

## Previsão (`predict`)

Sem mudança: 0 MISS/v1/290, 20 HIT/v1/100, 60 revalidação 304/v1/210, 61 HIT/v1/100. Com mudança: 0 e 20 iguais; 60 recebe 200/v2/290 e 61 HIT/v2/100. Nos dois casos há duas consultas à origem.

## Comparar (`compare`)

private/no-store não permitem armazenamento neste cache compartilhado, portanto quatro consultas à origem e 290 ms cada nos defaults. private ainda pode permitir cache privado; no-store proíbe armazenar. Reduzir RTT até borda reduz componente local, sem retirar a verificação da versão na origem.

## Múltipla escolha (`mc-why`, `mc-others`)

A. B supõe invalidação global automática; C confunde distância com atualização da cópia; D viola restrição de armazenamento compartilhado de private.

## Transferência (`design`)

Arquivos imutáveis com URL versionada podem usar frescor longo, desde que referências apontem à nova versão e versão antiga continue disponível durante transição. Perfil exige política cuidadosa, por exemplo private/no-store conforme sensibilidade e necessidade. TTL longo reduz consultas mas prolonga cópias antigas sem invalidação; revalidação paga origem, podendo evitar transferência do corpo entre origem e borda.

## Checkpoint (`checkpoint`)

Frescor é permissão temporal de reutilização; invalidação remove cópia antes do prazo; revalidação consulta condição de versão; proximidade reduz caminho. 304 evita corpo origem→borda, sem evitar consulta nem envio borda→cliente. private/no-store fazem bypass da borda; o lab não representa cache privado.
