# Gabarito — Armazenamento cloud

## Pré-teste

Não necessariamente. Réplicas podem aplicar a mesma exclusão. Histórico recuperável requer retenção de versões, backup ou mecanismo com contrato explícito. Não confundir tolerância a perda física com proteção contra alteração lógica autorizada.

## Previsão

Object é compatível com objetos completos. Exclusão sem backup deixa dado ausente, sem cópia recuperável. Com backup isolado restaura v1, não v2. Se exclusão estiver desligada, corrente é v2 e não é necessário restaurar a cópia antiga para manter estado corrente.

## Comparar cenários

Tabela de compatibilidade: objects→object, database→block, shared→file nos contratos definidos; outras combinações exigiriam adaptação não modelada. Interface compatível não impede exclusão: backup isolado muda recuperação para v1. Sem exclusão, v2 permanece mesmo se há backup mais antigo.

## Múltipla escolha e justificativa dupla

A correta: separa operações e histórico. B ignora interfaces e semântica: substrato físico comum não oferece mesmas operações. C supõe histórico que réplicas correntes não retêm automaticamente e ignora propagação de exclusão. Exigir ponto de recuperação e evidência de restauração.

## Aplicação mínima

Imagens podem usar chave/API; banco requer disco e controle de um escritor; arquivos compartilhados requerem contrato apropriado de filesystem. Para cada um, especificar versões/pontos retidos, isolamento, permissões de exclusão e teste de restauração. Se v2 não pode ser perdida, backup só de v1 é insuficiente; exigir outro ponto ou logs recuperáveis.

## Checkpoint: explicar

O snapshot foi tomado antes de v2. Não há log ou versão adicional retida no experimento. Recuperar v1 é sucesso técnico da cópia, mas pode violar requisito de perda aceitável do negócio; avaliar objetivo contra o histórico concreto.

## Checkpoint: transferir

Verificar coordenação de escritores, locking, coerência/cache e suporte do filesystem/banco para armazenamento compartilhado. Multi-attach descreve conexão de volume, não protocolo de concorrência. Dois escritores sem coordenação podem corromper estado; não deduzir segurança da conexão física/lógica.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
