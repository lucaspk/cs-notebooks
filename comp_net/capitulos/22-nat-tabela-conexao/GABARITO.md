# Gabarito — NAT: endereço público e associações de portas

## Pré-teste (`pretest`)

Sim. A associação inclui IP interno e porta, e o tradutor escolhe portas públicas distintas; o retorno consulta essa tabela.

## Previsão (`predict`)

.10:5000→198.51.100.7:40000; .11:5000→:40001. Aos 10, retorno 40000 vira .10:5000; aos 30, a associação expirou. Entrada 8080 sem encaminhamento é descartada; com encaminhamento vai a .50:80, inclusive após expirar o pool dinâmico.

## Comparar (`compare`)

Os dois primeiros clientes recebem 40000 e 40001; os demais não têm porta disponível e sua saída é descartada. Aumentar pool permite mais associações, sem cifrar conteúdo. TLS protege o canal entre seus pontos de término.

## Múltipla escolha (`mc-why`, `mc-others`)

C. A inventa broadcast de transporte; B não usa uma associação determinística; D inventa decriptação e autenticação que NAPT não fornece.

## Transferência (`design`)

Exemplo: 198.51.100.7 UDP/8080→192.0.2.50 UDP/80; permitir somente o tráfego necessário no firewall e verificar processo, porta, rota de retorno e endereço estável. Um túnel de saída pode fornecer outro caminho com relé e autenticação próprios; depende de infraestrutura e não é simulado aqui.

## Checkpoint (`checkpoint`)

Ida altera origem IP/porta; retorno altera destino IP/porta. Portas públicas distintas identificam IPs internos distintos mesmo com mesma porta 5000. Sem associação não há alvo de tradução; expiração remove alvo antes existente; firewall pode negar mesmo quando tradução é possível.
