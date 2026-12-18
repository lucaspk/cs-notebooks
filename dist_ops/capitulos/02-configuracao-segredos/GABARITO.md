# Gabarito — Configuração e segredos

## Pré-teste

Não. Variáveis podem vazar em diagnósticos, dumps e processos; segredo exige controle de distribuição, acesso e ciclo de vida. Configuração pública e capacidade sensível são categorias distintas.

## Previsão

Report com referência e política estreita: referência negada, nada carregado, conexão recusada. Na imagem, carrega sem consultar o resolvedor e conecta se a credencial é válida; artefato passa a ser superfície de exposição.

## Comparar cenários

Política ampla permite report carregar; estreita nega. Credencial revogada impede conexão mesmo com leitura autorizada. Diagnóstico expõe conteúdo somente quando foi carregado, independentemente da validade no banco.

## Múltipla escolha e justificativa dupla

A correta, pois separa identidade, autorização, validade e exposição. B confunde codificação reversível com proteção de confidencialidade e mantém segredo no artefato. C ignora a validação independente e revogação no destino.

## Aplicação mínima

Exigir referência específica, política checkout→obter e report→negar, configuração pública sem credencial e injeção em execução. Mudança requer entrega da nova referência/valor ao processo e validação de conexão, sem afirmar que todos os processos recarregam automaticamente. Diagnóstico deve ser inspecionado por conteúdo e sanitização, sem registrar valores reais.

## Checkpoint: explicar

A imagem já transportou uma cópia; a consulta negada controla só o caminho do resolvedor. Revogar a cópia no destino e restringir acesso aos artefatos são problemas adicionais.

## Checkpoint: transferir

O atacante pode usar a capacidade em memória. Reduzir ações e recursos da identidade e da credencial, isolar workloads, limitar tempo de validade e revogar no destino. Omitir logs protege uma superfície, não um processo comprometido.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar as hipóteses e preservar o contrato. Não aceitar extrapolação de uma agenda finita como garantia de produção.
