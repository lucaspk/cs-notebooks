# Mapeamento — Compiladores e execução

Fase curricular **2b**. **22/22 capítulos publicados e revisados; quatro ondas concluídas.** Aceite e limitações no README. Linguagem e modelos separados definidos em ../README.md.

| NN | Slug | Título | Onda | Pré-requisitos internos | Experimento / resultado esperado |
| --- | --- | --- | --- | --- | --- |
| 01 | `01-fonte-tokens` | Da fonte aos tokens | 1 | DSA: sequências, árvores e mapas; paradigmas: valores e funções | Fronteira entre caracteres, palavras reservadas e identificadores. |
| 02 | `02-lexico-erros` | Erros léxicos e posições | 1 | 01; sequência cumulativa, termos reapresentados na página | Localizar a primeira falha sem confundir token inválido com programa inválido. |
| 03 | `03-gramatica-precedencia` | Gramática, precedência e associatividade | 1 | 02; sequência cumulativa, termos reapresentados na página | Relacionar regras de agrupamento à estrutura e ao resultado de expressões. |
| 04 | `04-parser-ast` | Parser e árvore de sintaxe | 1 | 03; sequência cumulativa, termos reapresentados na página | Construir uma AST e distinguir delimitadores de estrutura semântica. |
| 05 | `05-escopos-simbolos` | Escopos e tabela de símbolos | 1 | 04; sequência cumulativa, termos reapresentados na página | Resolver cada uso à declaração correta e observar sombreamento. |
| 06 | `06-tipos-semantica` | Tipos e análise semântica | 1 | 05; sequência cumulativa, termos reapresentados na página | Rejeitar combinações inválidas antes da execução. |
| 07 | `07-interpretacao-runtime` | Interpretação e runtime | 1 | 06; sequência cumulativa, termos reapresentados na página | Executar a AST com ambientes e efeitos observáveis explícitos. |
| 08 | `08-funcoes-chamadas` | Funções e pilha de chamadas | 1 | 07; sequência cumulativa, termos reapresentados na página | Separar argumentos, frame, continuação e valor retornado. |
| 09 | `09-ir-tres-enderecos` | IR de três endereços | 2 | 08; sequência cumulativa, termos reapresentados na página | Decompor expressões em passos preservando a ordem de avaliação. |
| 10 | `10-blocos-cfg` | Blocos básicos e fluxo de controle | 2 | 09; sequência cumulativa, termos reapresentados na página | Encontrar líderes e arestas possíveis no código intermediário. |
| 11 | `11-analise-fluxo-dados` | Análise de variáveis vivas | 2 | 10; sequência cumulativa, termos reapresentados na página | Resolver equações regressivas até um ponto fixo. |
| 12 | `12-propagacao-constantes` | Propagação e dobramento de constantes | 2 | 11; sequência cumulativa, termos reapresentados na página | Substituir valores conhecidos sob uma prova local conservadora. |
| 13 | `13-codigo-morto-efeitos` | Código morto e efeitos | 2 | 12; sequência cumulativa, termos reapresentados na página | Distinguir valor não utilizado de instrução removível. |
| 14 | `14-lacos-otimizacao` | Laços e movimento de código | 2 | 13; sequência cumulativa, termos reapresentados na página | Mover uma expressão invariante sem introduzir execução indevida. |
| 15 | `15-selecao-instrucoes` | Seleção de instruções | 3 | 14; sequência cumulativa, termos reapresentados na página | Traduzir IR para uma máquina de pilha e comparar execuções. |
| 16 | `16-registradores-spills` | Registradores e spills | 3 | 15; sequência cumulativa, termos reapresentados na página | Alocar intervalos conservadores e contabilizar acessos aos slots. |
| 17 | `17-convencao-chamada` | Convenção de chamada | 3 | 16; sequência cumulativa, termos reapresentados na página | Preservar um temporário vivo respeitando responsabilidades caller/callee. |
| 18 | `18-objetos-simbolos` | Objetos e símbolos | 4 | 17; sequência cumulativa, termos reapresentados na página | Separar conteúdo, definições locais, exportações e referências pendentes. |
| 19 | `19-relocacao-linking` | Relocação e linking | 4 | 18; sequência cumulativa, termos reapresentados na página | Resolver símbolos e aplicar correções de endereço em módulos combinados. |
| 20 | `20-linking-dinamico-loader` | Linking dinâmico e loader | 4 | 19; sequência cumulativa, termos reapresentados na página | Distinguir endereço de carga, resolução indireta e compatibilidade de contrato. |
| 21 | `21-erros-diagnosticos` | Diagnósticos por fase | 4 | 20; sequência cumulativa, termos reapresentados na página | Atribuir uma falha à primeira fase capaz de demonstrá-la. |
| 22 | `22-pipeline-integrado` | Pipeline integrado | 4 | 21; sequência cumulativa, termos reapresentados na página | Comparar interpretação e compilação sob o mesmo contrato semântico. |
