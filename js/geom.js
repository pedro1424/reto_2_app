/* HidroLarez · geometría de secciones de canal (Anexo 4) y utilidades comunes */
(function (G) {
  const HL = G.HL;
  const PI = Math.PI;
  const g = HL.g;

  HL.topics = [
    { id: 1, nombre: 'Propiedades de los fluidos', icon: 'drop', color: 'a', resumen: 'Densidad, peso específico, viscosidad, compresibilidad y tensión superficial.' },
    { id: 2, nombre: 'Hidrostática', icon: 'press', color: 'b', resumen: 'Presión, empuje y centro de presión sobre superficies planas y curvas.' },
    { id: 3, nombre: 'Hidrodinámica', icon: 'flow', color: 'a', resumen: 'Reynolds, gasto, continuidad, Bernoulli y fuerza del chorro.' },
    { id: 4, nombre: 'Orificios y compuertas', icon: 'orif', color: 'b', resumen: 'Orificios, sifones, trayectoria del chorro, vaciado de depósitos y compuertas.' },
    { id: 5, nombre: 'Vertedores', icon: 'weir', color: 'a', resumen: 'Rectangulares, triangulares, trapeciales, circulares y aforadores.' },
    { id: 6, nombre: 'Tuberías', icon: 'pipe', color: 'b', resumen: 'Darcy-Weisbach, Manning, Hazen-Williams, Scobey y pérdidas locales.' },
    { id: 7, nombre: 'Canales', icon: 'chan', color: 'a', resumen: 'Geometría de secciones, flujo uniforme, tirante crítico y diseño.' },
  ];

  HL.secOpts = [
    ['rect', 'Rectangular'],
    ['trap', 'Trapecial'],
    ['tri', 'Triangular'],
    ['circ', 'Circular'],
    ['para', 'Parabólica'],
    ['rrect', 'Rectangular con esquinas redondeadas (y > r)'],
    ['trr', 'Triangular con fondo redondeado (y ≥ r)'],
  ];

  // Elementos geométricos (Anexo 4). p = {b,z,y,d0,Tw,r}
  HL.geom = function (sec, p) {
    const y = p.y;
    let A, P, T;
    switch (sec) {
      case 'rect':
        A = p.b * y; P = p.b + 2 * y; T = p.b; break;
      case 'trap':
        A = (p.b + p.z * y) * y; P = p.b + 2 * y * Math.sqrt(1 + p.z * p.z); T = p.b + 2 * p.z * y; break;
      case 'tri':
        A = p.z * y * y; P = 2 * y * Math.sqrt(1 + p.z * p.z); T = 2 * p.z * y; break;
      case 'circ': {
        const d = p.d0;
        if (!(y > 0) || y > d) return null;
        const th = 2 * Math.acos(1 - (2 * y) / d);
        A = ((th - Math.sin(th)) * d * d) / 8; P = (th * d) / 2; T = Math.sin(th / 2) * d;
        break;
      }
      case 'para': {
        const T0 = p.Tw;
        A = (2 / 3) * T0 * y;
        const x = (4 * y) / T0;
        P = x <= 1 ? T0 + (8 / 3) * (y * y) / T0 : (T0 / 2) * (Math.sqrt(1 + x * x) + Math.log(x + Math.sqrt(1 + x * x)) / x);
        T = T0;
        break;
      }
      case 'rrect': {
        const r = p.r, b = p.b;
        if (y < r) return null;
        A = (PI / 2 - 2) * r * r + (b + 2 * r) * y; P = (PI - 2) * r + b + 2 * y; T = b + 2 * r;
        break;
      }
      case 'trr': {
        const r = p.r, z = p.z;
        if (y < r) return null;
        T = 2 * (z * (y - r) + r * Math.sqrt(1 + z * z));
        const k = 1 - z * Math.atan(1 / z);
        A = (T * T) / (4 * z) - ((r * r) / z) * k;
        P = (T / z) * Math.sqrt(1 + z * z) - ((2 * r) / z) * k;
        break;
      }
      default: return null;
    }
    if (!(A > 0) || !(P > 0) || !(T > 0)) return null;
    const R = A / P, D = A / T;
    return { A, P, R, T, D, Z: A * Math.sqrt(D) };
  };

  // Variables de sección (compartidas por varias calculadoras de canales)
  HL.secVars = function (opt) {
    opt = opt || {};
    const on = (l) => ['sec', l];
    const mk = (k, s, n, d, u, ex, h, o) => Object.assign({ k, s, n, d, u, ex, h }, o || {});
    const vs = [
      { k: 'sec', sel: true, s: 'sec', n: 'Forma de la sección', opts: HL.secOpts, def: opt.def || 'trap' },
      mk('b', 'b', 'Ancho de plantilla (solera)', 'len', 'm', 1.5, 'Ancho del fondo del canal', { on: on(['rect', 'trap', 'rrect']) }),
      mk('z', 'z', 'Talud (horizontal : vertical)', 'none', '—', 1, 'Z horizontal por 1 vertical. Ej. talud 1.5:1 → z = 1.5', { on: on(['trap', 'tri', 'trr']), pre: [['Roca 0.25', 0.25], ['Concreto 0.5', 0.5], ['Tierra firme 1', 1], ['Tierra 1.5', 1.5], ['Tierra suelta 2', 2]] }),
      mk('d0', 'd_{0}', 'Diámetro del conducto', 'len', 'm', 1.2, 'Diámetro interior de la sección circular', { on: on(['circ']) }),
      mk('Tw', 'T_{p}', 'Ancho superficial de la parábola', 'len', 'm', 3, 'Ancho de la superficie libre de la sección parabólica', { on: on(['para']) }),
      mk('r', 'r', 'Radio de redondeo', 'len', 'm', 0.3, 'Radio de las esquinas o del fondo redondeado', { on: on(['rrect', 'trr']) }),
    ];
    return vs;
  };
  HL.secKeys = ['b', 'z', 'd0', 'Tw', 'r'];
  HL.geomOf = (v) => HL.geom(v.sec, v);

  // Régimen de Reynolds
  HL.regimen = (Re) => (Re < 2300 ? 'Laminar (Re < 2 300)' : Re <= 4000 ? 'Transición (2 300 ≤ Re ≤ 4 000)' : 'Turbulento (Re > 4 000)');
  HL.froudeTxt = (Fr) => (Math.abs(Fr - 1) < 0.02 ? 'Crítico (Fr ≈ 1)' : Fr < 1 ? 'Subcrítico (Fr < 1)' : 'Supercrítico (Fr > 1)');

  // Ayudantes para definir calculadoras
  HL.calcs = [];
  HL.add = (c) => HL.calcs.push(c);
  HL.V = (k, s, n, d, u, ex, h, o) => Object.assign({ k, s, n, d, u, ex, h }, o || {});
  HL.SEL = (k, n, opts, def, o) => Object.assign({ k, sel: true, s: k, n, opts, def }, o || {});
  HL.g9 = g;
})(typeof window !== 'undefined' ? window : globalThis);
