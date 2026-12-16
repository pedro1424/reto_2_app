/* HidroLarez · interfaz */
(function () {
  const HL = window.HL, $ = (s, r) => (r || document).querySelector(s);
  const mk = (s, c) => HL.mk(s, c);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  $('#yr').textContent = new Date().getFullYear();

  // ---- Inicio: temas
  const grid = $('#grid'), sub = $('#sublist');
  grid.innerHTML = HL.topics.map((t) => `<button class="tcard ${t.color}" data-t="${t.id}"><span class="n">Tema ${t.id}</span><h3>${t.nombre}</h3><p>${t.resumen}</p></button>`).join('');
  grid.onclick = (e) => {
    const b = e.target.closest('.tcard'); if (!b) return;
    const t = HL.topics.find((x) => x.id == b.dataset.t);
    const list = HL.calcs.filter((c) => c.tema === t.id);
    sub.hidden = false;
    sub.innerHTML = `<h3>Tema ${t.id} · ${t.nombre}</h3><div class="row">${list.map((c) => `<button class="sub" data-c="${c.id}"><b>${c.titulo}</b><span>${c.desc}</span></button>`).join('')}</div>`;
    sub.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  sub.onclick = (e) => { const b = e.target.closest('.sub'); if (b) openCalc(HL.calcs.find((c) => c.id === b.dataset.c)); };

  // ---- Modal
  const modal = $('#modal'), body = $('#mbody');
  const close = () => { modal.hidden = true; document.body.style.overflow = ''; };
  $('#mx').onclick = close;
  modal.onclick = (e) => { if (e.target === modal) close(); };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  let C, vi, SP, state; // calc, variant index, variant, {vals:{k:{txt,unit}}, unk}
  function openCalc(c) { C = c; vi = 0; modal.hidden = false; document.body.style.overflow = 'hidden'; modal.scrollTop = 0; setVariant(0); }

  function setVariant(i) {
    vi = i; SP = C.variants[i];
    const nv = HL.numVars(SP);
    state = { unk: SP.direct ? null : nv[0].k, vals: {}, units: {} };
    nv.forEach((q) => { state.units[q.k] = q.u; });
    SP.vars.forEach((q) => { if (q.sel) state.vals[q.k] = q.def; });
    render(); fillExample();
  }

  function fillExample() {
    state.vals = {};
    SP.vars.forEach((q) => {
      if (q.sel) { state.vals[q.k] = q.def; return; }
      state.units[q.k] = q.u;
      if (q.k !== state.unk && q.ex !== null && q.ex !== undefined) state.vals[q.k] = +HL.fromSI(q.d, q.u, q.ex).toPrecision(8);
    });
    render();
  }

  function visible(q) { const v = {}; SP.vars.forEach((x) => { if (x.sel) v[x.k] = state.vals[x.k]; }); return HL.visible(SP, q, v); }
  const unitSel = (q, cur, cls) => `<select data-u="${q.k}" class="${cls || ''}">${HL.dims[q.d].list.map((u) => `<option${u.n === cur ? ' selected' : ''}>${u.n}</option>`).join('')}</select>`;

  function render() {
    const keep = body.scrollTop;
    const tabs = C.variants.length > 1 ? `<div class="vtabs">${C.variants.map((v, i) => `<button data-v="${i}" class="${i === vi ? 'on' : ''}">${esc(v.label)}</button>`).join('')}</div>` : '';
    const rows = SP.vars.filter((q) => q.sel || visible(q)).map((q) => {
      if (q.sel) return `<div class="vrow"><div class="lab"><span>${q.n}</span></div><select data-s="${q.k}">${q.opts.map((o) => `<option value="${o[0]}"${o[0] === state.vals[q.k] ? ' selected' : ''}>${o[1]}</option>`).join('')}</select></div>`;
      const unk = state.unk === q.k;
      const pre = q.pre && !unk ? `<select class="pre-s" data-p="${q.k}"><option value="">Valores típicos…</option>${q.pre.map((p, i) => `<option value="${i}">${p[0]}</option>`).join('')}</select>` : '';
      return `<div class="vrow ${unk ? 'unk' : ''}"><div class="lab"><span><span class="sym">${mk(q.s)}</span>${q.n}</span>${SP.direct ? '' : `<button class="unkbtn" data-k="${q.k}">${unk ? 'incógnita' : 'calcular'}</button>`}</div>${unk ? '<div class="hint">Se calculará este valor</div>' : `<div class="inp"><input inputmode="decimal" data-i="${q.k}" value="${esc(state.vals[q.k] ?? '')}" placeholder="valor">${unitSel(q, state.units[q.k])}</div>`}${q.h ? `<div class="hint">${esc(q.h)}</div>` : ''}${pre}</div>`;
    }).join('');
    body.innerHTML = `<h2 id="mt">${C.titulo}</h2><p class="desc">${C.desc}</p>${tabs}
      <div class="cols"><div><div id="rows">${rows}</div>
        <div class="actions"><button class="btn" id="go">Calcular</button><button class="btn ghost" id="ex">Ejemplo</button><button class="btn ghost" id="cl">Limpiar</button><button class="btn ghost" id="pr">Imprimir</button></div>
        <div id="out"></div></div>
        <div><div class="diag">${HL.diagram(SP.diag || C.diag)}</div></div></div>
      <details open><summary>Fundamento</summary>${C.fund.map((p) => `<p>${p}</p>`).join('')}</details>
      <details><summary>¿De dónde sale la fórmula?</summary>${C.origen.map((p) => `<p>${p}</p>`).join('')}</details>
      <details><summary>Procedimiento general (pasos)</summary><ol class="steps">${C.pasos.map((p) => `<li>${p}</li>`).join('')}</ol></details>
      <details><summary>Ecuaciones de esta variante</summary>${(SP.eq || []).map((e) => `<div class="eq">${mk(e, { vars: varMap() })}</div>`).join('') || '<p class="mut">Las ecuaciones se muestran en el resultado.</p>'}${SP.nota ? `<p class="mut">${SP.nota}</p>` : ''}</details>`;
    body.scrollTop = keep;
    if (state.result) { $('#out').innerHTML = state.result; }
  }
  const varMap = () => Object.fromEntries(SP.vars.map((q) => [q.k, q]));
  const num = (s) => { s = String(s).trim().replace(',', '.'); return s === '' || isNaN(s) ? NaN : +s; };

  body.addEventListener('input', (e) => { const k = e.target.dataset.i; if (k) state.vals[k] = e.target.value; });
  body.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.u) { // convertir valor mostrado al cambiar unidad
      const q = SP.vars.find((x) => x.k === t.dataset.u), old = state.units[q.k], n = num(state.vals[q.k]);
      if (isFinite(n)) state.vals[q.k] = +HL.fromSI(q.d, t.value, HL.toSI(q.d, old, n)).toPrecision(8);
      state.units[q.k] = t.value; state.result = ''; render();
    } else if (t.dataset.s) {
      state.vals[t.dataset.s] = t.value; state.result = '';
      const nv = HL.numVars(SP).filter(visible); if (!nv.find((q) => q.k === state.unk) && !SP.direct) state.unk = nv[0].k;
      render();
    } else if (t.dataset.p) {
      const q = SP.vars.find((x) => x.k === t.dataset.p), p = q.pre[+t.value];
      if (p) { state.vals[q.k] = +HL.fromSI(q.d, state.units[q.k], p[1]).toPrecision(8); render(); }
    }
  });
  body.addEventListener('click', (e) => {
    const t = e.target;
    if (t.dataset.v !== undefined) { state.result = ''; setVariant(+t.dataset.v); }
    else if (t.dataset.k) { state.unk = t.dataset.k; state.result = ''; render(); }
    else if (t.id === 'go') calc();
    else if (t.id === 'ex') { state.result = ''; fillExample(); }
    else if (t.id === 'cl') { Object.keys(state.vals).forEach((k) => { if (!SP.vars.find((q) => q.k === k).sel) state.vals[k] = ''; }); state.result = ''; render(); }
    else if (t.id === 'pr') window.print();
  });

  function outRow(o, ctxv) {
    const d = o.d || 'none';
    if (o.txt !== undefined) return `<div class="out"><span>${mk(o.s)} · ${o.n}</span><span class="val">${esc(o.txt)}</span></div>`;
    const u = HL.dims[d].list[0].n;
    return `<div class="out"><span>${mk(o.s)} · ${o.n}</span><span><span class="val" data-si="${o.val}" data-d="${d}">${mk(HL.fmt(o.val))}</span> ${d === 'none' ? '' : `<select data-ou="1">${HL.dims[d].list.map((x) => `<option>${x.n}</option>`).join('')}</select>`}</span></div>`;
  }
  body.addEventListener('change', (e) => {
    if (!e.target.dataset.ou) return;
    const val = e.target.parentNode.querySelector('.val');
    val.innerHTML = mk(HL.fmt(HL.fromSI(val.dataset.d, e.target.value, +val.dataset.si)));
  });

  function calc() {
    const out = $('#out'); const v = {}; let miss = [];
    for (const q of SP.vars) {
      if (q.sel) { v[q.k] = state.vals[q.k]; continue; }
      if (!visible(q) || q.k === state.unk) continue;
      const n = num(state.vals[q.k]);
      if (!isFinite(n)) { miss.push(q.n); continue; }
      const si = HL.toSI(q.d, state.units[q.k], n);
      if (!q.neg && !(si > 0) && !(q.z && si === 0)) { out.innerHTML = `<div class="err">El valor de «${q.n}» debe ser mayor que cero.</div>`; return; }
      v[q.k] = si;
    }
    if (miss.length) { out.innerHTML = `<div class="err">Falta capturar: ${miss.join(', ')}.</div>`; return; }
    const vm = Object.fromEntries(SP.vars.map((q) => [q.k, q]));
    let h = '';
    try {
      if (SP.direct) {
        const o = SP.outs(v);
        h += `<div class="res"><h3>Resultados</h3>${(o.lines || []).map((l) => `<div class="eq">${mk(l, { vars: {} })}</div>`).join('')}${o.map((x) => outRow(x)).join('')}<p class="mut">Cálculo en unidades SI; usa los selectores para convertir.</p></div>`;
        out.innerHTML = h; state.result = h; return;
      }
      const r = HL.solve(SP, state.unk, v);
      if (!r.ok) { out.innerHTML = `<div class="err">${r.msg}</div>`; return; }
      const q = vm[state.unk], full = r.v, ctx = { vars: vm, vals: full };
      h += `<div class="res"><h3>Resultado</h3><div class="out"><span><span class="sym">${mk(q.s)}</span> ${q.n}</span><span><span class="big val" data-si="${r.value}" data-d="${q.d}">${mk(HL.fmt(r.value))}</span> ${q.d === 'none' ? '' : unitSel(q, q.u).replace('data-u=', 'data-ou="1" data-x=')}</span></div>`;
      if (SP.warn) (SP.warn(full) || []).forEach((w) => { h += `<div class="warn">⚠ ${w}</div>`; });
      if (SP.extra) { try { h += '<h4>Otros resultados</h4>' + SP.extra(full).map((x) => outRow(x)).join(''); } catch (er) { /* ignorar */ } }
      h += '<details open><summary>Procedimiento paso a paso</summary><ol class="steps">';
      h += `<li>Ecuación${(SP.eq || []).length > 1 ? 'es' : ''} base:${(SP.eq || []).map((e) => `<div class="eq">${mk(e, { vars: vm })}</div>`).join('')}</li>`;
      if (r.how === 'explicit' && SP.desp && SP.desp[state.unk]) {
        h += `<li>Despeje de la incógnita:<div class="eq">${mk(SP.desp[state.unk], { vars: vm })}</div></li><li>Sustitución de valores (en SI):<div class="eq">${mk(SP.desp[state.unk], ctx)}</div></li><li>Resultado: <b>${mk(q.s)} = ${mk(HL.fmt(r.value))} ${q.d === 'none' ? '' : HL.dims[q.d].si}</b></li>`;
      } else {
        h += `<li>Esta incógnita no tiene despeje algebraico cerrado; se resolvió por <b>método numérico</b> (bisección) hasta que la ecuación se cumple.</li>`;
        if (SP.desp && SP.desp[state.unk]) h += `<li><div class="eq">${mk(SP.desp[state.unk], { vars: vm })}</div></li>`;
        h += `<li>Resultado: <b>${mk(q.s)} = ${mk(HL.fmt(r.value))} ${q.d === 'none' ? '' : HL.dims[q.d].si}</b></li>`;
        if (SP.eq && SP.eq[0]) h += `<li>Comprobación: sustituyendo en la ecuación base:<div class="eq">${mk(SP.eq[0], ctx)}</div></li>`;
      }
      h += '</ol></details>';
      if (SP.table) { try { const t = SP.table(full, state.unk); if (t) h += tableHtml(t); } catch (er) { /* sin tabla */ } }
      h += '</div>';
    } catch (er) { out.innerHTML = `<div class="err">${esc(er.message || 'Error de cálculo')}</div>`; return; }
    out.innerHTML = h; state.result = h;
  }
  function tableHtml(t) {
    let best = 0, bd = Infinity; t.rows.forEach((r, i) => { const d = Math.abs(r[t.col] - t.target); if (d < bd) { bd = d; best = i; } });
    return `<details open><summary>${t.title}</summary><p class="mut">${t.targetLabel} <b>${HL.plain(t.target, 5)}</b></p><div style="overflow-x:auto"><table class="tt"><tr>${t.head.map((x) => `<th>${x}</th>`).join('')}</tr>${t.rows.map((r, i) => `<tr class="${i === best ? 'hi' : ''}">${r.map((x) => `<td>${HL.plain(x, 5)}</td>`).join('')}</tr>`).join('')}</table></div><p class="mut">${t.note}</p></details>`;
  }

  /* ---- Exponentes: x^2, H^(3/2), v^{1.9} → superíndice real ---- */
  const EXP = /\^(\{[^}]*\}|\([^)]*\)|[−-]?\d+(?:[.,]\d+)?(?:\/\d+)?|[a-zA-Z])/g;
  const SUPM = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '−': '⁻', '/': '⁄', '(': '⁽', ')': '⁾' };
  const clean = (t) => t.replace(/^[({]|[)}]$/g, '');
  function fixNode(n) {
    const t = n.nodeValue; if (t.indexOf('^') < 0) return;
    const p = n.parentNode, tag = p.nodeName.toLowerCase();
    if (/^(script|style|textarea|input)$/.test(tag)) return;
    if (tag === 'option') { n.nodeValue = t.replace(EXP, (m, e) => (/^[\d\-−\/().{}]+$/.test(e) && !/\./.test(e) ? clean(e).split('').map((c) => SUPM[c] || c).join('') : m)); return; }
    const svg = !!p.closest('svg'), NS = 'http://www.w3.org/2000/svg';
    const frag = document.createDocumentFragment(); let last = 0, m; EXP.lastIndex = 0;
    while ((m = EXP.exec(t))) {
      frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      const e = document.createElementNS(svg ? NS : 'http://www.w3.org/1999/xhtml', svg ? 'tspan' : 'sup');
      e.textContent = clean(m[1]).replace(',', '.');
      if (svg) { e.setAttribute('dy', '-5'); e.setAttribute('font-size', '9'); const nx = t.slice(m.index + m[0].length); frag.appendChild(e); if (nx) { const r = document.createElementNS(NS, 'tspan'); r.setAttribute('dy', '5'); r.textContent = ''; last = m.index + m[0].length; const rest = nx.match(/^[^^]*/)[0]; if (rest) { r.textContent = rest; frag.appendChild(r); last += rest.length; } continue; } }
      else frag.appendChild(e);
      last = m.index + m[0].length;
    }
    frag.appendChild(document.createTextNode(t.slice(last)));
    p.replaceChild(frag, n);
  }
  function fixAll(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), L = [];
    while (w.nextNode()) if (w.currentNode.nodeValue.indexOf('^') >= 0) L.push(w.currentNode);
    L.forEach(fixNode);
  }
  let pend = 0;
  new MutationObserver(() => { if (pend) return; pend = 1; requestAnimationFrame(() => { pend = 0; fixAll(document.body); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  fixAll(document.body);
})();
