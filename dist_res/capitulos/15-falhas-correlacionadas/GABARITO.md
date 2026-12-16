# Gabarito — 15 · Falhas correlacionadas

## Pré-teste

Não. Podem compartilhar zona, configuração ou serviço indispensável; a independência é uma hipótese que precisa de análise, não consequência da contagem.

## Previsão

Falha de nó: ambos os posicionamentos deixam2 nós,capacidade6. Falha de zona: juntas deixam0; distribuídas deixam2,capacidade6. Com demanda5, servem5 quando há6 de capacidade.

## Comparar cenários

Distribuídas com zona falha e demanda8: dois vivos,capacidade6,servidos6,rejeitados2. Dependência comum indisponível: zero vivos/capacidade/servidos,rejeitados8. São mecanismos diferentes de perda de atendimento.

## Múltipla escolha e justificativa dupla

C correta. A ignora domínio comum e capacidade. B usa independência sem evidência e pode subestimar falha conjunta; este lab não calcula probabilidades.

## Aplicação mínima

Exigir mapa de dependências, evento concreto por domínio e conta de capacidade. Exemplos: credencial revogada ou banco único atinge APIs de todas as zonas. Diferenciar independência física de lógica.

## Checkpoint: explicar

Serviço por nó C define capacidade total2C. Com C3, demanda5 cabe e8 deixa2 rejeitadas; com C2 até demanda5 excede4. Estar vivo não implica suportar todo o tráfego.

## Checkpoint: transferir

Não. Propor rollout gradual por célula/domínio, validação e interrupção/reversão com versão anterior compatível; a política precisa ser testada no modelo e observada em produção.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
