# Gabarito — 05 · Leases

## Pré-teste

Não. A validade da observação pode expirar antes do efeito; é necessário proteger a aplicação com hipóteses temporais apropriadas ou outra regra de autoridade.

## Previsão

Inicialmente A chega em7 e concessão expira5. Só checagem inicial deixa valor antigo final; rechecar antes de enviar e verificar no destino deixam valor novo. A obsolescência começa em5, não na chegada7.

## Comparar cenários

Pausa0,trânsito4: envia1 e chega5; rechecar no cliente deixa escrita antiga, destino rejeita. Trânsito3: chega4 e A pode escrever validamente, mas B escreve em5 e o valor novo termina final. Em[0,5),5 já está fora.

## Múltipla escolha e justificativa dupla

B correta. A ignora a validade inicial e as hipóteses em que leases funcionam. C é falsa: tempo segue durante pausa; não há relógio que retrocede no modelo.

## Aplicação mínima

Exigir validade e margens explícitas, quem pode emitir/renovar, trabalho em voo e verificação na aplicação. Não prometer que cancelar espera ou não renovar interrompe instantaneamente execução remota.

## Checkpoint: explicar

A pausa pode atravessar L entre checagem e envio; a rede pode atravessar L entre envio e aplicação. A regra de segurança precisa proteger o instante do efeito, não apenas uma observação anterior do cliente.

## Checkpoint: transferir

Sem limite e relação de relógios, não há evidência suficiente para validar a hipótese temporal. O próximo capítulo usa tokens monotônicos e validação persistente no recurso; isso tem outras hipóteses e não exige que o token represente horário.

Critério de correção: exigir condição, evidência do histórico e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
