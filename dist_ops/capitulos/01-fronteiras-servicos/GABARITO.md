# Gabarito — Fronteiras de serviços

## Pré-teste

Não. Independência depende de contratos, donos dos dados, capacidade operacional e tolerância às falhas adicionais. É possível obter modularidade dentro de um processo antes de distribuí-lo.

## Previsão

Duas dependências remotas síncronas e pedido bloqueado. Com auditoria assíncrona: uma dependência remota síncrona, pedido concluído e uma intenção pendente, sob persistência atômica assumida.

## Comparar cenários

Assíncrono retira auditoria do caminho de espera; escrita cruzada continua acoplando mudanças de esquema. Monólito tem zero chamadas remotas neste exemplo e a interrupção remota não o afeta; donos podem continuar separados.

## Múltipla escolha e justificativa dupla

A correta: preserva reserva obrigatória e aceita atraso somente onde permitido. B confunde processo com responsabilidade e ignora contratos de dados. C perde auditoria se o envio falhar após confirmar o pedido; ausência de espera não garante entrega.

## Aplicação mínima

Exigir setas e donos explícitos, reserva antes de confirmação e intenção persistida atomicamente. Recuperação deve reenviar com identidade/deduplicação e monitorar pendências. Aceitar monólito modular para fronteiras instáveis ou custo operacional injustificado; apontar que a reserva entre serviços requer contrato próprio.

## Checkpoint: explicar

Mudanças na tabela podem invalidar consultas e escritas de consumidores mesmo sem mudar a API; os deploys passam a depender do esquema privado de outro dono.

## Checkpoint: transferir

Não basta a intenção local se o requisito exige prova de auditoria externa antes de confirmar. Adiar confirmação, adicionar estado pendente e protocolo de confirmação/recuperação ou renegociar a exigência; declarar disponibilidade sacrificada durante a interrupção.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar as hipóteses e preservar o contrato. Não aceitar extrapolação de uma agenda finita como garantia de produção.
