(function (root) {
  'use strict';
  function integer(value, min, max, label) {
    if (!Number.isInteger(value) || value < min || value > max) throw new Error(label + ': inteiro entre ' + min + ' e ' + max);
    return value;
  }
  function bool(value) { if (typeof value !== 'boolean') throw new Error('Esperado booleano'); }
  function choice(value, values) { if (!values.includes(value)) throw new Error('Opção inválida'); }
  function list(text, min, max, limit) {
    if (typeof text !== 'string' || !text.trim()) throw new Error('Informe uma lista de inteiros');
    const tokens = text.trim().split(/[\s,]+/);
    if (tokens.length > limit || tokens.some(t => !/^\d+$/.test(t))) throw new Error('Lista inválida ou extensa');
    return tokens.map(t => integer(Number(t), min, max, 'Elemento'));
  }
  const round = value => Math.round(value * 1000) / 1000;

  function wifi({ durations = '1 4 1', packets = 3, overhead = 1, busy = 0, medium = 'wifi' } = {}) {
    const times = list(durations, 1, 20, 6);
    integer(packets, 1, 6, 'Quadros por estação'); integer(overhead, 0, 5, 'Overhead'); integer(busy, 0, 80, 'Ocupação externa');
    choice(medium, ['wifi', 'wired']);
    const events = [], completions = times.map(() => 0), frames = [];
    let clock = 0;
    for (let packet = 1; packet <= packets; packet++) {
      for (let station = 0; station < times.length; station++) {
        const start = medium === 'wifi' ? clock : completions[station];
        const duration = medium === 'wifi' ? (times[station] + overhead) / (1 - busy / 100) : times[station];
        const end = start + duration;
        frames.push({ station, packet, start, end }); completions[station] = end;
        if (medium === 'wifi') clock = end;
      }
    }
    frames.sort((a, b) => a.start - b.start || a.station - b.station);
    for (const f of frames) events.push(['E' + (f.station + 1) + ' / quadro ' + f.packet, round(f.start), round(f.end), 'Enfileirado em 0; espera até ' + round(f.start) + ' ms']);
    const total = Math.max(...completions), goodput = times.length * packets * 1200 * 8 / (total * 1000);
    events.push(['Conclusão da carga', 0, round(total), round(goodput) + ' Mbit/s úteis agregados; 1200 bytes/quadro']);
    return { events, frames, total, goodput, completions };
  }

  function spanning({ stp = true, root = 'A', failed = 'none', waves = 6 } = {}) {
    bool(stp); choice(root, ['A', 'B', 'C']); choice(failed, ['none', 'AB', 'AC', 'BC']); integer(waves, 1, 10, 'Ondas');
    const nodes = ['A', 'B', 'C'], physical = ['AB', 'AC', 'BC'].filter(e => e !== failed);
    // Equal costs and a root already elected: with a triangle, its opposite edge is redundant.
    const redundant = physical.length === 3 ? physical.find(e => !e.includes(root)) : null;
    const active = physical.filter(e => !stp || e !== redundant);
    const events = physical.map(e => ['Topologia', e, stp && e === redundant ? 'Bloqueado em ' + e[1] : 'Encaminhando', 'Root ' + root + '; custos unitários; topologia já convergida']);
    if (failed !== 'none') events.push(['Falha', failed, 'Enlace indisponível', 'Falha antes da convergência simulada']);
    let frontier = [{ at: 'A', from: 'host' }], transmissions = 0;
    const arrivals = { A: 0, B: 0, C: 0 };
    for (let wave = 0; wave < waves && frontier.length; wave++) {
      const next = [];
      for (const frame of frontier) {
        if (frame.from !== 'host') arrivals[frame.at]++;
        const outputs = active.filter(e => e.includes(frame.at)).map(e => e.replace(frame.at, '')).filter(n => n !== frame.from);
        for (const n of outputs) next.push({ at: n, from: frame.at });
        transmissions += outputs.length;
        events.push(['Onda ' + wave, frame.from + ' → ' + frame.at, outputs.length ? 'Flood para ' + outputs.join(', ') : 'Sem saída além da entrada', 'Broadcast Ethernet; TTL IP não é reduzido por switch']);
      }
      frontier = next;
    }
    const pending = frontier.length;
    events.push(['Resultado', transmissions + ' transmissões', pending ? pending + ' cópias ainda em circulação' : 'Flood encerrado', 'Recepções nos switches: A=' + arrivals.A + ', B=' + arrivals.B + ', C=' + arrivals.C]);
    return { events, active, pending, transmissions, arrivals };
  }

  function cdn({ times = '0 20 60 61', ttl = 60, edge = 20, origin = 100, policy = 'public', change = false } = {}) {
    const queries = list(times, 0, 3600, 12);
    if (queries.some((t, i) => i && t < queries[i - 1])) throw new Error('Instantes devem estar em ordem');
    integer(ttl, 0, 300, 'max-age'); integer(edge, 1, 200, 'RTT até borda'); integer(origin, 1, 500, 'RTT borda-origem');
    choice(policy, ['public', 'private', 'no-store']); bool(change);
    let cache = null, originRequests = 0;
    const events = [], responses = [];
    for (const time of queries) {
      const version = change && time >= 30 ? 'v2' : 'v1';
      let delivered, result, cost;
      if (policy === 'public' && cache && time < cache.expires) {
        delivered = cache.version; result = 'HIT; fresca por mais ' + (cache.expires - time) + ' s'; cost = edge + 80;
      } else {
        originRequests++;
        const unchanged = policy === 'public' && cache && cache.version === version;
        result = unchanged ? 'REVALIDATE; origem 304, reutiliza corpo' : policy === 'public' ? 'MISS; origem 200, armazena corpo' : 'BYPASS ' + policy + '; origem 200';
        delivered = version;
        // A conditional 304 avoids transferring the body from origin to edge (80 ms).
        cost = edge + origin + 10 + (unchanged ? 0 : 80) + 80;
        if (policy === 'public') cache = { version, expires: time + ttl };
      }
      events.push([time, result, delivered, cost]); responses.push({ time, delivered, cost, result });
    }
    events.push(['Resumo', originRequests + ' consultas à origem', 'Cache da borda começa vazio', 'Custos em ms; TTL em segundos']);
    return { events, responses, originRequests };
  }

  function retry({ failure = 'after', attempts = 2, timeout = 50, backoff = 0, dedupe = false, reuse = true } = {}) {
    choice(failure, ['before', 'after', 'delayed', 'return-down']); integer(attempts, 1, 4, 'Limite de tentativas');
    integer(timeout, 30, 200, 'Timeout'); integer(backoff, 0, 100, 'Backoff'); bool(dedupe); bool(reuse);
    const actions = [], events = [], seen = new Set(); let effects = 0, known = false;
    const count = failure === 'return-down' ? attempts : Math.min(attempts, 2);
    for (let i = 0; i < count; i++) {
      const start = i * (timeout + backoff), key = reuse ? 'op-1' : 'op-' + (i + 1);
      actions.push({ time: start, kind: 'request', i, key });
      const dropped = i === 0 && failure === 'before';
      if (!dropped) actions.push({ time: i === 0 && failure === 'delayed' ? timeout + 10 : start + 10, kind: 'commit', i, key });
      const answered = i > 0 && failure !== 'return-down';
      if (answered) actions.push({ time: start + 20, kind: 'response', i, key });
      else {
        actions.push({ time: start + timeout, kind: 'timeout', i, key });
        if (i === 0 && failure === 'delayed') actions.push({ time: timeout + 20, kind: 'late', i, key });
      }
    }
    // Stable ordering keeps commits before their same-instant acknowledgements.
    actions.sort((a, b) => a.time - b.time || ['request', 'commit', 'response', 'timeout', 'late'].indexOf(a.kind) - ['request', 'commit', 'response', 'timeout', 'late'].indexOf(b.kind) || a.i - b.i);
    for (const a of actions) {
      let detail;
      if (a.kind === 'request') detail = 'Envio de incremento; chave ' + a.key;
      else if (a.kind === 'commit') {
        const duplicate = dedupe && seen.has(a.key);
        if (!duplicate) { effects++; seen.add(a.key); }
        detail = duplicate ? 'Chave já aplicada; retorna resultado guardado, sem novo efeito' : 'Incremento aplicado no servidor; efeitos=' + effects;
      } else if (a.kind === 'response') { known = true; detail = 'Resposta recebida dentro do prazo da tentativa'; }
      else if (a.kind === 'late') detail = 'Resposta da tentativa expirada; ignorada pelo cliente deste modelo';
      else detail = 'Prazo local acabou; execução remota não é cancelada nem provada';
      events.push([a.time, 'Tentativa ' + (a.i + 1), a.kind, detail]);
    }
    events.push(['Resultado', effects + ' efeito(s)', known ? 'Cliente recebeu confirmação' : 'Resultado desconhecido para o cliente', 'Servidor pode executar mesmo sem resposta; deduplicação exige chave estável e registro atômico']);
    return { events, effects, known, sent: count };
  }

  function design({ clients = 10, prefix = 24, path = 'internet', publish = true, listen = 'all', dns = true, inbound = true, tls = true, bridge = true } = {}) {
    integer(clients, 1, 300, 'Clientes'); integer(prefix, 24, 30, 'Prefixo LAN'); choice(path, ['lan', 'internet', 'peer']); choice(listen, ['all', 'loopback']);
    [publish, dns, inbound, tls, bridge].forEach(bool);
    const capacity = 2 ** (32 - prefix) - 4; // network+broadcast+router+host reserved
    const events = [
      ['Requisito', clients + ' clientes e 2 reservas', 'LAN 192.0.2.0/' + prefix, capacity + ' endereços disponíveis para clientes'],
      ['Topologia', 'Internet → roteador → host', '198.51.100.7:443 → 192.0.2.2:8443', 'DNAT do roteador previamente configurado'],
      ['Topologia', 'Host → bridge → contêiner api', '192.0.2.2:8443 → 172.18.0.2:443', 'veth conecta namespace do contêiner à bridge do host']
    ];
    const checks = [
      ['Capacidade LAN', clients <= capacity, 'DHCP usa pool sem gateway .1 nem host .2'],
      ['Resolução de nome', dns && (path !== 'peer' || bridge), path === 'peer' ? 'api no DNS da bridge definida pelo usuário' : 'aula.example aponta para ' + (path === 'internet' ? '198.51.100.7' : '192.0.2.2')]
    ];
    if (path !== 'peer') {
      checks.push(['Firewall de entrada', inbound, 'Política libera apenas o fluxo TCP do serviço'], ['Porta publicada', publish, 'DNAT do host 8443 → contêiner 443']);
    } else checks.push(['Enlace dos pares', bridge, 'Cliente 172.18.0.3 e api compartilham bridge; usam porta interna 443']);
    checks.push(['Socket da aplicação', listen === 'all', listen === 'all' ? '0.0.0.0:443 no namespace do contêiner' : '127.0.0.1:443 só aceita dentro do próprio namespace'], ['Identidade TLS', tls, 'Certificado corresponde ao nome acessado; confiança pressuposta quando marcado']);
    const first = checks.find(c => !c[1]);
    for (const [label, ok, detail] of checks) events.push(['Verificação', label, ok ? 'Atende' : 'Não atende', detail]);
    events.push(['Resultado', first ? 'Projeto não atende' : 'Caminho coerente no modelo', first ? first[0] : 'DNS → rota → política → socket → TLS', 'Bridge, NAT e namespace não substituem autenticação/autorização da aplicação']);
    return { events, capacity, reachable: !first, failure: first ? first[0] : null };
  }

  function http3({ rtt = 40, recovery = 80, loss = true, connections = 1, blocked = false } = {}) {
    integer(rtt, 5, 200, 'RTT'); integer(recovery, 1, 400, 'Recuperação'); integer(connections, 1, 2, 'Conexões HTTP/1.1'); bool(loss); bool(blocked);
    const a = rtt + Math.max(1, loss ? recovery : 0);
    const b2 = rtt + Math.max(2, loss ? recovery : 0);
    const b1 = connections === 1 ? a + rtt : rtt;
    const results = [
      { protocol: 'HTTP/1.1', a, b: b1, sockets: connections },
      { protocol: 'HTTP/2', a, b: b2, sockets: 1 },
      { protocol: 'HTTP/3', a: blocked ? null : a, b: blocked ? null : rtt + 2, sockets: 1 }
    ];
    const events = results.map(r => [r.protocol, r.a === null ? 'Indisponível' : r.a, r.b === null ? 'Indisponível' : r.b,
      r.protocol === 'HTTP/1.1' ? (connections === 1 ? 'Uma conexão; B só é solicitado após A, sem pipelining' : 'Duas conexões TCP/TLS; perda em A não bloqueia socket B') : r.protocol === 'HTTP/2' ? 'Uma conexão TCP/TLS; buraco no fluxo TCP bloqueia entrega posterior' : blocked ? 'UDP bloqueado; fallback não executado aqui' : 'Uma conexão QUIC/TLS; B independe do buraco no stream A']);
    events.push(['Hipóteses', 'A tem dois pedaços', 'B tem um pedaço', 'Conexões prontas; sem fila, cwnd, dependência QPACK ou custo de handshake']);
    return { events, results };
  }

  const api = { wifi, spanning, cdn, retry, design, http3 };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.OperationsLab = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
