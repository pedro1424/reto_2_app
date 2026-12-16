/* Temas 6-7: Tuberías · Canales */
(function (G) {
  const HL = G.HL, g = HL.g, PI = Math.PI;
  const V = HL.V, SEL = HL.SEL, add = HL.add;
  const sq = Math.sqrt, pow = Math.pow, log10 = Math.log10, tan = Math.tan, atan = Math.atan;

  /* ============ TEMA 6 · TUBERÍAS ============ */
  const preEps = [['PVC / PE liso 0.0015 mm', 1.5e-6], ['Cobre / latón 0.0015 mm', 1.5e-6], ['Polietileno 0.007 mm', 7e-6], ['Acero comercial 0.046 mm', 4.6e-5], ['Acero galvanizado 0.15 mm', 1.5e-4], ['Hierro fundido 0.26 mm', 2.6e-4], ['Concreto liso 0.3 mm', 3e-4], ['Concreto rugoso 3 mm', 3e-3]];
  const preN = [['PVC / PEAD 0.009', 0.009], ['Acero nuevo 0.011', 0.011], ['Hierro fundido 0.012', 0.012], ['Asbesto-cemento 0.010', 0.01], ['Concreto 0.013', 0.013], ['Concreto rugoso 0.015', 0.015]];
  const preC = [['PVC / plásticos 150', 150], ['Cobre 140', 140], ['Acero nuevo 120–140 (130)', 130], ['Hierro fundido nuevo 130', 130], ['Hierro fundido usado 100', 100], ['Concreto 120', 120], ['Asbesto-cemento 140', 140]];
  const preNu = [['Agua 10 °C', 1.307e-6], ['Agua 20 °C', 1.004e-6], ['Agua 30 °C', 0.801e-6]];
  const regTxt = (Re) => [{ s: 'Régimen', n: 'Tipo de flujo', txt: HL.regimen(Re) }];

  add({
    id: 'darcy', tema: 6, titulo: 'Pérdida por fricción de Darcy-Weisbach', desc: 'hf = f·(L/D)·v²/2g, en función de v o de Q; pendiente de fricción.', diag: 'tuberia',
    fund: ['La <b>pérdida de carga por fricción</b> en una tubería a presión se calcula con <b>Darcy-Weisbach: hf = f·(L/D)·(v²/2g)</b>, donde f es el factor de fricción. Con el gasto: <b>hf = 8·f·L·Q² / (π²·g·D⁵)</b> (≈ f·L·Q²/(12.1·D⁵)). La <b>pendiente de fricción</b> es Sf = hf/L.'],
    origen: ['Surge del análisis dimensional y de la ley de esfuerzos cortantes en la pared: τ = f·ρ·v²/8. Al sustituir v = 4Q/(πD²) se obtiene la forma con Q; el factor 8/(π²·g) = 0.0826 = 1/12.1.'],
    pasos: ['Obtén D, L y Q (o v).', 'Calcula Re y f (ver «Factor de fricción»).', 'Aplica la fórmula con v o con Q.', 'Los tipos de problema: revisión (conoces D y Q → hf) o diseño (conoces hf y Q → D).'],
    variants: [
      { id: 'v', label: 'hf = f · (L/D) · v²/2g', eq: ['[hf] = [f]·frac{[L]}{[D]}·frac{[vv]^{2}}{2g}'],
        vars: [V('hf', 'h_{f}', 'Pérdida por fricción', 'len', 'm', null, ''), V('f', 'f', 'Factor de fricción', 'none', '—', 0.02, 'Entre 0.01 y 0.1 en tuberías comerciales'), V('L', 'L', 'Longitud de la tubería', 'len', 'm', 100, ''), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, ''), V('vv', 'v', 'Velocidad media', 'vel', 'm/s', 2, '')],
        rel: (v) => v.hf - v.f * (v.L / v.D) * (v.vv ** 2 / (2 * g)),
        sol: { hf: (v) => v.f * (v.L / v.D) * (v.vv ** 2 / (2 * g)), f: (v) => (v.hf * v.D * 2 * g) / (v.L * v.vv ** 2), L: (v) => (v.hf * v.D * 2 * g) / (v.f * v.vv ** 2), D: (v) => (v.f * v.L * v.vv ** 2) / (2 * g * v.hf), vv: (v) => sq((2 * g * v.hf * v.D) / (v.f * v.L)) },
        desp: { hf: '[hf] = [f]·frac{[L]}{[D]}·frac{[vv]^{2}}{2g}', f: '[f] = frac{[hf]·[D]·2g}{[L]·[vv]^{2}}', L: '[L] = frac{[hf]·[D]·2g}{[f]·[vv]^{2}}', D: '[D] = frac{[f]·[L]·[vv]^{2}}{2g·[hf]}', vv: '[vv] = sqrt{frac{2g·[hf]·[D]}{[f]·[L]}}' },
        extra: (v) => [{ s: 'S_{f}', n: 'Pendiente de fricción hf/L', d: 'slope', val: v.hf / v.L }] },
      { id: 'Q', label: 'hf = 8 f L Q² / (π² g D⁵)', eq: ['[hf] = frac{8·[f]·[L]·[Q]^{2}}{π^{2}·g·[D]^{5}}'],
        vars: [V('hf', 'h_{f}', 'Pérdida por fricción', 'len', 'm', null, ''), V('f', 'f', 'Factor de fricción', 'none', '—', 0.02, ''), V('L', 'L', 'Longitud', 'len', 'm', 100, ''), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, ''), V('Q', 'Q', 'Gasto', 'flow', 'L/s', 0.01571, '')],
        rel: (v) => v.hf - (8 * v.f * v.L * v.Q ** 2) / (PI ** 2 * g * v.D ** 5),
        sol: { hf: (v) => (8 * v.f * v.L * v.Q ** 2) / (PI ** 2 * g * v.D ** 5), f: (v) => (v.hf * PI ** 2 * g * v.D ** 5) / (8 * v.L * v.Q ** 2), L: (v) => (v.hf * PI ** 2 * g * v.D ** 5) / (8 * v.f * v.Q ** 2), D: (v) => pow((8 * v.f * v.L * v.Q ** 2) / (PI ** 2 * g * v.hf), 0.2), Q: (v) => sq((v.hf * PI ** 2 * g * v.D ** 5) / (8 * v.f * v.L)) },
        desp: { hf: '[hf] = frac{8·[f]·[L]·[Q]^{2}}{π^{2}·g·[D]^{5}}', f: '[f] = frac{[hf]·π^{2}·g·[D]^{5}}{8·[L]·[Q]^{2}}', L: '[L] = frac{[hf]·π^{2}·g·[D]^{5}}{8·[f]·[Q]^{2}}', D: '[D] = (frac{8·[f]·[L]·[Q]^{2}}{π^{2}·g·[hf]})^{1/5}', Q: '[Q] = sqrt{frac{[hf]·π^{2}·g·[D]^{5}}{8·[f]·[L]}}' },
        extra: (v) => [{ s: 'v', n: 'Velocidad media', d: 'vel', val: (4 * v.Q) / (PI * v.D ** 2) }] },
      { id: 'Sf', label: 'Pendiente de fricción Sf = hf / L', eq: ['[Sf] = frac{[hf]}{[L]}'],
        vars: [V('Sf', 'S_{f}', 'Pendiente de fricción', 'slope', 'm/m', null, 'Pérdida por metro de tubería'), V('hf', 'h_{f}', 'Pérdida por fricción', 'len', 'm', 4.08, ''), V('L', 'L', 'Longitud', 'len', 'm', 100, '')],
        rel: (v) => v.Sf - v.hf / v.L, sol: { Sf: (v) => v.hf / v.L, hf: (v) => v.Sf * v.L, L: (v) => v.hf / v.Sf },
        desp: { Sf: '[Sf] = frac{[hf]}{[L]}', hf: '[hf] = [Sf]·[L]', L: '[L] = frac{[hf]}{[Sf]}' } },
    ],
  });

  add({
    id: 'fric', tema: 6, titulo: 'Factor de fricción f', desc: 'Poiseuille (laminar), Colebrook-White (implícita) y Swamee-Jain (explícita).', diag: 'tuberia',
    fund: ['El factor de fricción <b>f</b> depende del número de Reynolds y de la <b>rugosidad relativa ε/D</b>. En <b>flujo laminar (Re &lt; 2 300)</b> es f = 64/Re (Poiseuille). En <b>turbulento</b> se usa <b>Colebrook-White</b> (implícita, exacta) o su aproximación explícita <b>Swamee-Jain</b>.'],
    origen: ['Poiseuille se deduce analíticamente para flujo laminar en tubo circular. Colebrook y White combinaron las leyes de Prandtl-Kármán (tubo liso y rugoso) en una sola ecuación: 1/√f = −2·log[(ε/D)/3.71 + 2.51/(Re·√f)]. Swamee y Jain la ajustaron a una expresión explícita: f = 0.25 / {log[(ε/D)/3.7 + 5.74/Re^0.9]}². (En el Word la fórmula de Swamee-Jain aparece truncada: falta el cuadrado del logaritmo y las constantes difieren; se usa la forma estándar.)'],
    pasos: ['Calcula Re = v·D/ν y ε/D (ε de tablas).', 'Si Re < 2 300 usa Poiseuille.', 'Si es turbulento usa Swamee-Jain para un valor directo, o Colebrook (iterativo; el sitio lo resuelve solo).', 'Con f calcula hf con Darcy-Weisbach.'],
    variants: [
      { id: 'poi', label: 'Poiseuille: f = 64 / Re', eq: ['[f] = frac{64}{[Re]}'],
        vars: [V('f', 'f', 'Factor de fricción', 'none', '—', null, ''), V('Re', 'R_{e}', 'Número de Reynolds', 'none', '—', 1500, 'Válido para Re < 2 300')],
        rel: (v) => v.f - 64 / v.Re, sol: { f: (v) => 64 / v.Re, Re: (v) => 64 / v.f }, desp: { f: '[f] = frac{64}{[Re]}', Re: '[Re] = frac{64}{[f]}' },
        warn: (v) => (v.Re >= 2300 ? ['Re ≥ 2 300: el flujo ya no es laminar; usa Colebrook o Swamee-Jain.'] : []) },
      { id: 'col', label: 'Colebrook-White (implícita)', eq: ['frac{1}{sqrt{[f]}} = −2·log(frac{[eps]/[D]}{3.71} + frac{2.51}{[Re]·sqrt{[f]}})'],
        vars: [V('f', 'f', 'Factor de fricción', 'none', '—', null, '', { rng: [0.004, 1] }), V('eps', 'ε', 'Rugosidad absoluta', 'len', 'mm', 4.6e-5, '', { pre: preEps }), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, ''), V('Re', 'R_{e}', 'Número de Reynolds', 'none', '—', 150000, 'Turbulento: Re > 4 000')],
        rel: (v) => 1 / sq(v.f) + 2 * log10(v.eps / v.D / 3.71 + 2.51 / (v.Re * sq(v.f))),
        sol: { eps: (v) => { const x = pow(10, -1 / (2 * sq(v.f))) - 2.51 / (v.Re * sq(v.f)); return x <= 0 ? NaN : 3.71 * v.D * x; }, Re: (v) => { const x = pow(10, -1 / (2 * sq(v.f))) - v.eps / v.D / 3.71; return x <= 0 ? NaN : 2.51 / (sq(v.f) * x); }, D: (v) => { const x = pow(10, -1 / (2 * sq(v.f))) - 2.51 / (v.Re * sq(v.f)); return x <= 0 ? NaN : v.eps / (3.71 * x); } },
        desp: { eps: '[eps] = 3.71·[D]·(10^{−1/(2·sqrt{[f]})} − frac{2.51}{[Re]·sqrt{[f]}})', Re: '[Re] = frac{2.51}{sqrt{[f]}·(10^{−1/(2·sqrt{[f]})} − frac{[eps]}{3.71·[D]})}', D: '[D] = frac{[eps]}{3.71·(10^{−1/(2·sqrt{[f]})} − frac{2.51}{[Re]·sqrt{[f]}})}' },
        nota: 'f no se puede despejar de forma cerrada: se resuelve por iteración (bisección).', extra: (v) => [{ s: 'ε/D', n: 'Rugosidad relativa', d: 'none', val: v.eps / v.D }, ...regTxt(v.Re)] },
      { id: 'sj', label: 'Swamee-Jain (explícita)', eq: ['[f] = frac{0.25}{(log(frac{[eps]}{3.7·[D]} + frac{5.74}{[Re]^{0.9}}))^{2}}'],
        vars: [V('f', 'f', 'Factor de fricción', 'none', '—', null, ''), V('eps', 'ε', 'Rugosidad absoluta', 'len', 'mm', 4.6e-5, '', { pre: preEps }), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, ''), V('Re', 'R_{e}', 'Número de Reynolds', 'none', '—', 150000, 'Re entre 5 000 y 10⁸')],
        rel: (v) => v.f - 0.25 / log10(v.eps / (3.7 * v.D) + 5.74 / pow(v.Re, 0.9)) ** 2,
        sol: { f: (v) => 0.25 / log10(v.eps / (3.7 * v.D) + 5.74 / pow(v.Re, 0.9)) ** 2, eps: (v) => { const x = pow(10, -0.5 / sq(v.f)) - 5.74 / pow(v.Re, 0.9); return x <= 0 ? NaN : 3.7 * v.D * x; }, D: (v) => { const x = pow(10, -0.5 / sq(v.f)) - 5.74 / pow(v.Re, 0.9); return x <= 0 ? NaN : v.eps / (3.7 * x); }, Re: (v) => { const x = pow(10, -0.5 / sq(v.f)) - v.eps / (3.7 * v.D); return x <= 0 ? NaN : pow(5.74 / x, 1 / 0.9); } },
        desp: { f: '[f] = frac{0.25}{(log(frac{[eps]}{3.7·[D]} + frac{5.74}{[Re]^{0.9}}))^{2}}', eps: '[eps] = 3.7·[D]·(10^{−0.5/sqrt{[f]}} − frac{5.74}{[Re]^{0.9}})', D: '[D] = frac{[eps]}{3.7·(10^{−0.5/sqrt{[f]}} − frac{5.74}{[Re]^{0.9}})}', Re: '[Re] = (frac{5.74}{10^{−0.5/sqrt{[f]}} − frac{[eps]}{3.7·[D]}})^{1/0.9}' },
        extra: (v) => [{ s: 'ε/D', n: 'Rugosidad relativa', d: 'none', val: v.eps / v.D }, ...regTxt(v.Re)] },
    ],
  });

  add({
    id: 'mann', tema: 6, titulo: 'Pérdidas por fricción: Manning en tuberías', desc: 'hf = 10.2936·n²·Q²·L / D^(16/3).', diag: 'tuberia',
    fund: ['La fórmula de <b>Manning</b> aplicada a tuberías llenas (con D en metros y Q en m³/s) es <b>hf = 10.2936·n²·Q²·L / D^(16/3)</b>. Es práctica porque solo necesita el coeficiente de rugosidad n del material y no el factor f.'],
    origen: ['Se obtiene de v = (1/n)·R^(2/3)·S^(1/2) con R = D/4 y Q = (π/4)·D²·v: despejando S = hf/L resulta hf = 10.2936·n²·Q²·L/D^(16/3) (el coeficiente es 4^(10/3)/(π/4)²... = 10.2936 en SI).'],
    pasos: ['Escoge n del material.', 'Convierte D a metros y Q a m³/s.', 'Aplica la fórmula; para diseño despeja D: D = (10.2936·n²·Q²·L/hf)^(3/16).'],
    variants: [{ id: 'm', label: 'Manning', eq: ['[hf] = 10.2936·[n]^{2}·frac{[Q]^{2}}{[D]^{16/3}}·[L]'],
      vars: [V('hf', 'h_{f}', 'Pérdida por fricción', 'len', 'm', null, ''), V('n', 'n', 'Coeficiente de rugosidad de Manning', 'none', '—', 0.011, '', { pre: preN }), V('Q', 'Q', 'Gasto', 'flow', 'L/s', 0.01571, ''), V('L', 'L', 'Longitud', 'len', 'm', 100, ''), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, '')],
      rel: (v) => v.hf - (10.2936 * v.n ** 2 * v.Q ** 2 * v.L) / pow(v.D, 16 / 3),
      sol: { hf: (v) => (10.2936 * v.n ** 2 * v.Q ** 2 * v.L) / pow(v.D, 16 / 3), n: (v) => sq((v.hf * pow(v.D, 16 / 3)) / (10.2936 * v.Q ** 2 * v.L)), Q: (v) => sq((v.hf * pow(v.D, 16 / 3)) / (10.2936 * v.n ** 2 * v.L)), L: (v) => (v.hf * pow(v.D, 16 / 3)) / (10.2936 * v.n ** 2 * v.Q ** 2), D: (v) => pow((10.2936 * v.n ** 2 * v.Q ** 2 * v.L) / v.hf, 3 / 16) },
      desp: { hf: '[hf] = 10.2936·[n]^{2}·frac{[Q]^{2}}{[D]^{16/3}}·[L]', n: '[n] = sqrt{frac{[hf]·[D]^{16/3}}{10.2936·[Q]^{2}·[L]}}', Q: '[Q] = sqrt{frac{[hf]·[D]^{16/3}}{10.2936·[n]^{2}·[L]}}', L: '[L] = frac{[hf]·[D]^{16/3}}{10.2936·[n]^{2}·[Q]^{2}}', D: '[D] = (frac{10.2936·[n]^{2}·[Q]^{2}·[L]}{[hf]})^{3/16}' },
      extra: (v) => [{ s: 'v', n: 'Velocidad media', d: 'vel', val: (4 * v.Q) / (PI * v.D ** 2) }, { s: 'S_{f}', n: 'Pendiente de fricción', d: 'slope', val: v.hf / v.L }] }],
  });

  add({
    id: 'hw', tema: 6, titulo: 'Pérdidas por fricción: Hazen-Williams', desc: 'hf = 10.647·L·(Q/C)^1.852 / D^4.871.', diag: 'tuberia',
    fund: ['La fórmula de <b>Hazen-Williams</b> es la más usada para agua en tuberías: <b>hf = 10.647·L·(Q/C)^1.852 / D^4.871</b> (SI). El coeficiente C depende del material (PVC ≈ 150). Se aplica a agua a temperatura ambiente, flujo turbulento y diámetros desde unos 50 mm.'],
    origen: ['Es una fórmula empírica de 1905. Equivale a v = 0.355·C·D^0.63·S^0.54, que es la forma que aparece en el Anexo 1: hf = L·[v/(0.355·C·D^0.63)]^1.852. Ambas son la misma ecuación.'],
    pasos: ['Elige C del material.', 'Convierte D a m, Q a m³/s y L a m.', 'Aplica la fórmula; para diseño despeja D.'],
    variants: [{ id: 'hw', label: 'Hazen-Williams', eq: ['[hf] = 10.647·[L]·(frac{[Q]}{[C]})^{1.852}·frac{1}{[D]^{4.871}}'],
      vars: [V('hf', 'h_{f}', 'Pérdida por fricción', 'len', 'm', null, ''), V('C', 'C_{HW}', 'Coeficiente de Hazen-Williams', 'none', '—', 140, '', { pre: preC }), V('Q', 'Q', 'Gasto', 'flow', 'L/s', 0.01571, ''), V('L', 'L', 'Longitud', 'len', 'm', 100, ''), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, '')],
      rel: (v) => v.hf - (10.647 * v.L * pow(v.Q / v.C, 1.852)) / pow(v.D, 4.871),
      sol: { hf: (v) => (10.647 * v.L * pow(v.Q / v.C, 1.852)) / pow(v.D, 4.871), C: (v) => v.Q / pow((v.hf * pow(v.D, 4.871)) / (10.647 * v.L), 1 / 1.852), Q: (v) => v.C * pow((v.hf * pow(v.D, 4.871)) / (10.647 * v.L), 1 / 1.852), L: (v) => (v.hf * pow(v.D, 4.871)) / (10.647 * pow(v.Q / v.C, 1.852)), D: (v) => pow((10.647 * v.L * pow(v.Q / v.C, 1.852)) / v.hf, 1 / 4.871) },
      desp: { hf: '[hf] = 10.647·[L]·(frac{[Q]}{[C]})^{1.852}·frac{1}{[D]^{4.871}}', C: '[C] = frac{[Q]}{(frac{[hf]·[D]^{4.871}}{10.647·[L]})^{1/1.852}}', Q: '[Q] = [C]·(frac{[hf]·[D]^{4.871}}{10.647·[L]})^{1/1.852}', L: '[L] = frac{[hf]·[D]^{4.871}}{10.647·(frac{[Q]}{[C]})^{1.852}}', D: '[D] = (frac{10.647·[L]·(frac{[Q]}{[C]})^{1.852}}{[hf]})^{1/4.871}' },
      extra: (v) => [{ s: 'v', n: 'Velocidad media', d: 'vel', val: (4 * v.Q) / (PI * v.D ** 2) }, { s: 'S_{f}', n: 'Pendiente de fricción', d: 'slope', val: v.hf / v.L }] }],
  });

  add({
    id: 'scob', tema: 6, titulo: 'Pérdidas por fricción: Scobey (riego por aspersión)', desc: 'hf = 0.0026·Ks·v^1.9·L / D^1.1, para tuberías principales y laterales.', diag: 'tuberia',
    fund: ['La fórmula de <b>Scobey</b> se usa en tuberías principales y laterales de riego por aspersión (aluminio y acero galvanizado de campo): <b>hf = 0.0026·Ks·(v^1.9 / D^1.1)·L</b>, con v en m/s, D en m y L en m. El coeficiente 0.0026 ya incluye el efecto de los acoples.'],
    origen: ['Es una fórmula experimental de la USBR. Ks es un coeficiente de rugosidad del material (≈ 0.40 aluminio con acoples, ≈ 0.42 acero galvanizado); el término 0.0026 equivale a 0.00216 × 1.2 (aumento de ≈ 20 % por los acoples). Consulta la tabla de Ks de tu libro de riego para otros materiales.'],
    pasos: ['Elige Ks del material.', 'Calcula la velocidad v = 4Q/(πD²).', 'Aplica la fórmula con D en metros.'],
    variants: [{ id: 's', label: 'Scobey', eq: ['[hf] = 0.0026·[Ks]·frac{[vv]^{1.9}}{[D]^{1.1}}·[L]'],
      vars: [V('hf', 'h_{f}', 'Pérdida por fricción', 'len', 'm', null, ''), V('Ks', 'K_{s}', 'Coeficiente de rugosidad de Scobey', 'none', '—', 0.4, '', { pre: [['Aluminio con acoples ≈ 0.40', 0.4], ['Acero galvanizado ≈ 0.42', 0.42]] }), V('vv', 'v', 'Velocidad media', 'vel', 'm/s', 2, ''), V('L', 'L', 'Longitud', 'len', 'm', 100, ''), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, '')],
      rel: (v) => v.hf - (0.0026 * v.Ks * pow(v.vv, 1.9) * v.L) / pow(v.D, 1.1),
      sol: { hf: (v) => (0.0026 * v.Ks * pow(v.vv, 1.9) * v.L) / pow(v.D, 1.1), Ks: (v) => (v.hf * pow(v.D, 1.1)) / (0.0026 * pow(v.vv, 1.9) * v.L), vv: (v) => pow((v.hf * pow(v.D, 1.1)) / (0.0026 * v.Ks * v.L), 1 / 1.9), L: (v) => (v.hf * pow(v.D, 1.1)) / (0.0026 * v.Ks * pow(v.vv, 1.9)), D: (v) => pow((0.0026 * v.Ks * pow(v.vv, 1.9) * v.L) / v.hf, 1 / 1.1) },
      desp: { hf: '[hf] = 0.0026·[Ks]·frac{[vv]^{1.9}}{[D]^{1.1}}·[L]', Ks: '[Ks] = frac{[hf]·[D]^{1.1}}{0.0026·[vv]^{1.9}·[L]}', vv: '[vv] = (frac{[hf]·[D]^{1.1}}{0.0026·[Ks]·[L]})^{1/1.9}', L: '[L] = frac{[hf]·[D]^{1.1}}{0.0026·[Ks]·[vv]^{1.9}}', D: '[D] = (frac{0.0026·[Ks]·[vv]^{1.9}·[L]}{[hf]})^{1/1.1}' },
      extra: (v) => [{ s: 'Q', n: 'Gasto', d: 'flow', val: (PI * v.D ** 2 * v.vv) / 4 }] }],
  });

  const preK = [['Entrada de borde agudo 0.5', 0.5], ['Entrada redondeada 0.1', 0.1], ['Salida a un depósito 1.0', 1.0], ['Codo 90° estándar 0.9', 0.9], ['Codo 90° radio largo 0.6', 0.6], ['Codo 45° 0.4', 0.4], ['Te, paso directo 0.6', 0.6], ['Te, por la derivación 1.8', 1.8], ['Válvula de compuerta abierta 0.2', 0.2], ['Válvula de globo abierta 10', 10], ['Válvula de retención (check) 2.5', 2.5], ['Válvula de mariposa abierta 0.3', 0.3]];
  add({
    id: 'loc', tema: 6, titulo: 'Pérdidas locales (accesorios)', desc: 'hx = Kx·v²/2g y longitud equivalente Lx = Kx·D/f.', diag: 'accesorio',
    fund: ['Las <b>pérdidas menores o localizadas</b> ocurren en accesorios (codos, válvulas, entradas, ampliaciones) y en recorridos muy cortos: <b>hx = Kx·v²/2g</b>. Se pueden expresar como una <b>longitud equivalente de tubería</b> que daría la misma pérdida por fricción: <b>Lx = Kx·D/f</b>.'],
    origen: ['Los valores de Kx se determinan experimentalmente. Igualando f·(Lx/D)·v²/2g = Kx·v²/2g se obtiene Lx = Kx·D/f.'],
    pasos: ['Identifica el accesorio y su Kx (usa los valores típicos del menú).', 'Calcula v en la tubería.', 'Aplica hx = Kx·v²/2g o la longitud equivalente.', 'Suma todas las hx con la hf de fricción para tener la pérdida total.'],
    variants: [
      { id: 'hx', label: 'hx = Kx · v²/2g', eq: ['[hx] = [K]·frac{[vv]^{2}}{2g}'],
        vars: [V('hx', 'h_{x}', 'Pérdida local', 'len', 'm', null, ''), V('K', 'K_{x}', 'Coeficiente de pérdida', 'none', '—', 0.9, 'Del accesorio', { pre: preK }), V('vv', 'v', 'Velocidad en la tubería', 'vel', 'm/s', 2, '')],
        rel: (v) => v.hx - (v.K * v.vv ** 2) / (2 * g), sol: { hx: (v) => (v.K * v.vv ** 2) / (2 * g), K: (v) => (v.hx * 2 * g) / v.vv ** 2, vv: (v) => sq((2 * g * v.hx) / v.K) },
        desp: { hx: '[hx] = [K]·frac{[vv]^{2}}{2g}', K: '[K] = frac{[hx]·2g}{[vv]^{2}}', vv: '[vv] = sqrt{frac{2g·[hx]}{[K]}}' } },
      { id: 'Lx', label: 'Longitud equivalente Lx = Kx · D / f', eq: ['[Lx] = frac{[K]·[D]}{[f]}'],
        vars: [V('Lx', 'L_{x}', 'Longitud equivalente', 'len', 'm', null, ''), V('K', 'K_{x}', 'Coeficiente de pérdida', 'none', '—', 0.9, '', { pre: preK }), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, ''), V('f', 'f', 'Factor de fricción', 'none', '—', 0.02, '')],
        rel: (v) => v.Lx - (v.K * v.D) / v.f, sol: { Lx: (v) => (v.K * v.D) / v.f, K: (v) => (v.Lx * v.f) / v.D, D: (v) => (v.Lx * v.f) / v.K, f: (v) => (v.K * v.D) / v.Lx },
        desp: { Lx: '[Lx] = frac{[K]·[D]}{[f]}', K: '[K] = frac{[Lx]·[f]}{[D]}', D: '[D] = frac{[Lx]·[f]}{[K]}', f: '[f] = frac{[K]·[D]}{[Lx]}' } },
    ],
  });

  const prob = (v) => {
    const vel = (4 * v.Q) / (PI * v.D ** 2), Re = (vel * v.D) / v.nu, f = HL.fColebrook(v.eps / v.D, Re);
    return { vel, Re, f, hf: f * (v.L / v.D) * (vel ** 2 / (2 * g)) };
  };
  add({
    id: 'prob', tema: 6, titulo: 'Problemas de tuberías: revisión y diseño', desc: 'Darcy-Weisbach con f de Colebrook: hf, Q, D, L o ε según lo que falte.', diag: 'tuberia',
    fund: ['Los problemas de tuberías se clasifican en: <b>1) Revisión</b>: dados L, D, Q y el material encontrar hf (1.1), o dados L, D, hf y el material encontrar Q (1.2); <b>2) Diseño</b>: dados L, Q, hf y el material encontrar D. También se puede pedir v y Q conocidos L, D, hf, ν y ε. Aquí se resuelven con <b>Darcy-Weisbach + Colebrook-White</b>: el sitio itera f automáticamente.'],
    origen: ['Se acopla hf = f·(L/D)·v²/2g con v = 4Q/(πD²), Re = vD/ν y f de Colebrook (o 64/Re si es laminar). Como f depende de v y D, para Q o D no existe despeje cerrado; se resuelve numéricamente.'],
    pasos: ['Escribe L, D, Q, ε y ν (agua a 20 °C ≈ 1.004×10⁻⁶ m²/s).', 'Elige la incógnita: hf (revisión), Q (revisión) o D (diseño).', 'El sitio calcula v, Re, f y la pérdida; verifica que el régimen sea turbulento.', 'Revisa también la velocidad (en agua potable suele limitarse a 0.6–3 m/s).'],
    variants: [{ id: 'prob', label: 'Darcy-Weisbach + Colebrook', eq: ['[hf] = f·frac{[L]}{[D]}·frac{v^{2}}{2g}', 'v = frac{4·[Q]}{π·[D]^{2}}   Re = frac{v·[D]}{[nu]}   f = f(Re, [eps]/[D])'],
      vars: [V('hf', 'h_{f}', 'Pérdida por fricción', 'len', 'm', null, '', { rng: [1e-9, 1e6] }), V('L', 'L', 'Longitud', 'len', 'm', 500, ''), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.2, '', { rng: [1e-3, 20] }), V('Q', 'Q', 'Gasto', 'flow', 'L/s', 0.03, ''), V('eps', 'ε', 'Rugosidad absoluta', 'len', 'mm', 4.6e-5, '', { pre: preEps, rng: (v) => [1e-9, 0.05 * v.D] }), V('nu', 'ν', 'Viscosidad cinemática', 'nu', 'm²/s', 1.004e-6, '', { pre: preNu })],
      rel: (v) => v.hf - prob(v).hf, sol: { hf: (v) => prob(v).hf },
      desp: {}, nota: 'Para Q, D, L y ε no hay despeje directo: se obtienen por método numérico (bisección sobre la ecuación completa).',
      warn: (v) => { const p = prob(v); const W = []; if (p.Re < 4000) W.push('Re = ' + HL.plain(p.Re, 4) + ': flujo no turbulento; en laminar f = 64/Re.'); if (p.vel > 3) W.push('Velocidad > 3 m/s: revisa si es aceptable para tu aplicación.'); return W; },
      extra: (v) => { const p = prob(v); return [{ s: 'v', n: 'Velocidad media', d: 'vel', val: p.vel }, { s: 'R_{e}', n: 'Número de Reynolds', d: 'none', val: p.Re }, { s: 'f', n: 'Factor de fricción (Colebrook)', d: 'none', val: p.f }, { s: 'S_{f}', n: 'Pendiente de fricción', d: 'slope', val: p.hf / v.L }, ...regTxt(p.Re)]; } }],
  });

  /* ============ TEMA 7 · CANALES ============ */
  function secV(yk) {
    const arr = HL.secVars();
    arr.forEach((q) => {
      if (q.k === 'b') q.rng = [1e-6, 1e4];
      if (q.k === 'z') q.rng = [1e-6, 100];
      if (q.k === 'd0') q.rng = (v) => [v[yk] * 1.000001, 1e3];
      if (q.k === 'Tw') q.rng = [1e-3, 1e4];
      if (q.k === 'r') q.rng = (v) => [1e-9, v[yk]];
    });
    return arr;
  }
  const yVar = (k, n, ex, h) => V(k, k === 'y' ? 'y' : 'y_{c}', n, 'len', 'm', ex, h, { rng: (v) => (v.sec === 'circ' ? [1e-6, v.d0] : v.sec === 'rrect' || v.sec === 'trr' ? [v.r, 1e3] : [1e-6, 1e3]) });
  const gp = (v, yk) => HL.geom(v.sec, Object.assign({}, v, { y: v[yk] }));
  const secLines = {
    rect: ['A = b·y', 'P = b + 2y', 'R = frac{b·y}{b + 2y}', 'T = b', 'D = y', 'Z = b·y^{1.5}'],
    trap: ['A = (b + z·y)·y', 'P = b + 2y·sqrt{1 + z^{2}}', 'R = frac{(b + z·y)·y}{b + 2y·sqrt{1 + z^{2}}}', 'T = b + 2·z·y', 'D = frac{(b + z·y)·y}{b + 2·z·y}', 'Z = frac{((b + z·y)·y)^{1.5}}{sqrt{b + 2·z·y}}'],
    tri: ['A = z·y^{2}', 'P = 2y·sqrt{1 + z^{2}}', 'R = frac{z·y}{2·sqrt{1 + z^{2}}}', 'T = 2·z·y', 'D = frac{y}{2}', 'Z = frac{sqrt{2}}{2}·z·y^{2.5}'],
    circ: ['θ = 2·arccos(1 − frac{2y}{d_{0}})', 'A = frac{1}{8}·(θ − sin θ)·d_{0}^{2}', 'P = frac{1}{2}·θ·d_{0}', 'R = frac{1}{4}·(1 − frac{sin θ}{θ})·d_{0}', 'T = sin(frac{θ}{2})·d_{0}', 'D = frac{1}{8}·frac{θ − sin θ}{sin(θ/2)}·d_{0}', 'Z = frac{sqrt{2}}{32}·frac{(θ − sin θ)^{1.5}}{(sin(θ/2))^{0.5}}·d_{0}^{2.5}'],
    para: ['A = frac{2}{3}·T·y', 'P ≈ T + frac{8}{3}·frac{y^{2}}{T}   (x = 4y/T ≤ 1)', 'R = frac{2·T^{2}·y}{3·T^{2} + 8·y^{2}}', 'T = T', 'D = frac{2}{3}·y', 'Z = frac{2}{9}·sqrt{6}·T·y^{1.5}'],
    rrect: ['A = (frac{π}{2} − 2)·r^{2} + (b + 2r)·y', 'P = (π − 2)·r + b + 2y', 'R = A / P', 'T = b + 2r', 'D = frac{(π/2 − 2)·r^{2}}{b + 2r} + y', 'Z = frac{((π/2 − 2)·r^{2} + (b + 2r)·y)^{1.5}}{sqrt{b + 2r}}'],
    trr: ['T = 2·[z·(y − r) + r·sqrt{1 + z^{2}}]'.replace('[', '(').replace(']', ')'), 'A = frac{T^{2}}{4z} − frac{r^{2}}{z}·(1 − z·cot^{−1} z)', 'P = frac{T}{z}·sqrt{1 + z^{2}} − frac{2r}{z}·(1 − z·cot^{−1} z)', 'R = A / P', 'D = A / T', 'Z = A·sqrt{A/T}'],
  };

  add({
    id: 'geom', tema: 7, titulo: 'Elementos geométricos de la sección del canal', desc: 'A, P, R, T, D y Z de 7 secciones (Anexo 4): rectangular, trapecial, triangular, circular, parabólica y redondeadas.', diag: 'canal',
    fund: ['Toda sección de canal se describe con: <b>tirante y</b>, <b>área hidráulica A</b>, <b>perímetro mojado P</b>, <b>radio hidráulico R = A/P</b>, <b>ancho superficial T</b>, <b>profundidad hidráulica D = A/T</b> y <b>factor de sección Z = A·√D</b>. Elige la forma y captura sus dimensiones; el sitio calcula todos los elementos con las fórmulas del Anexo 4.'],
    origen: ['Son relaciones geométricas de cada figura (tabla del Anexo 4, tomada de Chow). La parábola usa P ≈ T + (8/3)·y²/T para x = 4y/T ≤ 1 y la expresión exacta si x > 1. En la sección circular θ es el ángulo central en radianes.'],
    pasos: ['Elige la forma de la sección.', 'Captura b, z, d₀, T, r y el tirante y según corresponda.', 'Lee A, P, R, T, D y Z; los usarás en Manning, tirante crítico, Froude, etc.'],
    variants: [{ id: 'geom', label: 'Secciones del Anexo 4', direct: true,
      vars: [...secV('y'), yVar('y', 'Tirante', 0.8, 'Profundidad del agua medida desde el fondo')],
      outs: (v) => {
        const G = gp(v, 'y');
        if (!G) throw new Error('Datos fuera de rango para esta sección (revisa y ≤ d₀ en circular o y > r en redondeadas).');
        const o = [{ s: 'A', n: 'Área hidráulica', d: 'area', val: G.A }, { s: 'P', n: 'Perímetro mojado', d: 'len', val: G.P }, { s: 'R', n: 'Radio hidráulico', d: 'len', val: G.R }, { s: 'T', n: 'Ancho superficial', d: 'len', val: G.T }, { s: 'D', n: 'Profundidad hidráulica', d: 'len', val: G.D }, { s: 'Z', n: 'Factor de sección', d: 'none', val: G.Z }];
        o.lines = secLines[v.sec];
        return o;
      } }],
  });

  const relMan = (v) => { const Gm = gp(v, 'y'); if (!Gm) return NaN; return v.Q - (1 / v.n) * Gm.A * pow(Gm.R, 2 / 3) * sq(v.S); };
  const manExtra = (v) => { const Gm = gp(v, 'y'); const vel = v.Q / Gm.A, Fr = vel / sq((g * Gm.A) / Gm.T); return [{ s: 'A', n: 'Área hidráulica', d: 'area', val: Gm.A }, { s: 'P', n: 'Perímetro mojado', d: 'len', val: Gm.P }, { s: 'R', n: 'Radio hidráulico', d: 'len', val: Gm.R }, { s: 'T', n: 'Ancho superficial', d: 'len', val: Gm.T }, { s: 'v', n: 'Velocidad media', d: 'vel', val: vel }, { s: 'F_{r}', n: 'Número de Froude', d: 'none', val: Fr }, { s: 'Régimen', n: 'Tipo de flujo', txt: HL.froudeTxt(Fr) }]; };
  const tanteo = (v, unk) => {
    if (unk !== 'y') return null;
    const rows = [];
    for (const m of [0.5, 0.7, 0.85, 0.95, 1, 1.05, 1.2, 1.4]) { const y = v.y * m; const Gm = gp(Object.assign({}, v, { y }), 'y'); if (Gm) rows.push([y, Gm.A, Gm.P, Gm.R, pow(Gm.R, 2 / 3), Gm.A * pow(Gm.R, 2 / 3)]); }
    return { title: 'Tabla de tanteo del tirante normal', head: ['y_n (m)', 'A (m²)', 'P (m)', 'R (m)', 'R^(2/3)', 'A·R^(2/3)'], rows, target: (v.Q * v.n) / sq(v.S), targetLabel: 'Q·n / S^(1/2) =', col: 5, note: 'El tirante normal es el que hace A·R^(2/3) = Q·n/√S (fila resaltada).' };
  };
  add({
    id: 'manc', tema: 7, titulo: 'Flujo uniforme: Manning (tirante normal)', desc: 'Q = (1/n)·A·R^(2/3)·S^(1/2): resuelve Q, yn, b, z, n o S en cualquier sección.', diag: 'canal',
    fund: ['En <b>flujo uniforme permanente</b> el tirante, la velocidad y el gasto son constantes en el canal. Con la ecuación de <b>Manning</b>: <b>v = (1/n)·R^(2/3)·S^(1/2)</b> y Q = A·v. El <b>tirante normal yn</b> es el que satisface Q·n/√S = A·R^(2/3). Si yn &gt; yc el flujo es subcrítico (Fr &lt; 1).'],
    origen: ['Manning es una fórmula empírica de resistencia: v = (1/n)·R^(2/3)·S^(1/2). El Word la escribe sin n y sin 1/n en la velocidad; en la ecuación de yn sí aparece n (Q·n/S^(1/2) = A·R^(2/3)), que es consistente con la forma completa usada aquí.'],
    pasos: ['Define la sección y su n (tabla de rugosidad).', 'Si buscas yn: tantea valores de y hasta que A·R^(2/3) = Q·n/√S (el sitio lo hace solo y muestra la tabla).', 'Calcula v = Q/A y verifica v < v máx.', 'Calcula Froude y el régimen.'],
    variants: [{ id: 'man', label: 'Manning en canal', vars: [V('Q', 'Q', 'Gasto', 'flow', 'm³/s', null, ''), V('n', 'n', 'Coeficiente de rugosidad de Manning', 'none', '—', 0.025, '', { pre: [['Concreto liso 0.013', 0.013], ['Concreto rugoso 0.016', 0.016], ['Mampostería 0.020', 0.02], ['Tierra limpia 0.022', 0.022], ['Tierra con maleza 0.030', 0.03], ['Roca excavada 0.035', 0.035], ['PVC / PEAD 0.009', 0.009]] }), V('S', 'S', 'Pendiente del canal', 'slope', 'm/m', 0.001, 'S₀ = desnivel / longitud'), ...secV('y'), yVar('y', 'Tirante normal', 0.8, '')],
      eq: ['[Q] = frac{1}{[n]}·A·R^{2/3}·[S]^{1/2}', 'frac{[Q]·[n]}{sqrt{[S]}} = A·R^{2/3}'],
      rel: relMan,
      sol: { Q: (v) => { const Gm = gp(v, 'y'); return Gm ? (1 / v.n) * Gm.A * pow(Gm.R, 2 / 3) * sq(v.S) : NaN; }, n: (v) => { const Gm = gp(v, 'y'); return Gm ? (Gm.A * pow(Gm.R, 2 / 3) * sq(v.S)) / v.Q : NaN; }, S: (v) => { const Gm = gp(v, 'y'); return Gm ? ((v.Q * v.n) / (Gm.A * pow(Gm.R, 2 / 3))) ** 2 : NaN; } },
      desp: { Q: '[Q] = frac{1}{[n]}·A·R^{2/3}·sqrt{[S]}', n: '[n] = frac{A·R^{2/3}·sqrt{[S]}}{[Q]}', S: '[S] = (frac{[Q]·[n]}{A·R^{2/3}})^{2}', y: 'A·R^{2/3} = frac{[Q]·[n]}{sqrt{[S]}}   (se resuelve para y por tanteo)' },
      nota: 'Para y, b, z, d₀, T o r no hay despeje cerrado (A y R dependen de ellos): se resuelven por tanteo/bisección y se muestra la tabla.',
      extra: manExtra, table: tanteo }],
  });

  add({
    id: 'chezy', tema: 7, titulo: 'Chezy y relación con Manning', desc: 'v = C·√(R·S), C = R^(1/6)/n y velocidad de Manning.', diag: 'canal',
    fund: ['La ecuación de <b>Chezy</b> es <b>v = C·√(R·S)</b>. El coeficiente C se relaciona con Manning por <b>C = R^(1/6)/n</b>; sustituyendo se obtiene v = (1/n)·R^(2/3)·S^(1/2).'],
    origen: ['Chezy (1769) igualó la fuerza de gravedad con la fuerza de fricción en la pared en flujo uniforme: γ·A·S = τ·P·... y τ = k·ρ·v², lo que da v = C·√(R·S). Manning mostró que C varía como R^(1/6)/n.'],
    pasos: ['Calcula R = A/P.', 'Si tienes n, obtén C = R^(1/6)/n.', 'Aplica v = C·√(R·S).'],
    variants: [
      { id: 'ch', label: 'Chezy: v = C·√(R·S)', eq: ['[vv] = [C]·sqrt{[R]·[S]}'],
        vars: [V('vv', 'v', 'Velocidad media', 'vel', 'm/s', null, ''), V('C', 'C', 'Coeficiente de Chezy (m^(1/2)/s)', 'none', '—', 40, ''), V('R', 'R', 'Radio hidráulico', 'len', 'm', 0.5, ''), V('S', 'S', 'Pendiente', 'slope', 'm/m', 0.001, '')],
        rel: (v) => v.vv - v.C * sq(v.R * v.S), sol: { vv: (v) => v.C * sq(v.R * v.S), C: (v) => v.vv / sq(v.R * v.S), R: (v) => (v.vv / v.C) ** 2 / v.S, S: (v) => (v.vv / v.C) ** 2 / v.R },
        desp: { vv: '[vv] = [C]·sqrt{[R]·[S]}', C: '[C] = frac{[vv]}{sqrt{[R]·[S]}}', R: '[R] = frac{1}{[S]}·(frac{[vv]}{[C]})^{2}', S: '[S] = frac{1}{[R]}·(frac{[vv]}{[C]})^{2}' } },
      { id: 'cn', label: 'C = R^{1/6} / n', eq: ['[C] = frac{[R]^{1/6}}{[n]}'],
        vars: [V('C', 'C', 'Coeficiente de Chezy', 'none', '—', null, ''), V('R', 'R', 'Radio hidráulico', 'len', 'm', 0.5, ''), V('n', 'n', 'Coeficiente de Manning', 'none', '—', 0.025, '')],
        rel: (v) => v.C - pow(v.R, 1 / 6) / v.n, sol: { C: (v) => pow(v.R, 1 / 6) / v.n, R: (v) => pow(v.C * v.n, 6), n: (v) => pow(v.R, 1 / 6) / v.C },
        desp: { C: '[C] = frac{[R]^{1/6}}{[n]}', R: '[R] = ([C]·[n])^{6}', n: '[n] = frac{[R]^{1/6}}{[C]}' } },
      { id: 'mn', label: 'Manning: v = (1/n)·R^{2/3}·S^{1/2}', eq: ['[vv] = frac{1}{[n]}·[R]^{2/3}·[S]^{1/2}'],
        vars: [V('vv', 'v', 'Velocidad media', 'vel', 'm/s', null, ''), V('n', 'n', 'Coeficiente de Manning', 'none', '—', 0.025, ''), V('R', 'R', 'Radio hidráulico', 'len', 'm', 0.5, ''), V('S', 'S', 'Pendiente', 'slope', 'm/m', 0.001, '')],
        rel: (v) => v.vv - (1 / v.n) * pow(v.R, 2 / 3) * sq(v.S), sol: { vv: (v) => (1 / v.n) * pow(v.R, 2 / 3) * sq(v.S), n: (v) => (pow(v.R, 2 / 3) * sq(v.S)) / v.vv, R: (v) => pow((v.vv * v.n) / sq(v.S), 1.5), S: (v) => ((v.vv * v.n) / pow(v.R, 2 / 3)) ** 2 },
        desp: { vv: '[vv] = frac{1}{[n]}·[R]^{2/3}·sqrt{[S]}', n: '[n] = frac{[R]^{2/3}·sqrt{[S]}}{[vv]}', R: '[R] = (frac{[vv]·[n]}{sqrt{[S]}})^{3/2}', S: '[S] = (frac{[vv]·[n]}{[R]^{2/3}})^{2}' } },
    ],
  });

  add({
    id: 'efic', tema: 7, titulo: 'Máxima eficiencia y mínima infiltración (trapecio)', desc: 'Relación b/y óptima y diseño de la sección dado el gasto.', diag: 'canalTrap',
    fund: ['Una sección es de <b>máxima eficiencia hidráulica</b> cuando, con la misma área, pendiente y rugosidad, conduce el mayor gasto. En un trapecio: <b>b/y = 2·tan(θ/2)</b> (y R = y/2). La sección de <b>mínima infiltración</b> es más ancha: <b>b/y = 3·tan(θ/2)</b> según tu Word (algunas referencias usan 4·tan(θ/2)). En la práctica conviene una relación entre ambas.'],
    origen: ['Para A fija, se minimiza el perímetro mojado P derivando respecto a y: b/y = 2·(√(1 + z²) − z) = 2·tan(θ/2), donde θ es el ángulo del talud con la horizontal (z = cot θ). La mínima infiltración minimiza el perímetro con la condición de que la infiltración depende del perímetro y del tirante.'],
    pasos: ['Elige el criterio y el talud (θ o z).', 'Calcula b = k·y·tan(θ/2) con k = 2, 3 o 4.', 'Con el gasto: encuentra y que satisfaga Manning con b = k·y·(√(1+z²) − z).'],
    variants: [
      { id: 'rel', label: 'Relación b/y = k·tan(θ/2)', eq: ['frac{[b]}{[y]} = k·tan(frac{[th]}{2})'],
        vars: [V('b', 'b', 'Ancho de plantilla', 'len', 'm', null, ''), HL.SEL('crit', 'Criterio', [['2', 'Máxima eficiencia (k = 2)'], ['3', 'Mínima infiltración — Word (k = 3)'], ['4', 'Mínima infiltración — otra referencia (k = 4)']], '2'), V('y', 'y', 'Tirante', 'len', 'm', 1, ''), V('th', 'θ', 'Ángulo del talud con la horizontal', 'ang', '°', PI / 4, 'z = cot θ. θ = 45° ↔ z = 1', { rng: [1e-3, PI / 2 - 1e-3] })],
        rel: (v) => v.b - +v.crit * v.y * tan(v.th / 2), sol: { b: (v) => +v.crit * v.y * tan(v.th / 2), y: (v) => v.b / (+v.crit * tan(v.th / 2)), th: (v) => 2 * atan(v.b / (+v.crit * v.y)) },
        desp: { b: '[b] = k·[y]·tan(frac{[th]}{2})', y: '[y] = frac{[b]}{k·tan(frac{[th]}{2})}', th: '[th] = 2·arctan(frac{[b]}{k·[y]})' },
        extra: (v) => [{ s: 'z', n: 'Talud z = cot θ', d: 'none', val: 1 / tan(v.th) }, ...(v.crit === '2' ? [{ s: 'R', n: 'Radio hidráulico (= y/2 en máxima eficiencia)', d: 'len', val: v.y / 2 }] : [])] },
      { id: 'dis', label: 'Diseño dado Q (b = k·y·(√(1+z²) − z))', eq: ['[b] = k·[y]·(sqrt{1 + [z]^{2}} − [z])', '[Q] = frac{1}{[n]}·A·R^{2/3}·sqrt{[S]}'],
        vars: [V('y', 'y', 'Tirante', 'len', 'm', null, ''), HL.SEL('crit', 'Criterio', [['2', 'Máxima eficiencia (k = 2)'], ['3', 'Mínima infiltración — Word (k = 3)'], ['4', 'Mínima infiltración — otra referencia (k = 4)']], '2'), V('Q', 'Q', 'Gasto', 'flow', 'm³/s', 2, ''), V('n', 'n', 'Coeficiente de Manning', 'none', '—', 0.015, ''), V('S', 'S', 'Pendiente', 'slope', 'm/m', 0.001, ''), V('z', 'z', 'Talud', 'none', '—', 1, '0 = rectangular', { z: true, rng: [1e-6, 100] })],
        rel: (v) => { const b = +v.crit * v.y * (sq(1 + v.z * v.z) - v.z); const A = (b + v.z * v.y) * v.y, P = b + 2 * v.y * sq(1 + v.z * v.z); return v.Q - (1 / v.n) * A * pow(A / P, 2 / 3) * sq(v.S); },
        desp: {}, nota: 'El tirante (y), el talud o la pendiente se obtienen por tanteo/bisección.',
        extra: (v) => { const b = +v.crit * v.y * (sq(1 + v.z * v.z) - v.z); const A = (b + v.z * v.y) * v.y; return [{ s: 'b', n: 'Ancho de plantilla', d: 'len', val: b }, { s: 'A', n: 'Área hidráulica', d: 'area', val: A }, { s: 'v', n: 'Velocidad media', d: 'vel', val: v.Q / A }]; } },
    ],
  });

  const ycTan = (v, unk) => {
    if (unk !== 'yc') return null;
    const rows = [];
    for (const m of [0.5, 0.7, 0.85, 0.95, 1, 1.05, 1.2, 1.4]) { const y = v.yc * m; const Gm = gp(Object.assign({}, v, { yc: y }), 'yc'); if (Gm) rows.push([y, Gm.A, Gm.T, pow(Gm.A, 3) / Gm.T]); }
    return { title: 'Tabla de tanteo del tirante crítico', head: ['y_c (m)', 'A (m²)', 'T (m)', 'A³/T'], rows, target: (v.Q * v.Q) / g, targetLabel: 'Q²/g =', col: 3, note: 'El tirante crítico es el que hace A³/T = Q²/g (fila resaltada).' };
  };
  add({
    id: 'yc', tema: 7, titulo: 'Tirante crítico', desc: 'A³/T = Q²/g en cualquier sección; velocidad y energía críticas.', diag: 'canal',
    fund: ['El <b>tirante crítico yc</b> es aquel con el que la energía específica es mínima para un gasto dado. Se obtiene de <b>Q²/g = A³/T</b>. Si yn &gt; yc el flujo es subcrítico (Fr &lt; 1) y si yn &lt; yc es supercrítico. La <b>velocidad crítica</b> es vc = Q/Ac.'],
    origen: ['La energía específica E = y + Q²/(2gA²) es mínima cuando dE/dy = 0; como dA = T·dy resulta Q²·T/(g·A³) = 1, es decir Fr = 1.'],
    pasos: ['Escribe Q y la geometría de la sección.', 'Tantea yc hasta que A³/T = Q²/g (el sitio lo hace y muestra la tabla).', 'Con Ac calcula vc = Q/Ac.', 'Compara con yn.'],
    variants: [{ id: 'yc', label: 'Q²/g = A³/T', vars: [yVar('yc', 'Tirante crítico', null, 'Tirante con Fr = 1'), V('Q', 'Q', 'Gasto', 'flow', 'm³/s', 2, ''), ...secV('yc')],
      eq: ['frac{[Q]^{2}}{g} = frac{A_{c}^{3}}{T}'],
      rel: (v) => { const Gm = gp(v, 'yc'); return Gm ? (v.Q * v.Q) / g - pow(Gm.A, 3) / Gm.T : NaN; },
      sol: { Q: (v) => { const Gm = gp(v, 'yc'); return Gm ? sq((g * pow(Gm.A, 3)) / Gm.T) : NaN; } },
      desp: { Q: '[Q] = sqrt{frac{g·A_{c}^{3}}{T}}' },
      nota: 'El tirante crítico no se despeja en forma cerrada para la mayoría de las secciones: se obtiene por tanteo/bisección.',
      extra: (v) => { const Gm = gp(v, 'yc'); const vc = v.Q / Gm.A; return [{ s: 'A_{c}', n: 'Área crítica', d: 'area', val: Gm.A }, { s: 'T', n: 'Ancho superficial', d: 'len', val: Gm.T }, { s: 'v_{c}', n: 'Velocidad crítica Q/Ac', d: 'vel', val: vc }, { s: 'D_{c}', n: 'Profundidad hidráulica A/T', d: 'len', val: Gm.D }, { s: 'E_{c}', n: 'Energía específica crítica', d: 'len', val: v.yc + (vc * vc) / (2 * g) }]; },
      table: ycTan }],
  });

  add({
    id: 'sc', tema: 7, titulo: 'Pendiente crítica', desc: 'Sc = g·A·n² / (T·R^(4/3)) para un tirante crítico dado.', diag: 'canal',
    fund: ['La <b>pendiente crítica Sc</b> es la pendiente que, para el gasto dado y la rugosidad n, produce flujo uniforme con el tirante crítico. Si S &lt; Sc el flujo uniforme es subcrítico; si S &gt; Sc es supercrítico. <b>Sc = g·A·n² / (T·R^(4/3))</b>.'],
    origen: ['En condición crítica vc = √(g·A/T). Sustituyendo en Manning, v = (1/n)·R^(2/3)·S^(1/2), y despejando S se obtiene Sc = g·n²·A/(T·R^(4/3)).'],
    pasos: ['Calcula yc (ver «Tirante crítico»).', 'Obtén A, T y R con ese tirante.', 'Aplica la fórmula y compara con la pendiente real del canal.'],
    variants: [{ id: 'sc', label: 'Pendiente crítica', vars: [V('Sc', 'S_{c}', 'Pendiente crítica', 'slope', 'm/m', null, ''), V('n', 'n', 'Coeficiente de Manning', 'none', '—', 0.025, ''), yVar('yc', 'Tirante crítico', 0.6, 'Valor obtenido en «Tirante crítico»'), ...secV('yc')],
      eq: ['[Sc] = g·frac{A·[n]^{2}}{T·R^{4/3}}'],
      rel: (v) => { const Gm = gp(v, 'yc'); return Gm ? v.Sc - (g * Gm.A * v.n ** 2) / (Gm.T * pow(Gm.R, 4 / 3)) : NaN; },
      sol: { Sc: (v) => { const Gm = gp(v, 'yc'); return Gm ? (g * Gm.A * v.n ** 2) / (Gm.T * pow(Gm.R, 4 / 3)) : NaN; }, n: (v) => { const Gm = gp(v, 'yc'); return Gm ? sq((v.Sc * Gm.T * pow(Gm.R, 4 / 3)) / (g * Gm.A)) : NaN; } },
      desp: { Sc: '[Sc] = g·frac{A·[n]^{2}}{T·R^{4/3}}', n: '[n] = sqrt{frac{[Sc]·T·R^{4/3}}{g·A}}' },
      extra: (v) => { const Gm = gp(v, 'yc'); return [{ s: 'v_{c}', n: 'Velocidad crítica √(g·A/T)', d: 'vel', val: sq((g * Gm.A) / Gm.T) }, { s: 'A', n: 'Área', d: 'area', val: Gm.A }, { s: 'R', n: 'Radio hidráulico', d: 'len', val: Gm.R }]; } }],
  });

  add({
    id: 'vel', tema: 7, titulo: 'Velocidades: crítica, máxima y verificación', desc: 'vc = Q/Ac, vmáx = 0.8·vc y comprobación vn < vmáx.', diag: 'canal',
    fund: ['La <b>velocidad crítica</b> es vc = Q/Ac. El Word limita la <b>velocidad máxima</b> a <b>vmáx = 0.8·vc</b> y pide comprobar que la <b>velocidad media normal vn = Q/An</b> sea menor que vmáx (para alejarse de la zona de flujo crítico inestable).'],
    origen: ['Son criterios prácticos de diseño: se calcula la velocidad con el área del tirante normal (An) y la del tirante crítico (Ac) y se compara.'],
    pasos: ['Obtén Ac (con yc) y An (con yn).', 'Calcula vc = Q/Ac y vmáx = 0.8·vc.', 'Calcula vn = Q/An y verifica vn < vmáx.'],
    variants: [
      { id: 'vc', label: 'vc = Q / Ac', eq: ['[vc] = frac{[Q]}{[Ac]}'],
        vars: [V('vc', 'v_{c}', 'Velocidad crítica', 'vel', 'm/s', null, ''), V('Q', 'Q', 'Gasto', 'flow', 'm³/s', 2, ''), V('Ac', 'A_{c}', 'Área con el tirante crítico', 'area', 'm²', 0.96, '')],
        rel: (v) => v.vc - v.Q / v.Ac, sol: { vc: (v) => v.Q / v.Ac, Q: (v) => v.vc * v.Ac, Ac: (v) => v.Q / v.vc },
        desp: { vc: '[vc] = frac{[Q]}{[Ac]}', Q: '[Q] = [vc]·[Ac]', Ac: '[Ac] = frac{[Q]}{[vc]}' } },
      { id: 'vm', label: 'vmáx = 0.8 · vc', eq: ['[vmax] = 0.8·[vc]'],
        vars: [V('vmax', 'v_{máx}', 'Velocidad máxima permisible', 'vel', 'm/s', null, ''), V('vc', 'v_{c}', 'Velocidad crítica', 'vel', 'm/s', 2.08, '')],
        rel: (v) => v.vmax - 0.8 * v.vc, sol: { vmax: (v) => 0.8 * v.vc, vc: (v) => v.vmax / 0.8 }, desp: { vmax: '[vmax] = 0.8·[vc]', vc: '[vc] = frac{[vmax]}{0.8}' } },
      { id: 'vn', label: 'Verificación vn = Q/An < vmáx', eq: ['[vn] = frac{[Q]}{[An]}', '[vn] < [vmax]'],
        vars: [V('vn', 'v_{n}', 'Velocidad media normal', 'vel', 'm/s', null, ''), V('Q', 'Q', 'Gasto', 'flow', 'm³/s', 2, ''), V('An', 'A_{n}', 'Área con el tirante normal', 'area', 'm²', 1.84, ''), V('vmax', 'v_{máx}', 'Velocidad máxima permisible', 'vel', 'm/s', 1.66, '')],
        rel: (v) => v.vn - v.Q / v.An, sol: { vn: (v) => v.Q / v.An, Q: (v) => v.vn * v.An, An: (v) => v.Q / v.vn },
        desp: { vn: '[vn] = frac{[Q]}{[An]}', Q: '[Q] = [vn]·[An]', An: '[An] = frac{[Q]}{[vn]}' },
        extra: (v) => [{ s: 'Verificación', n: 'Comprobación vn < vmáx', txt: v.vn < v.vmax ? 'CUMPLE: vn < vmáx' : 'NO CUMPLE: vn ≥ vmáx' }] },
    ],
  });

  add({
    id: 'fr', tema: 7, titulo: 'Número de Froude y régimen', desc: 'Fr = v/√(g·D): subcrítico, crítico o supercrítico.', diag: 'canal',
    fund: ['El <b>número de Froude</b> compara la velocidad del flujo con la de una onda superficial: <b>Fr = v / √(g·D)</b>, con D = A/T. <b>Fr &lt; 1</b> subcrítico (yn &gt; yc); <b>Fr = 1</b> crítico; <b>Fr &gt; 1</b> supercrítico.'],
    origen: ['Una pequeña perturbación viaja con celeridad c = √(g·D). Si v < c las ondas avanzan aguas arriba (subcrítico); si v > c no pueden hacerlo (supercrítico).'],
    pasos: ['Calcula A y T del tirante.', 'Obtén D = A/T y v = Q/A.', 'Evalúa Fr y clasifica el régimen.'],
    variants: [
      { id: 'f', label: 'Fr = v / √(g·D)', eq: ['[Fr] = frac{[vv]}{sqrt{g·[Dh]}}'],
        vars: [V('Fr', 'F_{r}', 'Número de Froude', 'none', '—', null, ''), V('vv', 'v', 'Velocidad media', 'vel', 'm/s', 1.09, ''), V('Dh', 'D', 'Profundidad hidráulica A/T', 'len', 'm', 0.8, '')],
        rel: (v) => v.Fr - v.vv / sq(g * v.Dh), sol: { Fr: (v) => v.vv / sq(g * v.Dh), vv: (v) => v.Fr * sq(g * v.Dh), Dh: (v) => (v.vv / v.Fr) ** 2 / g },
        desp: { Fr: '[Fr] = frac{[vv]}{sqrt{g·[Dh]}}', vv: '[vv] = [Fr]·sqrt{g·[Dh]}', Dh: '[Dh] = frac{1}{g}·(frac{[vv]}{[Fr]})^{2}' },
        extra: (v) => [{ s: 'Régimen', n: 'Tipo de flujo', txt: HL.froudeTxt(v.Fr) }] },
      { id: 'fs', label: 'Fr para una sección y un gasto', vars: [V('Fr', 'F_{r}', 'Número de Froude', 'none', '—', null, ''), V('Q', 'Q', 'Gasto', 'flow', 'm³/s', 2, ''), ...secV('y'), yVar('y', 'Tirante', 0.8, '')],
        eq: ['[Fr] = frac{Q/A}{sqrt{g·A/T}}'],
        rel: (v) => { const Gm = gp(v, 'y'); return Gm ? v.Fr - v.Q / Gm.A / sq((g * Gm.A) / Gm.T) : NaN; },
        sol: { Fr: (v) => { const Gm = gp(v, 'y'); return Gm ? v.Q / Gm.A / sq((g * Gm.A) / Gm.T) : NaN; }, Q: (v) => { const Gm = gp(v, 'y'); return Gm ? v.Fr * Gm.A * sq((g * Gm.A) / Gm.T) : NaN; } },
        desp: { Fr: '[Fr] = frac{Q/A}{sqrt{g·A/T}}', Q: '[Q] = [Fr]·A·sqrt{frac{g·A}{T}}' },
        nota: 'y y las dimensiones de la sección se obtienen por método numérico.',
        extra: (v) => [{ s: 'Régimen', n: 'Tipo de flujo', txt: HL.froudeTxt(v.Fr) }] },
    ],
  });

  add({
    id: 'bordo', tema: 7, titulo: 'Bordo libre', desc: 'Secciones revestidas (yn/6) y no revestidas (yn/3).', diag: 'canalTrap',
    fund: ['El <b>bordo libre</b> es la distancia vertical entre la superficie del agua y la corona del canal; protege contra oleaje y crecidas. Según tu Word: <b>revestidos bL = yn/6</b>; <b>no revestidos bL = yn/3</b>. La altura total del canal es yn + bL.'],
    origen: ['Es un criterio empírico de diseño; se puede aumentar si hay oleaje por viento o por maniobras de compuertas.'],
    pasos: ['Obtén yn.', 'Elige si el canal está revestido o no.', 'Calcula bL y la altura total H = yn + bL.'],
    variants: [{ id: 'bl', label: 'Bordo libre', eq: ['[bL] = frac{[yn]}{6}  (revestido)    [bL] = frac{[yn]}{3}  (sin revestir)'],
      vars: [V('bL', 'bL', 'Bordo libre', 'len', 'm', null, ''), HL.SEL('rev', 'Tipo de canal', [['6', 'Revestido (bL = yn/6)'], ['3', 'Sin revestir (bL = yn/3)']], '6'), V('yn', 'y_{n}', 'Tirante normal', 'len', 'm', 0.8, '')],
      rel: (v) => v.bL - v.yn / +v.rev, sol: { bL: (v) => v.yn / +v.rev, yn: (v) => v.bL * +v.rev }, desp: { bL: '[bL] = frac{[yn]}{k}', yn: '[yn] = k·[bL]' },
      extra: (v) => [{ s: 'H', n: 'Altura total del canal yn + bL', d: 'len', val: v.yn + v.yn / +v.rev }] }],
  });

  const trapGeom = (b, z, y) => HL.geom(z > 0 ? 'trap' : 'rect', { b, z, y });
  add({
    id: 'proy', tema: 7, titulo: 'Proyecto de canal trapezoidal (resumen completo)', desc: 'yn, yc, velocidades, Froude, régimen, bordo libre y verificación en un solo paso.', diag: 'canalTrap',
    fund: ['Aplica en secuencia todo el procedimiento del Word para un canal trapezoidal (o rectangular con z = 0): calcula el <b>tirante normal yn</b> (Manning), el <b>tirante crítico yc</b>, la <b>pendiente crítica Sc</b>, las velocidades <b>vn, vc, vmáx</b>, la verificación <b>vn &lt; vmáx</b>, el <b>número de Froude</b>, el régimen y el <b>bordo libre</b>.'],
    origen: ['Combina las ecuaciones de Manning (Q·n/√S = A·R^(2/3)), de tirante crítico (Q²/g = A³/T), Sc = g·A·n²/(T·R^(4/3)), vmáx = 0.8·vc y bL = yn/6 (revestido) o yn/3.'],
    pasos: ['Captura Q, n, S, b, z y el tipo de revestimiento.', 'El sitio tantea yn y yc.', 'Revisa que vn < vmáx y el régimen.', 'Define la altura total del canal con el bordo libre.'],
    variants: [{ id: 'proy', label: 'Canal trapezoidal', direct: true,
      vars: [V('Q', 'Q', 'Gasto de diseño', 'flow', 'm³/s', 2, ''), V('n', 'n', 'Coeficiente de Manning', 'none', '—', 0.025, '', { pre: [['Concreto liso 0.013', 0.013], ['Mampostería 0.020', 0.02], ['Tierra limpia 0.022', 0.022], ['Tierra con maleza 0.030', 0.03]] }), V('S', 'S', 'Pendiente', 'slope', 'm/m', 0.001, ''), V('b', 'b', 'Ancho de plantilla', 'len', 'm', 1.5, ''), V('z', 'z', 'Talud', 'none', '—', 1, '0 = rectangular', { z: true, pre: [['Rectangular 0', 0], ['Concreto 0.5', 0.5], ['Tierra firme 1', 1], ['Tierra 1.5', 1.5], ['Tierra suelta 2', 2]] }), HL.SEL('rev', 'Revestimiento', [['6', 'Revestido (bL = yn/6)'], ['3', 'Sin revestir (bL = yn/3)']], '6')],
      outs: (v) => {
        const fn = (y) => { const Gm = trapGeom(v.b, v.z, y); return Gm ? v.Q - (1 / v.n) * Gm.A * pow(Gm.R, 2 / 3) * sq(v.S) : NaN; };
        const yn = HL.findRoot(fn, 1e-4, 100);
        const fc = (y) => { const Gm = trapGeom(v.b, v.z, y); return Gm ? (v.Q * v.Q) / g - pow(Gm.A, 3) / Gm.T : NaN; };
        const yc = HL.findRoot(fc, 1e-4, 100);
        if (!isFinite(yn) || !isFinite(yc)) throw new Error('No se encontró yn o yc con esos datos.');
        const Gn = trapGeom(v.b, v.z, yn), Gc = trapGeom(v.b, v.z, yc);
        const vn = v.Q / Gn.A, vc = v.Q / Gc.A, vmax = 0.8 * vc, Fr = vn / sq((g * Gn.A) / Gn.T), bL = yn / +v.rev, Sc = (g * Gc.A * v.n ** 2) / (Gc.T * pow(Gc.R, 4 / 3));
        const o = [
          { s: 'y_{n}', n: 'Tirante normal', d: 'len', val: yn }, { s: 'y_{c}', n: 'Tirante crítico', d: 'len', val: yc },
          { s: 'A_{n}', n: 'Área normal', d: 'area', val: Gn.A }, { s: 'R_{n}', n: 'Radio hidráulico normal', d: 'len', val: Gn.R }, { s: 'T_{n}', n: 'Ancho superficial', d: 'len', val: Gn.T },
          { s: 'v_{n}', n: 'Velocidad normal', d: 'vel', val: vn }, { s: 'v_{c}', n: 'Velocidad crítica', d: 'vel', val: vc }, { s: 'v_{máx}', n: 'Velocidad máxima 0.8·vc', d: 'vel', val: vmax },
          { s: 'Verificación', n: 'vn < vmáx', txt: vn < vmax ? 'CUMPLE (vn < vmáx)' : 'NO CUMPLE (vn ≥ vmáx): conviene aumentar la sección o reducir la pendiente' },
          { s: 'F_{r}', n: 'Número de Froude (flujo normal)', d: 'none', val: Fr }, { s: 'Régimen', n: 'Tipo de flujo', txt: HL.froudeTxt(Fr) + (yn > yc ? ' — yn > yc' : ' — yn < yc') },
          { s: 'S_{c}', n: 'Pendiente crítica', d: 'slope', val: Sc }, { s: 'bL', n: 'Bordo libre', d: 'len', val: bL }, { s: 'H', n: 'Altura total del canal yn + bL', d: 'len', val: yn + bL },
        ];
        o.lines = ['Q·n / sqrt{S} = A·R^{2/3}  →  tanteo de y_{n}', 'frac{Q^{2}}{g} = frac{A_{c}^{3}}{T}  →  tanteo de y_{c}', 'v_{n} = frac{Q}{A_{n}}    v_{c} = frac{Q}{A_{c}}    v_{máx} = 0.8·v_{c}', 'F_{r} = frac{v_{n}}{sqrt{g·A_{n}/T}}', 'S_{c} = g·frac{A_{c}·n^{2}}{T·R_{c}^{4/3}}', 'bL = frac{y_{n}}{6} (revestido)  o  frac{y_{n}}{3}'];
        return o;
      } }],
  });
})(typeof window !== 'undefined' ? window : globalThis);
