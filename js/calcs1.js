/* Temas 1-3: Propiedades de los fluidos, Hidrostática, Hidrodinámica */
(function (G) {
  const HL = G.HL, g = HL.g, PI = Math.PI;
  const V = HL.V, SEL = HL.SEL, add = HL.add;
  const sq = Math.sqrt, sin = Math.sin, cos = Math.cos;

  /* ============ TEMA 1 · PROPIEDADES DE LOS FLUIDOS ============ */
  add({
    id: 'dens', tema: 1, titulo: 'Densidad, peso específico y volumen específico',
    desc: 'ρ, γ, δ, Vs y densidad del agua según su temperatura.', diag: 'masa',
    fund: [
      '<b>Densidad (ρ)</b> es la masa contenida en la unidad de volumen. <b>Peso específico (γ)</b> es el peso por unidad de volumen: γ = ρ·g. La <b>densidad relativa (δ)</b> compara el fluido contra el agua y no tiene dimensiones. El <b>volumen específico (Vs)</b> es el inverso de la densidad.',
    ],
    origen: ['La densidad sale de la definición m/V. El peso es W = m·g, por lo que dividir entre el volumen da γ = ρ·g. La densidad del agua varía con la temperatura y alcanza su máximo cerca de 4 °C.'],
    pasos: ['Identifica qué magnitud falta (masa, volumen, densidad, etc.).', 'Convierte todos los datos al SI (kg, m³, N/m³).', 'Usa la relación de la pestaña elegida y despeja la incógnita.', 'Verifica que el resultado sea razonable (agua ≈ 1 000 kg/m³ y γ ≈ 9 810 N/m³).'],
    variants: [
      { id: 'rho', label: 'ρ = m / V', eq: ['[rho] = frac{[m]}{[V]}'],
        vars: [V('rho', 'ρ', 'Densidad', 'dens', 'kg/m³', null, 'Masa por cada m³ de fluido'), V('m', 'm', 'Masa', 'mass', 'kg', 2500, 'Masa total de la muestra'), V('V', 'V', 'Volumen', 'vol', 'm³', 2.5, 'Volumen que ocupa la muestra')],
        rel: (v) => v.rho - v.m / v.V,
        sol: { rho: (v) => v.m / v.V, m: (v) => v.rho * v.V, V: (v) => v.m / v.rho },
        desp: { rho: '[rho] = frac{[m]}{[V]}', m: '[m] = [rho]·[V]', V: '[V] = frac{[m]}{[rho]}' },
        extra: (v) => [{ s: 'γ', n: 'Peso específico', d: 'sw', val: v.rho * g }] },
      { id: 'gam', label: 'γ = ρ · g', eq: ['[gam] = [rho]·g'],
        vars: [V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', null, 'Peso por cada m³ de fluido'), V('rho', 'ρ', 'Densidad', 'dens', 'kg/m³', 1000, 'Densidad del fluido', { pre: [['Agua dulce 20 °C', 998.2], ['Agua de mar', 1025], ['Aceite', 900], ['Mercurio', 13600], ['Gasolina', 720]] })],
        rel: (v) => v.gam - v.rho * g,
        sol: { gam: (v) => v.rho * g, rho: (v) => v.gam / g },
        desp: { gam: '[gam] = [rho]·g', rho: '[rho] = frac{[gam]}{g}' } },
      { id: 'dr', label: 'δ = ρ / ρ agua', eq: ['[del] = frac{[rho]}{[rhoa]}'],
        vars: [V('del', 'δ', 'Densidad relativa', 'none', '—', null, 'Sin dimensiones'), V('rho', 'ρ', 'Densidad del líquido', 'dens', 'kg/m³', 850, 'Densidad del fluido estudiado'), V('rhoa', 'ρ_{agua}', 'Densidad del agua de referencia', 'dens', 'kg/m³', 1000, 'Normalmente 1 000 kg/m³ (agua a 4 °C)')],
        rel: (v) => v.del - v.rho / v.rhoa,
        sol: { del: (v) => v.rho / v.rhoa, rho: (v) => v.del * v.rhoa, rhoa: (v) => v.rho / v.del },
        desp: { del: '[del] = frac{[rho]}{[rhoa]}', rho: '[rho] = [del]·[rhoa]', rhoa: '[rhoa] = frac{[rho]}{[del]}' } },
      { id: 'vs', label: 'Vs = 1 / ρ', eq: ['[Vs] = frac{1}{[rho]}'],
        vars: [V('Vs', 'V_{s}', 'Volumen específico', 'vs', 'm³/kg', null, 'Volumen por unidad de masa'), V('rho', 'ρ', 'Densidad', 'dens', 'kg/m³', 1000, 'Densidad del fluido')],
        rel: (v) => v.Vs - 1 / v.rho, sol: { Vs: (v) => 1 / v.rho, rho: (v) => 1 / v.Vs },
        desp: { Vs: '[Vs] = frac{1}{[rho]}', rho: '[rho] = frac{1}{[Vs]}' } },
      { id: 'rhoT', label: 'ρ del agua según T', eq: ['[rho] = 1000·(1 − frac{([T] + 288.9414)}{508929.2·([T] + 68.12963)}·([T] − 3.9863)^{2})'],
        vars: [V('rho', 'ρ', 'Densidad del agua', 'dens', 'kg/m³', null, 'Resultado'), V('T', 'T', 'Temperatura', 'temp', '°C', 20, 'Temperatura del agua (0 a 100 °C)', { rng: [0.01, 99.9] })],
        rel: (v) => v.rho - HL.rhoAgua(v.T), sol: { rho: (v) => HL.rhoAgua(v.T) },
        desp: { rho: '[rho] = 1000·(1 − frac{([T] + 288.9414)}{508929.2·([T] + 68.12963)}·([T] − 3.9863)^{2})' },
        nota: 'Fórmula empírica complementaria (Tanaka et al.), válida de 0 a 100 °C. No está en el Word: se agrega para tener ρ del agua a cualquier temperatura.' },
    ],
  });

  add({
    id: 'visc', tema: 1, titulo: 'Viscosidad y esfuerzo tangencial', desc: 'μ, ν, ν(T) del agua, ley de Newton y velocidad tangencial.', diag: 'placas',
    fund: ['La <b>viscosidad dinámica (μ)</b> mide la resistencia a fluir. La <b>cinemática (ν = μ/ρ)</b> es más cómoda para cálculos prácticos. En los líquidos la viscosidad disminuye al subir la temperatura. El <b>esfuerzo tangencial</b> es τ = μ·dv/dy: si el perfil de velocidades es lineal entre dos placas, dv/dy = v/y.'],
    origen: ['La ley de Newton de la viscosidad dice que el esfuerzo cortante es proporcional al gradiente de velocidad. Para un cilindro o disco que gira, la velocidad tangencial es v = ω·r, con ω = rpm·2π/60. La ecuación de ν(T) es la ecuación empírica de tu Word.'],
    pasos: ['Define si usarás la forma dinámica (μ) o cinemática (ν).', 'Convierte unidades: 1 poise = 0.1 Pa·s; 1 stokes = 10⁻⁴ m²/s; 1 kgf·s/m² = 9.80665 Pa·s.', 'Despeja y sustituye.', 'Comprueba el orden de magnitud: agua a 20 °C → μ ≈ 1×10⁻³ Pa·s; ν ≈ 1×10⁻⁶ m²/s.'],
    variants: [
      { id: 'nu', label: 'ν = μ / ρ', eq: ['[nu] = frac{[mu]}{[rho]}'],
        vars: [V('nu', 'ν', 'Viscosidad cinemática', 'nu', 'm²/s', null, ''), V('mu', 'μ', 'Viscosidad dinámica', 'mu', 'Pa·s', 0.001002, '', { pre: [['Agua 20 °C', 0.001002], ['Aceite SAE 30 (aprox.)', 0.29], ['Glicerina 20 °C', 1.49]] }), V('rho', 'ρ', 'Densidad', 'dens', 'kg/m³', 998.2, '')],
        rel: (v) => v.nu - v.mu / v.rho, sol: { nu: (v) => v.mu / v.rho, mu: (v) => v.nu * v.rho, rho: (v) => v.mu / v.nu },
        desp: { nu: '[nu] = frac{[mu]}{[rho]}', mu: '[mu] = [nu]·[rho]', rho: '[rho] = frac{[mu]}{[nu]}' } },
      { id: 'nuT', label: 'ν del agua según T', eq: ['[nu] = frac{0.00000178}{1 + 0.0337·[T] + 0.000221·[T]^{2}}'],
        vars: [V('nu', 'ν', 'Viscosidad cinemática del agua', 'nu', 'm²/s', null, ''), V('T', 'T', 'Temperatura', 'temp', '°C', 20, 'Temperatura del agua')],
        rel: (v) => v.nu - HL.nuAgua(v.T),
        sol: { nu: (v) => HL.nuAgua(v.T), T: (v) => { const a = 0.000221, b = 0.0337, c = 1 - 1.78e-6 / v.nu; const d = b * b - 4 * a * c; return d < 0 ? NaN : (-b + sq(d)) / (2 * a); } },
        desp: { nu: '[nu] = frac{0.00000178}{1 + 0.0337·[T] + 0.000221·[T]^{2}}', T: '[T] = frac{−0.0337 + sqrt{0.0337^{2} − 4·0.000221·(1 − frac{0.00000178}{[nu]})}}{2·0.000221}' },
        nota: 'T se despeja resolviendo la ecuación de segundo grado en T (se toma la raíz positiva).' },
      { id: 'newton', label: 'τ = μ · v / y', eq: ['[tau] = [mu]·frac{[vp]}{[y]}'],
        vars: [V('tau', 'τ', 'Esfuerzo tangencial', 'pres', 'Pa', null, 'Fuerza por unidad de área sobre la placa'), V('mu', 'μ', 'Viscosidad dinámica', 'mu', 'Pa·s', 0.1, 'Del fluido entre las placas'), V('vp', 'v', 'Velocidad de la placa móvil', 'vel', 'm/s', 0.5, 'Velocidad relativa entre las placas'), V('y', 'y', 'Separación entre placas', 'len', 'mm', 0.002, 'Espesor de la película de fluido')],
        rel: (v) => v.tau - (v.mu * v.vp) / v.y,
        sol: { tau: (v) => (v.mu * v.vp) / v.y, mu: (v) => (v.tau * v.y) / v.vp, vp: (v) => (v.tau * v.y) / v.mu, y: (v) => (v.mu * v.vp) / v.tau },
        desp: { tau: '[tau] = [mu]·frac{[vp]}{[y]}', mu: '[mu] = frac{[tau]·[y]}{[vp]}', vp: '[vp] = frac{[tau]·[y]}{[mu]}', y: '[y] = frac{[mu]·[vp]}{[tau]}' },
        extra: (v) => [{ s: 'F', n: 'Fuerza si A = 1 m²', d: 'force', val: v.tau }] },
      { id: 'omega', label: 'v = ω · r (viscosímetro)', eq: ['[vt] = [w]·[r]', '[w] = frac{rpm·2π}{60}'],
        vars: [V('vt', 'v', 'Velocidad tangencial', 'vel', 'm/s', null, 'Velocidad en la pared del cilindro'), V('w', 'ω', 'Velocidad angular', 'angv', 'rpm', 12.5664, 'Revoluciones por minuto del cilindro'), V('r', 'r', 'Radio', 'len', 'cm', 0.05, 'Radio del cilindro giratorio')],
        rel: (v) => v.vt - v.w * v.r, sol: { vt: (v) => v.w * v.r, w: (v) => v.vt / v.r, r: (v) => v.vt / v.w },
        desp: { vt: '[vt] = [w]·[r]', w: '[w] = frac{[vt]}{[r]}', r: '[r] = frac{[vt]}{[w]}' },
        nota: 'Se calcula ω en rad/s (SI); 120 rpm = 12.566 rad/s. Esta v es la que se usa en τ = μ·v/y.' },
    ],
  });

  add({
    id: 'elast', tema: 1, titulo: 'Compresibilidad (módulo de elasticidad volumétrico)', desc: 'Cambio de volumen de un líquido por aumento de presión.', diag: 'compres',
    fund: ['Los líquidos son poco compresibles. El <b>módulo de elasticidad volumétrico (Ev)</b> relaciona el aumento de presión con la reducción relativa de volumen: ΔV = V·Δp / Ev. Se usa, por ejemplo, para estimar la sobrepresión en tuberías cerradas o la contracción de un líquido en un recipiente.'],
    origen: ['Ev = −Δp / (ΔV/V). El signo negativo indica que al aumentar la presión el volumen disminuye; aquí se trabaja con la magnitud de ΔV.'],
    pasos: ['Convierte la presión y el módulo a pascales.', 'Calcula ΔV = V·Δp / Ev.', 'Compara ΔV con V: para el agua es muy pequeño (≈ 0.05 % por cada 1 MPa).'],
    variants: [{ id: 'ev', label: 'ΔV = V · Δp / Ev', eq: ['[dV] = frac{[V]·[dp]}{[Ev]}'],
      vars: [V('dV', 'ΔV', 'Variación de volumen', 'vol', 'L', null, 'Disminución de volumen'), V('V', 'V', 'Volumen inicial', 'vol', 'm³', 1, ''), V('dp', 'Δp', 'Incremento de presión', 'pres', 'bar', 1e7, ''), V('Ev', 'E_{v}', 'Módulo de elasticidad volumétrico', 'pres', 'GPa', 2.2e9, 'Propiedad del líquido', { pre: [['Agua ≈ 2.2 GPa', 2.2e9], ['Aceite mineral ≈ 1.6 GPa', 1.6e9], ['Glicerina ≈ 4.3 GPa', 4.34e9], ['Mercurio ≈ 25 GPa', 2.5e10]] })],
      rel: (v) => v.dV - (v.V * v.dp) / v.Ev,
      sol: { dV: (v) => (v.V * v.dp) / v.Ev, V: (v) => (v.dV * v.Ev) / v.dp, dp: (v) => (v.dV * v.Ev) / v.V, Ev: (v) => (v.V * v.dp) / v.dV },
      desp: { dV: '[dV] = frac{[V]·[dp]}{[Ev]}', V: '[V] = frac{[dV]·[Ev]}{[dp]}', dp: '[dp] = frac{[dV]·[Ev]}{[V]}', Ev: '[Ev] = frac{[V]·[dp]}{[dV]}' },
      extra: (v) => [{ s: 'ΔV/V', n: 'Reducción relativa de volumen', d: 'none', val: v.dV / v.V }] }],
  });

  add({
    id: 'tens', tema: 1, titulo: 'Tensión superficial y capilaridad', desc: 'σ = F/L y ascenso capilar h.', diag: 'capilar',
    fund: ['La <b>tensión superficial (σ)</b> es la fuerza por unidad de longitud que actúa en la superficie de un líquido: σ = F/L. En un tubo delgado el líquido sube (o baja) una altura <b>h</b> hasta que el peso de la columna iguala la componente vertical de la tensión superficial.'],
    origen: ['Fuerza de tensión alrededor del tubo: F = 2πrσ; componente vertical: 2πrσ·cos α. Peso de la columna levantada: π r² h γ. En equilibrio: π r² h γ = 2π r σ cos α, de donde h = 2σ cos α / (γ r).'],
    pasos: ['Convierte r a metros, σ a N/m y γ a N/m³.', 'Elige el ángulo de contacto α (agua-vidrio limpio ≈ 0°).', 'Aplica h = 2σ·cos α / (γ·r).', 'Un h negativo indica depresión capilar (como el mercurio).'],
    variants: [
      { id: 'sig', label: 'σ = F / L', eq: ['[sig] = frac{[F]}{[L]}'],
        vars: [V('sig', 'σ', 'Tensión superficial', 'sig', 'N/m', null, ''), V('F', 'F', 'Fuerza', 'force', 'N', 0.00728, 'Fuerza que actúa sobre la línea de contacto'), V('L', 'L', 'Longitud de contacto', 'len', 'm', 0.1, 'Para un tubo: L = 2πr')],
        rel: (v) => v.sig - v.F / v.L, sol: { sig: (v) => v.F / v.L, F: (v) => v.sig * v.L, L: (v) => v.F / v.sig },
        desp: { sig: '[sig] = frac{[F]}{[L]}', F: '[F] = [sig]·[L]', L: '[L] = frac{[F]}{[sig]}' } },
      { id: 'cap', label: 'h = 2σ cos α / (γ r)', eq: ['[h] = frac{2·[sig]·cos([al])}{[gam]·[r]}'],
        vars: [V('h', 'h', 'Altura capilar', 'len', 'mm', null, 'Ascenso (+) o descenso (−)', { neg: true }), V('sig', 'σ', 'Tensión superficial', 'sig', 'N/m', 0.0728, 'Líquido–aire', { pre: [['Agua 20 °C', 0.0728], ['Mercurio', 0.48], ['Alcohol etílico', 0.0223]] }), V('al', 'α', 'Ángulo de contacto', 'ang', '°', 0, 'Agua–vidrio limpio ≈ 0°. Mercurio–vidrio ≈ 140°', { z: true, neg: true, rng: [0, PI] }), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9790, ''), V('r', 'r', 'Radio del tubo', 'len', 'mm', 0.0005, 'Radio interior del tubo capilar')],
        rel: (v) => v.h - (2 * v.sig * cos(v.al)) / (v.gam * v.r),
        sol: { h: (v) => (2 * v.sig * cos(v.al)) / (v.gam * v.r), sig: (v) => (v.h * v.gam * v.r) / (2 * cos(v.al)), al: (v) => { const c = (v.h * v.gam * v.r) / (2 * v.sig); return Math.abs(c) > 1 ? NaN : Math.acos(c); }, gam: (v) => (2 * v.sig * cos(v.al)) / (v.h * v.r), r: (v) => (2 * v.sig * cos(v.al)) / (v.gam * v.h) },
        desp: { h: '[h] = frac{2·[sig]·cos([al])}{[gam]·[r]}', sig: '[sig] = frac{[h]·[gam]·[r]}{2·cos([al])}', al: '[al] = arccos(frac{[h]·[gam]·[r]}{2·[sig]})', gam: '[gam] = frac{2·[sig]·cos([al])}{[h]·[r]}', r: '[r] = frac{2·[sig]·cos([al])}{[gam]·[h]}' } },
    ],
  });

  /* ============ TEMA 2 · HIDROSTÁTICA ============ */
  add({
    id: 'pres', tema: 2, titulo: 'Presión absoluta, relativa e hidrostática', desc: 'p absoluta = p manométrica + p atmosférica; p = γ·h.', diag: 'presion',
    fund: ['<b>Presión absoluta</b>: presión total en un punto, incluida la atmosférica. <b>Presión relativa o manométrica</b>: la que resulta de restar la atmosférica. En un líquido en reposo la presión aumenta linealmente con la profundidad: p = γ·h.'],
    origen: ['Un prisma de líquido de altura h y base unitaria pesa γ·h; ese peso, repartido en la base, es la presión p = γ·h. La atmosférica se suma para obtener la absoluta.'],
    pasos: ['Decide si el dato es absoluto o manométrico.', 'Convierte presiones a Pa y γ a N/m³.', 'Aplica la relación y despeja.', 'Convierte al final a kPa, kgf/cm², m.c.a., etc. con el selector de unidades.'],
    variants: [
      { id: 'abs', label: 'p abs = p man + p atm', eq: ['[pa] = [pm] + [patm]'],
        vars: [V('pa', 'p_{abs}', 'Presión absoluta', 'pres', 'kPa', null, ''), V('pm', 'p_{man}', 'Presión manométrica', 'pres', 'kPa', 150000, 'Puede ser negativa (vacío)', { neg: true }), V('patm', 'p_{atm}', 'Presión atmosférica local', 'pres', 'kPa', 101325, 'Depende de la altitud', { pre: [['Nivel del mar', 101325], ['1 000 m s.n.m. ≈ 89.9 kPa', 89900], ['2 000 m s.n.m. ≈ 79.5 kPa', 79500], ['2 240 m (CDMX) ≈ 77 kPa', 77000]] })],
        rel: (v) => v.pa - v.pm - v.patm, sol: { pa: (v) => v.pm + v.patm, pm: (v) => v.pa - v.patm, patm: (v) => v.pa - v.pm },
        desp: { pa: '[pa] = [pm] + [patm]', pm: '[pm] = [pa] − [patm]', patm: '[patm] = [pa] − [pm]' } },
      { id: 'gh', label: 'p = γ · h', eq: ['[p] = [gam]·[h]'],
        vars: [V('p', 'p', 'Presión relativa', 'pres', 'kPa', null, 'Presión manométrica a la profundidad h'), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, '', { pre: [['Agua dulce', 9810], ['Agua de mar', 10055], ['Aceite', 8830], ['Mercurio', 133416]] }), V('h', 'h', 'Profundidad', 'len', 'm', 10, 'Medida desde la superficie libre')],
        rel: (v) => v.p - v.gam * v.h, sol: { p: (v) => v.gam * v.h, gam: (v) => v.p / v.h, h: (v) => v.p / v.gam },
        desp: { p: '[p] = [gam]·[h]', gam: '[gam] = frac{[p]}{[h]}', h: '[h] = frac{[p]}{[gam]}' } },
      { id: 'absh', label: 'p abs = p atm + γ · h', eq: ['[pa] = [patm] + [gam]·[h]'],
        vars: [V('pa', 'p_{abs}', 'Presión absoluta en el punto', 'pres', 'kPa', null, ''), V('patm', 'p_{atm}', 'Presión atmosférica', 'pres', 'kPa', 101325, '', { pre: [['Nivel del mar', 101325], ['2 240 m (CDMX) ≈ 77 kPa', 77000]] }), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, ''), V('h', 'h', 'Profundidad', 'len', 'm', 10, '')],
        rel: (v) => v.pa - v.patm - v.gam * v.h, sol: { pa: (v) => v.patm + v.gam * v.h, patm: (v) => v.pa - v.gam * v.h, gam: (v) => (v.pa - v.patm) / v.h, h: (v) => (v.pa - v.patm) / v.gam },
        desp: { pa: '[pa] = [patm] + [gam]·[h]', patm: '[patm] = [pa] − [gam]·[h]', gam: '[gam] = frac{[pa] − [patm]}{[h]}', h: '[h] = frac{[pa] − [patm]}{[gam]}' } },
    ],
  });

  add({
    id: 'planoG', tema: 2, titulo: 'Empuje y centro de presión en superficies planas (caso general)', desc: 'E = γ·hG·A, yR = yG + Ix/(A·yG) y hG = yG·sen θ.', diag: 'plano',
    fund: ['El <b>empuje</b> sobre una superficie plana es el producto de la presión en su centro de gravedad por el área: <b>E = γ·hG·A</b>. El <b>centro de presión</b> queda siempre más abajo que el centro de gravedad: <b>yR = yG + Ix / (A·yG)</b>, donde Ix es el momento de inercia centroidal respecto a un eje horizontal.'],
    origen: ['La presión varía linealmente con la profundidad. Integrando p·dA sobre el área se obtiene γ·sen θ·∫y dA = γ·hG·A. El punto de aplicación sale de igualar el momento de E con el momento de las presiones, lo que da el término Ix/(A·yG) (teorema de ejes paralelos).'],
    pasos: ['Mide hG (vertical) o yG (a lo largo de la placa) desde la superficie libre del agua (SLA).', 'Calcula A e Ix de la figura (puedes usar «Propiedades de figuras planas»).', 'Obtén E = γ·hG·A.', 'Obtén yR = yG + Ix/(A·yG). Si la placa está inclinada, yG y yR se miden a lo largo de la placa.'],
    variants: [
      { id: 'E', label: 'E = γ · hG · A', eq: ['[E] = [gam]·[hG]·[A]'],
        vars: [V('E', 'E', 'Empuje hidrostático', 'force', 'kN', null, 'Fuerza resultante normal a la superficie'), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, ''), V('hG', 'h_{G}', 'Profundidad del centro de gravedad', 'len', 'm', 2, 'Vertical, desde la SLA hasta el centro de gravedad'), V('A', 'A', 'Área de la superficie', 'area', 'm²', 3, '')],
        rel: (v) => v.E - v.gam * v.hG * v.A, sol: { E: (v) => v.gam * v.hG * v.A, gam: (v) => v.E / (v.hG * v.A), hG: (v) => v.E / (v.gam * v.A), A: (v) => v.E / (v.gam * v.hG) },
        desp: { E: '[E] = [gam]·[hG]·[A]', gam: '[gam] = frac{[E]}{[hG]·[A]}', hG: '[hG] = frac{[E]}{[gam]·[A]}', A: '[A] = frac{[E]}{[gam]·[hG]}' } },
      { id: 'yR', label: 'yR = yG + Ix / (A · yG)', eq: ['[yR] = [yG] + frac{[Ix]}{[A]·[yG]}'],
        vars: [V('yR', 'y_{R}', 'Posición del centro de presión', 'len', 'm', null, 'Medida desde la SLA a lo largo de la placa'), V('yG', 'y_{G}', 'Posición del centro de gravedad', 'len', 'm', 2, 'Medida desde la SLA a lo largo de la placa'), V('Ix', 'I_{x}', 'Momento de inercia centroidal', 'inert', 'm⁴', 0.5625, 'Respecto al eje horizontal que pasa por el centro de gravedad'), V('A', 'A', 'Área', 'area', 'm²', 3, '')],
        rel: (v) => v.yR - v.yG - v.Ix / (v.A * v.yG),
        sol: { yR: (v) => v.yG + v.Ix / (v.A * v.yG), Ix: (v) => (v.yR - v.yG) * v.A * v.yG, A: (v) => v.Ix / ((v.yR - v.yG) * v.yG), yG: (v) => { const d = v.yR * v.yR - (4 * v.Ix) / v.A; return d < 0 ? NaN : (v.yR + sq(d)) / 2; } },
        desp: { yR: '[yR] = [yG] + frac{[Ix]}{[A]·[yG]}', Ix: '[Ix] = ([yR] − [yG])·[A]·[yG]', A: '[A] = frac{[Ix]}{([yR] − [yG])·[yG]}', yG: '[yG] = frac{[yR] + sqrt{[yR]^{2} − frac{4·[Ix]}{[A]}}}{2}' },
        nota: 'Para yG la ecuación es de 2.º grado y tiene dos soluciones; se muestra la mayor (la más profunda).',
        extra: (v) => [{ s: 'yR − yG', n: 'Distancia entre centro de presión y de gravedad', d: 'len', val: v.yR - v.yG }] },
      { id: 'hG', label: 'hG = yG · sen θ', eq: ['[hG] = [yG]·sin([th])'],
        vars: [V('hG', 'h_{G}', 'Profundidad vertical del centro de gravedad', 'len', 'm', null, ''), V('yG', 'y_{G}', 'Distancia a lo largo de la placa', 'len', 'm', 2.309, 'Medida sobre la placa inclinada'), V('th', 'θ', 'Ángulo de inclinación', 'ang', '°', PI / 3, 'Respecto a la horizontal', { rng: [1e-6, PI / 2] })],
        rel: (v) => v.hG - v.yG * sin(v.th), sol: { hG: (v) => v.yG * sin(v.th), yG: (v) => v.hG / sin(v.th), th: (v) => { const s = v.hG / v.yG; return s > 1 ? NaN : Math.asin(s); } },
        desp: { hG: '[hG] = [yG]·sin([th])', yG: '[yG] = frac{[hG]}{sin([th])}', th: '[th] = arcsin(frac{[hG]}{[yG]})' } },
    ],
  });

  add({
    id: 'figs', tema: 2, titulo: 'Propiedades de figuras planas (A, yG, Ix)', desc: 'Área, centro de gravedad y momento de inercia de las figuras más usadas.', diag: 'figura',
    fund: ['Para calcular el centro de presión necesitas el <b>área A</b>, la posición del <b>centro de gravedad yG</b> (medida desde el borde superior de la figura) y el <b>momento de inercia centroidal Ix</b>. Elige la figura, captura sus dimensiones y obtén las tres propiedades.'],
    origen: ['Son los valores de la tabla de tu Word. Ix = ∫y² dA respecto al eje horizontal que pasa por el centro de gravedad. Para el semicírculo se usa Ix centroidal = (π/8 − 8/9π)·R⁴ ≈ 0.1098·R⁴; el valor πR⁴/8 de la tabla es respecto al diámetro (se muestra también).'],
    pasos: ['Elige la figura y sus dimensiones.', 'Calcula A con la fórmula geométrica.', 'Obtén yG y Ix con la tabla.', 'Usa A, yG, Ix en «Empuje y centro de presión».'],
    variants: [{
      id: 'figs', label: 'Figuras', direct: true,
      vars: [
        HL.SEL('fig', 'Figura', [['rect', 'Rectángulo'], ['tri', 'Triángulo (vértice arriba)'], ['trap', 'Trapecio (base menor arriba)'], ['circ', 'Círculo'], ['semi', 'Semicírculo'], ['ell', 'Elipse']], 'rect'),
        V('b', 'b', 'Base', 'len', 'm', 2, 'Ancho horizontal', { on: ['fig', ['rect', 'tri']] }),
        V('h', 'h', 'Altura', 'len', 'm', 1.5, 'Altura vertical', { on: ['fig', ['rect', 'tri', 'trap']] }),
        V('B', 'B', 'Base mayor', 'len', 'm', 3, '', { on: ['fig', ['trap']] }),
        V('bm', 'b', 'Base menor (arriba)', 'len', 'm', 1.5, '', { on: ['fig', ['trap']] }),
        V('R', 'R', 'Radio', 'len', 'm', 1, '', { on: ['fig', ['circ', 'semi']] }),
        HL.SEL('ori', 'Posición del semicírculo', [['up', 'Diámetro arriba (yG = 4R/3π)'], ['down', 'Diámetro abajo (yG = 0.5756 R)']], 'up', { on: ['fig', ['semi']] }),
        V('ea', 'a', 'Semieje horizontal', 'len', 'm', 1.2, '', { on: ['fig', ['ell']] }),
        V('eb', 'b', 'Semieje vertical', 'len', 'm', 0.8, '', { on: ['fig', ['ell']] }),
      ],
      outs: (v) => {
        let A, yG, Ix, L = [];
        const P = 'Ix';
        switch (v.fig) {
          case 'rect': A = v.b * v.h; yG = v.h / 2; Ix = (v.b * v.h ** 3) / 12; L = ['A = b·h', 'yG = h/2', 'Ix = frac{b·h^{3}}{12}']; break;
          case 'tri': A = (v.b * v.h) / 2; yG = (2 * v.h) / 3; Ix = (v.b * v.h ** 3) / 36; L = ['A = frac{b·h}{2}', 'yG = frac{2}{3}·h', 'Ix = frac{b·h^{3}}{36}']; break;
          case 'trap': A = ((v.B + v.bm) * v.h) / 2; yG = (v.h / 3) * ((2 * v.B + v.bm) / (v.B + v.bm)); Ix = ((v.h ** 3) / 36) * ((v.B ** 2 + 4 * v.B * v.bm + v.bm ** 2) / (v.B + v.bm)); L = ['A = frac{(B + b)·h}{2}', 'yG = frac{h}{3}·frac{(2B + b)}{(B + b)}', 'Ix = frac{h^{3}}{36}·frac{(B^{2} + 4Bb + b^{2})}{(B + b)}']; break;
          case 'circ': A = PI * v.R ** 2; yG = v.R; Ix = (PI * v.R ** 4) / 4; L = ['A = π·R^{2}', 'yG = R', 'Ix = frac{π·R^{4}}{4}']; break;
          case 'semi': A = (PI * v.R ** 2) / 2; yG = v.ori === 'up' ? (4 * v.R) / (3 * PI) : v.R - (4 * v.R) / (3 * PI); Ix = (PI / 8 - 8 / (9 * PI)) * v.R ** 4; L = ['A = frac{π·R^{2}}{2}', v.ori === 'up' ? 'yG = frac{4R}{3π} = 0.4244·R' : 'yG = R − frac{4R}{3π} = 0.5756·R', 'Ix = (frac{π}{8} − frac{8}{9π})·R^{4} ≈ 0.1098·R^{4}']; break;
          case 'ell': A = PI * v.ea * v.eb; yG = v.eb; Ix = (PI * v.ea * v.eb ** 3) / 4; L = ['A = π·a·b', 'yG = b', 'Ix = frac{π·a·b^{3}}{4}']; break;
        }
        const o = [{ s: 'A', n: 'Área', d: 'area', val: A }, { s: 'y_{G}', n: 'Centro de gravedad (desde el borde superior)', d: 'len', val: yG }, { s: 'I_{x}', n: 'Momento de inercia centroidal', d: 'inert', val: Ix }];
        if (v.fig === 'semi') o.push({ s: 'I_{base}', n: 'Inercia respecto al diámetro (πR⁴/8, de la tabla)', d: 'inert', val: (PI * v.R ** 4) / 8 });
        o.lines = L;
        return o;
      },
    }],
  });

  add({
    id: 'rects', tema: 2, titulo: 'Empuje sobre superficies rectangulares (casos del Word)', desc: 'Vertical, inclinada, con presión por ambos lados y sumergida.', diag: 'rectv',
    fund: ['Para compuertas y paredes rectangulares el empuje y el centro de presión tienen fórmulas directas. Elige el caso: placa que arranca en la SLA (vertical o inclinada), placa con agua a ambos lados, o placa totalmente sumergida (vertical o inclinada).'],
    origen: ['Todas salen de E = γ·hG·A y yR = yG + Ix/(A·yG) con A = b·L e Ix = b·L³/12 (L = longitud de la placa). Para placa inclinada θ: hG = yG·sen θ y L = h/sen θ. Con agua a ambos lados se restan los empujes de cada lado.'],
    pasos: ['Dibuja la placa y ubica la SLA.', 'Mide las profundidades verticales (h, h1, h2, a1) desde la SLA.', 'Escoge el caso y captura los datos en SI.', 'Lee E y la posición del centro de presión (se indica si se mide en vertical o a lo largo de la placa).'],
    variants: [
      { id: 'v', label: 'Vertical desde la SLA', diag: 'rectv', eq: ['[E] = [gam]·[b]·frac{[h]^{2}}{2}', 'y_{R} = frac{2·[h]}{3}'],
        vars: [V('E', 'E', 'Empuje', 'force', 'kN', null, ''), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, ''), V('b', 'b', 'Ancho de la placa', 'len', 'm', 2, 'Perpendicular al dibujo'), V('h', 'h', 'Altura (= profundidad)', 'len', 'm', 3, 'La placa arranca en la SLA')],
        rel: (v) => v.E - (v.gam * v.b * v.h * v.h) / 2,
        sol: { E: (v) => (v.gam * v.b * v.h * v.h) / 2, gam: (v) => (2 * v.E) / (v.b * v.h * v.h), b: (v) => (2 * v.E) / (v.gam * v.h * v.h), h: (v) => sq((2 * v.E) / (v.gam * v.b)) },
        desp: { E: '[E] = [gam]·[b]·frac{[h]^{2}}{2}', gam: '[gam] = frac{2·[E]}{[b]·[h]^{2}}', b: '[b] = frac{2·[E]}{[gam]·[h]^{2}}', h: '[h] = sqrt{frac{2·[E]}{[gam]·[b]}}' },
        extra: (v) => [{ s: 'y_{R}', n: 'Centro de presión (profundidad desde la SLA)', d: 'len', val: (2 * v.h) / 3 }, { s: 'h_{G}', n: 'Profundidad del centro de gravedad', d: 'len', val: v.h / 2 }] },
      { id: 'i', label: 'Inclinada desde la SLA', diag: 'rectInc', eq: ['[E] = [gam]·[b]·frac{[h]^{2}}{2·sin([th])}', 'y_{R} = frac{2·[h]}{3·sin([th])}'],
        vars: [V('E', 'E', 'Empuje', 'force', 'kN', null, ''), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, ''), V('b', 'b', 'Ancho de la placa', 'len', 'm', 2, ''), V('h', 'h', 'Profundidad vertical del borde inferior', 'len', 'm', 3, 'Vertical, desde la SLA'), V('th', 'θ', 'Ángulo con la horizontal', 'ang', '°', PI / 3, '', { rng: [1e-6, PI / 2] })],
        rel: (v) => v.E - (v.gam * v.b * v.h * v.h) / (2 * sin(v.th)),
        sol: { E: (v) => (v.gam * v.b * v.h * v.h) / (2 * sin(v.th)), gam: (v) => (2 * v.E * sin(v.th)) / (v.b * v.h * v.h), b: (v) => (2 * v.E * sin(v.th)) / (v.gam * v.h * v.h), h: (v) => sq((2 * v.E * sin(v.th)) / (v.gam * v.b)), th: (v) => { const s = (v.gam * v.b * v.h * v.h) / (2 * v.E); return s > 1 ? NaN : Math.asin(s); } },
        desp: { E: '[E] = [gam]·[b]·frac{[h]^{2}}{2·sin([th])}', gam: '[gam] = frac{2·[E]·sin([th])}{[b]·[h]^{2}}', b: '[b] = frac{2·[E]·sin([th])}{[gam]·[h]^{2}}', h: '[h] = sqrt{frac{2·[E]·sin([th])}{[gam]·[b]}}', th: '[th] = arcsin(frac{[gam]·[b]·[h]^{2}}{2·[E]})' },
        extra: (v) => [{ s: 'L', n: 'Longitud de la placa', d: 'len', val: v.h / sin(v.th) }, { s: 'y_{R}', n: 'Centro de presión medido a lo largo de la placa desde la SLA', d: 'len', val: (2 * v.h) / (3 * sin(v.th)) }, { s: 'h_{R}', n: 'Profundidad vertical del centro de presión', d: 'len', val: (2 * v.h) / 3 }] },
      { id: 'dos', label: 'Agua a ambos lados (h₁ > h₂)', diag: 'rect2', eq: ['[E] = [gam]·[b]·frac{[h1]^{2} − [h2]^{2}}{2·sin([th])}'],
        vars: [V('E', 'E', 'Empuje neto', 'force', 'kN', null, ''), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, ''), V('b', 'b', 'Ancho de la placa', 'len', 'm', 2, ''), V('h1', 'h_{1}', 'Profundidad del agua del lado mayor', 'len', 'm', 3, 'Medida desde la base de la placa'), V('h2', 'h_{2}', 'Profundidad del agua del lado menor', 'len', 'm', 1, 'h₂ < h₁'), V('th', 'θ', 'Ángulo con la horizontal', 'ang', '°', PI / 2, '90° = placa vertical', { rng: [1e-6, PI / 2] })],
        rel: (v) => v.E - (v.gam * v.b * (v.h1 ** 2 - v.h2 ** 2)) / (2 * sin(v.th)),
        sol: { E: (v) => (v.gam * v.b * (v.h1 ** 2 - v.h2 ** 2)) / (2 * sin(v.th)), gam: (v) => (2 * v.E * sin(v.th)) / (v.b * (v.h1 ** 2 - v.h2 ** 2)), b: (v) => (2 * v.E * sin(v.th)) / (v.gam * (v.h1 ** 2 - v.h2 ** 2)), h1: (v) => sq(v.h2 ** 2 + (2 * v.E * sin(v.th)) / (v.gam * v.b)), h2: (v) => sq(v.h1 ** 2 - (2 * v.E * sin(v.th)) / (v.gam * v.b)), th: (v) => { const s = (v.gam * v.b * (v.h1 ** 2 - v.h2 ** 2)) / (2 * v.E); return s > 1 ? NaN : Math.asin(s); } },
        desp: { E: '[E] = [gam]·[b]·frac{[h1]^{2} − [h2]^{2}}{2·sin([th])}', gam: '[gam] = frac{2·[E]·sin([th])}{[b]·([h1]^{2} − [h2]^{2})}', b: '[b] = frac{2·[E]·sin([th])}{[gam]·([h1]^{2} − [h2]^{2})}', h1: '[h1] = sqrt{[h2]^{2} + frac{2·[E]·sin([th])}{[gam]·[b]}}', h2: '[h2] = sqrt{[h1]^{2} − frac{2·[E]·sin([th])}{[gam]·[b]}}', th: '[th] = arcsin(frac{[gam]·[b]·([h1]^{2} − [h2]^{2})}{2·[E]})' },
        extra: (v) => {
          const M = ((v.h1 - v.h2) * v.h2 ** 2) / 2 + (v.h1 * (v.h1 ** 2 - v.h2 ** 2)) / 2 - (v.h1 ** 3 - v.h2 ** 3) / 3;
          const zb = M / ((v.h1 ** 2 - v.h2 ** 2) / 2);
          return [{ s: 'z_{R}', n: 'Altura vertical del empuje neto sobre la base de la placa', d: 'len', val: zb }, { s: 'y_{R}', n: 'Distancia del empuje a la SLA del lado mayor, a lo largo de la placa', d: 'len', val: (v.h1 - zb) / sin(v.th) }];
        },
        nota: 'La posición del empuje se obtiene integrando la presión neta (uniforme hasta h₂ y triangular de h₂ a h₁). La expresión escrita en el Word para y_R no coincide con el caso h₂ = 0 (debe dar 2h/3), por eso aquí se usa la derivada directamente.' },
      { id: 'sv', label: 'Vertical sumergida', diag: 'rectSum', eq: ['[E] = [gam]·[a2]·[b]·([a1] + frac{[a2]}{2})', 'y_{R} = ([a1] + frac{[a2]}{2}) + frac{[a2]^{2}}{12·([a1] + frac{[a2]}{2})}'],
        vars: [V('E', 'E', 'Empuje', 'force', 'kN', null, ''), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, ''), V('b', 'b', 'Ancho de la placa', 'len', 'm', 2, ''), V('a1', 'a_{1}', 'Profundidad del borde superior', 'len', 'm', 1, 'Desde la SLA hasta el borde superior de la placa', { z: true }), V('a2', 'a_{2}', 'Altura de la placa', 'len', 'm', 2, '')],
        rel: (v) => v.E - v.gam * v.a2 * v.b * (v.a1 + v.a2 / 2),
        sol: { E: (v) => v.gam * v.a2 * v.b * (v.a1 + v.a2 / 2), gam: (v) => v.E / (v.a2 * v.b * (v.a1 + v.a2 / 2)), b: (v) => v.E / (v.gam * v.a2 * (v.a1 + v.a2 / 2)), a2: (v) => -v.a1 + sq(v.a1 ** 2 + (2 * v.E) / (v.gam * v.b)), a1: (v) => v.E / (v.gam * v.b * v.a2) - v.a2 / 2 },
        desp: { E: '[E] = [gam]·[a2]·[b]·([a1] + frac{[a2]}{2})', gam: '[gam] = frac{[E]}{[a2]·[b]·([a1] + frac{[a2]}{2})}', b: '[b] = frac{[E]}{[gam]·[a2]·([a1] + frac{[a2]}{2})}', a2: '[a2] = −[a1] + sqrt{[a1]^{2} + frac{2·[E]}{[gam]·[b]}}', a1: '[a1] = frac{[E]}{[gam]·[b]·[a2]} − frac{[a2]}{2}' },
        extra: (v) => { const hg = v.a1 + v.a2 / 2; return [{ s: 'h_{G}', n: 'Profundidad del centro de gravedad', d: 'len', val: hg }, { s: 'y_{R}', n: 'Profundidad del centro de presión', d: 'len', val: hg + v.a2 ** 2 / (12 * hg) }]; } },
      { id: 'si', label: 'Inclinada sumergida', diag: 'rectSumInc', eq: ['[E] = [gam]·[b]·frac{[h]^{2} − [a1]^{2}}{2·sin([th])}', 'y_{G} = frac{[h] + [a1]}{2·sin([th])}'],
        vars: [V('E', 'E', 'Empuje', 'force', 'kN', null, ''), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, ''), V('b', 'b', 'Ancho de la placa', 'len', 'm', 2, ''), V('a1', 'a_{1}', 'Profundidad vertical del borde superior', 'len', 'm', 1, '', { z: true }), V('h', 'h', 'Profundidad vertical del borde inferior', 'len', 'm', 3, 'h > a₁'), V('th', 'θ', 'Ángulo con la horizontal', 'ang', '°', PI / 3, '', { rng: [1e-6, PI / 2] })],
        rel: (v) => v.E - (v.gam * v.b * (v.h ** 2 - v.a1 ** 2)) / (2 * sin(v.th)),
        sol: { E: (v) => (v.gam * v.b * (v.h ** 2 - v.a1 ** 2)) / (2 * sin(v.th)), gam: (v) => (2 * v.E * sin(v.th)) / (v.b * (v.h ** 2 - v.a1 ** 2)), b: (v) => (2 * v.E * sin(v.th)) / (v.gam * (v.h ** 2 - v.a1 ** 2)), h: (v) => sq(v.a1 ** 2 + (2 * v.E * sin(v.th)) / (v.gam * v.b)), a1: (v) => sq(v.h ** 2 - (2 * v.E * sin(v.th)) / (v.gam * v.b)), th: (v) => { const s = (v.gam * v.b * (v.h ** 2 - v.a1 ** 2)) / (2 * v.E); return s > 1 ? NaN : Math.asin(s); } },
        desp: { E: '[E] = [gam]·[b]·frac{[h]^{2} − [a1]^{2}}{2·sin([th])}', gam: '[gam] = frac{2·[E]·sin([th])}{[b]·([h]^{2} − [a1]^{2})}', b: '[b] = frac{2·[E]·sin([th])}{[gam]·([h]^{2} − [a1]^{2})}', h: '[h] = sqrt{[a1]^{2} + frac{2·[E]·sin([th])}{[gam]·[b]}}', a1: '[a1] = sqrt{[h]^{2} − frac{2·[E]·sin([th])}{[gam]·[b]}}', th: '[th] = arcsin(frac{[gam]·[b]·([h]^{2} − [a1]^{2})}{2·[E]})' },
        extra: (v) => { const a2 = (v.h - v.a1) / sin(v.th), hG = (v.h + v.a1) / 2, yG = hG / sin(v.th), A = v.b * a2, Ix = (v.b * a2 ** 3) / 12, yR = yG + Ix / (A * yG); return [{ s: 'a_{2}', n: 'Longitud de la placa', d: 'len', val: a2 }, { s: 'h_{G}', n: 'Profundidad del centro de gravedad', d: 'len', val: hG }, { s: 'y_{R}', n: 'Centro de presión a lo largo de la placa desde la SLA', d: 'len', val: yR }, { s: 'h_{R}', n: 'Profundidad vertical del centro de presión', d: 'len', val: yR * sin(v.th) }]; } },
    ],
  });

  add({
    id: 'curva', tema: 2, titulo: 'Superficies curvas (componentes del empuje)', desc: 'Componente horizontal, vertical y empuje total sobre una compuerta curva.', diag: 'curva',
    fund: ['Cuando la superficie es curva se proyecta sobre planos coordenados. La <b>componente horizontal</b> es el empuje sobre la proyección vertical (un rectángulo de altura D con su borde superior a profundidad z₀). La <b>componente vertical</b> es el peso del líquido encerrado entre la superficie y la SLA. El <b>empuje total</b> es la resultante de ambas.'],
    origen: ['Eh = γ·b·D·(z₀ + D/2) es γ·hG·A de la proyección vertical. Ev = γ·b·(π/8)·D² es el peso de la columna virtual de líquido (media circunferencia de diámetro D, ancho b). ET = √(Eh² + Ev²).'],
    pasos: ['Identifica la proyección vertical de la superficie (altura D, profundidad z₀ al borde superior).', 'Calcula Eh y su punto de aplicación hG.', 'Calcula Ev como peso de la columna de líquido.', 'Combina: ET = √(Eh² + Ev²); el ángulo respecto a la horizontal es arctan(Ev/Eh).'],
    variants: [
      { id: 'Eh', label: 'Componente horizontal Eh', eq: ['[Eh] = [gam]·[b]·[D]·([z0] + frac{[D]}{2})'],
        vars: [V('Eh', 'E_{h}', 'Componente horizontal', 'force', 'kN', null, ''), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, ''), V('b', 'b', 'Ancho (perpendicular al dibujo)', 'len', 'm', 2, ''), V('D', 'D', 'Altura de la proyección vertical', 'len', 'm', 1.5, 'Diámetro de la compuerta semicircular'), V('z0', 'z_{0}', 'Profundidad del borde superior', 'len', 'm', 0.5, 'Desde la SLA al punto más alto de la superficie', { z: true })],
        rel: (v) => v.Eh - v.gam * v.b * v.D * (v.z0 + v.D / 2),
        sol: { Eh: (v) => v.gam * v.b * v.D * (v.z0 + v.D / 2), gam: (v) => v.Eh / (v.b * v.D * (v.z0 + v.D / 2)), b: (v) => v.Eh / (v.gam * v.D * (v.z0 + v.D / 2)), D: (v) => -v.z0 + sq(v.z0 ** 2 + (2 * v.Eh) / (v.gam * v.b)), z0: (v) => v.Eh / (v.gam * v.b * v.D) - v.D / 2 },
        desp: { Eh: '[Eh] = [gam]·[b]·[D]·([z0] + frac{[D]}{2})', gam: '[gam] = frac{[Eh]}{[b]·[D]·([z0] + frac{[D]}{2})}', b: '[b] = frac{[Eh]}{[gam]·[D]·([z0] + frac{[D]}{2})}', D: '[D] = −[z0] + sqrt{[z0]^{2} + frac{2·[Eh]}{[gam]·[b]}}', z0: '[z0] = frac{[Eh]}{[gam]·[b]·[D]} − frac{[D]}{2}' } },
      { id: 'hG', label: 'Profundidad de aplicación de Eh', eq: ['[hG] = frac{[D]}{3}·frac{(3·[z0] + 2·[D])}{(3·[z0] + [D])} + [z0]'],
        vars: [V('hG', 'h_{G}', 'Profundidad del punto de aplicación', 'len', 'm', null, 'Desde la SLA, es el centroide del trapecio de presiones'), V('D', 'D', 'Altura de la proyección vertical', 'len', 'm', 1.5, ''), V('z0', 'z_{0}', 'Profundidad del borde superior', 'len', 'm', 0.5, '', { z: true })],
        rel: (v) => v.hG - ((v.D / 3) * (3 * v.z0 + 2 * v.D)) / (3 * v.z0 + v.D) - v.z0,
        sol: { hG: (v) => ((v.D / 3) * (3 * v.z0 + 2 * v.D)) / (3 * v.z0 + v.D) + v.z0, z0: (v) => { const D = v.D, h = v.hG; const B = 9 * h - 6 * D; const C = 3 * h * D - 2 * D * D; const d = B * B + 36 * C; return d < 0 ? NaN : (B + sq(d)) / 18; } },
        desp: { hG: '[hG] = frac{[D]}{3}·frac{(3·[z0] + 2·[D])}{(3·[z0] + [D])} + [z0]', z0: '[z0] = frac{(9·[hG] − 6·[D]) + sqrt{(9·[hG] − 6·[D])^{2} + 36·(3·[hG]·[D] − 2·[D]^{2})}}{18}' },
        nota: 'Con z₀ = 0 (borde en la SLA), hG = 2D/3. Para despejar D se usa método numérico.' },
      { id: 'Ev', label: 'Componente vertical Ev', eq: ['[Ev] = [gam]·[b]·frac{π}{8}·[D]^{2}'],
        vars: [V('Ev', 'E_{v}', 'Componente vertical', 'force', 'kN', null, 'Peso del líquido sobre la superficie'), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, ''), V('b', 'b', 'Ancho', 'len', 'm', 2, ''), V('D', 'D', 'Diámetro de la superficie semicircular', 'len', 'm', 1.5, '')],
        rel: (v) => v.Ev - (v.gam * v.b * PI * v.D ** 2) / 8,
        sol: { Ev: (v) => (v.gam * v.b * PI * v.D ** 2) / 8, gam: (v) => (8 * v.Ev) / (PI * v.b * v.D ** 2), b: (v) => (8 * v.Ev) / (PI * v.gam * v.D ** 2), D: (v) => sq((8 * v.Ev) / (PI * v.gam * v.b)) },
        desp: { Ev: '[Ev] = [gam]·[b]·frac{π}{8}·[D]^{2}', gam: '[gam] = frac{8·[Ev]}{π·[b]·[D]^{2}}', b: '[b] = frac{8·[Ev]}{π·[gam]·[D]^{2}}', D: '[D] = sqrt{frac{8·[Ev]}{π·[gam]·[b]}}' } },
      { id: 'ET', label: 'Empuje total ET', eq: ['[ET] = sqrt{[Eh]^{2} + [Ev]^{2}}'],
        vars: [V('ET', 'E_{T}', 'Empuje total', 'force', 'kN', null, ''), V('Eh', 'E_{h}', 'Componente horizontal', 'force', 'kN', 36787.5, ''), V('Ev', 'E_{v}', 'Componente vertical', 'force', 'kN', 17349, '')],
        rel: (v) => v.ET - Math.hypot(v.Eh, v.Ev),
        sol: { ET: (v) => Math.hypot(v.Eh, v.Ev), Eh: (v) => (v.ET > v.Ev ? sq(v.ET ** 2 - v.Ev ** 2) : NaN), Ev: (v) => (v.ET > v.Eh ? sq(v.ET ** 2 - v.Eh ** 2) : NaN) },
        desp: { ET: '[ET] = sqrt{[Eh]^{2} + [Ev]^{2}}', Eh: '[Eh] = sqrt{[ET]^{2} − [Ev]^{2}}', Ev: '[Ev] = sqrt{[ET]^{2} − [Eh]^{2}}' },
        extra: (v) => [{ s: 'φ', n: 'Ángulo del empuje respecto a la horizontal', d: 'ang', val: Math.atan2(v.Ev, v.Eh) }] },
    ],
  });

  add({
    id: 'seg', tema: 2, titulo: 'Segmento circular', desc: 'Área y centro de gravedad de un segmento circular (θ = mitad del ángulo central).', diag: 'segmento',
    fund: ['Para una superficie circular parcialmente llena (tubo, alcantarilla) se usa el <b>segmento circular</b>. Con θ igual a la <b>mitad del ángulo central</b> y R el radio: <b>A = (R²/2)(2θ − sen 2θ)</b> y la distancia del centro del círculo al centro de gravedad del segmento es <b>yG = 4R·sen³θ / [3(2θ − sen 2θ)]</b>.'],
    origen: ['El área del segmento es el área del sector (R²·θ) menos el triángulo (R²·sen θ·cos θ). yG sale del cociente entre el momento estático del segmento y su área.'],
    pasos: ['Define R y el ángulo θ (mitad del ángulo central) en radianes o grados.', 'Calcula 2θ − sen 2θ.', 'Obtén A y yG.', 'Ejemplo del Word: θ = 45°, R = 5 → A = 7.135, yG = 4.129.'],
    variants: [
      { id: 'A', label: 'Área A', eq: ['[A] = frac{[R]^{2}}{2}·(2·[th] − sin(2·[th]))'],
        vars: [V('A', 'A', 'Área del segmento', 'area', 'm²', null, ''), V('R', 'R', 'Radio', 'len', 'm', 5, ''), V('th', 'θ', 'Mitad del ángulo central', 'ang', '°', PI / 4, 'Ángulo entre el eje vertical y el radio hasta el borde de la superficie libre', { rng: [1e-6, PI] })],
        rel: (v) => v.A - ((v.R ** 2) / 2) * (2 * v.th - sin(2 * v.th)),
        sol: { A: (v) => ((v.R ** 2) / 2) * (2 * v.th - sin(2 * v.th)), R: (v) => sq((2 * v.A) / (2 * v.th - sin(2 * v.th))) },
        desp: { A: '[A] = frac{[R]^{2}}{2}·(2·[th] − sin(2·[th]))', R: '[R] = sqrt{frac{2·[A]}{2·[th] − sin(2·[th])}}' },
        nota: 'El ángulo θ se despeja por método numérico (bisección).' },
      { id: 'yG', label: 'Centro de gravedad yG', eq: ['[yG] = frac{4·[R]·sin([th])^{3}}{3·(2·[th] − sin(2·[th]))}'],
        vars: [V('yG', 'y_{G}', 'Distancia del centro del círculo al centro de gravedad', 'len', 'm', null, ''), V('R', 'R', 'Radio', 'len', 'm', 5, ''), V('th', 'θ', 'Mitad del ángulo central', 'ang', '°', PI / 4, '', { rng: [1e-6, PI] })],
        rel: (v) => v.yG - (4 * v.R * sin(v.th) ** 3) / (3 * (2 * v.th - sin(2 * v.th))),
        sol: { yG: (v) => (4 * v.R * sin(v.th) ** 3) / (3 * (2 * v.th - sin(2 * v.th))), R: (v) => (v.yG * 3 * (2 * v.th - sin(2 * v.th))) / (4 * sin(v.th) ** 3) },
        desp: { yG: '[yG] = frac{4·[R]·sin([th])^{3}}{3·(2·[th] − sin(2·[th]))}', R: '[R] = frac{3·[yG]·(2·[th] − sin(2·[th]))}{4·sin([th])^{3}}' } },
    ],
  });

  /* ============ TEMA 3 · HIDRODINÁMICA ============ */
  const reg = (v) => [{ s: 'Régimen', n: 'Tipo de flujo', txt: HL.regimen(v.Re) }];
  const presNu = [['Agua 10 °C', 1.307e-6], ['Agua 20 °C', 1.004e-6], ['Agua 30 °C', 0.801e-6], ['Aceite SAE 30 (aprox.)', 3.0e-4]];
  add({
    id: 'reyn', tema: 3, titulo: 'Número de Reynolds', desc: 'Re con ν, con μ y ρ, o a partir del gasto; clasifica el régimen.', diag: 'reynolds',
    fund: ['El <b>número de Reynolds</b> compara las fuerzas de inercia con las viscosas: Re = v·D/ν. Si <b>Re &lt; 2 300</b> el flujo en tubería es laminar; entre 2 300 y 4 000 hay transición; si <b>Re &gt; 4 000</b> es turbulento. Define qué fórmula de fricción se debe usar.'],
    origen: ['Re = ρ·v·D/μ es el cociente entre fuerza inercial (ρv²) y fuerza viscosa (μv/D). Como ν = μ/ρ se llega a v·D/ν. Con v = Q/A = 4Q/(πD²) resulta Re = 4Q/(π·D·ν).'],
    pasos: ['Obtén ν (tablas o ν(T)) o μ y ρ.', 'Convierte v, D y ν al SI.', 'Calcula Re con la forma que corresponda a tus datos.', 'Clasifica el régimen y elige f (Poiseuille si laminar, Colebrook/Swamee-Jain si turbulento).'],
    variants: [
      { id: 'nu', label: 'Re = v · D / ν', eq: ['[Re] = frac{[vv]·[D]}{[nu]}'],
        vars: [V('Re', 'R_{e}', 'Número de Reynolds', 'none', '—', null, ''), V('vv', 'v', 'Velocidad media', 'vel', 'm/s', 1.5, ''), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, ''), V('nu', 'ν', 'Viscosidad cinemática', 'nu', 'm²/s', 1.004e-6, '', { pre: presNu })],
        rel: (v) => v.Re - (v.vv * v.D) / v.nu, sol: { Re: (v) => (v.vv * v.D) / v.nu, vv: (v) => (v.Re * v.nu) / v.D, D: (v) => (v.Re * v.nu) / v.vv, nu: (v) => (v.vv * v.D) / v.Re },
        desp: { Re: '[Re] = frac{[vv]·[D]}{[nu]}', vv: '[vv] = frac{[Re]·[nu]}{[D]}', D: '[D] = frac{[Re]·[nu]}{[vv]}', nu: '[nu] = frac{[vv]·[D]}{[Re]}' }, extra: reg },
      { id: 'mu', label: 'Re = v · D · ρ / μ', eq: ['[Re] = frac{[vv]·[D]·[rho]}{[mu]}'],
        vars: [V('Re', 'R_{e}', 'Número de Reynolds', 'none', '—', null, ''), V('vv', 'v', 'Velocidad media', 'vel', 'm/s', 1.5, ''), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, ''), V('rho', 'ρ', 'Densidad', 'dens', 'kg/m³', 998.2, ''), V('mu', 'μ', 'Viscosidad dinámica', 'mu', 'Pa·s', 0.001002, '')],
        rel: (v) => v.Re - (v.vv * v.D * v.rho) / v.mu, sol: { Re: (v) => (v.vv * v.D * v.rho) / v.mu, vv: (v) => (v.Re * v.mu) / (v.D * v.rho), D: (v) => (v.Re * v.mu) / (v.vv * v.rho), rho: (v) => (v.Re * v.mu) / (v.vv * v.D), mu: (v) => (v.vv * v.D * v.rho) / v.Re },
        desp: { Re: '[Re] = frac{[vv]·[D]·[rho]}{[mu]}', vv: '[vv] = frac{[Re]·[mu]}{[D]·[rho]}', D: '[D] = frac{[Re]·[mu]}{[vv]·[rho]}', rho: '[rho] = frac{[Re]·[mu]}{[vv]·[D]}', mu: '[mu] = frac{[vv]·[D]·[rho]}{[Re]}' }, extra: reg },
      { id: 'Q', label: 'Re = 4 Q / (π · D · ν)', eq: ['[Re] = frac{4·[Q]}{π·[D]·[nu]}'],
        vars: [V('Re', 'R_{e}', 'Número de Reynolds', 'none', '—', null, ''), V('Q', 'Q', 'Gasto', 'flow', 'L/s', 0.01178, ''), V('D', 'D', 'Diámetro interior', 'len', 'mm', 0.1, ''), V('nu', 'ν', 'Viscosidad cinemática', 'nu', 'm²/s', 1.004e-6, '', { pre: presNu })],
        rel: (v) => v.Re - (4 * v.Q) / (PI * v.D * v.nu), sol: { Re: (v) => (4 * v.Q) / (PI * v.D * v.nu), Q: (v) => (v.Re * PI * v.D * v.nu) / 4, D: (v) => (4 * v.Q) / (PI * v.Re * v.nu), nu: (v) => (4 * v.Q) / (PI * v.D * v.Re) },
        desp: { Re: '[Re] = frac{4·[Q]}{π·[D]·[nu]}', Q: '[Q] = frac{[Re]·π·[D]·[nu]}{4}', D: '[D] = frac{4·[Q]}{π·[Re]·[nu]}', nu: '[nu] = frac{4·[Q]}{π·[D]·[Re]}' }, extra: reg },
    ],
  });

  add({
    id: 'gasto', tema: 3, titulo: 'Gasto (caudal) y ecuación de continuidad', desc: 'Q = A·v, Q = V/t, A₁v₁ = A₂v₂ y relación de diámetros.', diag: 'continuidad',
    fund: ['El <b>gasto o caudal</b> es el volumen que atraviesa una sección en la unidad de tiempo: <b>Q = A·v</b> (también Q = V/t). La <b>ecuación de continuidad</b> dice que en un conducto sin pérdidas ni aportaciones el gasto es el mismo en todas las secciones: <b>A₁·v₁ = A₂·v₂</b>.'],
    origen: ['El volumen que pasa por dA en dt es vn·dt·dA; integrando sobre la sección y usando la velocidad media v se obtiene Q = A·v. La continuidad viene de la conservación de la masa para un líquido incompresible.'],
    pasos: ['Define la sección y su área (A = πD²/4 si es circular).', 'Convierte todo a SI.', 'Aplica Q = A·v o A₁v₁ = A₂v₂.', 'Revisa: un diámetro menor implica velocidad mayor.'],
    variants: [
      { id: 'Av', label: 'Q = A · v', eq: ['[Q] = [A]·[vv]'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('A', 'A', 'Área de la sección', 'area', 'm²', 0.0314, 'Área normal al flujo'), V('vv', 'v', 'Velocidad media', 'vel', 'm/s', 2, '')],
        rel: (v) => v.Q - v.A * v.vv, sol: { Q: (v) => v.A * v.vv, A: (v) => v.Q / v.vv, vv: (v) => v.Q / v.A },
        desp: { Q: '[Q] = [A]·[vv]', A: '[A] = frac{[Q]}{[vv]}', vv: '[vv] = frac{[Q]}{[A]}' } },
      { id: 'D', label: 'Q = (π D² / 4) · v', eq: ['[Q] = frac{π·[D]^{2}}{4}·[vv]'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('D', 'D', 'Diámetro de la tubería', 'len', 'mm', 0.2, ''), V('vv', 'v', 'Velocidad media', 'vel', 'm/s', 2, '')],
        rel: (v) => v.Q - (PI * v.D ** 2 * v.vv) / 4, sol: { Q: (v) => (PI * v.D ** 2 * v.vv) / 4, D: (v) => sq((4 * v.Q) / (PI * v.vv)), vv: (v) => (4 * v.Q) / (PI * v.D ** 2) },
        desp: { Q: '[Q] = frac{π·[D]^{2}}{4}·[vv]', D: '[D] = sqrt{frac{4·[Q]}{π·[vv]}}', vv: '[vv] = frac{4·[Q]}{π·[D]^{2}}' } },
      { id: 'Vt', label: 'Q = V / t (aforo volumétrico)', eq: ['[Q] = frac{[Vol]}{[t]}'],
        vars: [V('Q', 'Q', 'Gasto', 'flow', 'L/s', null, ''), V('Vol', 'V', 'Volumen recolectado', 'vol', 'L', 0.2, ''), V('t', 't', 'Tiempo de llenado', 'time', 's', 40, '')],
        rel: (v) => v.Q - v.Vol / v.t, sol: { Q: (v) => v.Vol / v.t, Vol: (v) => v.Q * v.t, t: (v) => v.Vol / v.Q },
        desp: { Q: '[Q] = frac{[Vol]}{[t]}', Vol: '[Vol] = [Q]·[t]', t: '[t] = frac{[Vol]}{[Q]}' } },
      { id: 'cont', label: 'A₁ · v₁ = A₂ · v₂', eq: ['[A1]·[v1] = [A2]·[v2]'],
        vars: [V('v2', 'v_{2}', 'Velocidad en la sección 2', 'vel', 'm/s', null, ''), V('A1', 'A_{1}', 'Área de la sección 1', 'area', 'm²', 0.0314, ''), V('v1', 'v_{1}', 'Velocidad en la sección 1', 'vel', 'm/s', 2, ''), V('A2', 'A_{2}', 'Área de la sección 2', 'area', 'm²', 0.00785, '')],
        rel: (v) => v.A1 * v.v1 - v.A2 * v.v2, sol: { v2: (v) => (v.A1 * v.v1) / v.A2, A1: (v) => (v.A2 * v.v2) / v.v1, v1: (v) => (v.A2 * v.v2) / v.A1, A2: (v) => (v.A1 * v.v1) / v.v2 },
        desp: { v2: '[v2] = frac{[A1]·[v1]}{[A2]}', A1: '[A1] = frac{[A2]·[v2]}{[v1]}', v1: '[v1] = frac{[A2]·[v2]}{[A1]}', A2: '[A2] = frac{[A1]·[v1]}{[v2]}' },
        extra: (v) => [{ s: 'Q', n: 'Gasto (igual en ambas secciones)', d: 'flow', val: v.A1 * v.v1 }] },
      { id: 'contD', label: 'v₂ = v₁ (D₁ / D₂)²', eq: ['[v2] = [v1]·(frac{[D1]}{[D2]})^{2}'],
        vars: [V('v2', 'v_{2}', 'Velocidad en la sección 2', 'vel', 'm/s', null, ''), V('v1', 'v_{1}', 'Velocidad en la sección 1', 'vel', 'm/s', 2, ''), V('D1', 'D_{1}', 'Diámetro de la sección 1', 'len', 'mm', 0.2, ''), V('D2', 'D_{2}', 'Diámetro de la sección 2', 'len', 'mm', 0.1, '')],
        rel: (v) => v.v2 - v.v1 * (v.D1 / v.D2) ** 2, sol: { v2: (v) => v.v1 * (v.D1 / v.D2) ** 2, v1: (v) => v.v2 / (v.D1 / v.D2) ** 2, D1: (v) => v.D2 * sq(v.v2 / v.v1), D2: (v) => v.D1 / sq(v.v2 / v.v1) },
        desp: { v2: '[v2] = [v1]·(frac{[D1]}{[D2]})^{2}', v1: '[v1] = frac{[v2]}{(frac{[D1]}{[D2]})^{2}}', D1: '[D1] = [D2]·sqrt{frac{[v2]}{[v1]}}', D2: '[D2] = frac{[D1]}{sqrt{frac{[v2]}{[v1]}}}' } },
    ],
  });

  const bern = (v) => [{ s: 'H₁', n: 'Carga total en 1 (z + p/γ + v²/2g)', d: 'len', val: v.z1 + v.p1 / v.gam + v.v1 ** 2 / (2 * g) }, { s: 'H₂', n: 'Carga total en 2', d: 'len', val: v.z2 + v.p2 / v.gam + v.v2 ** 2 / (2 * g) }];
  add({
    id: 'bern', tema: 3, titulo: 'Teorema de Bernoulli y cargas', desc: 'Energía entre dos secciones con pérdidas; carga total y velocidad de Torricelli.', diag: 'bernoulli',
    fund: ['El <b>teorema de Bernoulli</b> expresa la conservación de la energía por unidad de peso (carga, en metros): carga de presión p/γ + carga de posición z + carga de velocidad v²/2g. En un fluido real la línea de energía baja en el sentido del flujo por las <b>pérdidas Σh</b> (de fricción hf y locales hx).'],
    origen: ['Se obtiene aplicando el teorema de las fuerzas vivas (trabajo = variación de energía cinética) a un filete líquido entre dos secciones, usando M = W/g y dividiendo entre el peso: h̄₁ + z₁ + v₁²/2g = h̄₂ + z₂ + v₂²/2g. Con rozamiento se agrega Σh₁₋₂.'],
    pasos: ['Elige dos secciones 1 y 2 y un plano de referencia común para z.', 'Escribe p/γ + z + v²/2g en cada una (todas en metros).', 'Agrega las pérdidas hf al lado de aguas abajo.', 'Despeja la incógnita; si es una velocidad, el término bajo la raíz debe ser positivo.'],
    variants: [
      { id: 'b12', label: 'Bernoulli entre 1 y 2 con pérdidas', eq: ['frac{[p1]}{[gam]} + [z1] + frac{[v1]^{2}}{2g} = frac{[p2]}{[gam]} + [z2] + frac{[v2]^{2}}{2g} + [hf]'],
        vars: [V('p2', 'p_{2}', 'Presión en la sección 2', 'pres', 'kPa', null, 'Manométrica', { neg: true }), V('p1', 'p_{1}', 'Presión en la sección 1', 'pres', 'kPa', 300000, 'Manométrica', { neg: true }), V('z1', 'z_{1}', 'Elevación de la sección 1', 'len', 'm', 20, 'Sobre el plano de referencia', { neg: true }), V('v1', 'v_{1}', 'Velocidad en 1', 'vel', 'm/s', 2, '', { z: true }), V('z2', 'z_{2}', 'Elevación de la sección 2', 'len', 'm', 10, '', { neg: true }), V('v2', 'v_{2}', 'Velocidad en 2', 'vel', 'm/s', 3, '', { z: true }), V('hf', 'h_{f}', 'Pérdidas de energía entre 1 y 2', 'len', 'm', 2, 'Σ pérdidas por fricción y locales', { z: true }), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, '')],
        rel: (v) => v.p1 / v.gam + v.z1 + v.v1 ** 2 / (2 * g) - v.p2 / v.gam - v.z2 - v.v2 ** 2 / (2 * g) - v.hf,
        sol: {
          p2: (v) => v.gam * (v.p1 / v.gam + v.z1 + v.v1 ** 2 / (2 * g) - v.z2 - v.v2 ** 2 / (2 * g) - v.hf),
          p1: (v) => v.gam * (v.p2 / v.gam + v.z2 + v.v2 ** 2 / (2 * g) + v.hf - v.z1 - v.v1 ** 2 / (2 * g)),
          z1: (v) => v.p2 / v.gam + v.z2 + v.v2 ** 2 / (2 * g) + v.hf - v.p1 / v.gam - v.v1 ** 2 / (2 * g),
          z2: (v) => v.p1 / v.gam + v.z1 + v.v1 ** 2 / (2 * g) - v.p2 / v.gam - v.v2 ** 2 / (2 * g) - v.hf,
          hf: (v) => v.p1 / v.gam + v.z1 + v.v1 ** 2 / (2 * g) - v.p2 / v.gam - v.z2 - v.v2 ** 2 / (2 * g),
          v1: (v) => sq(2 * g * (v.p2 / v.gam + v.z2 + v.v2 ** 2 / (2 * g) + v.hf - v.p1 / v.gam - v.z1)),
          v2: (v) => sq(2 * g * (v.p1 / v.gam + v.z1 + v.v1 ** 2 / (2 * g) - v.p2 / v.gam - v.z2 - v.hf)),
          gam: (v) => (v.p1 - v.p2) / (v.z2 - v.z1 + (v.v2 ** 2 - v.v1 ** 2) / (2 * g) + v.hf),
        },
        desp: {
          p2: '[p2] = [gam]·(frac{[p1]}{[gam]} + [z1] + frac{[v1]^{2}}{2g} − [z2] − frac{[v2]^{2}}{2g} − [hf])',
          p1: '[p1] = [gam]·(frac{[p2]}{[gam]} + [z2] + frac{[v2]^{2}}{2g} + [hf] − [z1] − frac{[v1]^{2}}{2g})',
          z1: '[z1] = frac{[p2]}{[gam]} + [z2] + frac{[v2]^{2}}{2g} + [hf] − frac{[p1]}{[gam]} − frac{[v1]^{2}}{2g}',
          z2: '[z2] = frac{[p1]}{[gam]} + [z1] + frac{[v1]^{2}}{2g} − frac{[p2]}{[gam]} − frac{[v2]^{2}}{2g} − [hf]',
          hf: '[hf] = frac{[p1]}{[gam]} + [z1] + frac{[v1]^{2}}{2g} − frac{[p2]}{[gam]} − [z2] − frac{[v2]^{2}}{2g}',
          v1: '[v1] = sqrt{2g·(frac{[p2]}{[gam]} + [z2] + frac{[v2]^{2}}{2g} + [hf] − frac{[p1]}{[gam]} − [z1])}',
          v2: '[v2] = sqrt{2g·(frac{[p1]}{[gam]} + [z1] + frac{[v1]^{2}}{2g} − frac{[p2]}{[gam]} − [z2] − [hf])}',
          gam: '[gam] = frac{[p1] − [p2]}{[z2] − [z1] + frac{[v2]^{2} − [v1]^{2}}{2g} + [hf]}',
        }, extra: bern },
      { id: 'H', label: 'Carga total H = z + p/γ + v²/2g', eq: ['[H] = [z] + frac{[p]}{[gam]} + frac{[vv]^{2}}{2g}'],
        vars: [V('H', 'H', 'Carga total', 'len', 'm', null, ''), V('z', 'z', 'Carga de posición', 'len', 'm', 12, '', { neg: true }), V('p', 'p', 'Presión', 'pres', 'kPa', 250000, 'Manométrica', { neg: true }), V('gam', 'γ', 'Peso específico', 'sw', 'N/m³', 9810, ''), V('vv', 'v', 'Velocidad', 'vel', 'm/s', 3, '', { z: true })],
        rel: (v) => v.H - v.z - v.p / v.gam - v.vv ** 2 / (2 * g),
        sol: { H: (v) => v.z + v.p / v.gam + v.vv ** 2 / (2 * g), z: (v) => v.H - v.p / v.gam - v.vv ** 2 / (2 * g), p: (v) => v.gam * (v.H - v.z - v.vv ** 2 / (2 * g)), gam: (v) => v.p / (v.H - v.z - v.vv ** 2 / (2 * g)), vv: (v) => sq(2 * g * (v.H - v.z - v.p / v.gam)) },
        desp: { H: '[H] = [z] + frac{[p]}{[gam]} + frac{[vv]^{2}}{2g}', z: '[z] = [H] − frac{[p]}{[gam]} − frac{[vv]^{2}}{2g}', p: '[p] = [gam]·([H] − [z] − frac{[vv]^{2}}{2g})', gam: '[gam] = frac{[p]}{[H] − [z] − frac{[vv]^{2}}{2g}}', vv: '[vv] = sqrt{2g·([H] − [z] − frac{[p]}{[gam]})}' },
        extra: (v) => [{ s: 'p/γ', n: 'Carga de presión', d: 'len', val: v.p / v.gam }, { s: 'v²/2g', n: 'Carga de velocidad', d: 'len', val: v.vv ** 2 / (2 * g) }] },
      { id: 'tor', label: 'Velocidad de salida v = √(2 g H)', eq: ['[vv] = sqrt{2g·[h]}'],
        vars: [V('vv', 'v', 'Velocidad teórica', 'vel', 'm/s', null, ''), V('h', 'H', 'Carga (desnivel)', 'len', 'm', 5, '')],
        rel: (v) => v.vv - sq(2 * g * v.h), sol: { vv: (v) => sq(2 * g * v.h), h: (v) => v.vv ** 2 / (2 * g) },
        desp: { vv: '[vv] = sqrt{2g·[h]}', h: '[h] = frac{[vv]^{2}}{2g}' } },
    ],
  });

  add({
    id: 'chorro', tema: 3, titulo: 'Fuerza del chorro (impulso y cantidad de movimiento)', desc: 'F = ρ·A·v² = ρ·Q·v: reacción y fuerza sobre una placa.', diag: 'chorro',
    fund: ['El <b>impulso = cantidad de movimiento</b>: F·Δt = M·(v₂ − v₁). Para un chorro que parte del reposo y sale con velocidad v por un área A, la fuerza es <b>F = ρ·A·v²</b> (la reacción tiene igual magnitud y sentido contrario). También se escribe F = ρ·Q·v.'],
    origen: ['Con Δt = 1 s, la masa que sale es M = ρ·Q = ρ·A·v. Como parte del reposo, F = M·v = ρ·A·v². El Word lo escribe con γ: F = γ·A·v²/g, que es lo mismo porque γ/g = ρ.'],
    pasos: ['Calcula v (por ejemplo, Torricelli o Q/A).', 'Convierte la densidad a kg/m³.', 'Aplica F = ρ·A·v² (reacción del chorro) o F = ρ·Q·v (chorro que choca contra una placa normal).', 'El resultado sale en newtons; conviértelo a kgf o kN con el selector.'],
    variants: [
      { id: 'Av2', label: 'F = ρ · A · v²', eq: ['[F] = [rho]·[A]·[vv]^{2}'],
        vars: [V('F', 'F', 'Fuerza', 'force', 'N', null, ''), V('rho', 'ρ', 'Densidad', 'dens', 'kg/m³', 998.2, ''), V('A', 'A', 'Área del chorro', 'area', 'cm²', 0.001, ''), V('vv', 'v', 'Velocidad del chorro', 'vel', 'm/s', 10, '')],
        rel: (v) => v.F - v.rho * v.A * v.vv ** 2, sol: { F: (v) => v.rho * v.A * v.vv ** 2, rho: (v) => v.F / (v.A * v.vv ** 2), A: (v) => v.F / (v.rho * v.vv ** 2), vv: (v) => sq(v.F / (v.rho * v.A)) },
        desp: { F: '[F] = [rho]·[A]·[vv]^{2}', rho: '[rho] = frac{[F]}{[A]·[vv]^{2}}', A: '[A] = frac{[F]}{[rho]·[vv]^{2}}', vv: '[vv] = sqrt{frac{[F]}{[rho]·[A]}}' },
        extra: (v) => [{ s: 'Q', n: 'Gasto del chorro', d: 'flow', val: v.A * v.vv }] },
      { id: 'Qv', label: 'F = ρ · Q · v', eq: ['[F] = [rho]·[Q]·[vv]'],
        vars: [V('F', 'F', 'Fuerza', 'force', 'N', null, ''), V('rho', 'ρ', 'Densidad', 'dens', 'kg/m³', 998.2, ''), V('Q', 'Q', 'Gasto', 'flow', 'L/s', 0.01, ''), V('vv', 'v', 'Velocidad del chorro', 'vel', 'm/s', 10, '')],
        rel: (v) => v.F - v.rho * v.Q * v.vv, sol: { F: (v) => v.rho * v.Q * v.vv, rho: (v) => v.F / (v.Q * v.vv), Q: (v) => v.F / (v.rho * v.vv), vv: (v) => v.F / (v.rho * v.Q) },
        desp: { F: '[F] = [rho]·[Q]·[vv]', rho: '[rho] = frac{[F]}{[Q]·[vv]}', Q: '[Q] = frac{[F]}{[rho]·[vv]}', vv: '[vv] = frac{[F]}{[rho]·[Q]}' } },
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
