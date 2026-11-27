(function (root) {
  'use strict';
  function integer(n, min, max, label) {
    if (!Number.isInteger(n) || n < min || n > max) throw new RangeError(label);
    return n;
  }
  function ip(value) {
    if (typeof value !== 'string' || !/^(0|[1-9]\d{0,2})(\.(0|[1-9]\d{0,2})){3}$/.test(value)) throw new RangeError('IPv4 inválido: use quatro octetos decimais, sem zeros iniciais.');
    return value.split('.').reduce((n, x) => n * 256 + integer(Number(x), 0, 255, 'Octeto fora de 0–255.'), 0);
  }
  function dotted(n) { return [24, 16, 8, 0].map(s => Math.floor(n / 2 ** s) % 256).join('.'); }
  function subnet(address, prefix) {
    const n = ip(address); integer(prefix, 0, 32, 'Prefixo deve ser inteiro entre 0 e 32.');
    const size = 2 ** (32 - prefix), network = Math.floor(n / size) * size;
    return { network: dotted(network), last: dotted(network + size - 1), mask: dotted(2 ** 32 - size), size, prefix, start: network };
  }
  function contains(address, cidr) {
    const parts = String(cidr).split('/');
    if (parts.length !== 2 || !/^(0|[1-9]\d?)$/.test(parts[1])) throw new RangeError('Use prefixo IPv4 no formato endereço/n.');
    const block = subnet(parts[0], Number(parts[1]));
    const n = ip(address);
    return { ...block, matches: n >= block.start && n < block.start + block.size };
  }
  function localDecision({ source = '10.0.0.10', destination = '10.0.1.20', prefix = 24, gateway = '10.0.0.1' } = {}) {
    const a = subnet(source, prefix), b = subnet(destination, prefix);
    ip(gateway);
    const local = a.start === b.start;
    const reachableGateway = subnet(gateway, prefix).start === a.start && gateway !== source;
    return { source, destination, sourceBlock: a, destinationBlock: b, local,
      nextHop: source === destination ? null : local ? destination : reachableGateway ? gateway : null,
      status: source === destination ? 'entrega local no próprio host' : local ? 'ARP do destino' : reachableGateway ? 'ARP do gateway' : 'gateway fora do enlace ou igual à origem: configuração inválida' };
  }
  function lookup(destination, routes) {
    ip(destination);
    if (!Array.isArray(routes) || routes.length > 64) throw new RangeError('Use até 64 rotas.');
    const candidates = routes.map((route, index) => ({ ...route, index, ...contains(destination, route.cidr) }));
    let winner = null;
    for (const r of candidates) if (r.matches && (!winner || r.prefix > winner.prefix)) winner = r;
    return { candidates, winner };
  }
  function routeRows({ destination = '10.0.1.130', specific = true, fallback = true } = {}) {
    const routes = [ { cidr: '10.0.0.0/8', via: 'R-amplo' }, { cidr: '10.0.1.0/24', via: 'R-LAN' } ];
    if (specific) routes.push({ cidr: '10.0.1.128/25', via: 'R-específico' });
    if (fallback) routes.unshift({ cidr: '0.0.0.0/0', via: 'R-padrão' });
    const result = lookup(destination, routes);
    return [...result.candidates.map(r => [r.cidr, r.via, r.matches ? 'corresponde' : 'não corresponde', r === result.winner ? 'ESCOLHIDA' : '—']),
      ['Decisão', destination, result.winner ? result.winner.via : 'sem rota: descartar', '']];
  }
  function packetPath({ ttl = 3, linkUp = true, route = true } = {}) {
    integer(ttl, 1, 255, 'TTL deve ser inteiro entre 1 e 255.');
    if (typeof linkUp !== 'boolean' || typeof route !== 'boolean') throw new TypeError('Controles devem ser booleanos.');
    const source = '10.0.0.10', destination = '192.0.2.20';
    const steps = [];
    const add = (node, action, from, to, remaining) => steps.push({ node, action, source, destination, macSource: from, macDestination: to, ttl: remaining });
    // Three Ethernet segments; ARP is assumed resolved. No NAT, fragmentation or tunnels.
    add('A', 'Emite quadro para o gateway R1', 'A', 'R1-LAN', ttl);
    add('Switch S', 'Encaminha o mesmo quadro pela tabela MAC', 'A', 'R1-LAN', ttl);
    if (ttl <= 1) { add('R1', 'Descarta: TTL expirado; nenhum quadro de saída', '—', '—', ttl); return { steps, status: 'TTL expirado em R1' }; }
    if (!route) { add('R1', 'Descarta: não há rota; nenhum quadro de saída', '—', '—', ttl); return { steps, status: 'Sem rota em R1' }; }
    ttl--;
    add('R1', 'Rota via R2; novo quadro no enlace de trânsito', 'R1-trânsito', 'R2-trânsito', ttl);
    if (!linkUp) { add('Enlace R1–R2', 'Quadro perdido: enlace interrompido', 'R1-trânsito', 'R2-trânsito', ttl); return { steps, status: 'Perda no enlace R1–R2' }; }
    if (ttl <= 1) { add('R2', 'Descarta: TTL expirado; nenhum quadro de saída', '—', '—', ttl); return { steps, status: 'TTL expirado em R2' }; }
    ttl--;
    add('R2', 'Destino diretamente conectado; novo quadro para B', 'R2-LAN', 'B', ttl);
    add('B', 'Recebe o pacote no destino final', 'R2-LAN', 'B', ttl);
    return { steps, status: 'Entregue a B' };
  }
  const api = { ip, dotted, subnet, contains, localDecision, lookup, routeRows, packetPath };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.RoutingLab = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
