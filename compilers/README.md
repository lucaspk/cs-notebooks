# Compiladores e execução — playground

Fase curricular **2b**, em paralelo com `arch_cpu`; pré-requisitos: DSA (sequências, pilhas, árvores, mapas e grafos), paradigmas (valores, funções, tipos) e leitura básica de JavaScript. CPU/assembly e chamadas são retomados de `arch_cpu`; não é necessário conhecer uma ISA real.

## Objetivo e roteiro

Explicar como uma fonte se torna comportamento, demonstrar invariantes das traduções e diagnosticar a fase de uma falha. [MAPEAMENTO](capitulos/MAPEAMENTO.md) contém os 22 slugs, dependências e experimentos. A sequência cumulativa oferece quatro ondas: 01–08 frontend/runtime; 09–14 IR/análises/otimizações; 15–17 backend; 18–22 objetos/ligação/diagnóstico/síntese.

**22/22 capítulos publicados e revisados.** As quatro ondas estão concluídas. O capítulo 01 é a referência inicial de contexto antes das previsões e evidência no laboratório; os demais avançam por dependências explícitas.

## Contrato executável: linguagem Caderno

A fonte aceita `let nome = expressão;`, atribuição, `print expressão;`, blocos `{ ... }`, `if (condição) { ... } else { ... }` e `while (condição) { ... }`. Corpos de if/while exigem chaves. Identificadores ASCII, comentários `//` até fim da linha, inteiros decimais não negativos no léxico; números negativos são operador unário e literal. Tipos: `int` e `bool`, sem coerção. Operadores: unários `-` e `!`; binários `* / + - < ==`, nessa ordem de precedência; binários associam à esquerda. Não há strings, floats, arrays, funções na gramática, closures ou memória manual.

`int` usa inteiros seguros Number de JavaScript; todo resultado aritmético deve ser seguro. A divisão trunca em direção a zero e falha se o divisor for zero. Operandos são avaliados da esquerda para a direita. Condições exigem bool e nomes obedecem escopo léxico: declaração inicializada, redeclaração proibida no mesmo bloco, sombreamento permitido no bloco interno; o inicializador enxerga o ambiente anterior à declaração. Impressões e falhas são observáveis.

Fonte limitada a 2000 caracteres e 80 níveis sintáticos; interpretador AST com 1000 passos, IR com 3000 instruções e máquina de pilha com 6000 instruções. Os contadores medem operações diferentes, portanto atingir um limite não prova equivalência nem término do programa. Modelos acíclicos podem ter limites adicionais explicitados no capítulo. Não há eval, Function, compilador externo nem execução de código arbitrário do host: a fonte é interpretada pela gramática restrita.

## Traduções e modelos separados

`lib/compiler.js`: lexer com posições, Pratt parser/AST, resolução de nomes/tipos, interpretador por ambientes, IR de três endereços, VM, CFG, liveness por ponto fixo, propagação local de constantes e DCE conservadora. Cada binding recebe identidade própria. A otimização aceita IR bem formado produzido pelo frontend; não promete segurança para instruções arbitrárias que leiam nomes indefinidos. DCE remove apenas const/copy mortos; operações potencialmente falhas são mantidas sem prova adicional.

`lib/machines.js`: pilha de frames para fatorial (08), movimento de expressão invariante (14), máquina de pilha (15), alocador conservador para bloco sem desvios (16), ABI fictícia (17), objetos textuais/relocações (18–19) e loader/versão simbólica (20). Funções, chamadas nativas, ABI e linking não são extensões da linguagem Caderno: os labs separados têm seus próprios contratos. O capítulo final integra frontend, IR/otimizações e máquina de pilha; não gera ELF, código nativo ou bibliotecas reais.

## Aceite

Os 22 capítulos têm conceitos e exemplo antes da previsão, laboratório manipulável específico, comparação, MC com quatro alternativas e justificativas, transferência, checkpoint, limites e GABARITO.md completo. Modelos e traduções são validados por testes Node com referências independentes e execuções diferenciais, validação estática e manutenção do livro. Sem testes reais de navegador, conforme preferência do usuário. Roteiro ou scaffolds não equivalem a conclusão curricular.

A ponte para `os_kern` é o carregamento do executável e a criação do processo: o loader mapeia segmentos, prepara o ambiente e entrega controle ao ponto de entrada; políticas reais de memória, proteção e bibliotecas pertencem a SO. `th_cs` aprofundará computabilidade e limites formais, além das gramáticas e análises operacionais aqui.

## Aceite curricular — 2026-11-26

| Critério | Evidência |
| --- | --- |
| Cobertura | 22/22 slugs do MAPEAMENTO publicados; frontend/runtime, IR/CFG/liveness/otimizações, backend abstrato, objetos/linking/loader e síntese. |
| Pedagogia | Objetivo, contrato, exemplo antes da previsão, comparação, alternativas com erros plausíveis, transferência e checkpoint por capítulo; posições corretas MC distribuídas A/B/C/D (6/6/5/5). |
| Publicação | Navegação anterior/próximo nos 22 capítulos, recursos locais existentes, um gabarito fechado por página depois de limites; manutenção repetida sem alterar arquivos. |
| Modelos | 44 testes Node verdes: 1717 expressões contra aritmética independente; laços0..16 contra fórmulas, escopos/tipos/falhas e CFG explícito; liveness contra busca de uso futuro antes de redefinição; fatorial, guarda de laço, interferência de intervalos, objetos/relocações e limites. |
| Compatibilidade | 22 apps e seus defaults exercitados como scripts clássicos em VM sem require no browser; controles de risco também verificados. Auditoria de integração: 54 avaliações, 34 campos e 26 variantes sem falhas. |
| Limites | Linguagem restrita e modelos separados declarados; sem binário nativo, funções no parser, ABI/objeto comum aos outros cadernos ou execução real do loader. Testes finitos não constituem prova universal de equivalência. |

Comando de validação do livro: `node --test compilers/lib/*.test.js compilers/capitulos/*/model.test.js`. Finalização estática por capítulo, `maintain-book compilers` e análise dos apps executadas pelo agente. Testes reais de navegador, file:// e publicação em Pages não foram executados, conforme preferência do usuário; VM/análise estática não substituem inspeção visual.

Sem capítulos obrigatórios apenas planejados neste roteiro. Extensões futuras opcionais: funções/closures na linguagem integrada, SSA e otimizações globais, alocação em CFG, geração para ISA real e objetos nativos; essas extensões não são garantias do compilador didático atual.
