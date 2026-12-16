/* Temas 4-5: Orificios y compuertas · Vertedores */
(function (G) {
  const HL = G.HL, g = HL.g, PI = Math.PI;
  const V = HL.V, SEL = HL.SEL, add = HL.add;
  const sq = Math.sqrt, tan = Math.tan, atan = Math.atan, pow = Math.pow;
  const s2g = sq(2 * g);
  const preCo = [['Pared delgada 0.61', 0.61], ['Tubo corto (boquilla cilíndrica) 0.82', 0.82], ['Borda (tubo reentrante) 0.52', 0.52], ['Boquilla bien redondeada 0.98', 0.98]];

  /* ============ TEMA 4 · ORIFICIOS Y COMPUERTAS ============ */
  add({
    id: 'orif', tema: 4, titulo: 'Orificio de pared delgada', desc: 'Q = Co·A·√(2gH), con A conocida o con diámetro; velocidad real.', diag: 'orificio',
    fund: ['Un <b>orificio de pared delgada</b> es una abertura de aristas biseladas en la pared de un depósito. El chorro se contrae hasta la <b>sección contraída</b>. El gasto real es <b>Q = Co·A·√(2gH)</b>, donde H es la carga sobre el centro del orificio y Co = Cc·Cv es el coeficiente de gasto (≈ 0.61 en pared delgada).'],
    origen: ['Aplicando Bernoulli entre la superficie libre (A) y la sección de salida (B) con el plano de referencia en el centro del orificio y velocidad de llegada despreciable: H = v²/2g, de donde v = √(2gH) y Q = A·√(2gH) (teórico). Se corrige con Cv (fricción) y con Cc (contracción de la vena): Q = Cc·Cv·A·√(2gH) = Co·A·√(2gH).'],
    pasos: ['Mide H desde la superficie libre hasta el centro del orificio.', 'Calcula el área A (π·D²/4 si es circular, con A = 0.7854·D²).', 'Elige Co (0.61 para pared delgada).', 'Aplica Q = Co·A·√(2gH) o despeja H, A o Co.'],
    variants: [
      { id: 'A', label: 'Q = Co · A · √(2gH)', eq: ['[Q] = [Co]·[A]·sqrt{2g·[H]}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('Co', 'C_{o}', 'Coeficiente de gasto', 'none', '—', 0.61, 'Co = Cc·Cv', { pre: preCo }), V('A', 'A', 'Área del orificio', 'area', 'cm²', 7.0686e-4, ''), V('H', 'H', 'Carga sobre el centro del orificio', 'len', 'm', 2, 'Desde la superficie libre hasta el centro de gravedad del orificio')],
        rel: (v) => v.Q - v.Co * v.A * sq(2 * g * v.H),
        sol: { Q: (v) => v.Co * v.A * sq(2 * g * v.H), Co: (v) => v.Q / (v.A * sq(2 * g * v.H)), A: (v) => v.Q / (v.Co * sq(2 * g * v.H)), H: (v) => (v.Q / (v.Co * v.A)) ** 2 / (2 * g) },
        desp: { Q: '[Q] = [Co]·[A]·sqrt{2g·[H]}', Co: '[Co] = frac{[Q]}{[A]·sqrt{2g·[H]}}', A: '[A] = frac{[Q]}{[Co]·sqrt{2g·[H]}}', H: '[H] = frac{1}{2g}·(frac{[Q]}{[Co]·[A]})^{2}' },
        extra: (v) => [{ s: 'v', n: 'Velocidad teórica √(2gH)', d: 'vel', val: sq(2 * g * v.H) }] },
      { id: 'D', label: 'Orificio circular: Q = Co · (πD²/4) · √(2gH)', eq: ['[Q] = [Co]·frac{π·[D]^{2}}{4}·sqrt{2g·[H]}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('Co', 'C_{o}', 'Coeficiente de gasto', 'none', '—', 0.61, '', { pre: preCo }), V('D', 'D', 'Diámetro del orificio', 'len', 'cm', 0.03, ''), V('H', 'H', 'Carga sobre el centro', 'len', 'm', 2, '')],
        rel: (v) => v.Q - v.Co * ((PI * v.D ** 2) / 4) * sq(2 * g * v.H),
        sol: { Q: (v) => v.Co * ((PI * v.D ** 2) / 4) * sq(2 * g * v.H), Co: (v) => v.Q / (((PI * v.D ** 2) / 4) * sq(2 * g * v.H)), D: (v) => sq((4 * v.Q) / (PI * v.Co * sq(2 * g * v.H))), H: (v) => (v.Q / (v.Co * ((PI * v.D ** 2) / 4))) ** 2 / (2 * g) },
        desp: { Q: '[Q] = [Co]·frac{π·[D]^{2}}{4}·sqrt{2g·[H]}', Co: '[Co] = frac{4·[Q]}{π·[D]^{2}·sqrt{2g·[H]}}', D: '[D] = sqrt{frac{4·[Q]}{π·[Co]·sqrt{2g·[H]}}}', H: '[H] = frac{1}{2g}·(frac{4·[Q]}{[Co]·π·[D]^{2}})^{2}' } },
      { id: 'v', label: 'Velocidad real v = Cv · √(2gH)', eq: ['[vv] = [Cv]·sqrt{2g·[H]}'],
        vars: [V('vv', 'v', 'Velocidad real en la sección contraída', 'vel', 'm/s', null, ''), V('Cv', 'C_{v}', 'Coeficiente de velocidad', 'none', '—', 0.98, 'Muy cercano a 1'), V('H', 'H', 'Carga sobre el centro', 'len', 'm', 2, '')],
        rel: (v) => v.vv - v.Cv * sq(2 * g * v.H), sol: { vv: (v) => v.Cv * sq(2 * g * v.H), Cv: (v) => v.vv / sq(2 * g * v.H), H: (v) => (v.vv / v.Cv) ** 2 / (2 * g) },
        desp: { vv: '[vv] = [Cv]·sqrt{2g·[H]}', Cv: '[Cv] = frac{[vv]}{sqrt{2g·[H]}}', H: '[H] = frac{1}{2g}·(frac{[vv]}{[Cv]})^{2}' } },
    ],
  });

  add({
    id: 'coef', tema: 4, titulo: 'Coeficientes Cc, Cv, Co y pérdida de energía', desc: 'Co = Cc·Cv, Cv = v/√(2gH), Cc = Ac/A y Δhr.', diag: 'orificio',
    fund: ['Los coeficientes corrigen la teoría: <b>Cc</b> (contracción) = Ac/A; <b>Cv</b> (velocidad) = v real / v teórica; <b>Co = Cc·Cv</b> (gasto). La energía que se pierde por rozamiento en el orificio es <b>Δhr = (1/Cv² − 1)·v²/2g = k·v²/2g</b>.'],
    origen: ['Al incluir la pérdida en Bernoulli: H = v²/2g + Δhr. Como v = Cv·√(2gH), se obtiene H = v²/(Cv²·2g) y por diferencia Δhr = (1/Cv² − 1)·v²/2g. También Δhr = (1 − Cv²)·H.'],
    pasos: ['Mide v real (o Q y Ac) y H.', 'Calcula la velocidad teórica √(2gH).', 'Obtén Cv, Cc y Co por cociente.', 'Con Cv obtén la pérdida Δhr o el factor k = 1/Cv² − 1.'],
    variants: [
      { id: 'Co', label: 'Co = Cc · Cv', eq: ['[Co] = [Cc]·[Cv]'],
        vars: [V('Co', 'C_{o}', 'Coeficiente de gasto', 'none', '—', null, ''), V('Cc', 'C_{c}', 'Coeficiente de contracción', 'none', '—', 0.62, ''), V('Cv', 'C_{v}', 'Coeficiente de velocidad', 'none', '—', 0.98, '')],
        rel: (v) => v.Co - v.Cc * v.Cv, sol: { Co: (v) => v.Cc * v.Cv, Cc: (v) => v.Co / v.Cv, Cv: (v) => v.Co / v.Cc },
        desp: { Co: '[Co] = [Cc]·[Cv]', Cc: '[Cc] = frac{[Co]}{[Cv]}', Cv: '[Cv] = frac{[Co]}{[Cc]}' } },
      { id: 'Cv', label: 'Cv = v / √(2gH)', eq: ['[Cv] = frac{[vv]}{sqrt{2g·[H]}}'],
        vars: [V('Cv', 'C_{v}', 'Coeficiente de velocidad', 'none', '—', null, ''), V('vv', 'v', 'Velocidad real medida', 'vel', 'm/s', 6.1, ''), V('H', 'H', 'Carga', 'len', 'm', 2, '')],
        rel: (v) => v.Cv - v.vv / sq(2 * g * v.H), sol: { Cv: (v) => v.vv / sq(2 * g * v.H), vv: (v) => v.Cv * sq(2 * g * v.H), H: (v) => (v.vv / v.Cv) ** 2 / (2 * g) },
        desp: { Cv: '[Cv] = frac{[vv]}{sqrt{2g·[H]}}', vv: '[vv] = [Cv]·sqrt{2g·[H]}', H: '[H] = frac{1}{2g}·(frac{[vv]}{[Cv]})^{2}' } },
      { id: 'Cc', label: 'Cc = Ac / A', eq: ['[Cc] = frac{[Ac]}{[A]}'],
        vars: [V('Cc', 'C_{c}', 'Coeficiente de contracción', 'none', '—', null, ''), V('Ac', 'A_{c}', 'Área de la sección contraída', 'area', 'cm²', 4.36e-4, ''), V('A', 'A', 'Área del orificio', 'area', 'cm²', 7.0686e-4, '')],
        rel: (v) => v.Cc - v.Ac / v.A, sol: { Cc: (v) => v.Ac / v.A, Ac: (v) => v.Cc * v.A, A: (v) => v.Ac / v.Cc },
        desp: { Cc: '[Cc] = frac{[Ac]}{[A]}', Ac: '[Ac] = [Cc]·[A]', A: '[A] = frac{[Ac]}{[Cc]}' } },
      { id: 'dhr', label: 'Δhr = (1/Cv² − 1) · v²/2g', eq: ['[dhr] = (frac{1}{[Cv]^{2}} − 1)·frac{[vv]^{2}}{2g}'],
        vars: [V('dhr', 'Δh_{r}', 'Pérdida de energía en el orificio', 'len', 'm', null, ''), V('Cv', 'C_{v}', 'Coeficiente de velocidad', 'none', '—', 0.98, ''), V('vv', 'v', 'Velocidad real', 'vel', 'm/s', 6.1, '')],
        rel: (v) => v.dhr - (1 / v.Cv ** 2 - 1) * (v.vv ** 2 / (2 * g)),
        sol: { dhr: (v) => (1 / v.Cv ** 2 - 1) * (v.vv ** 2 / (2 * g)), Cv: (v) => 1 / sq(1 + (v.dhr * 2 * g) / v.vv ** 2), vv: (v) => sq((v.dhr * 2 * g) / (1 / v.Cv ** 2 - 1)) },
        desp: { dhr: '[dhr] = (frac{1}{[Cv]^{2}} − 1)·frac{[vv]^{2}}{2g}', Cv: '[Cv] = frac{1}{sqrt{1 + frac{2g·[dhr]}{[vv]^{2}}}}', vv: '[vv] = sqrt{frac{2g·[dhr]}{frac{1}{[Cv]^{2}} − 1}}' },
        extra: (v) => [{ s: 'k', n: 'Factor de pérdida k = 1/Cv² − 1', d: 'none', val: 1 / v.Cv ** 2 - 1 }] },
      { id: 'dhrH', label: 'Δhr = (1 − Cv²) · H', eq: ['[dhr] = (1 − [Cv]^{2})·[H]'],
        vars: [V('dhr', 'Δh_{r}', 'Pérdida de energía', 'len', 'm', null, ''), V('Cv', 'C_{v}', 'Coeficiente de velocidad', 'none', '—', 0.98, ''), V('H', 'H', 'Carga', 'len', 'm', 2, '')],
        rel: (v) => v.dhr - (1 - v.Cv ** 2) * v.H, sol: { dhr: (v) => (1 - v.Cv ** 2) * v.H, Cv: (v) => sq(1 - v.dhr / v.H), H: (v) => v.dhr / (1 - v.Cv ** 2) },
        desp: { dhr: '[dhr] = (1 − [Cv]^{2})·[H]', Cv: '[Cv] = sqrt{1 − frac{[dhr]}{[H]}}', H: '[H] = frac{[dhr]}{1 − [Cv]^{2}}' } },
    ],
  });

  add({
    id: 'tray', tema: 4, titulo: 'Trayectoria del chorro', desc: 'Alcance horizontal x, altura y y coeficiente Cv medido en el chorro.', diag: 'trayectoria',
    fund: ['El chorro que sale horizontalmente describe una parábola: y = g·x²/(2v²). Con v = Cv·√(2gH) queda <b>y = x² / (4·Cv²·H)</b>, es decir <b>x = 2·Cv·√(y·H)</b>. Sirve para determinar Cv midiendo el alcance del chorro.'],
    origen: ['Caída libre vertical: y = ½·g·t². Avance horizontal: x = v·t. Eliminando t: y = g·x²/(2v²). Se sustituye v² = Cv²·2gH. (Nota: en el Word la segunda expresión aparece como x = Cv·2√(g·y); la forma dimensionalmente correcta es x = 2·Cv·√(y·H), que es la que se usa aquí.)'],
    pasos: ['Mide H (carga sobre el orificio) y la altura y del orificio sobre el piso.', 'Mide el alcance x del chorro.', 'Aplica x = 2·Cv·√(y·H) y despeja lo que falte.'],
    variants: [{ id: 'x', label: 'x = 2 · Cv · √(y · H)', eq: ['[x] = 2·[Cv]·sqrt{[y]·[H]}', '[y] = frac{[x]^{2}}{4·[Cv]^{2}·[H]}'],
      vars: [V('x', 'x', 'Alcance horizontal', 'len', 'm', null, 'Distancia horizontal del orificio al punto de caída'), V('Cv', 'C_{v}', 'Coeficiente de velocidad', 'none', '—', 0.98, ''), V('y', 'y', 'Altura del orificio sobre el piso', 'len', 'm', 1, 'Caída vertical del chorro'), V('H', 'H', 'Carga sobre el orificio', 'len', 'm', 2, '')],
      rel: (v) => v.x - 2 * v.Cv * sq(v.y * v.H),
      sol: { x: (v) => 2 * v.Cv * sq(v.y * v.H), Cv: (v) => v.x / (2 * sq(v.y * v.H)), y: (v) => v.x ** 2 / (4 * v.Cv ** 2 * v.H), H: (v) => v.x ** 2 / (4 * v.Cv ** 2 * v.y) },
      desp: { x: '[x] = 2·[Cv]·sqrt{[y]·[H]}', Cv: '[Cv] = frac{[x]}{2·sqrt{[y]·[H]}}', y: '[y] = frac{[x]^{2}}{4·[Cv]^{2}·[H]}', H: '[H] = frac{[x]^{2}}{4·[Cv]^{2}·[y]}' },
      extra: (v) => [{ s: 'v', n: 'Velocidad de salida', d: 'vel', val: v.Cv * sq(2 * g * v.H) }, { s: 't', n: 'Tiempo de caída', d: 'time', val: sq((2 * v.y) / g) }] }],
  });

  const Cosif = (v) => { const Dc = v.D * 100; return 0.5372 * v.Cc * sq(pow(Dc, 4 / 3) / (16679 * v.n ** 2 * v.L * v.Cc ** 2 + 0.2886 * pow(Dc, 4 / 3))); };
  add({
    id: 'sifon', tema: 4, titulo: 'Sifones de riego', desc: 'Caso particular de orificio con pérdidas por fricción (Manning).', diag: 'sifon',
    fund: ['El <b>sifón de riego</b> es un tubo corto que toma el agua de una regadera y la entrega a los surcos. Se calcula como orificio: <b>Q = Co·A·√(2gH)</b>, pero Co depende de la fricción del tubo (longitud L, rugosidad n y diámetro D) y del coeficiente de contracción Cc ≈ 0.83.'],
    origen: ['Co = Cc / √(1 + k), con k = pérdida de fricción + otras. Aplicando Manning, hf = 6.35·n²·L·v²/D^(4/3), así que k = 124.6·n²·L/D^(4/3) (D en m). Con D en cm, la ecuación del Word queda Co = 0.5372·Cc·√[D^(4/3) / (16 679·n²·L·Cc² + 0.2886·D^(4/3))]. En el Word el coeficiente aparece como «16.679»; derivando desde Manning resulta 16 679 (el punto era separador de miles), y así se usa aquí.'],
    pasos: ['Mide H (diferencia entre el nivel de la regadera y la salida del sifón), L y D.', 'Elige n (≈ 0.009–0.012) y Cc = 0.83.', 'Calcula Co con la fórmula (D en cm).', 'Calcula Q = Co·π·D²/4·√(2gH).'],
    variants: [{ id: 'sifon', label: 'Q = Co · A · √(2gH) con Co de sifón', eq: ['[Q] = [Co]·frac{π·[D]^{2}}{4}·sqrt{2g·[H]}', '[Co] = 0.5372·[Cc]·sqrt{frac{D^{4/3}}{16679·[n]^{2}·[L]·[Cc]^{2} + 0.2886·D^{4/3}}}  (D en cm)'],
      vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('D', 'D', 'Diámetro del tubo', 'len', 'cm', 0.05, ''), V('L', 'L', 'Longitud del sifón', 'len', 'm', 1.5, ''), V('n', 'n', 'Coeficiente de rugosidad de Manning', 'none', '—', 0.01, '', { pre: [['Plástico (PVC) 0.009', 0.009], ['Aluminio 0.011', 0.011], ['Hierro galvanizado 0.014', 0.014]], rng: [1e-4, 1] }), V('Cc', 'C_{c}', 'Coeficiente de contracción', 'none', '—', 0.83, 'Valor del Word: 0.83', { rng: [0.05, 1] }), V('H', 'H', 'Carga disponible', 'len', 'm', 0.25, 'Desnivel entre el agua de la regadera y la salida del tubo')],
      rel: (v) => v.Q - Cosif(v) * ((PI * v.D ** 2) / 4) * sq(2 * g * v.H),
      sol: { Q: (v) => Cosif(v) * ((PI * v.D ** 2) / 4) * sq(2 * g * v.H), H: (v) => (v.Q / (Cosif(v) * ((PI * v.D ** 2) / 4))) ** 2 / (2 * g) },
      desp: { Q: '[Q] = [Co]·frac{π·[D]^{2}}{4}·sqrt{2g·[H]}', H: '[H] = frac{1}{2g}·(frac{4·[Q]}{[Co]·π·[D]^{2}})^{2}' },
      nota: 'Las demás incógnitas (D, L, n, Cc) se obtienen por método numérico porque Co depende de ellas.',
      extra: (v) => [{ s: 'C_{o}', n: 'Coeficiente de gasto del sifón', d: 'none', val: Cosif(v) }, { s: 'v', n: 'Velocidad en el tubo', d: 'vel', val: (4 * v.Q) / (PI * v.D ** 2) }] }],
  });

  add({
    id: 'contr', tema: 4, titulo: 'Orificios con contracción incompleta o suprimida', desc: 'Coeficiente Co′ corregido cuando el orificio está cerca de las paredes.', diag: 'contr',
    fund: ['Si el orificio está cerca del fondo o de las paredes, la vena no se contrae por completo y el gasto aumenta. <b>Contracción incompleta</b>: Co′ = Co·[1 + 0.641·(A/Amp)], donde Amp es el área mojada de la pared donde está el orificio. <b>Contracción suprimida</b>: Co′ = Co·(1 + 0.15·k) para orificio rectangular o Co·(1 + 0.13·k) para circular, con k = perímetro suprimido / perímetro del orificio.'],
    origen: ['Son fórmulas experimentales. En el Word la contracción incompleta aparece con el factor 6.641; el valor experimental usual es 0.641 (con 6.641 el coeficiente se duplicaría, lo cual es físicamente imposible), por eso se usa 0.641.'],
    pasos: ['Obtén Co para contracción completa (0.61).', 'Mide el perímetro suprimido (el que coincide con la pared) o el área A/Amp.', 'Calcula la corrección y el nuevo coeficiente Co′.', 'Úsalo en Q = Co′·A·√(2gH).'],
    variants: [
      { id: 'inc', label: 'Contracción incompleta', eq: ["[Cop] = [Co]·(1 + 0.641·frac{[A]}{[Amp]})"],
        vars: [V('Cop', "C_{o}′", 'Coeficiente corregido', 'none', '—', null, ''), V('Co', 'C_{o}', 'Coeficiente con contracción completa', 'none', '—', 0.61, ''), V('A', 'A', 'Área del orificio', 'area', 'm²', 0.01, ''), V('Amp', 'A_{mp}', 'Área mojada de la pared', 'area', 'm²', 0.3, 'Área de la pared en contacto con el agua')],
        rel: (v) => v.Cop - v.Co * (1 + 0.641 * (v.A / v.Amp)), sol: { Cop: (v) => v.Co * (1 + 0.641 * (v.A / v.Amp)), Co: (v) => v.Cop / (1 + 0.641 * (v.A / v.Amp)), A: (v) => ((v.Cop / v.Co - 1) / 0.641) * v.Amp, Amp: (v) => (0.641 * v.A) / (v.Cop / v.Co - 1) },
        desp: { Cop: '[Cop] = [Co]·(1 + 0.641·frac{[A]}{[Amp]})', Co: '[Co] = frac{[Cop]}{1 + 0.641·frac{[A]}{[Amp]}}', A: '[A] = frac{(frac{[Cop]}{[Co]} − 1)·[Amp]}{0.641}', Amp: '[Amp] = frac{0.641·[A]}{frac{[Cop]}{[Co]} − 1}' } },
      { id: 'rect', label: 'Contracción suprimida: orificio rectangular', eq: ["[Cop] = [Co]·(1 + 0.15·frac{[Ps]}{[Po]})"],
        vars: [V('Cop', "C_{o}′", 'Coeficiente corregido', 'none', '—', null, ''), V('Co', 'C_{o}', 'Coeficiente con contracción completa', 'none', '—', 0.61, ''), V('Ps', 'P_{s}', 'Perímetro suprimido', 'len', 'm', 0.5, 'Parte del perímetro pegada a la pared o al fondo'), V('Po', 'P_{o}', 'Perímetro del orificio', 'len', 'm', 2, '')],
        rel: (v) => v.Cop - v.Co * (1 + 0.15 * (v.Ps / v.Po)), sol: { Cop: (v) => v.Co * (1 + 0.15 * (v.Ps / v.Po)), Co: (v) => v.Cop / (1 + 0.15 * (v.Ps / v.Po)), Ps: (v) => ((v.Cop / v.Co - 1) / 0.15) * v.Po, Po: (v) => (0.15 * v.Ps) / (v.Cop / v.Co - 1) },
        desp: { Cop: '[Cop] = [Co]·(1 + 0.15·frac{[Ps]}{[Po]})', Co: '[Co] = frac{[Cop]}{1 + 0.15·frac{[Ps]}{[Po]}}', Ps: '[Ps] = frac{(frac{[Cop]}{[Co]} − 1)·[Po]}{0.15}', Po: '[Po] = frac{0.15·[Ps]}{frac{[Cop]}{[Co]} − 1}' },
        extra: (v) => [{ s: 'k', n: 'k = P suprimido / P orificio', d: 'none', val: v.Ps / v.Po }] },
      { id: 'circ', label: 'Contracción suprimida: orificio circular', eq: ["[Cop] = [Co]·(1 + 0.13·frac{[Ps]}{[Po]})"],
        vars: [V('Cop', "C_{o}′", 'Coeficiente corregido', 'none', '—', null, ''), V('Co', 'C_{o}', 'Coeficiente con contracción completa', 'none', '—', 0.61, ''), V('Ps', 'P_{s}', 'Perímetro suprimido', 'len', 'm', 0.3, ''), V('Po', 'P_{o}', 'Perímetro del orificio (π·D)', 'len', 'm', 0.942, '')],
        rel: (v) => v.Cop - v.Co * (1 + 0.13 * (v.Ps / v.Po)), sol: { Cop: (v) => v.Co * (1 + 0.13 * (v.Ps / v.Po)), Co: (v) => v.Cop / (1 + 0.13 * (v.Ps / v.Po)), Ps: (v) => ((v.Cop / v.Co - 1) / 0.13) * v.Po, Po: (v) => (0.13 * v.Ps) / (v.Cop / v.Co - 1) },
        desp: { Cop: '[Cop] = [Co]·(1 + 0.13·frac{[Ps]}{[Po]})', Co: '[Co] = frac{[Cop]}{1 + 0.13·frac{[Ps]}{[Po]}}', Ps: '[Ps] = frac{(frac{[Cop]}{[Co]} − 1)·[Po]}{0.13}', Po: '[Po] = frac{0.13·[Ps]}{frac{[Cop]}{[Co]} − 1}' },
        extra: (v) => [{ s: 'k', n: 'k = P suprimido / P orificio', d: 'none', val: v.Ps / v.Po }] },
    ],
  });

  add({
    id: 'grande', tema: 4, titulo: 'Orificios de grandes dimensiones (rectangular)', desc: 'Cuando la carga varía apreciablemente sobre el orificio.', diag: 'grande',
    fund: ['Si el orificio es grande comparado con la carga (D > H/3 aprox.), la velocidad no es uniforme y no basta usar la carga al centro. Para un orificio rectangular de ancho b entre las profundidades h₁ (borde superior) y h₂ (borde inferior): <b>Q = (2/3)·Co·b·√(2g)·(h₂^(3/2) − h₁^(3/2))</b>.'],
    origen: ['Se integra el gasto de franjas horizontales: dQ = Co·b·√(2g·h)·dh entre h₁ y h₂. El Word lo escribe con A = b·(h₂ − h₁): Q = (2/3)·Co·A·√(2g)·(h₂^(3/2) − h₁^(3/2))/(h₂ − h₁), que es idéntico.'],
    pasos: ['Mide h₁ y h₂ desde la superficie libre a los bordes superior e inferior.', 'Calcula h₂^(3/2) − h₁^(3/2).', 'Aplica la fórmula y compara con el resultado del orificio pequeño (usando la carga al centro).'],
    variants: [{ id: 'g', label: 'Q = (2/3)·Co·b·√(2g)·(h₂^{3/2} − h₁^{3/2})', eq: ['[Q] = frac{2}{3}·[Co]·[b]·sqrt{2g}·([h2]^{3/2} − [h1]^{3/2})'],
      vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('Co', 'C_{o}', 'Coeficiente de gasto', 'none', '—', 0.61, '', { pre: preCo }), V('b', 'b', 'Ancho del orificio', 'len', 'm', 1, ''), V('h1', 'h_{1}', 'Profundidad del borde superior', 'len', 'm', 0.5, 'Desde la superficie libre', { z: true }), V('h2', 'h_{2}', 'Profundidad del borde inferior', 'len', 'm', 1.5, 'h₂ > h₁')],
      rel: (v) => v.Q - (2 / 3) * v.Co * v.b * s2g * (pow(v.h2, 1.5) - pow(v.h1, 1.5)),
      sol: { Q: (v) => (2 / 3) * v.Co * v.b * s2g * (pow(v.h2, 1.5) - pow(v.h1, 1.5)), Co: (v) => v.Q / ((2 / 3) * v.b * s2g * (pow(v.h2, 1.5) - pow(v.h1, 1.5))), b: (v) => v.Q / ((2 / 3) * v.Co * s2g * (pow(v.h2, 1.5) - pow(v.h1, 1.5))), h1: (v) => { const x = pow(v.h2, 1.5) - (3 * v.Q) / (2 * v.Co * v.b * s2g); return x < 0 ? NaN : pow(x, 2 / 3); }, h2: (v) => pow(pow(v.h1, 1.5) + (3 * v.Q) / (2 * v.Co * v.b * s2g), 2 / 3) },
      desp: { Q: '[Q] = frac{2}{3}·[Co]·[b]·sqrt{2g}·([h2]^{3/2} − [h1]^{3/2})', Co: '[Co] = frac{3·[Q]}{2·[b]·sqrt{2g}·([h2]^{3/2} − [h1]^{3/2})}', b: '[b] = frac{3·[Q]}{2·[Co]·sqrt{2g}·([h2]^{3/2} − [h1]^{3/2})}', h1: '[h1] = ([h2]^{3/2} − frac{3·[Q]}{2·[Co]·[b]·sqrt{2g}})^{2/3}', h2: '[h2] = ([h1]^{3/2} + frac{3·[Q]}{2·[Co]·[b]·sqrt{2g}})^{2/3}' },
      extra: (v) => { const A = v.b * (v.h2 - v.h1); const hc = (v.h1 + v.h2) / 2; return [{ s: 'A', n: 'Área del orificio', d: 'area', val: A }, { s: 'Q_{c}', n: 'Gasto con la carga al centro (orificio pequeño)', d: 'flow', val: v.Co * A * sq(2 * g * hc) }]; } }],
  });

  add({
    id: 'ahog', tema: 4, titulo: 'Orificios con descarga ahogada', desc: 'Completamente o parcialmente sumergidos aguas abajo.', diag: 'ahogada',
    fund: ['Un orificio está <b>ahogado</b> cuando descarga bajo el nivel del agua de otro depósito. Si queda completamente sumergido: <b>Q = Co·A·√(2g·Δh)</b>, con Δh la diferencia de niveles entre ambos lados. Si solo está sumergido en parte, el gasto es la suma del tramo ahogado (carga Δh) y del tramo libre (carga hm).'],
    origen: ['Bernoulli entre ambas superficies libres: toda la diferencia de nivel Δh se convierte en energía cinética (menos pérdidas), por eso Δh sustituye a H. En descarga parcial se separa el orificio en las dos partes y se suman los gastos.'],
    pasos: ['Mide los niveles aguas arriba y aguas abajo y obtén Δh.', 'Si es parcial, divide el área en A₁ (ahogada) y A₂ (libre) y obtén hm de la parte libre.', 'Aplica la fórmula y suma los gastos.'],
    variants: [
      { id: 'comp', label: 'Descarga ahogada completa', eq: ['[Q] = [Co]·[A]·sqrt{2g·[dh]}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('Co', 'C_{o}', 'Coeficiente de gasto', 'none', '—', 0.61, '', { pre: preCo }), V('A', 'A', 'Área del orificio', 'area', 'cm²', 0.01, ''), V('dh', 'Δh', 'Diferencia de niveles', 'len', 'm', 0.6, 'Nivel aguas arriba − nivel aguas abajo')],
        rel: (v) => v.Q - v.Co * v.A * sq(2 * g * v.dh), sol: { Q: (v) => v.Co * v.A * sq(2 * g * v.dh), Co: (v) => v.Q / (v.A * sq(2 * g * v.dh)), A: (v) => v.Q / (v.Co * sq(2 * g * v.dh)), dh: (v) => (v.Q / (v.Co * v.A)) ** 2 / (2 * g) },
        desp: { Q: '[Q] = [Co]·[A]·sqrt{2g·[dh]}', Co: '[Co] = frac{[Q]}{[A]·sqrt{2g·[dh]}}', A: '[A] = frac{[Q]}{[Co]·sqrt{2g·[dh]}}', dh: '[dh] = frac{1}{2g}·(frac{[Q]}{[Co]·[A]})^{2}' } },
      { id: 'parc', label: 'Descarga ahogada parcial', eq: ['[Q] = [Co]·[A1]·sqrt{2g·[dh]} + [Co]·[A2]·sqrt{2g·[hm]}'],
        vars: [V('Q', 'Q', 'Gasto total', 'flow', 'L/s', null, ''), V('Co', 'C_{o}', 'Coeficiente de gasto', 'none', '—', 0.61, '', { pre: preCo }), V('A1', 'A_{1}', 'Área ahogada (parte inferior)', 'area', 'cm²', 0.02, ''), V('A2', 'A_{2}', 'Área libre (parte superior)', 'area', 'cm²', 0.03, ''), V('dh', 'Δh', 'Diferencia de niveles en la parte ahogada', 'len', 'm', 0.5, ''), V('hm', 'h_{m}', 'Carga media sobre la parte libre', 'len', 'm', 0.3, 'Desde la superficie libre aguas arriba al centro de la parte libre (ver Word)')],
        rel: (v) => v.Q - v.Co * v.A1 * sq(2 * g * v.dh) - v.Co * v.A2 * sq(2 * g * v.hm),
        sol: { Q: (v) => v.Co * v.A1 * sq(2 * g * v.dh) + v.Co * v.A2 * sq(2 * g * v.hm), Co: (v) => v.Q / (v.A1 * sq(2 * g * v.dh) + v.A2 * sq(2 * g * v.hm)), A1: (v) => (v.Q / v.Co - v.A2 * sq(2 * g * v.hm)) / sq(2 * g * v.dh), A2: (v) => (v.Q / v.Co - v.A1 * sq(2 * g * v.dh)) / sq(2 * g * v.hm) },
        desp: { Q: '[Q] = [Co]·[A1]·sqrt{2g·[dh]} + [Co]·[A2]·sqrt{2g·[hm]}', Co: '[Co] = frac{[Q]}{[A1]·sqrt{2g·[dh]} + [A2]·sqrt{2g·[hm]}}', A1: '[A1] = frac{frac{[Q]}{[Co]} − [A2]·sqrt{2g·[hm]}}{sqrt{2g·[dh]}}', A2: '[A2] = frac{frac{[Q]}{[Co]} − [A1]·sqrt{2g·[dh]}}{sqrt{2g·[hm]}}' },
        extra: (v) => [{ s: 'Q_{1}', n: 'Gasto de la parte ahogada', d: 'flow', val: v.Co * v.A1 * sq(2 * g * v.dh) }, { s: 'Q_{2}', n: 'Gasto de la parte libre', d: 'flow', val: v.Co * v.A2 * sq(2 * g * v.hm) }] },
    ],
  });

  const tcom = (v) => v.Co * v.Ao * s2g;
  add({
    id: 'vaciado', tema: 4, titulo: 'Vaciado de depósitos', desc: 'Tiempo de vaciado total o parcial; esfera; entre dos recipientes.', diag: 'vaciado',
    fund: ['Al vaciarse un depósito por un orificio, la carga baja y el gasto disminuye. El tiempo sale de <b>dt = dV / (−Q)</b>, con dV = Ar·dh. Para un depósito de sección constante se integra en forma cerrada; para otras formas (esfera) se integra el área Ar(h). Si el depósito se vacía <b>totalmente</b>, t = 2V/Qi (el doble del tiempo que tardaría con el gasto inicial constante).'],
    origen: ['Q = Co·Ao·√(2gh) = −Ar·dh/dt → t = [1/(Co·Ao·√(2g))]·∫ Ar·dh/√h. Para Ar constante: t = 2·Ar·(√hi − √hf)/(Co·Ao·√(2g)). Para una esfera Ar = π(D·h − h²). Entre dos recipientes con carga diferencial: t = 2·Ar1·Ar2·(√hi − √hf)/[(Ar1 + Ar2)·Co·Ao·√(2g)].'],
    pasos: ['Define hi y hf medidos desde el centro del orificio.', 'Calcula Co·Ao·√(2g).', 'Aplica la fórmula de la geometría del depósito.', 'Para vaciado total usa hf = 0.'],
    variants: [
      { id: 'tot', label: 'Vaciado total: t = 2V / Qi', eq: ['[t] = frac{2·[Vol]}{[Qi]}'],
        vars: [V('t', 't', 'Tiempo de vaciado', 'time', 'min', null, ''), V('Vol', 'V', 'Volumen del depósito sobre el orificio', 'vol', 'm³', 8, ''), V('Qi', 'Q_{i}', 'Gasto inicial', 'flow', 'L/s', 0.0027, 'Gasto con la carga inicial')],
        rel: (v) => v.t - (2 * v.Vol) / v.Qi, sol: { t: (v) => (2 * v.Vol) / v.Qi, Vol: (v) => (v.t * v.Qi) / 2, Qi: (v) => (2 * v.Vol) / v.t },
        desp: { t: '[t] = frac{2·[Vol]}{[Qi]}', Vol: '[Vol] = frac{[t]·[Qi]}{2}', Qi: '[Qi] = frac{2·[Vol]}{[t]}' } },
      { id: 'prism', label: 'Depósito prismático (parcial o total)', eq: ['[t] = frac{2·[Ar]·(sqrt{[hi]} − sqrt{[hf]})}{[Co]·[Ao]·sqrt{2g}}'],
        vars: [V('t', 't', 'Tiempo de vaciado', 'time', 'min', null, ''), V('Ar', 'A_{r}', 'Área de la sección del depósito', 'area', 'm²', 4, 'Constante con la altura'), V('Co', 'C_{o}', 'Coeficiente de gasto', 'none', '—', 0.61, '', { pre: preCo }), V('Ao', 'A_{o}', 'Área del orificio', 'area', 'cm²', 4.909e-4, ''), V('hi', 'h_{i}', 'Carga inicial', 'len', 'm', 2, 'Sobre el centro del orificio'), V('hf', 'h_{f}', 'Carga final', 'len', 'm', 0.5, '0 si se vacía totalmente', { z: true })],
        rel: (v) => v.t - (2 * v.Ar * (sq(v.hi) - sq(v.hf))) / tcom(v),
        sol: { t: (v) => (2 * v.Ar * (sq(v.hi) - sq(v.hf))) / tcom(v), Ar: (v) => (v.t * tcom(v)) / (2 * (sq(v.hi) - sq(v.hf))), Co: (v) => (2 * v.Ar * (sq(v.hi) - sq(v.hf))) / (v.t * v.Ao * s2g), Ao: (v) => (2 * v.Ar * (sq(v.hi) - sq(v.hf))) / (v.t * v.Co * s2g), hi: (v) => (sq(v.hf) + (v.t * tcom(v)) / (2 * v.Ar)) ** 2, hf: (v) => { const x = sq(v.hi) - (v.t * tcom(v)) / (2 * v.Ar); return x < 0 ? NaN : x * x; } },
        desp: { t: '[t] = frac{2·[Ar]·(sqrt{[hi]} − sqrt{[hf]})}{[Co]·[Ao]·sqrt{2g}}', Ar: '[Ar] = frac{[t]·[Co]·[Ao]·sqrt{2g}}{2·(sqrt{[hi]} − sqrt{[hf]})}', Co: '[Co] = frac{2·[Ar]·(sqrt{[hi]} − sqrt{[hf]})}{[t]·[Ao]·sqrt{2g}}', Ao: '[Ao] = frac{2·[Ar]·(sqrt{[hi]} − sqrt{[hf]})}{[t]·[Co]·sqrt{2g}}', hi: '[hi] = (sqrt{[hf]} + frac{[t]·[Co]·[Ao]·sqrt{2g}}{2·[Ar]})^{2}', hf: '[hf] = (sqrt{[hi]} − frac{[t]·[Co]·[Ao]·sqrt{2g}}{2·[Ar]})^{2}' },
        extra: (v) => [{ s: 'Q_{i}', n: 'Gasto inicial', d: 'flow', val: tcom(v) * sq(v.hi) / s2g }, { s: 'ΔV', n: 'Volumen desalojado', d: 'vol', val: v.Ar * (v.hi - v.hf) }] },
      { id: 'esf', label: 'Depósito esférico', eq: ['[t] = frac{π}{[Co]·[Ao]·sqrt{2g}}·((frac{2}{3}·[D]·[hi]^{3/2} − frac{2}{5}·[hi]^{5/2}) − (frac{2}{3}·[D]·[hf]^{3/2} − frac{2}{5}·[hf]^{5/2}))'],
        vars: [V('t', 't', 'Tiempo de vaciado', 'time', 'min', null, ''), V('Co', 'C_{o}', 'Coeficiente de gasto', 'none', '—', 0.61, '', { pre: preCo }), V('Ao', 'A_{o}', 'Área del orificio', 'area', 'cm²', 1e-3, 'Orificio en el fondo de la esfera'), V('D', 'D', 'Diámetro de la esfera', 'len', 'm', 2, ''), V('hi', 'h_{i}', 'Carga inicial', 'len', 'm', 1.8, 'Desde el orificio (fondo) hasta el nivel inicial', { rng: (v) => [1e-6, v.D] }), V('hf', 'h_{f}', 'Carga final', 'len', 'm', 0.2, '', { z: true, rng: (v) => [1e-9, v.D] })],
        rel: (v) => v.t - (PI / tcom(v)) * ((2 / 3) * v.D * (pow(v.hi, 1.5) - pow(v.hf, 1.5)) - 0.4 * (pow(v.hi, 2.5) - pow(v.hf, 2.5))),
        sol: { t: (v) => (PI / tcom(v)) * ((2 / 3) * v.D * (pow(v.hi, 1.5) - pow(v.hf, 1.5)) - 0.4 * (pow(v.hi, 2.5) - pow(v.hf, 2.5))), Co: (v) => (PI / (v.t * v.Ao * s2g)) * ((2 / 3) * v.D * (pow(v.hi, 1.5) - pow(v.hf, 1.5)) - 0.4 * (pow(v.hi, 2.5) - pow(v.hf, 2.5))), Ao: (v) => (PI / (v.t * v.Co * s2g)) * ((2 / 3) * v.D * (pow(v.hi, 1.5) - pow(v.hf, 1.5)) - 0.4 * (pow(v.hi, 2.5) - pow(v.hf, 2.5))), D: (v) => ((v.t * tcom(v)) / PI + 0.4 * (pow(v.hi, 2.5) - pow(v.hf, 2.5))) / ((2 / 3) * (pow(v.hi, 1.5) - pow(v.hf, 1.5))) },
        desp: { t: '[t] = frac{π}{[Co]·[Ao]·sqrt{2g}}·((frac{2}{3}·[D]·[hi]^{3/2} − frac{2}{5}·[hi]^{5/2}) − (frac{2}{3}·[D]·[hf]^{3/2} − frac{2}{5}·[hf]^{5/2}))', D: '[D] = frac{frac{[t]·[Co]·[Ao]·sqrt{2g}}{π} + frac{2}{5}·([hi]^{5/2} − [hf]^{5/2})}{frac{2}{3}·([hi]^{3/2} − [hf]^{3/2})}' },
        nota: 'La carga h se mide desde el orificio, colocado en el punto más bajo de la esfera (h ≤ D). Co y Ao se despejan directo; hi y hf por método numérico.' },
      { id: 'rec', label: 'De un recipiente a otro', eq: ['[t] = frac{2·[Ar1]·[Ar2]·(sqrt{[hi]} − sqrt{[hf]})}{([Ar1] + [Ar2])·[Co]·[Ao]·sqrt{2g}}'],
        vars: [V('t', 't', 'Tiempo', 'time', 'min', null, ''), V('Ar1', 'A_{r1}', 'Área del recipiente 1', 'area', 'm²', 4, ''), V('Ar2', 'A_{r2}', 'Área del recipiente 2', 'area', 'm²', 6, ''), V('Co', 'C_{o}', 'Coeficiente de gasto', 'none', '—', 0.61, '', { pre: preCo }), V('Ao', 'A_{o}', 'Área del orificio', 'area', 'cm²', 7.0686e-4, ''), V('hi', 'h_{i}', 'Diferencia inicial de cargas', 'len', 'm', 2, 'Diferencia de niveles entre los recipientes'), V('hf', 'h_{f}', 'Diferencia final de cargas', 'len', 'm', 0.2, '', { z: true })],
        rel: (v) => v.t - (2 * v.Ar1 * v.Ar2 * (sq(v.hi) - sq(v.hf))) / ((v.Ar1 + v.Ar2) * tcom(v)),
        sol: { t: (v) => (2 * v.Ar1 * v.Ar2 * (sq(v.hi) - sq(v.hf))) / ((v.Ar1 + v.Ar2) * tcom(v)), Co: (v) => (2 * v.Ar1 * v.Ar2 * (sq(v.hi) - sq(v.hf))) / ((v.Ar1 + v.Ar2) * v.t * v.Ao * s2g), Ao: (v) => (2 * v.Ar1 * v.Ar2 * (sq(v.hi) - sq(v.hf))) / ((v.Ar1 + v.Ar2) * v.t * v.Co * s2g), hi: (v) => (sq(v.hf) + (v.t * (v.Ar1 + v.Ar2) * tcom(v)) / (2 * v.Ar1 * v.Ar2)) ** 2, hf: (v) => { const x = sq(v.hi) - (v.t * (v.Ar1 + v.Ar2) * tcom(v)) / (2 * v.Ar1 * v.Ar2); return x < 0 ? NaN : x * x; } },
        desp: { t: '[t] = frac{2·[Ar1]·[Ar2]·(sqrt{[hi]} − sqrt{[hf]})}{([Ar1] + [Ar2])·[Co]·[Ao]·sqrt{2g}}', Co: '[Co] = frac{2·[Ar1]·[Ar2]·(sqrt{[hi]} − sqrt{[hf]})}{([Ar1] + [Ar2])·[t]·[Ao]·sqrt{2g}}', Ao: '[Ao] = frac{2·[Ar1]·[Ar2]·(sqrt{[hi]} − sqrt{[hf]})}{([Ar1] + [Ar2])·[t]·[Co]·sqrt{2g}}', hi: '[hi] = (sqrt{[hf]} + frac{[t]·([Ar1] + [Ar2])·[Co]·[Ao]·sqrt{2g}}{2·[Ar1]·[Ar2]})^{2}', hf: '[hf] = (sqrt{[hi]} − frac{[t]·([Ar1] + [Ar2])·[Co]·[Ao]·sqrt{2g}}{2·[Ar1]·[Ar2]})^{2}' },
        nota: 'Ar1 y Ar2 se obtienen por método numérico si son la incógnita.' },
    ],
  });

  const preCcg = [['Compuerta plana vertical ≈ 0.62', 0.62]];
  add({
    id: 'gate', tema: 4, titulo: 'Compuertas (descarga libre)', desc: 'Q = Cc·Cv·b·a·√(2g·y₁) / √(1 + Cc·a/y₁).', diag: 'compuerta',
    fund: ['Una <b>compuerta</b> controla el gasto con una abertura de altura <b>a</b> y ancho <b>b</b>. Con descarga libre y tirante aguas arriba y₁: <b>Q = Cc·Cv·b·a·√(2g·y₁) / √(1 + Cc·a/y₁)</b>. El coeficiente de gasto resultante es Cd = Cc·Cv/√(1 + Cc·a/y₁).'],
    origen: ['Se aplica Bernoulli entre la sección aguas arriba (tirante y₁) y la sección contraída (tirante Cc·a), incluyendo la carga de velocidad de llegada: y₁ + v₁²/2g = Cc·a + v₂²/2g y la continuidad v₁·y₁ = v₂·Cc·a.'],
    pasos: ['Mide y₁ (tirante aguas arriba), a (abertura) y b (ancho).', 'Toma Cc ≈ 0.62 y Cv ≈ 0.96–0.98.', 'Evalúa el denominador √(1 + Cc·a/y₁).', 'Calcula Q.'],
    variants: [{ id: 'g', label: 'Compuerta de descarga libre', eq: ['[Q] = frac{[Cc]·[Cv]·[b]·[a]}{sqrt{1 + frac{[Cc]·[a]}{[y1]}}}·sqrt{2g·[y1]}'],
      vars: [V('Q', 'Q', 'Gasto', 'flow', 'm³/s', null, ''), V('Cc', 'C_{c}', 'Coeficiente de contracción', 'none', '—', 0.62, '', { pre: preCcg, rng: [0.05, 1] }), V('Cv', 'C_{v}', 'Coeficiente de velocidad', 'none', '—', 0.96, '', { rng: [0.05, 1.2] }), V('b', 'b', 'Ancho de la compuerta', 'len', 'm', 1.5, ''), V('a', 'a', 'Abertura', 'len', 'm', 0.3, 'Altura libre bajo la compuerta'), V('y1', 'y_{1}', 'Tirante aguas arriba', 'len', 'm', 1.8, '')],
      rel: (v) => v.Q - ((v.Cc * v.Cv * v.b * v.a) / sq(1 + (v.Cc * v.a) / v.y1)) * sq(2 * g * v.y1),
      sol: { Q: (v) => ((v.Cc * v.Cv * v.b * v.a) / sq(1 + (v.Cc * v.a) / v.y1)) * sq(2 * g * v.y1), b: (v) => (v.Q * sq(1 + (v.Cc * v.a) / v.y1)) / (v.Cc * v.Cv * v.a * sq(2 * g * v.y1)), Cv: (v) => (v.Q * sq(1 + (v.Cc * v.a) / v.y1)) / (v.Cc * v.b * v.a * sq(2 * g * v.y1)) },
      desp: { Q: '[Q] = frac{[Cc]·[Cv]·[b]·[a]}{sqrt{1 + frac{[Cc]·[a]}{[y1]}}}·sqrt{2g·[y1]}', b: '[b] = frac{[Q]·sqrt{1 + frac{[Cc]·[a]}{[y1]}}}{[Cc]·[Cv]·[a]·sqrt{2g·[y1]}}', Cv: '[Cv] = frac{[Q]·sqrt{1 + frac{[Cc]·[a]}{[y1]}}}{[Cc]·[b]·[a]·sqrt{2g·[y1]}}' },
      nota: 'Las incógnitas Cc, a y y₁ se obtienen por método numérico (la ecuación no se puede despejar de forma cerrada).',
      extra: (v) => [{ s: 'C_{d}', n: 'Coeficiente de gasto Cc·Cv/√(1 + Cc·a/y₁)', d: 'none', val: (v.Cc * v.Cv) / sq(1 + (v.Cc * v.a) / v.y1) }, { s: 'y_{c}', n: 'Tirante en la sección contraída Cc·a', d: 'len', val: v.Cc * v.a }] }],
  });

  /* ============ TEMA 5 · VERTEDORES ============ */
  const wr = (c, lo, hi, nm) => (c ? [] : []);
  const rngWarn = (name, x, lo, hi, u) => (x < lo || x > hi ? [name + ' = ' + HL.plain(x, 4) + ' ' + u + ' queda fuera del intervalo típico (' + lo + ' a ' + hi + ' ' + u + ').'] : []);
  const hvf = (v0) => (v0 * v0) / (2 * g);
  // coeficiente μ por autores (Anexo 2)
  function muAut(v, Qv) {
    const { aut, b, B, h, w } = v;
    const n = v.nc || 0;
    const V0 = Qv / (B * (h + w));
    let mu, hp = h;
    switch (aut) {
      case 'hegly': mu = (0.6075 - 0.045 * ((B - b) / B) + 0.0041 / h) * (1 + 0.55 * (b / B) ** 2 * (h / (h + w)) ** 2); break;
      case 'sias': mu = (0.578 + 0.037 * (b / B) ** 2 + (3.615 - 3 * (b / B) ** 2) / (1000 * h + 1.6)) * (1 + 0.5 * (b / B) ** 4 * (h / (h + w)) ** 2); break;
      case 'hs': mu = 0.616 * (1 - b / (10 * B)); if (B * (h + w) < 10 * b * h) hp = h + 1.4 * (V0 * V0) / (2 * g); break;
      case 'fr': { const hv = (V0 * V0) / (2 * g * h); mu = 0.623 * (1 - 0.1 * n * (h / b)) * (pow(1 + hv, 1.5) - pow(hv, 1.5)); break; }
      case 'reh': mu = (0.6035 + 0.0813 * ((h + 0.0011) / w)) * pow(1 + 0.0011 / h, 1.5); break;
    }
    return { mu, hp, V0 };
  }
  const Qaut = (v, Qv) => { const m = muAut(v, Qv); return (2 / 3) * s2g * m.mu * v.b * pow(m.hp, 1.5); };
  const limAut = (v) => {
    const { aut, b, B, h, w } = v; const W = [];
    if (aut === 'hegly') { W.push(...rngWarn('h', h, 0.1, 0.6, 'm'), ...rngWarn('b', b, 0.5, 2, 'm'), ...rngWarn('w', w, 0.2, 1.13, 'm')); }
    if (aut === 'sias') { W.push(...rngWarn('h', h, 0.025, 0.8, 'm')); if (b < B && b > 0.3 * B) W.push('Con contracciones laterales la fórmula SIAS pide b ≤ 0.3·B.'); if (w < 0.3) W.push('w debe ser ≥ 0.30 m.'); if (h / w > 1) W.push('h/w debe ser ≤ 1.'); }
    if (aut === 'hs') { W.push(...rngWarn('h', h, 0.075, 0.6, 'm')); if (b < 0.3) W.push('b debe ser ≥ 0.30 m.'); if (w < 0.3) W.push('w debe ser ≥ 0.30 m.'); if (h > w / 2) W.push('h debe ser ≤ w/2.'); if (b > B - 2 * h) W.push('b debe ser ≤ (B − 2h).'); if (h / b > 0.5) W.push('h/b debe ser ≤ 0.5.'); }
    if (aut === 'fr') { W.push(...rngWarn('h', h, 0.18, 0.5, 'm'), ...rngWarn('b', b, 2.4, 3, 'm'), ...rngWarn('w', w, 0.6, 1.5, 'm')); if (b < 3 * h) W.push('b debe ser ≥ 3h.'); }
    if (aut === 'reh') { W.push(...rngWarn('h', h, 0.01, 0.8, 'm')); if (b < 0.3) W.push('b debe ser ≥ 0.30 m.'); if (w < 0.06) W.push('w debe ser ≥ 0.06 m.'); if (h / w > 1) W.push('h/w debe ser ≤ 1.'); if (Math.abs(b - B) > 1e-9) W.push('Rehbock solo vale sin contracciones laterales (b = B).'); }
    return W;
  };

  const wRect = {
    id: 'vrect', tema: 5, titulo: 'Vertedor rectangular de pared delgada', desc: 'Francis, con contracciones, con velocidad de llegada, Rehbock y coeficiente μ por autores.', diag: 'vrect',
    fund: ['Un <b>vertedor</b> es una escotadura por la que circula el agua; sirve para medir caudales (aforo). El <b>rectangular de pared delgada</b> tiene longitud de cresta L y carga H medida aguas arriba, a una distancia de 4H a 5H. La fórmula de <b>Francis</b> en el sistema métrico es <b>Q = 1.84·L·H^(3/2)</b>; las <b>contracciones laterales</b> reducen la longitud efectiva a L − 0.1·n·H.'],
    origen: ['Se integra el gasto de franjas horizontales dQ = μ·L·√(2g·h)·dh entre 0 y H: Q = (2/3)·μ·√(2g)·L·H^(3/2). Con μ = Co = 0.62 resulta el coeficiente 1.84 de Francis. La velocidad de llegada se incorpora sumando la carga de velocidad hv = v₀²/2g: Q = 1.84·L·[(H + hv)^(3/2) − hv^(3/2)].'],
    pasos: ['Mide L, H y, si hay, el número de contracciones (0, 1 o 2).', 'Revisa los límites: 0.05 m ≤ H ≤ 0.6 m y L ≥ 3H, entre otros.', 'Elige la forma de la fórmula según tus datos (con o sin velocidad de llegada).', 'Calcula Q o despeja L o H.'],
    variants: [
      { id: 'fran', label: 'Francis sin contracciones', eq: ['[Q] = 1.84·[L]·[H]^{3/2}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('L', 'L', 'Longitud de la cresta', 'len', 'm', 1, ''), V('H', 'H', 'Carga sobre la cresta', 'len', 'cm', 0.2, 'Medida aguas arriba, sin incluir la curvatura de la lámina')],
        rel: (v) => v.Q - 1.84 * v.L * pow(v.H, 1.5), sol: { Q: (v) => 1.84 * v.L * pow(v.H, 1.5), L: (v) => v.Q / (1.84 * pow(v.H, 1.5)), H: (v) => pow(v.Q / (1.84 * v.L), 2 / 3) },
        desp: { Q: '[Q] = 1.84·[L]·[H]^{3/2}', L: '[L] = frac{[Q]}{1.84·[H]^{3/2}}', H: '[H] = (frac{[Q]}{1.84·[L]})^{2/3}' },
        warn: (v) => [...rngWarn('H', v.H, 0.05, 0.6, 'm'), ...(v.L < 3 * v.H ? ['Se recomienda L ≥ 3H.'] : [])] },
      { id: 'cont', label: 'Francis con contracciones', eq: ['[Q] = 1.84·([L] − 0.1·[nc]·[H])·[H]^{3/2}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('L', 'L', 'Longitud de la cresta', 'len', 'm', 1, ''), V('nc', 'n', 'Número de contracciones laterales', 'none', '—', 2, '0, 1 o 2', { z: true, pre: [['Sin contracciones (0)', 0], ['Una contracción (1)', 1], ['Dos contracciones (2)', 2]], rng: [1e-9, 20] }), V('H', 'H', 'Carga sobre la cresta', 'len', 'cm', 0.2, '')],
        rel: (v) => v.Q - 1.84 * (v.L - 0.1 * v.nc * v.H) * pow(v.H, 1.5),
        sol: { Q: (v) => 1.84 * (v.L - 0.1 * v.nc * v.H) * pow(v.H, 1.5), L: (v) => v.Q / (1.84 * pow(v.H, 1.5)) + 0.1 * v.nc * v.H, nc: (v) => (v.L - v.Q / (1.84 * pow(v.H, 1.5))) / (0.1 * v.H) },
        desp: { Q: '[Q] = 1.84·([L] − 0.1·[nc]·[H])·[H]^{3/2}', L: '[L] = frac{[Q]}{1.84·[H]^{3/2}} + 0.1·[nc]·[H]', nc: '[nc] = frac{[L] − frac{[Q]}{1.84·[H]^{3/2}}}{0.1·[H]}' },
        nota: 'La carga H se obtiene por método numérico porque aparece con dos exponentes.', warn: (v) => rngWarn('H', v.H, 0.05, 0.6, 'm') },
      { id: 'mu', label: 'Con coeficiente μ: Q = (2/3)·√(2g)·μ·L·H^{3/2}', eq: ['[Q] = frac{2}{3}·sqrt{2g}·[mu]·[L]·[H]^{3/2}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('mu', 'μ', 'Coeficiente de gasto (= Co)', 'none', '—', 0.62, 'Ver Anexo 2 para calcularlo', { pre: [['Típico 0.62', 0.62], ['Típico 0.60', 0.6]] }), V('L', 'L', 'Longitud de la cresta', 'len', 'm', 1, ''), V('H', 'H', 'Carga sobre la cresta', 'len', 'cm', 0.2, '')],
        rel: (v) => v.Q - (2 / 3) * s2g * v.mu * v.L * pow(v.H, 1.5), sol: { Q: (v) => (2 / 3) * s2g * v.mu * v.L * pow(v.H, 1.5), mu: (v) => v.Q / ((2 / 3) * s2g * v.L * pow(v.H, 1.5)), L: (v) => v.Q / ((2 / 3) * s2g * v.mu * pow(v.H, 1.5)), H: (v) => pow(v.Q / ((2 / 3) * s2g * v.mu * v.L), 2 / 3) },
        desp: { Q: '[Q] = frac{2}{3}·sqrt{2g}·[mu]·[L]·[H]^{3/2}', mu: '[mu] = frac{3·[Q]}{2·sqrt{2g}·[L]·[H]^{3/2}}', L: '[L] = frac{3·[Q]}{2·sqrt{2g}·[mu]·[H]^{3/2}}', H: '[H] = (frac{3·[Q]}{2·sqrt{2g}·[mu]·[L]})^{2/3}' },
        extra: (v) => [{ s: 'C_{d}', n: 'Coeficiente Cd = (2/3)·μ·√(2g)', d: 'none', val: (2 / 3) * v.mu * s2g }] },
      { id: 'vel', label: 'Con velocidad de llegada v₀ y contracciones', eq: ['[Q] = 1.84·([L] − 0.1·[nc]·[H])·(([H] + frac{[v0]^{2}}{2g})^{3/2} − (frac{[v0]^{2}}{2g})^{3/2})'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('L', 'L', 'Longitud de la cresta', 'len', 'm', 1, ''), V('nc', 'n', 'Número de contracciones', 'none', '—', 2, '', { z: true, pre: [['0', 0], ['1', 1], ['2', 2]], rng: [1e-9, 20] }), V('H', 'H', 'Carga sobre la cresta', 'len', 'cm', 0.2, ''), V('v0', 'v_{0}', 'Velocidad de llegada', 'vel', 'm/s', 0.6, 'Velocidad media en el canal aguas arriba', { z: true, rng: [1e-9, 50] })],
        rel: (v) => v.Q - 1.84 * (v.L - 0.1 * v.nc * v.H) * (pow(v.H + hvf(v.v0), 1.5) - pow(hvf(v.v0), 1.5)),
        sol: { Q: (v) => 1.84 * (v.L - 0.1 * v.nc * v.H) * (pow(v.H + hvf(v.v0), 1.5) - pow(hvf(v.v0), 1.5)), L: (v) => v.Q / (1.84 * (pow(v.H + hvf(v.v0), 1.5) - pow(hvf(v.v0), 1.5))) + 0.1 * v.nc * v.H },
        desp: { Q: '[Q] = 1.84·([L] − 0.1·[nc]·[H])·((H + frac{[v0]^{2}}{2g})^{3/2} − (frac{[v0]^{2}}{2g})^{3/2})', L: '[L] = frac{[Q]}{1.84·((H + frac{[v0]^{2}}{2g})^{3/2} − (frac{[v0]^{2}}{2g})^{3/2})} + 0.1·[nc]·[H]' },
        nota: 'n, H y v₀ se despejan por método numérico.', extra: (v) => [{ s: 'h_{v}', n: 'Carga de velocidad v₀²/2g', d: 'len', val: hvf(v.v0) }] },
      { id: 'canal', label: 'v₀ calculada del canal (B y P)', eq: ['[v0] = frac{[Q]}{[B]·([H] + [P])}', '[Q] = 1.84·([L] − 0.1·[nc]·[H])·((H + frac{v_{0}^{2}}{2g})^{3/2} − (frac{v_{0}^{2}}{2g})^{3/2})'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('L', 'L', 'Longitud de la cresta', 'len', 'm', 1, ''), V('nc', 'n', 'Número de contracciones', 'none', '—', 2, '', { z: true, pre: [['0', 0], ['1', 1], ['2', 2]], rng: [1e-9, 20] }), V('H', 'H', 'Carga sobre la cresta', 'len', 'cm', 0.2, ''), V('B', 'B', 'Ancho del canal de llegada', 'len', 'm', 2, ''), V('P', 'P', 'Altura de la cresta sobre el fondo (w)', 'len', 'm', 0.8, '')],
        rel: (v) => { const v0 = v.Q / (v.B * (v.H + v.P)); return v.Q - 1.84 * (v.L - 0.1 * v.nc * v.H) * (pow(v.H + hvf(v0), 1.5) - pow(hvf(v0), 1.5)); },
        nota: 'La velocidad de llegada depende del propio gasto, por eso la ecuación se resuelve por iteración numérica (bisección) para cualquier incógnita.',
        extra: (v) => { const v0 = v.Q / (v.B * (v.H + v.P)); return [{ s: 'v_{0}', n: 'Velocidad de llegada', d: 'vel', val: v0 }, { s: 'h_{v}', n: 'Carga de velocidad', d: 'len', val: hvf(v0) }]; } },
      { id: 'P', label: 'Factor de aproximación con P', eq: ['[Q] = 1.84·[L]·[H]^{3/2}·(1 + 0.26·(frac{[H]}{[H] + [P]})^{2})'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('L', 'L', 'Longitud de la cresta', 'len', 'm', 1, ''), V('H', 'H', 'Carga sobre la cresta', 'len', 'cm', 0.2, ''), V('P', 'P', 'Altura de la cresta sobre el fondo', 'len', 'm', 0.8, '')],
        rel: (v) => v.Q - 1.84 * v.L * pow(v.H, 1.5) * (1 + 0.26 * (v.H / (v.H + v.P)) ** 2),
        sol: { Q: (v) => 1.84 * v.L * pow(v.H, 1.5) * (1 + 0.26 * (v.H / (v.H + v.P)) ** 2), L: (v) => v.Q / (1.84 * pow(v.H, 1.5) * (1 + 0.26 * (v.H / (v.H + v.P)) ** 2)) },
        desp: { Q: '[Q] = 1.84·[L]·[H]^{3/2}·(1 + 0.26·(frac{[H]}{[H] + [P]})^{2})', L: '[L] = frac{[Q]}{1.84·[H]^{3/2}·(1 + 0.26·(frac{[H]}{[H] + [P]})^{2})}' },
        nota: 'H y P se despejan por método numérico.' },
      { id: 'reh', label: 'Rehbock (forma del Word)', eq: ['[Q] = frac{2}{3}·[L]·sqrt{2g}·[H]^{3/2}·(0.605 + frac{1}{1050·[H] − 3} + 0.08·frac{[H]}{[P]})'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('L', 'L', 'Longitud de la cresta', 'len', 'm', 1, ''), V('H', 'H', 'Carga sobre la cresta (m)', 'len', 'cm', 0.2, 'Debe cumplir H > 0.003 m', { rng: [0.0029, 5] }), V('P', 'P', 'Altura de la cresta', 'len', 'm', 0.8, '')],
        rel: (v) => v.Q - (2 / 3) * v.L * s2g * pow(v.H, 1.5) * (0.605 + 1 / (1050 * v.H - 3) + (0.08 * v.H) / v.P),
        sol: { Q: (v) => (2 / 3) * v.L * s2g * pow(v.H, 1.5) * (0.605 + 1 / (1050 * v.H - 3) + (0.08 * v.H) / v.P), L: (v) => v.Q / ((2 / 3) * s2g * pow(v.H, 1.5) * (0.605 + 1 / (1050 * v.H - 3) + (0.08 * v.H) / v.P)) },
        desp: { Q: '[Q] = frac{2}{3}·[L]·sqrt{2g}·[H]^{3/2}·(0.605 + frac{1}{1050·[H] − 3} + 0.08·frac{[H]}{[P]})', L: '[L] = frac{3·[Q]}{2·sqrt{2g}·[H]^{3/2}·(0.605 + frac{1}{1050·[H] − 3} + 0.08·frac{[H]}{[P]})}' },
        nota: 'H y P por método numérico. H debe ir en metros dentro de la fórmula (el sitio convierte automáticamente).' },
      { id: 'aut', label: 'μ por autores (Anexo 2)', eq: ['[Q] = frac{2}{3}·sqrt{2g}·μ·[b]·h^{3/2}', 'μ según el autor elegido (Hegly, SIAS, Hamilton-Smith, Francis, Rehbock)'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), HL.SEL('aut', 'Fórmula del coeficiente μ', [['hegly', 'Hegly (1921)'], ['sias', 'SIAS (1924)'], ['hs', 'Hamilton-Smith'], ['fr', 'Francis'], ['reh', 'Rehbock (1929)']], 'hegly'),
          V('b', 'b', 'Ancho de la cresta (L)', 'len', 'm', 1, 'Sin contracciones laterales usa b = B'), V('B', 'B', 'Ancho del canal de llegada', 'len', 'm', 1.5, ''), V('h', 'h', 'Carga sobre la cresta', 'len', 'cm', 0.3, ''), V('w', 'w', 'Altura de la cresta sobre el fondo (P)', 'len', 'm', 0.6, ''), V('nc', 'n', 'Contracciones laterales', 'none', '—', 2, 'Solo para Francis: 2 con contracciones, 0 sin ellas', { z: true, on: ['aut', ['fr']], pre: [['Sin contracciones (0)', 0], ['Con contracciones (2)', 2]], rng: [1e-9, 20] })],
        rel: (v) => v.Q - Qaut(v, v.Q),
        sol: { Q: (v) => (v.aut === 'hs' || v.aut === 'fr' ? undefined : Qaut(v, 0)) },
        desp: {},
        nota: 'Los cuatro coeficientes de Hegly, SIAS, Hamilton-Smith y Francis dependen de las dimensiones del vertedor (y de la velocidad de llegada en Francis y Hamilton-Smith); cuando eso ocurre el gasto se resuelve por iteración.',
        warn: limAut,
        extra: (v) => { const m = muAut(v, v.Q); return [{ s: 'μ', n: 'Coeficiente de gasto', d: 'none', val: m.mu }, { s: 'V_{0}', n: 'Velocidad de llegada Q/[B(h+w)]', d: 'vel', val: m.V0 }, { s: "h′", n: 'Carga corregida (solo Hamilton-Smith)', d: 'len', val: m.hp }]; } },
    ],
  };
  add(wRect);

  const sFrac = (r) => sq(1 - r) * (1 - r + (3 / 8) * r * r);
  const kLenz = { 30: [0.576, 0.131], 45: [0.579, 0.102], 60: [0.582, 0.087], 90: [0.588, 0.087] };
  add({
    id: 'vtri', tema: 5, titulo: 'Vertedor triangular', desc: 'Fórmula general, 90° y 60°, descarga ahogada y fórmula de Lenz.', diag: 'vtri',
    fund: ['El <b>vertedor triangular</b> (ángulo θ en el vértice) se recomienda para gastos pequeños (menos de 30 L/s) y cargas de 6 a 60 cm; su precisión es mejor que la del rectangular para gastos pequeños. Fórmula general: <b>Q = (8/15)·√(2g)·Co·tan(θ/2)·H^(5/2)</b> con Co ≈ 0.61. Para θ = 90°: Q = 1.441·H^(5/2); para θ = 60°: Q = 0.832·H^(5/2).'],
    origen: ['El ancho a la altura y vale x = y·tan(θ/2) a cada lado; integrando dQ = Co·2x·√(2g·h)·dh se llega a (8/15)·√(2g)·Co·tan(θ/2)·H^(5/2). Con θ = 90° y Co = 0.61 sale el 1.441 del Word. La descarga ahogada se corrige con el factor k = √(1 − h₁/H)·[1 − h₁/H + (3/8)(h₁/H)²].'],
    pasos: ['Mide H desde el vértice hasta la superficie libre aguas arriba.', 'Verifica que H esté entre 6 y 60 cm y que el vertedor no esté ahogado (si lo está usa el factor k).', 'Aplica la fórmula del ángulo que tengas.', 'Como Q depende de H^(5/2), pequeños errores en H se amplifican: mide con cuidado.'],
    variants: [
      { id: 'gen', label: 'Fórmula general', eq: ['[Q] = frac{8}{15}·sqrt{2g}·[Co]·tan(frac{[th]}{2})·[H]^{5/2}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('Co', 'C_{o}', 'Coeficiente de gasto', 'none', '—', 0.61, 'Típico 0.61'), V('th', 'θ', 'Ángulo del vértice', 'ang', '°', PI / 2, '', { rng: [1e-3, PI - 1e-3] }), V('H', 'H', 'Carga sobre el vértice', 'len', 'cm', 0.2, '')],
        rel: (v) => v.Q - (8 / 15) * s2g * v.Co * tan(v.th / 2) * pow(v.H, 2.5),
        sol: { Q: (v) => (8 / 15) * s2g * v.Co * tan(v.th / 2) * pow(v.H, 2.5), Co: (v) => v.Q / ((8 / 15) * s2g * tan(v.th / 2) * pow(v.H, 2.5)), th: (v) => 2 * atan(v.Q / ((8 / 15) * s2g * v.Co * pow(v.H, 2.5))), H: (v) => pow(v.Q / ((8 / 15) * s2g * v.Co * tan(v.th / 2)), 0.4) },
        desp: { Q: '[Q] = frac{8}{15}·sqrt{2g}·[Co]·tan(frac{[th]}{2})·[H]^{5/2}', Co: '[Co] = frac{15·[Q]}{8·sqrt{2g}·tan(frac{[th]}{2})·[H]^{5/2}}', th: '[th] = 2·arctan(frac{15·[Q]}{8·sqrt{2g}·[Co]·[H]^{5/2}})', H: '[H] = (frac{15·[Q]}{8·sqrt{2g}·[Co]·tan(frac{[th]}{2})})^{2/5}' },
        warn: (v) => rngWarn('H', v.H, 0.06, 0.6, 'm') },
      { id: 'prac', label: 'Fórmulas prácticas (90° o 60°)', eq: ['[Q] = c·[H]^{5/2}   (c = 1.441 para 90°, 0.832 para 60°)'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), HL.SEL('ang', 'Ángulo del vertedor', [['90', '90°  (Q = 1.441·H^{5/2})'], ['60', '60°  (Q = 0.832·H^{5/2})']], '90'), V('H', 'H', 'Carga sobre el vértice', 'len', 'cm', 0.2, '')],
        rel: (v) => v.Q - (v.ang === '90' ? 1.441 : 0.832) * pow(v.H, 2.5),
        sol: { Q: (v) => (v.ang === '90' ? 1.441 : 0.832) * pow(v.H, 2.5), H: (v) => pow(v.Q / (v.ang === '90' ? 1.441 : 0.832), 0.4) },
        desp: { Q: '[Q] = c·[H]^{5/2}', H: '[H] = (frac{[Q]}{c})^{2/5}' }, warn: (v) => rngWarn('H', v.H, 0.06, 0.6, 'm') },
      { id: 'ah', label: 'Descarga ahogada (factor k)', eq: ['[Qa] = k·[Q]', 'k = sqrt{1 − frac{[h1]}{[H]}}·(1 − frac{[h1]}{[H]} + frac{3}{8}·(frac{[h1]}{[H]})^{2})'],
        vars: [V('Qa', 'Q_{a}', 'Gasto con descarga ahogada', 'flow', 'L/s', null, ''), V('Q', 'Q', 'Gasto con descarga libre', 'flow', 'L/s', 15, 'Calculado con la fórmula general'), V('h1', 'h_{1}', 'Carga aguas abajo', 'len', 'cm', 0.05, 'Sobre el vértice, aguas abajo', { rng: (v) => [1e-9, v.H] }), V('H', 'H', 'Carga aguas arriba', 'len', 'cm', 0.2, '', { rng: (v) => [v.h1, 100] })],
        rel: (v) => v.Qa - sFrac(v.h1 / v.H) * v.Q,
        sol: { Qa: (v) => sFrac(v.h1 / v.H) * v.Q, Q: (v) => v.Qa / sFrac(v.h1 / v.H) },
        desp: { Qa: '[Qa] = k·[Q]', Q: '[Q] = frac{[Qa]}{k}' }, nota: 'h₁ y H se obtienen por método numérico (h₁ < H).',
        extra: (v) => [{ s: 'k', n: 'Factor de ahogamiento', d: 'none', val: sFrac(v.h1 / v.H) }] },
      { id: 'lenz', label: 'Fórmula de Lenz', eq: ['[Q] = tan(frac{θ}{2})·(1.2554 + frac{N}{[H]^{n}})·[H]^{5/2}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'm³/s', null, ''), HL.SEL('lz', 'Ángulo θ', [['30', '30°'], ['45', '45°'], ['60', '60°'], ['90', '90°']], '90'), V('H', 'H', 'Carga sobre el vértice', 'len', 'm', 0.2, 'Condición del Word: B > 4(H + L)')],
        rel: (v) => { const [n, N] = kLenz[v.lz]; return v.Q - tan((+v.lz * PI) / 360) * (1.2554 + N / pow(v.H, n)) * pow(v.H, 2.5); },
        sol: { Q: (v) => { const [n, N] = kLenz[v.lz]; return tan((+v.lz * PI) / 360) * (1.2554 + N / pow(v.H, n)) * pow(v.H, 2.5); } },
        desp: { Q: '[Q] = tan(frac{θ}{2})·(1.2554 + frac{N}{[H]^{n}})·[H]^{5/2}' },
        nota: 'Valores de n y N de la tabla de tu Word (30°: 0.576 / 0.131; 45°: 0.579 / 0.102; 60°: 0.582 / 0.087; 90°: 0.588 / 0.087). La expresión del Word se leyó como N/H^n; confírmala con tu fuente. H se despeja por método numérico.',
        extra: (v) => { const [n, N] = kLenz[v.lz]; return [{ s: 'n', n: 'Exponente n de la tabla', d: 'none', val: n }, { s: 'N', n: 'Coeficiente N de la tabla', d: 'none', val: N }]; } },
    ],
  });

  const hv0 = (v) => hvf(v.v0 || 0);
  add({
    id: 'vtrap', tema: 5, titulo: 'Vertedor trapecial y Cipolletti', desc: 'Cipolletti: Q = 1.861·L·H^(3/2); trapecial general rectangular + triangular.', diag: 'vtrap',
    fund: ['El gasto de un <b>vertedor trapecial</b> se calcula como la suma de un rectangular de longitud L y un triangular formado por los dos lados. El <b>Cipolletti</b> es un trapecio regular con taludes laterales de 0.25 (1 horizontal por 4 vertical), muy usado para aforar canales: <b>Q = (2/3)·0.63·√(2g)·L·H^(3/2) = 1.861·L·H^(3/2)</b>.'],
    origen: ['Los lados inclinados compensan la contracción lateral del rectangular. Q = (2/3)·Cr·L·√(2g)·H^(3/2) + (8/15)·√(2g)·Ct·tan(θ/2)·H^(5/2). Para Cipolletti, tan(θ/2) = 0.25 (θ ≈ 28.07°). Si no se cumplen las condiciones de validez, se corrige con H′ = H + v₀²/2g.'],
    pasos: ['Mide L, H y revisa las condiciones: 0.08 ≤ H ≤ 0.60 m, L ≥ 3H, P ≥ 3H.', 'Si el canal de llegada es angosto, incorpora la velocidad v₀.', 'Aplica la fórmula y despeja lo que falte.'],
    variants: [
      { id: 'cip', label: 'Aforador Cipolletti', eq: ['[Q] = 1.861·[L]·[H]^{3/2}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('L', 'L', 'Longitud de la base', 'len', 'm', 0.6, ''), V('H', 'H', 'Carga sobre la cresta', 'len', 'cm', 0.2, ''), V('v0', 'v_{0}', 'Velocidad de llegada (opcional)', 'vel', 'm/s', 0, 'Déjala en 0 si cumple las condiciones; si no, se usa H′ = H + v₀²/2g', { z: true, rng: [1e-9, 50] })],
        rel: (v) => v.Q - 1.861 * v.L * pow(v.H + hv0(v), 1.5),
        sol: { Q: (v) => 1.861 * v.L * pow(v.H + hv0(v), 1.5), L: (v) => v.Q / (1.861 * pow(v.H + hv0(v), 1.5)) },
        desp: { Q: "[Q] = 1.861·[L]·[H]^{3/2}", L: "[L] = frac{[Q]}{1.861·[H]^{3/2}}" },
        warn: (v) => [...rngWarn('H', v.H, 0.08, 0.6, 'm'), ...(v.L < 3 * v.H ? ['Se recomienda L ≥ 3H.'] : [])] },
      { id: 'trap', label: 'Trapecial general', eq: ['[Q] = frac{2}{3}·[Cr]·[L]·sqrt{2g}·[H]^{3/2} + frac{8}{15}·sqrt{2g}·[Ct]·tan(frac{[th]}{2})·[H]^{5/2}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('Cr', 'C_{r}', 'Coeficiente de la parte rectangular', 'none', '—', 0.62, ''), V('Ct', 'C_{t}', 'Coeficiente de la parte triangular', 'none', '—', 0.61, ''), V('L', 'L', 'Longitud de la base', 'len', 'm', 0.6, ''), V('th', 'θ', 'Ángulo entre los lados inclinados', 'ang', '°', 0.4899, 'tan(θ/2) = talud lateral. Cipolletti: θ = 28.07°', { rng: [1e-3, PI - 1e-3] }), V('H', 'H', 'Carga sobre la cresta', 'len', 'cm', 0.2, '')],
        rel: (v) => v.Q - (2 / 3) * v.Cr * v.L * s2g * pow(v.H, 1.5) - (8 / 15) * s2g * v.Ct * tan(v.th / 2) * pow(v.H, 2.5),
        sol: { Q: (v) => (2 / 3) * v.Cr * v.L * s2g * pow(v.H, 1.5) + (8 / 15) * s2g * v.Ct * tan(v.th / 2) * pow(v.H, 2.5), L: (v) => (v.Q - (8 / 15) * s2g * v.Ct * tan(v.th / 2) * pow(v.H, 2.5)) / ((2 / 3) * v.Cr * s2g * pow(v.H, 1.5)), th: (v) => { const x = (v.Q - (2 / 3) * v.Cr * v.L * s2g * pow(v.H, 1.5)) / ((8 / 15) * s2g * v.Ct * pow(v.H, 2.5)); return x <= 0 ? NaN : 2 * atan(x); } },
        desp: { Q: '[Q] = frac{2}{3}·[Cr]·[L]·sqrt{2g}·[H]^{3/2} + frac{8}{15}·sqrt{2g}·[Ct]·tan(frac{[th]}{2})·[H]^{5/2}', L: '[L] = frac{[Q] − frac{8}{15}·sqrt{2g}·[Ct]·tan(frac{[th]}{2})·[H]^{5/2}}{frac{2}{3}·[Cr]·sqrt{2g}·[H]^{3/2}}', th: '[th] = 2·arctan(frac{[Q] − frac{2}{3}·[Cr]·[L]·sqrt{2g}·[H]^{3/2}}{frac{8}{15}·sqrt{2g}·[Ct]·[H]^{5/2}})' },
        nota: 'Cr y Ct no vienen en el Word; se proponen los valores usuales de rectangular (0.62) y triangular (0.61). Cr, Ct y H se pueden despejar por método numérico.',
        extra: (v) => [{ s: 'm', n: 'Talud lateral tan(θ/2)', d: 'none', val: tan(v.th / 2) }] },
    ],
  });

  function phiCirc(D, H) {
    const N = 400, h = PI / 2 / N;
    const f = (p) => 4 * H * H * sq(Math.max(D - H * Math.sin(p) ** 2, 0)) * Math.sin(p) ** 2 * Math.cos(p) ** 2;
    let s = f(0) + f(PI / 2);
    for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * f(i * h);
    return (s * h) / 3;
  }
  const muCirc = (v) => 0.555 + v.D / (110 * v.H) + 0.041 * (v.H / v.D);
  add({
    id: 'vcirc', tema: 5, titulo: 'Vertedor circular', desc: 'Coeficiente μ de Ramponi y gasto por integración de la sección circular.', diag: 'vcirc',
    fund: ['El <b>vertedor circular</b> es un orificio circular de diámetro D con carga H sobre su fondo. El gasto se obtiene integrando franjas horizontales de ancho 2√(y(D − y)). El coeficiente de gasto del Word es <b>C = 0.555 + D/(110·H) + 0.041·H/D</b>, válido para 0.20 m ≤ D ≤ 0.30 m y 0.075 < H/D < 1, con distancias mínimas de 3D a las fronteras del canal de llegada.'],
    origen: ['Q = C·√(2g)·∫₀ᴴ 2√(y(D−y))·√(H−y)·dy. El Word escribe Q = φ·C·D^(5/2) (D en dm, Q en L/s), donde φ depende de H/D y se tabula; aquí φ se obtiene por integración numérica, equivalente a esa tabla. Para D > 1 m se usa la otra expresión del Word: C = (0.350 + 0.002·D/H)·[1 + (A/Ao)²].'],
    pasos: ['Mide D y H (H sobre el punto más bajo).', 'Verifica 0.075 < H/D < 1 y 0.20 ≤ D ≤ 0.30 m.', 'Calcula C con la ecuación.', 'Calcula φ (integración) y obtén Q.'],
    variants: [
      { id: 'q', label: 'Gasto con C = 0.555 + D/(110H) + 0.041·H/D', eq: ['[Q] = C·sqrt{2g}·∫_{0}^{H} 2·sqrt{y·(D − y)}·sqrt{H − y}·dy', 'C = 0.555 + frac{[D]}{110·[H]} + 0.041·frac{[H]}{[D]}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('D', 'D', 'Diámetro del vertedor', 'len', 'm', 0.25, '', { rng: [0.01, 5] }), V('H', 'H', 'Carga sobre el fondo del círculo', 'len', 'cm', 0.15, 'H ≤ D', { rng: (v) => [1e-4, v.D] })],
        rel: (v) => v.Q - muCirc(v) * s2g * phiCirc(v.D, v.H), sol: { Q: (v) => muCirc(v) * s2g * phiCirc(v.D, v.H) },
        desp: {}, nota: 'D y H se obtienen por método numérico (bisección).',
        warn: (v) => [...rngWarn('D', v.D, 0.2, 0.3, 'm'), ...(v.H / v.D <= 0.075 || v.H / v.D >= 1 ? ['H/D debe estar entre 0.075 y 1.'] : [])],
        extra: (v) => [{ s: 'C', n: 'Coeficiente de gasto', d: 'none', val: muCirc(v) }, { s: 'H/D', n: 'Relación H/D', d: 'none', val: v.H / v.D }, { s: 'φ', n: 'Integral φ = √(2g)·∫(...)dy', d: 'none', val: s2g * phiCirc(v.D, v.H) }] },
      { id: 'C', label: 'Coeficiente C para D > 1 m', eq: ['[C] = (0.350 + 0.002·frac{[D]}{[H]})·(1 + (frac{[A]}{[Ao]})^{2})'],
        vars: [V('C', 'C', 'Coeficiente', 'none', '—', null, ''), V('D', 'D', 'Diámetro', 'len', 'm', 1.2, ''), V('H', 'H', 'Carga', 'len', 'm', 0.6, ''), V('A', 'A', 'Área del vertedor entre la cresta y el nivel H', 'area', 'm²', 0.5, ''), V('Ao', 'A_{o}', 'Área hidráulica del canal', 'area', 'm²', 3, '')],
        rel: (v) => v.C - (0.35 + (0.002 * v.D) / v.H) * (1 + (v.A / v.Ao) ** 2),
        sol: { C: (v) => (0.35 + (0.002 * v.D) / v.H) * (1 + (v.A / v.Ao) ** 2), Ao: (v) => { const r = v.C / (0.35 + (0.002 * v.D) / v.H) - 1; return r <= 0 ? NaN : v.A / sq(r); }, A: (v) => { const r = v.C / (0.35 + (0.002 * v.D) / v.H) - 1; return r < 0 ? NaN : v.Ao * sq(r); } },
        desp: { C: '[C] = (0.350 + 0.002·frac{[D]}{[H]})·(1 + (frac{[A]}{[Ao]})^{2})', Ao: '[Ao] = frac{[A]}{sqrt{frac{[C]}{0.350 + 0.002·frac{[D]}{[H]}} − 1}}', A: '[A] = [Ao]·sqrt{frac{[C]}{0.350 + 0.002·frac{[D]}{[H]}} − 1}' },
        nota: 'El Word da el coeficiente pero no la ecuación de gasto que lo usa para D > 1 m; aquí solo se calcula C.' },
    ],
  });

  add({
    id: 'vgl', tema: 5, titulo: 'Aforador de garganta larga', desc: 'Q = (2/3)·Cd·Cv·√(2g)·L·H^(3/2) con corrección por velocidad de llegada.', diag: 'vrect',
    fund: ['El <b>aforador de garganta larga</b> mide el gasto provocando régimen crítico en una contracción. Q = (2/3)·Cd·Cv·√(2g)·L·H^(3/2), con <b>Cd = (H/L − 0.07)^0.018</b> y el coeficiente de velocidad de llegada <b>Cv = (1 + α·v²/(2gH))^(3/2)</b> (α ≈ 1.0 a 1.1). Si no se corrige, se usa H′ = H + α·v²/2g.'],
    origen: ['Es la fórmula de vertedor de cresta ancha con dos correcciones empíricas: una por fricción en la garganta (Cd) y otra por la energía cinética del flujo de llegada (Cv). Las expresiones se toman tal cual vienen en tu Word.'],
    pasos: ['Mide H, la longitud L de la garganta y la velocidad de llegada v.', 'Calcula Cd y Cv.', 'Aplica la fórmula de Q.'],
    variants: [{ id: 'gl', label: 'Garganta larga', eq: ['[Q] = frac{2}{3}·C_{d}·C_{v}·sqrt{2g}·[L]·[H]^{3/2}', 'C_{d} = (frac{[H]}{[L]} − 0.07)^{0.018}', 'C_{v} = (1 + [al]·frac{[vv]^{2}}{2g·[H]})^{3/2}'],
      vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('L', 'L', 'Longitud de la garganta', 'len', 'm', 0.5, ''), V('H', 'H', 'Carga sobre la cresta', 'len', 'cm', 0.2, 'H/L debe ser > 0.07'), V('vv', 'v', 'Velocidad de llegada', 'vel', 'm/s', 0.4, '', { z: true }), V('al', 'α', 'Coeficiente de Coriolis', 'none', '—', 1.1, '1.0 a 1.1')],
      rel: (v) => v.Q - (2 / 3) * pow(v.H / v.L - 0.07, 0.018) * pow(1 + (v.al * v.vv ** 2) / (2 * g * v.H), 1.5) * s2g * v.L * pow(v.H, 1.5),
      sol: { Q: (v) => (2 / 3) * pow(v.H / v.L - 0.07, 0.018) * pow(1 + (v.al * v.vv ** 2) / (2 * g * v.H), 1.5) * s2g * v.L * pow(v.H, 1.5) },
      desp: { Q: '[Q] = frac{2}{3}·C_{d}·C_{v}·sqrt{2g}·[L]·[H]^{3/2}' }, nota: 'L, H, v y α se obtienen por método numérico.',
      warn: (v) => (v.H / v.L <= 0.07 ? ['H/L debe ser mayor que 0.07 para que Cd sea válido.'] : []),
      extra: (v) => [{ s: 'C_{d}', n: 'Cd', d: 'none', val: pow(v.H / v.L - 0.07, 0.018) }, { s: 'C_{v}', n: 'Cv', d: 'none', val: pow(1 + (v.al * v.vv ** 2) / (2 * g * v.H), 1.5) }] }],
  });

  add({
    id: 'vcr', tema: 5, titulo: 'Vertedores de cresta (Creager y cresta ancha)', desc: 'Q = C·L·H^(3/2) con C por tipo de perfil, y perfil Scimeni.', diag: 'creager',
    fund: ['En vertedores de cresta (excedencias de presas) se usa <b>Q = C·L·H^(3/2)</b> con C = 1.450 (rectangular de paramento no inclinado), 2.171 (perfil Creager) o 2.14 (paramento inclinado a 45°). El <b>perfil Scimeni</b> del cimacio sigue <b>y = 0.5·x^1.85 / H^0.85</b>.'],
    origen: ['C agrupa el coeficiente de gasto y √(2g)·(2/3). El perfil Creager reproduce la forma de la lámina de agua que cae libre sobre un vertedor de pared delgada, de modo que la presión en la cresta es casi atmosférica y C aumenta.'],
    pasos: ['Elige el tipo de perfil y su C.', 'Mide la longitud de cresta L y la carga H.', 'Aplica Q = C·L·H^(3/2).', 'Para trazar el perfil, calcula y para cada x con la ecuación de Scimeni.'],
    variants: [
      { id: 'c', label: 'Q = C · L · H^{3/2}', eq: ['[Q] = [C]·[L]·[H]^{3/2}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'm³/s', null, ''), V('C', 'C', 'Coeficiente de descarga', 'none', '—', 2.171, 'Unidades métricas', { pre: [['Rectangular, paramento no inclinado 1.450', 1.45], ['Perfil Creager 2.171', 2.171], ['Paramento inclinado 45° 2.14', 2.14]] }), V('L', 'L', 'Longitud de la cresta', 'len', 'm', 5, ''), V('H', 'H', 'Carga sobre la cresta', 'len', 'm', 0.8, '')],
        rel: (v) => v.Q - v.C * v.L * pow(v.H, 1.5), sol: { Q: (v) => v.C * v.L * pow(v.H, 1.5), C: (v) => v.Q / (v.L * pow(v.H, 1.5)), L: (v) => v.Q / (v.C * pow(v.H, 1.5)), H: (v) => pow(v.Q / (v.C * v.L), 2 / 3) },
        desp: { Q: '[Q] = [C]·[L]·[H]^{3/2}', C: '[C] = frac{[Q]}{[L]·[H]^{3/2}}', L: '[L] = frac{[Q]}{[C]·[H]^{3/2}}', H: '[H] = (frac{[Q]}{[C]·[L]})^{2/3}' } },
      { id: 'sc', label: 'Perfil Scimeni: y = 0.5·x^1.85 / H^0.85', eq: ['[y] = 0.5·frac{[x]^{1.85}}{[H]^{0.85}}'],
        vars: [V('y', 'y', 'Ordenada del perfil (hacia abajo)', 'len', 'm', null, ''), V('x', 'x', 'Abscisa medida desde la cresta', 'len', 'm', 1.5, ''), V('H', 'H', 'Carga de diseño', 'len', 'm', 1, '')],
        rel: (v) => v.y - (0.5 * pow(v.x, 1.85)) / pow(v.H, 0.85), sol: { y: (v) => (0.5 * pow(v.x, 1.85)) / pow(v.H, 0.85), x: (v) => pow((2 * v.y) * pow(v.H, 0.85), 1 / 1.85), H: (v) => pow((0.5 * pow(v.x, 1.85)) / v.y, 1 / 0.85) },
        desp: { y: '[y] = 0.5·frac{[x]^{1.85}}{[H]^{0.85}}', x: '[x] = (2·[y]·[H]^{0.85})^{1/1.85}', H: '[H] = (frac{0.5·[x]^{1.85}}{[y]})^{1/0.85}' } },
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
