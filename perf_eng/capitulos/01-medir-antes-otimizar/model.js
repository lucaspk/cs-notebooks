(function (root) {
  'use strict';
  function integer(value, min, max, name) {
    if (!Number.isInteger(value) || value < min || value > max) throw new Error(name + ': inteiro entre ' + min + ' e ' + max);
    return value;
  }
  function inspect({ count = 6, workload = 'small', order = 'alternating', drift = 1, warmup = false, overhead = 0 } = {}) {
    integer(count, 4, 20, 'count'); integer(drift, 0, 2, 'drift'); integer(overhead, 0, 10, 'overhead');
    if (!['small', 'large'].includes(workload)) throw new Error('Carga inválida');
    if (!['alternating', 'blocked'].includes(order)) throw new Error('Ordem inválida');
    if (typeof warmup !== 'boolean') throw new Error('warmup exige booleano');
    const work = workload === 'small' ? 1 : 4;
    const sequence = order === 'alternating' ? Array.from({ length: count }, () => ['A', 'B']).flat() : [...Array(count).fill('A'), ...Array(count).fill('B')];
    const seen = { A: 0, B: 0 };
    const samples = sequence.map((version, position) => {
      const iteration = ++seen[version], cold = iteration <= 2;
      const service = (version === 'A' ? 10 : 8) * work;
      const elapsed = service + (cold ? 20 : 0) + position * drift + overhead;
      return { version, position, iteration, cold, service, elapsed, included: warmup || !cold };
    });
    const stats = {};
    for (const version of ['A', 'B']) {
      const selected = samples.filter(s => s.version === version && s.included);
      const total = selected.reduce((sum, s) => sum + s.elapsed, 0);
      stats[version] = { count: selected.length, total, mean: total / selected.length };
    }
    const speedup = stats.A.mean / stats.B.mean;
    const rows = samples.map(s => [s.position + 1, s.version + ' · chamada ' + s.iteration, s.elapsed + ' ms', s.included ? 'incluída' : 'aquecimento excluído']);
    for (const version of ['A', 'B']) rows.push(['Resumo ' + version, stats[version].count + ' amostras', stats[version].mean.toFixed(2) + ' ms/chamada', stats[version].total + ' ms somados']);
    rows.push(['Razão A/B', speedup.toFixed(3), speedup > 1 ? 'B menor nesta amostra' : speedup < 1 ? 'A menor nesta amostra' : 'empate', 'não prova causalidade'], ['Hipótese interna', 'A=' + 10 * work + '; B=' + 8 * work + ' ms', 'razão isolada1,250', 'sem frio, deriva ou instrumentação']);
    return { samples, stats, speedup, work, rows };
  }
  const api = { inspect, evaluate: state => inspect(state).rows };
  root.PerformanceChapter01 = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
