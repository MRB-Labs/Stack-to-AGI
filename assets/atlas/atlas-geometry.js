/* ══════════════════════════════════════════════════════════════════════════
   ATLAS — GEOMETRY
   Anchors, orthogonal route building, and the generated background art.
   Nothing here knows what a layer means; it only knows where things are.
   ══════════════════════════════════════════════════════════════════════════ */

const AtlasGeom = (() => {
  const STUB = 18;          // how far a route leaves a card before it turns
  const R    = 12;          // corner radius on the routes

  /* ── anchors ───────────────────────────────────────────────────────────── */
  function anchor(node, side, off) {
    const o = off || 0;
    switch (side) {
      case 'left':   return {p:[node.x, node.y + node.h / 2 + o],       n:[-1, 0]};
      case 'right':  return {p:[node.x + node.w, node.y + node.h / 2 + o], n:[1, 0]};
      case 'top':    return {p:[node.x + node.w / 2 + o, node.y],       n:[0, -1]};
      default:       return {p:[node.x + node.w / 2 + o, node.y + node.h], n:[0, 1]};
    }
  }

  /* ── the router ────────────────────────────────────────────────────────── */
  /* Points are produced, then rounded. Guides are threaded in order: {x:…}
     turns the run vertical at that column, {y:…} turns it horizontal at that
     row. The last leg always arrives square-on to the target's own side, so a
     route can never appear to graze a card. */
  function route(a, b, opts) {
    const o = opts || {};
    const side = o.side || ['right', 'left'];
    /* dx offsets the departure along its own edge; dy the arrival. tx is the
       same as dy but named for routes that aim at a group rather than a card,
       where "along the edge" is the only way to say where. */
    const A = anchor(a, side[0], o.dx), B = anchor(b, side[1], o.tx || o.dy);
    const pts = [A.p.slice()];
    let cur = [A.p[0] + A.n[0] * STUB, A.p[1] + A.n[1] * STUB];
    pts.push(cur.slice());

    (o.via || []).forEach(g => {
      if (g.x !== undefined) { cur = [g.x, cur[1]]; }
      else                   { cur = [cur[0], g.y]; }
      pts.push(cur.slice());
    });

    const Bo = [B.p[0] + B.n[0] * STUB, B.p[1] + B.n[1] * STUB];
    if (cur[0] !== Bo[0] && cur[1] !== Bo[1]) {
      /* one elbow, turned so the final leg runs along the target's normal */
      pts.push(B.n[0] !== 0 ? [cur[0], Bo[1]] : [Bo[0], cur[1]]);
    }
    pts.push(Bo, B.p.slice());
    return roundPath(dedupe(pts));
  }

  function dedupe(pts) {
    const out = [];
    pts.forEach(p => {
      const q = out[out.length - 1];
      if (q && q[0] === p[0] && q[1] === p[1]) return;          // same point
      const r = out[out.length - 2];
      if (q && r && ((r[0] === q[0] && q[0] === p[0]) ||
                     (r[1] === q[1] && q[1] === p[1]))) out.pop(); // collinear
      out.push(p.slice());
    });
    return out;
  }

  function roundPath(pts) {
    if (pts.length < 3) return 'M' + pts.map(p => p.join(' ')).join(' L');
    let d = 'M' + pts[0].join(' ');
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i], a = pts[i - 1], b = pts[i + 1];
      const r = Math.min(R, len(a, p) / 2, len(p, b) / 2);
      const i1 = towards(p, a, r), i2 = towards(p, b, r);
      d += ' L' + i1.join(' ') + ' Q' + p.join(' ') + ' ' + i2.join(' ');
    }
    return d + ' L' + pts[pts.length - 1].join(' ');
  }
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  function towards(from, to, d) {
    const l = len(from, to) || 1;
    return [round(from[0] + (to[0] - from[0]) / l * d),
            round(from[1] + (to[1] - from[1]) / l * d)];
  }
  const round = v => Math.round(v * 100) / 100;


  /* ── fanning ───────────────────────────────────────────────────────────── */
  /* Centring an arrow on its card only reads well when there is one arrow. Two
     leaving the same edge from the same point are indistinguishable, so every
     route end on a given (card, side) is collected here and spread evenly about
     the centre. The order is by where the far end sits across that edge, which
     is what keeps a fan from crossing itself. An explicit dx/tx in the layout
     still wins: it is written there because that run had to clear something.
     40 is the widest step it will use; it narrows when the edge is too short.
     Routes marked with the same `trunk` are a fork, not two arrows: they share
     one slot, so they leave from the same point on purpose. */
  function fan(nodes, routes) {
    const by = {}, off = routes.map(() => ({}));
    routes.forEach((r, i) => {
      const s = r.side || ['right', 'left'];
      [[r.from, s[0], 'dx'], [r.to, s[1], 'tx']].forEach(([id, side, prop]) => {
        const k = id + '|' + side;
        (by[k] = by[k] || []).push({i, prop, id, side});
      });
    });
    Object.keys(by).forEach(k => {
      const list = by[k], host = nodes[list[0].id];
      if (!host) return;
      const vert = list[0].side === 'left' || list[0].side === 'right';
      const across = e => {
        const r = routes[e.i], far = nodes[e.prop === 'dx' ? r.to : r.from];
        return far ? (vert ? far.y + far.h / 2 : far.x + far.w / 2) : 0;
      };
      /* A fork takes one slot, not one per branch: trunk-mates leave together
         and are meant to sit on top of each other until they part. */
      const slots = [], seen = {};
      list.forEach(e => {
        const t = e.prop === 'dx' && routes[e.i].trunk;
        if (t && seen[t] !== undefined) { slots[seen[t]].push(e); return; }
        if (t) seen[t] = slots.length;
        slots.push([e]);
      });
      if (slots.length < 2) { slots.forEach(sl => sl.forEach(e => keep(e))); return; }
      const at = sl => sl.reduce((a, e) => a + across(e), 0) / sl.length;
      slots.sort((p, q) => at(p) - at(q) || p[0].i - q[0].i);
      const n = slots.length, extent = vert ? host.h : host.w;
      const step = Math.min(40, Math.max(12, (extent - 40) / (n - 1)));
      slots.forEach((sl, j) => sl.forEach(e => keep(e, Math.round((j - (n - 1) / 2) * step))));

      function keep(e, auto) {
        const r = routes[e.i];
        const given = e.prop === 'dx' ? r.dx : (r.tx !== undefined ? r.tx : r.dy);
        const v = given !== undefined ? given : auto;
        if (v !== undefined) off[e.i][e.prop] = v;
      }
    });
    return off;
  }

  return {anchor, route, fan};
})();
