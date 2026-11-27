# Gabarito — Firewall: regras e estado de tráfego

## Pré-teste (`pretest`)

Não necessariamente. O firewall pode aceitar a tupla reversa de uma saída permitida enquanto seu estado estiver ativo, mantendo bloqueio de outras entradas.

## Previsão (`predict`)

Padrão: retorno aos 10 passa. Entrada antecipada para 5000 é descartada sem estado. Aos 30 o estado expira e o retorno é descartado. Outro IP remoto não corresponde e também é descartado, mesmo aos 10.

## Comparar (`compare`)

Saída negada não cria estado; entrada 5000 é descartada, mas 8080 passa pela exceção. Saída permitida cria apenas a tupla específica; retorno correspondente passa, enquanto 8080 continua bloqueada sem regra própria.

## Múltipla escolha (`mc-why`, `mc-others`)

A. B ignora os campos remotos da tupla; C confunde protocolo de datagramas com autenticação criptográfica; D inventa regra permanente e abrangente.

## Transferência (`design`)

Permitir protocolo/porta e destinos internos exatos; restringir origens quando houver requisito, mantendo política padrão. Autenticar e autorizar requisições na aplicação, idealmente com proteção criptográfica apropriada. Observar decisão e tupla no firewall, presença do pacote no destino e estado do serviço, sem concluir causa só por timeout.

## Checkpoint (`checkpoint`)

Resposta corresponde à tupla reversa ativa; entrada nova precisa de regra; estado expirado deixa de autorizar; exceção permite o serviço independentemente de saída anterior. Tupla não é credencial nem valida conteúdo. Firewall pode funcionar sem NAT, inclusive em IPv6.
