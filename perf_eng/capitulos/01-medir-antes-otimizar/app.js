(function () {
  'use strict';
  PlaygroundComponents.mount('#chapter-lab', {
    id: 'measurement-demo', title: 'Comparar duas versões sob condições declaradas',
    description: 'Tempos sintéticos e determinísticos. Altere uma condição por vez; as amostras não medem seu computador.',
    fields: [
      { id: 'count', label: 'Chamadas por versão', type: 'number', value: 6, min: 4, max: 20, step: 1 },
      { id: 'workload', label: 'Trabalho idêntico nas duas versões', type: 'select', value: 'small', options: [{ value: 'small', label: 'Pequeno: fator1' }, { value: 'large', label: 'Grande: fator4' }] },
      { id: 'order', label: 'Ordem de execução', type: 'select', value: 'alternating', options: [{ value: 'alternating', label: 'A/B alternadas' }, { value: 'blocked', label: 'Todas A, depois todas B' }] },
      { id: 'drift', label: 'Deriva adicional por posição global (ms)', type: 'number', value: 1, min: 0, max: 2, step: 1 },
      { id: 'warmup', label: 'Incluir as duas primeiras chamadas de cada versão', type: 'checkbox', value: false },
      { id: 'overhead', label: 'Custo de instrumentação por chamada (ms)', type: 'number', value: 0, min: 0, max: 10, step: 1 }
    ],
    columns: ['Posição / resumo', 'Versão / quantidade', 'Tempo / razão', 'Critério / limite'],
    evaluate: PerformanceChapter01.evaluate
  });
})();
