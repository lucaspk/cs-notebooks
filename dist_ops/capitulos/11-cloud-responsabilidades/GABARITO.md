# Gabarito — Cloud: responsabilidades

## Pré-teste

Não. A operação de certas camadas muda de dono, mas o cliente ainda precisa configurar identidades, permissões e uso dos dados. Exigir uma tarefa concreta: remover uma concessão indevida no tenant não equivale a atualizar o host físico.

## Previsão

PaaS: SO é tarefa do provedor, portanto ausência do patch do cliente não marca lacuna dessa tarefa. IaaS: cliente opera SO; sem patch há lacuna. Em SaaS com acesso excessivo, cliente precisa corrigir política do tenant. Não inferir que o provedor está vulnerável a partir da ausência de patch do cliente.

## Comparar cenários

Acesso excessivo aparece nos três modelos. IaaS sem patch acumula também lacuna de SO. Restringir acesso remove apenas exposição modelada; preparar patch remove a lacuna de manutenção em IaaS. O resultado não atesta que toda a aplicação é segura.

## Múltipla escolha e justificativa dupla

A correta: atribui tarefas e mantém decisões de acesso/dados explícitas. B entrega ao fornecedor uma concessão do tenant que o contrato mantém com cliente. C confunde plataforma mantida com correção do código e semântica dos dados, ainda responsabilidades da aplicação.

## Aplicação mínima

Exigir modelo, tarefa, dono e evidência: inventário de versão/patch, revisão de dependências e código, auditoria de concessões e teste de recuperação. Aceitar SaaS se problema admitir aplicação pronta; não exigir implantação de código onde o contrato não oferece isso. Nomear quem age quando a evidência falha.

## Checkpoint: explicar

PaaS transfere operação do SO, mas a permissão excessiva continua na configuração do cliente. São mecanismos e responsáveis diferentes. Nenhuma troca de modelo remove automaticamente dados expostos, cópias já obtidas ou permissões herdadas.

## Checkpoint: transferir

Perguntar quais dados e versões são cobertos, janela e isolamento, quem pode excluir backups, como recuperar tenant/objeto e qual evidência prova restauração. Backup habilitado não garante recuperar o estado necessário dentro do prazo. Definir dono e critério de sucesso antes de depender do recurso.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
