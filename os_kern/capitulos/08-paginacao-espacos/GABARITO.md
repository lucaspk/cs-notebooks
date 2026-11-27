# Gabarito — Paginação e espaços

## Pré-teste

Não: depende da tabela de cada espaço. Também pode haver compartilhamento explícito.

## Exemplo trabalhado

A tradução substitui o número de página pelo quadro; a posição dentro da unidade do mesmo tamanho é preservada: 2×16+3=35.

## Previsão

A: página 1, offset 3, falta de página. B: quadro 1, endereço físico 19, permitido. Coincidência do físico B com virtual não torna os conceitos iguais.

## Comparação

35 usa página 2 quadro 4 para ambos: leitura física 67; escrita negada. 64 usa página 4 inexistente e é região inválida, não página válida ausente.

## Transferência

Tabelas podem apontar páginas de código ao mesmo quadro read-only, mantendo outras páginas privadas e permissões distintas. Compartilhamento é por mapeamento, não por igualdade de programa.

## Checkpoint

Página 2, offset 2, físico 82 se válido/residente/permitido. Permissão de escrita ausente pode negar antes da escrita, mesmo com quadro residente.

## Múltipla escolha e justificativa dupla

Correta: B.

- A: Não informa residência por si.
- B: TLB guarda traduções; sua ausência não é falta de página.
- C: Permissão é verificada separadamente.
- D: Endereço identifica posição, não conteúdo.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Três páginas por processo e tabelas fixas visíveis; tamanhos pequenos arbitrários não representam exigências de MMUs reais. Não há TLB simulada, substituição automática ou leitura de RAM real. A falta de página não carrega dados neste capítulo.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
