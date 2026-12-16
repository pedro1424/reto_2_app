/* HidroLarez · motor de cálculo
   Unidades, formato de fórmulas, solver (despeje explícito o numérico) */
(function (G) {
  const HL = (G.HL = G.HL || {});
  const PI = Math.PI;
  HL.g = 9.81;

  /* ---------- Unidades (factor hacia SI) ---------- */
  const L = (...a) => a.map(([n, f]) => ({ n, f }));
  HL.dims = {
    none: { si: '', list: [{ n: '—', f: 1 }] },
    len: { si: 'm', list: L(['m', 1], ['cm', 0.01], ['mm', 0.001], ['km', 1000], ['in', 0.0254], ['ft', 0.3048], ['yd', 0.9144]) },
    area: { si: 'm²', list: L(['m²', 1], ['cm²', 1e-4], ['mm²', 1e-6], ['in²', 0.00064516], ['ft²', 0.09290304], ['ha', 1e4]) },
    vol: { si: 'm³', list: L(['m³', 1], ['L', 1e-3], ['cm³', 1e-6], ['ft³', 0.028316847], ['gal (EUA)', 0.003785412]) },
    time: { si: 's', list: L(['s', 1], ['min', 60], ['h', 3600], ['día', 86400]) },
    vel: { si: 'm/s', list: L(['m/s', 1], ['cm/s', 0.01], ['km/h', 1 / 3.6], ['ft/s', 0.3048], ['in/s', 0.0254]) },
    flow: { si: 'm³/s', list: L(['m³/s', 1], ['L/s', 1e-3], ['L/min', 1e-3 / 60], ['m³/h', 1 / 3600], ['ft³/s', 0.028316847], ['gal/min', 6.30901964e-5]) },
    mass: { si: 'kg', list: L(['kg', 1], ['g', 1e-3], ['t', 1000], ['lb', 0.45359237]) },
    force: { si: 'N', list: L(['N', 1], ['kN', 1000], ['kgf', 9.80665], ['lbf', 4.4482216], ['tonf', 9806.65]) },
    pres: { si: 'Pa', list: L(['Pa', 1], ['kPa', 1e3], ['MPa', 1e6], ['GPa', 1e9], ['bar', 1e5], ['kgf/cm²', 98066.5], ['psi', 6894.757], ['atm', 101325], ['m.c.a.', 9806.65], ['mmHg', 133.322]) },
    dens: { si: 'kg/m³', list: L(['kg/m³', 1], ['g/cm³', 1000], ['lb/ft³', 16.018463]) },
    sw: { si: 'N/m³', list: L(['N/m³', 1], ['kN/m³', 1000], ['kgf/m³', 9.80665], ['lbf/ft³', 157.08746]) },
    mu: { si: 'Pa·s', list: L(['Pa·s', 1], ['poise (P)', 0.1], ['cP', 1e-3], ['kgf·s/m²', 9.80665], ['lb/(ft·s)', 1.4881639]) },
    nu: { si: 'm²/s', list: L(['m²/s', 1], ['stokes (St)', 1e-4], ['cSt', 1e-6], ['cm²/s', 1e-4], ['ft²/s', 0.09290304]) },
    ang: { si: 'rad', list: L(['°', PI / 180], ['rad', 1]) },
    angv: { si: 'rad/s', list: L(['rpm', (2 * PI) / 60], ['rad/s', 1]) },
    slope: { si: 'm/m', list: L(['m/m', 1], ['%', 0.01], ['‰', 0.001]) },
    sig: { si: 'N/m', list: L(['N/m', 1], ['mN/m', 1e-3], ['dina/cm', 1e-3], ['kgf/m', 9.80665]) },
    inert: { si: 'm⁴', list: L(['m⁴', 1], ['cm⁴', 1e-8], ['mm⁴', 1e-12], ['in⁴', 4.16231e-7], ['ft⁴', 0.0086309748]) },
    vs: { si: 'm³/kg', list: L(['m³/kg', 1], ['L/kg', 1e-3], ['cm³/g', 1e-3], ['ft³/lb', 0.062427961]) },
    temp: {
      si: '°C',
      list: [
        { n: '°C', to: (x) => x, from: (x) => x },
        { n: 'K', to: (x) => x - 273.15, from: (x) => x + 273.15 },
        { n: '°F', to: (x) => ((x - 32) * 5) / 9, from: (x) => (x * 9) / 5 + 32 },
      ],
    },
  };
  HL.toSI = (d, u, x) => {
    const o = HL.dims[d].list.find((q) => q.n === u) || HL.dims[d].list[0];
    return o.to ? o.to(x) : x * o.f;
  };
  HL.fromSI = (d, u, x) => {
    const o = HL.dims[d].list.find((q) => q.n === u) || HL.dims[d].list[0];
    return o.from ? o.from(x) : x / o.f;
  };

  /* ---------- Formato numérico ---------- */
  // devuelve marcado (usa ×10^{n}) para mostrarse con mk()
  HL.fmt = (x, sig = 6) => {
    if (x === undefined || x === null || Number.isNaN(x)) return '—';
    if (!isFinite(x)) return x > 0 ? '∞' : '−∞';
    if (x === 0) return '0';
    const a = Math.abs(x);
    if (a >= 1e7 || a < 1e-4) {
      const [m, e] = x.toExponential(sig - 1).split('e');
      return m.replace(/\.?0+$/, '') + '×10^{' + parseInt(e, 10) + '}';
    }
    return String(+x.toPrecision(sig));
  };
  // texto plano para campos de entrada
  HL.plain = (x, sig = 7) => {
    if (!isFinite(x)) return '';
    if (x === 0) return '0';
    return String(+x.toPrecision(sig));
  };

  /* ---------- Marcado de fórmulas ----------
     frac{a}{b}  sqrt{a}  ^{..} _{..}  [clave] -> símbolo o valor numérico */
  const esc = (c) => (c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c);
  HL.mk = function (src, ctx) {
    let i = 0;
    const vars = (ctx && ctx.vars) || {};
    const vals = ctx && ctx.vals;
    function group() {
      if (src[i] !== '{') return '';
      i++;
      const r = seq('}');
      i++;
      return r;
    }
    function token(key) {
      if (key === 'g') return vals ? '9.81' : 'g';
      const vd = vars[key];
      if (!vd) return esc(key);
      if (vals && typeof vals[key] === 'number' && isFinite(vals[key])) {
        const x = vals[key];
        let s = HL.mk(HL.fmt(x, 5));
        if (x < 0 || /×/.test(s) || src[i] === '^') s = '(' + s + ')';
        return s;
      }
      return HL.mk(vd.s);
    }
    function seq(stop) {
      let out = '';
      while (i < src.length) {
        const c = src[i];
        if (stop && c === stop) break;
        if (src.startsWith('frac{', i)) {
          i += 4;
          const a = group();
          const b = group();
          out += '<span class="fr"><span class="nu">' + a + '</span><span class="de">' + b + '</span></span>';
          continue;
        }
        if (src.startsWith('sqrt{', i)) {
          i += 4;
          out += '<span class="sq">√<span class="rad">' + group() + '</span></span>';
          continue;
        }
        if (c === '^' || c === '_') {
          i++;
          let inner;
          if (src[i] === '{') inner = group();
          else {
            inner = esc(src[i] || '');
            i++;
          }
          out += c === '^' ? '<sup>' + inner + '</sup>' : '<sub>' + inner + '</sub>';
          continue;
        }
        if (c === '[') {
          const j = src.indexOf(']', i);
          const key = src.slice(i + 1, j);
          i = j + 1;
          out += token(key);
          continue;
        }
        if (c === 'g' && vals) {
          const pv = src[i - 1] || '', nx = src[i + 1] || '';
          if (!/[A-Za-z]/.test(nx) && !/[A-Za-z]/.test(pv)) {
            out += pv === '2' ? '·9.81' : '9.81';
            i++;
            continue;
          }
        }
        out += esc(c);
        i++;
      }
      return out;
    }
    return seq(null);
  };

  /* ---------- Raíces numéricas ---------- */
  function bisect(f, a, b, fa) {
    for (let k = 0; k < 300; k++) {
      const m = (a + b) / 2;
      const fm = f(m);
      if (!isFinite(fm)) return NaN;
      if (fm === 0 || Math.abs(b - a) <= 1e-14 * Math.max(1e-12, Math.abs(m))) return m;
      if (Math.sign(fm) === Math.sign(fa)) {
        a = m;
        fa = fm;
      } else b = m;
    }
    return (a + b) / 2;
  }
  HL.findRoot = function (f, lo, hi, N) {
    N = N || 700;
    const geo = lo > 0 && hi / lo > 50;
    let prev = null;
    for (let i = 0; i <= N; i++) {
      const x = geo ? lo * Math.pow(hi / lo, i / N) : lo + ((hi - lo) * i) / N;
      let fx;
      try {
        fx = f(x);
      } catch (e) {
        fx = NaN;
      }
      if (!isFinite(fx)) {
        prev = null;
        continue;
      }
      if (fx === 0) return x;
      if (prev && Math.sign(prev[1]) !== Math.sign(fx)) return bisect(f, prev[0], x, prev[1]);
      prev = [x, fx];
    }
    return NaN;
  };

  /* ---------- Colebrook (f) ---------- */
  HL.fColebrook = function (rel, Re) {
    if (Re < 2300) return 64 / Re;
    let f = 0.25 / Math.pow(Math.log10(rel / 3.7 + 5.74 / Math.pow(Re, 0.9)), 2);
    for (let k = 0; k < 60; k++) {
      const s = 1 / Math.sqrt(f);
      const nf = Math.pow(-2 * Math.log10(rel / 3.71 + 2.51 * s / Re), -2);
      if (Math.abs(nf - f) < 1e-13) return nf;
      f = nf;
    }
    return f;
  };

  /* ---------- Densidad / viscosidad del agua ---------- */
  HL.rhoAgua = (T) => 1000 * (1 - ((T + 288.9414) / (508929.2 * (T + 68.12963))) * Math.pow(T - 3.9863, 2));
  HL.nuAgua = (T) => 0.00000178 / (1 + 0.0337 * T + 0.000221 * T * T);

  /* ---------- Resolver una variante ----------
     sp: variante con vars, rel(v), sol{}, desp{}, eq[], extra(v), warn(v)
     devuelve {ok, value, v, how, ...} */
  HL.numVars = (sp) => sp.vars.filter((q) => !q.sel);
  HL.visible = function (sp, q, v) {
    if (!q.on) return true;
    const sv = v[q.on[0]];
    return q.on[1].includes(sv);
  };
  HL.solve = function (sp, unk, v0) {
    const v = Object.assign({}, v0);
    const vd = sp.vars.find((q) => q.k === unk);
    let how = 'explicit';
    let val;
    const fnx = sp.sol && sp.sol[unk];
    try {
      if (fnx) val = fnx(v);
      if (!fnx || val === undefined) {
        how = 'numeric';
        let rng = vd.rng || (sp.rng && sp.rng[unk]) || (vd.d === 'ang' ? [1e-6, PI] : [1e-9, 1e9]);
        if (typeof rng === 'function') rng = rng(v);
        const f = (x) => sp.rel(Object.assign({}, v, { [unk]: x }));
        val = HL.findRoot(f, rng[0], rng[1]);
        if (!isFinite(val) && vd.neg) val = HL.findRoot(f, -rng[1], rng[1], 1400);
      }
    } catch (e) {
      val = NaN;
    }
    if (!isFinite(val)) return { ok: false, how, msg: 'No se encontró una solución con esos datos. Revisa que los valores sean físicamente compatibles (por ejemplo, que no haya raíces de números negativos o que el resultado exista en el rango válido).' };
    v[unk] = val;
    return { ok: true, value: val, v, how };
  };
})(typeof window !== 'undefined' ? window : globalThis);
