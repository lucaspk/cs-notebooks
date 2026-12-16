# Gabarito — 07 · Consenso e limites

## Pré-teste

Não. Ausência de decisão em um prefixo é evidência limitada; uma prova exige quantificar modelos, protocolos e execuções admissíveis, inclusive requisitos de entrega e falha.

## Previsão

Esperar: decisões ausentes, sem violação de acordo observada, término ainda não observado. Decidir localmente: ambos terminam0/1, violando acordo. O prefixo não decide o que ocorre em todo futuro nem demonstra o teorema.

## Comparar cenários

Horizonte6 observa chegada6 e decisão0/0. Estabilização GST2 entrega até3 e decide dentro de4: mudou a hipótese temporal da agenda, não apenas uma configuração de timeout. Nenhum caso demonstra algoritmo tolerante a crash nem término para todas as execuções.

## Múltipla escolha e justificativa dupla

A correta, considerando consenso não trivial e demais hipóteses do resultado original. B troca não garantir toda execução por nenhuma execução e ignora mudanças de modelo. C confunde atraso observável com perda permanente, sem hipótese que permita a inferência.

## Aplicação mínima

Exigir premissas explícitas, segurança independente de suspeitas erradas quando prometida e progresso condicionado a conectividade/estabilização/quórum. Aleatoriedade exige especificar distribuição, adversário e tipo probabilístico de garantia; não basta citar um timer aleatório.

## Checkpoint: explicar

A mensagem pode chegar depois de4 e o prefixo continuar; para não-término é preciso execução infinita admissível. Um caso com chegada6 é apenas uma agenda bem-sucedida; outros atrasos/crashes continuam fora da evidência.

## Checkpoint: transferir

Não contradiz o resultado determinístico; também não prova garantia probabilística. Faltam algoritmo completo, hipóteses de escalonamento/falha e análise probabilística. Um teste finito é evidência de uma execução, não prova de todas as execuções ou probabilidade1.

Critério de correção: exigir condição, evidência do histórico e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
