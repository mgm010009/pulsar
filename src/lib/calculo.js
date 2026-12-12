// Motor del cálculo mental: genera operaciones por modo y nivel (1-10), las evalúa con prioridad de operadores
// y ajusta la dificultad. Todo es puro y reproducible con una semilla.
import { entre, uno } from './util.js';

export const MODOS = {
  rapidas: { nombre: 'Cálculo rápido', corto: 'Rápido', simbolo: '+−', desc: 'Sumas, restas, multiplicaciones y divisiones sueltas.', preguntas: 14, teclado: true },
  combinadas: { nombre: 'Operaciones combinadas', corto: 'Combinadas', simbolo: '( )', desc: 'Paréntesis y prioridad de operaciones, cada vez más largas.', preguntas: 10, teclado: true },
  desafio: { nombre: 'Desafío numérico', corto: 'Desafío', simbolo: '%', desc: 'Porcentajes, fracciones, series y problemas breves.', preguntas: 10, teclado: true },
  mente: { nombre: 'Mente estratégica', corto: 'Mente', simbolo: '◇', desc: 'Lógica, sesgos, decisiones, autocontrol, emprender y algún dilema.', preguntas: 8, teclado: false },
};
export const NIVEL_MAX = 10;
export const NIVELES = ['', 'Iniciación', 'Básico', 'Ágil', 'Fluido', 'Sólido', 'Avanzado', 'Experto', 'Élite', 'Maestro', 'Leyenda'];
export const SUPERADO = 0.8; // precisión para dar un nivel por superado

// Segundos máximos de cada pregunta, según modo, nivel y lo que hay que leer. Más nivel, algo más de tiempo.
export function limiteS(modo, nivel, p) {
  const largo = (p?.texto || p?.q || '').length;
  if (modo === 'rapidas') return Math.round(5 + nivel * 0.9);
  if (modo === 'combinadas') return Math.round(9 + nivel * 2.4 + largo / 6);
  if (modo === 'desafio') return Math.round(12 + nivel * 2 + (largo > 40 ? largo / 7 : 0));
  const lectura = (largo + (p?.op || []).join(' ').length) / 10;   // unas 10 letras por segundo leyendo con calma
  return Math.round(Math.min(68, 13 + lectura + (p?.n || 1) * 4));
}
export const duracionEstimada = (modo, nivel) => Math.round(MODOS[modo].preguntas * limiteS(modo, nivel, { texto: modo === 'combinadas' ? '(12 + 7) × 3 − 4' : 'x'.repeat(30), q: 'x'.repeat(150), op: ['x'.repeat(150)], n: Math.ceil(nivel / 2) }) * 0.6);

// ——— Evaluador con prioridad: + − × ÷ y paréntesis (también acepta * / -) ———
export function evaluar(expr) {
  const t = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.').replace(/\s+/g, '');
  let i = 0;
  const num = () => {
    if (t[i] === '(') { i++; const v = suma(); if (t[i] !== ')') throw new Error('Falta )'); i++; return v; }
    if (t[i] === '-') { i++; return -num(); }
    const m = /^\d+(\.\d+)?/.exec(t.slice(i)); if (!m) throw new Error(`Número esperado en ${i}`); i += m[0].length; return Number(m[0]);
  };
  const prod = () => { let v = num(); while (t[i] === '*' || t[i] === '/') { const o = t[i++]; const d = num(); if (o === '/' && d === 0) throw new Error('División por cero'); v = o === '*' ? v * d : v / d; } return v; };
  const suma = () => { let v = prod(); while (t[i] === '+' || t[i] === '-') { const o = t[i++]; const d = prod(); v = o === '+' ? v + d : v - d; } return v; };
  const v = suma(); if (i !== t.length) throw new Error('Sobra texto'); return v;
}
const redondo = (x) => Math.round(x * 100) / 100;
const esLimpio = (x) => Number.isFinite(x) && Math.abs(x * 100 - Math.round(x * 100)) < 1e-9;

// ——— Modo 1: operaciones rápidas ———
function rapida(r, n) {
  const op = uno(r, n <= 2 ? ['+', '-', '+', '×'] : ['+', '-', '×', '÷']);
  const tope = [0, 20, 50, 100, 150, 250, 400, 700, 1000, 2000, 5000][n];
  if (op === '+') { const a = entre(r, Math.ceil(tope / 6), tope), b = entre(r, n < 3 ? 2 : 11, tope); return { texto: `${a} + ${b}`, tipo: 'suma' }; }
  if (op === '-') { const a = entre(r, Math.ceil(tope / 3), tope + 9), b = entre(r, n < 3 ? 2 : 11, a - 1); return { texto: `${a} − ${b}`, tipo: 'resta' }; }
  const [ma, mb] = [[0, 0], [6, 9], [9, 9], [10, 12], [12, 12], [15, 9], [25, 9], [40, 9], [25, 15], [60, 12], [99, 19]][n];
  const a = entre(r, 2, Math.max(3, mb)), b = entre(r, n > 4 ? 11 : 2, ma);
  if (op === '×') return r() < 0.5 ? { texto: `${a} × ${b}`, tipo: 'multiplicacion' } : { texto: `${b} × ${a}`, tipo: 'multiplicacion' };
  return { texto: `${a * b} ÷ ${a}`, tipo: 'division' };
}

// ——— Modo 2: operaciones combinadas (plantillas que garantizan resultados enteros) ———
const PLANTILLAS = [
  { n: 1, f: (r, k) => `${entre(r, 2, 9 * k)} + ${entre(r, 2, 9)} × ${entre(r, 2, 9)}` },
  { n: 1, f: (r, k) => `${entre(r, 2, 9)} × ${entre(r, 2, 9)} − ${entre(r, 1, 9 * k)}` },
  { n: 2, f: (r, k) => `(${entre(r, 2, 9 * k)} + ${entre(r, 2, 9 * k)}) × ${entre(r, 2, 6)}` },
  { n: 2, f: (r, k) => { const c = entre(r, 2, 9), q = entre(r, 2, 9 + k); return `${entre(r, q, 40 * k)} − ${c * q} ÷ ${c}`; } },
  { n: 3, f: (r, k) => `${entre(r, 2, 9)} × ${entre(r, 2, 9)} + ${entre(r, 2, 9)} × ${entre(r, 2, 9 + k)}` },
  { n: 3, f: (r, k) => { const c = entre(r, 2, 9), q = entre(r, 2, 12 + k); const s = c * q; const a = entre(r, 1, s - 1); return `(${a} + ${s - a}) ÷ ${c}`; } },
  { n: 4, f: (r, k) => { const a = entre(r, 12, 30 * k), b = entre(r, 2, a - 1); return `(${a} − ${b}) × ${entre(r, 2, 9)} + ${entre(r, 2, 20 * k)}`; } },
  { n: 4, f: (r, k) => `${entre(r, 20, 60 * k)} − ${entre(r, 2, 9)} × (${entre(r, 2, 9)} − ${entre(r, 1, 2)})` },
  { n: 5, f: (r, k) => { const b = entre(r, 6, 15), c = entre(r, 1, b - 2), e = entre(r, 2, 6), q = entre(r, 2, 9); return `${entre(r, 2, 9)} × (${b} − ${c}) − ${e * q} ÷ ${e}`; } },
  { n: 5, f: (r, k) => `(${entre(r, 2, 15 + k)} + ${entre(r, 2, 15)}) × (${entre(r, 8, 15)} − ${entre(r, 2, 7)})` },
  { n: 6, f: (r, k) => { const d = entre(r, 2, 9), q = entre(r, 3, 15), s = d * q, c = entre(r, 1, 20); const ab = s + c; const a = entre(r, 2, 12); return Number.isInteger(ab / a) ? `(${a} × ${ab / a} − ${c}) ÷ ${d}` : `(${ab} − ${c}) ÷ ${d}`; } },
  { n: 6, f: (r, k) => `${entre(r, 30, 90 * k)} − (${entre(r, 2, 20)} + ${entre(r, 2, 20)}) × ${entre(r, 2, 4)} + ${entre(r, 2, 9)} × ${entre(r, 2, 9)}` },
  { n: 7, f: (r, k) => { const e = entre(r, 2, 6), q = entre(r, 2, 12); const x = e * q; const b = entre(r, 1, 9); return `(${x + b} − ${b}) ÷ ${e} × ${entre(r, 2, 9)} − ${entre(r, 1, 30)}`; } },
  { n: 7, f: (r, k) => `(${entre(r, 11, 25)} − ${entre(r, 2, 9)}) × (${entre(r, 2, 9)} + ${entre(r, 2, 9)}) − ${entre(r, 2, 9)} × ${entre(r, 2, 12)}` },
  { n: 8, f: (r, k) => `${entre(r, 2, 9)} × (${entre(r, 2, 9)} + ${entre(r, 2, 9)} × ${entre(r, 2, 9)}) − ${entre(r, 10, 99)}` },
  { n: 8, f: (r, k) => { const d = entre(r, 3, 9), q = entre(r, 6, 25); const a = entre(r, 2, 9); return `${a * d * q} ÷ (${a} × ${d}) + ${entre(r, 11, 49)} − ${entre(r, 2, 9)} × ${entre(r, 2, 9)}`; } },
  { n: 9, f: (r, k) => `(${entre(r, 12, 40)} − ${entre(r, 2, 9)} × ${entre(r, 2, 4)}) × (${entre(r, 30, 60)} − ${entre(r, 25, 45)})` },
  { n: 9, f: (r, k) => { const c = entre(r, 2, 9), q = entre(r, 2, 9); return `${entre(r, 2, 9)} × ${entre(r, 11, 19)} − (${c * q} ÷ ${c} + ${entre(r, 2, 9)}) × ${entre(r, 2, 9)}`; } },
  { n: 10, f: (r, k) => `${entre(r, 12, 25)} × ${entre(r, 11, 15)} − (${entre(r, 40, 99)} − ${entre(r, 2, 39)}) × ${entre(r, 2, 5)}` },
  { n: 10, f: (r, k) => { const e = entre(r, 3, 8), q = entre(r, 5, 15); return `(${entre(r, 2, 9)} + ${e * q} ÷ ${e}) × (${entre(r, 12, 20)} − ${entre(r, 2, 11)}) − ${entre(r, 50, 150)}`; } },
];
function combinada(r, n) {
  const pool = PLANTILLAS.filter((p) => p.n <= n && p.n >= n - 3);
  const p = uno(r, pool.some((x) => x.n === n) && r() < 0.6 ? pool.filter((x) => x.n === n) : pool);
  return { texto: p.f(r, 1 + Math.floor(n / 3)), tipo: 'combinada', negativo: n >= 6 };
}

// ——— Modo 3: desafío mental ———
const coma = (x) => String(redondo(x)).replace('.', ',');
const DESAFIOS = [
  { n: 1, tipo: 'porcentaje', f: (r, k) => { const p = uno(r, [10, 50, 25, 20]); const b = entre(r, 2, 20 * k) * (100 / gcd(p, 100)); return { texto: `${p} % de ${b}`, respuesta: (p * b) / 100 }; } },
  { n: 1, tipo: 'mitades', f: (r, k) => { const a = entre(r, 6, 60 * k) * 2; return { texto: `La mitad de ${a}, más ${entre(r, 2, 9)}`.replace(/más (\d+)$/, (m, x) => `más ${x}`), calc: (t) => a / 2 + Number(t.match(/más (\d+)/)[1]) }; } },
  { n: 2, tipo: 'fraccion', f: (r, k) => { const d = uno(r, [2, 3, 4, 5, 10]); const nn = entre(r, 1, d - 1); const b = d * entre(r, 2, 12 * k); return { texto: `${nn}/${d} de ${b}`, respuesta: (nn * b) / d }; } },
  { n: 2, tipo: 'truco', f: (r, k) => { const x = entre(r, 12, 48 + 10 * k); const m = uno(r, [5, 11, 9, 25]); return { texto: `${x} × ${m}`, respuesta: x * m, pista: { 5: 'Multiplica por 10 y divide entre 2.', 11: 'Por 10 y súmale el número.', 9: 'Por 10 y réstale el número.', 25: 'Por 100 y divide entre 4.' }[m] }; } },
  { n: 2, tipo: 'serie', f: (r, k) => { const a = entre(r, 1, 12), d = entre(r, 2, 6 + k); const s = [0, 1, 2, 3].map((i) => a + d * i); return { texto: `${s.join(', ')}, …`, respuesta: a + d * 4, pista: `Cada número suma ${d}.` }; } },
  { n: 3, tipo: 'descuento', f: (r, k) => { const p = uno(r, [10, 20, 25, 50, 30, 15]); const pr = entre(r, 2, 15 * k) * 20; return { texto: `Algo cuesta ${pr} € y tiene un ${p} % de descuento. ¿Cuánto pagas?`, respuesta: pr * (1 - p / 100), unidad: '€' }; } },
  { n: 3, tipo: 'proporcion', f: (r, k) => { const u = entre(r, 2, 6) * uno(r, [1, 1.5, 2.5]); const a = entre(r, 2, 5), b = entre(r, a + 1, 9); return { texto: `Si ${a} cuadernos cuestan ${coma(a * u)} €, ¿cuánto cuestan ${b}?`, respuesta: b * u, unidad: '€' }; } },
  { n: 3, tipo: 'cuadrado', f: (r, k) => { const x = entre(r, 11, 15 + 2 * k); return { texto: `${x}²`, respuesta: x * x, pista: `(${x - (x % 10)} + ${x % 10})² = ${(x - (x % 10)) ** 2} + 2·${x - (x % 10)}·${x % 10} + ${(x % 10) ** 2}` }; } },
  { n: 4, tipo: 'media', f: (r, k) => { const c = entre(r, 3, 5); const l = Array.from({ length: c }, () => entre(r, 2, 20 * k)); const s = l.reduce((a, b) => a + b, 0); l[c - 1] += (c - (s % c)) % c; return { texto: `Media de ${l.join(', ')}`, respuesta: l.reduce((a, b) => a + b, 0) / c }; } },
  { n: 4, tipo: 'serie', f: (r, k) => { const a = entre(r, 1, 5), q = entre(r, 2, 3); const s = [0, 1, 2, 3].map((i) => a * q ** i); return { texto: `${s.join(', ')}, …`, respuesta: a * q ** 4, pista: `Cada número se multiplica por ${q}.` }; } },
  { n: 4, tipo: 'varios-pasos', f: (r, k) => { const a = entre(r, 6, 25 + 5 * k), b = entre(r, 4, 30) * 2; return { texto: `El triple de ${a}, menos la mitad de ${b}`, respuesta: 3 * a - b / 2 }; } },
  { n: 5, tipo: 'aumento', f: (r, k) => { const p = uno(r, [10, 20, 5, 15, 25, 40]); const b = entre(r, 2, 20 * k) * 20; return { texto: `${b} aumentado un ${p} %`, respuesta: b * (1 + p / 100) }; } },
  { n: 5, tipo: 'fracciones', f: (r, k) => { const [a, b] = uno(r, [[2, 4], [4, 4], [2, 5], [4, 5], [5, 10], [2, 10], [4, 10]]); const x = 1, y = entre(r, 1, b - 1); return { texto: `1/${a} + ${y}/${b} (en decimal)`, respuesta: x / a + y / b }; } },
  { n: 5, tipo: 'velocidad', f: (r, k) => { const v = entre(r, 4, 12) * 10, h = uno(r, [1.5, 2, 2.5, 3, 4]); return { texto: `Un tren recorre ${coma(v * h)} km en ${coma(h)} h. ¿Velocidad media en km/h?`, respuesta: v, unidad: 'km/h' }; } },
  { n: 6, tipo: 'porcentaje', f: (r, k) => { const p = uno(r, [12, 15, 35, 45, 60, 75, 8]); const b = entre(r, 2, 12 + k) * 20; return { texto: `${p} % de ${b}`, respuesta: (p * b) / 100, pista: `10 % de ${b} = ${b / 10}; a partir de ahí, suma o resta partes.` }; } },
  { n: 6, tipo: 'serie', f: (r, k) => { const a = entre(r, 2, 9), d = entre(r, 2, 4); const s = [a]; for (let i = 1; i < 5; i++) s.push(s[i - 1] + d * i); return { texto: `${s.slice(0, 4).join(', ')}, …`, respuesta: s[4], pista: `La diferencia crece: +${d}, +${2 * d}, +${3 * d}…` }; } },
  { n: 6, tipo: 'cambio', f: (r, k) => { const c = entre(r, 2, 5), pu = entre(r, 105, 395) / 100; const pago = Math.ceil((c * pu) / 5) * 5 + (r() < 0.5 ? 5 : 0); return { texto: `Compras ${c} cosas a ${coma(pu)} € y pagas con ${pago} €. ¿Cuánto te devuelven?`, respuesta: pago - c * pu, unidad: '€' }; } },
  { n: 7, tipo: 'porcentaje-inverso', f: (r, k) => { const p = uno(r, [10, 20, 25, 50, 40]); const final = entre(r, 2, 15) * (100 - p); return { texto: `Tras un descuento del ${p} % pagas ${final} €. ¿Precio original?`, respuesta: final / (1 - p / 100), unidad: '€' }; } },
  { n: 7, tipo: 'raiz', f: (r, k) => { const a = entre(r, 11, 25); const b = entre(r, 2, 9); return { texto: `√${a * a} + ${b}²`, respuesta: a + b * b }; } },
  { n: 8, tipo: 'reparto', f: (r, k) => { const [x, y] = uno(r, [[2, 3], [1, 4], [3, 5], [2, 5], [3, 7]]); const t = (x + y) * entre(r, 5, 40); return { texto: `Reparte ${t} en proporción ${x}:${y}. ¿Cuánto es la parte mayor?`, respuesta: (t * y) / (x + y) }; } },
  { n: 8, tipo: 'varios-pasos', f: (r, k) => { const a = entre(r, 3, 9) * 12; return { texto: `Un tercio de ${a}, por cuatro, menos un cuarto de ${a}`, respuesta: (a / 3) * 4 - a / 4 }; } },
  { n: 9, tipo: 'porcentaje-doble', f: (r, k) => { const b = entre(r, 2, 20) * 100; const p = uno(r, [10, 20, 50]); return { texto: `${b} sube un ${p} % y luego baja un ${p} %. ¿Resultado?`, respuesta: b * (1 + p / 100) * (1 - p / 100), pista: 'No vuelve al inicio: el segundo porcentaje se aplica sobre una cantidad mayor.' }; } },
  { n: 9, tipo: 'trabajo', f: (r, k) => { const [a, b, t] = uno(r, [[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [2, 6, 1.5], [4, 4, 2]]); return { texto: `Una persona tarda ${a} h en una tarea y otra ${b} h. ¿Cuántas horas juntas?`, respuesta: t, unidad: 'h' }; } },
  { n: 10, tipo: 'interes', f: (r, k) => { const c = entre(r, 1, 9) * 1000, p = uno(r, [10, 5, 20]); return { texto: `${c} € al ${p} % anual compuesto. ¿Cuánto hay tras 2 años?`, respuesta: c * (1 + p / 100) ** 2, unidad: '€' }; } },
  { n: 10, tipo: 'cuadrado', f: (r, k) => { const x = entre(r, 26, 65); return { texto: `${x}²`, respuesta: x * x }; } },
];
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function desafio(r, n) {
  const pool = DESAFIOS.filter((p) => p.n <= n && p.n >= n - 4);
  const p = uno(r, r() < 0.5 && pool.some((x) => x.n >= n - 1) ? pool.filter((x) => x.n >= n - 1) : pool);
  const o = p.f(r, 1 + Math.floor(n / 3));
  return { tipo: p.tipo, ...o, respuesta: o.respuesta ?? o.calc(o.texto) };
}

// Devuelve { texto, respuesta, tipo, pista?, unidad? }. Evita los textos de `evitar`.
export function generar(modo, nivel, r, evitar = new Set()) {
  const n = Math.max(1, Math.min(NIVEL_MAX, Math.round(nivel)));
  for (let i = 0; i < 40; i++) {
    const p = modo === 'rapidas' ? rapida(r, n) : modo === 'combinadas' ? combinada(r, n) : desafio(r, n);
    const respuesta = redondo(p.respuesta ?? evaluar(p.texto));
    if (!esLimpio(respuesta)) continue;
    if (respuesta < 0 && !(p.negativo)) continue;
    if (evitar.has(p.texto) && i < 35) continue;
    const { calc, negativo, ...resto } = p;
    return { ...resto, respuesta };
  }
  throw new Error('No se pudo generar una operación');
}

// Lee lo que escribe la persona: «0,75», «-12», «1.5».
export function leerRespuesta(s) { const t = String(s).trim().replace(',', '.'); if (!/^-?\d+(\.\d+)?$/.test(t)) return null; return Number(t); }
export const esCorrecta = (dada, p) => dada !== null && Math.abs(dada - p.respuesta) < 0.005;
export const verNumero = (x) => String(redondo(x)).replace('.', ',');

// Segundos que se consideran «rápidos» para subir de nivel.
export const objetivoS = (modo, nivel) => ({ rapidas: 4, combinadas: 9, desafio: 10 }[modo] + nivel * ({ rapidas: 0.6, combinadas: 1.6, desafio: 1.5 }[modo]));
// Ajuste de dificultad tras cada respuesta, a partir del historial de la sesión [{ ok, ms, nivel }].
export function siguienteNivel(modo, nivel, hist) {
  const ult = hist.slice(-3);
  if (ult.length >= 2 && ult.filter((h) => !h.ok).length >= 2 && ult.at(-1).nivel === nivel) return Math.max(1, nivel - 1);
  const mismos = [];
  for (let i = hist.length - 1; i >= 0 && hist[i].nivel === nivel; i--) mismos.unshift(hist[i]);
  const racha = mismos.slice(-3);
  if (racha.length === 3 && racha.every((h) => h.ok) && racha.reduce((a, h) => a + h.ms, 0) / 3 < objetivoS(modo, nivel) * 1000) return Math.min(NIVEL_MAX, nivel + 1);
  return nivel;
}

export function resumenSesion(hist) {
  const ok = hist.filter((h) => h.ok).length;
  const ms = hist.length ? hist.reduce((a, h) => a + h.ms, 0) / hist.length : 0;
  return { total: hist.length, aciertos: ok, fallos: hist.length - ok, precision: hist.length ? ok / hist.length : 0, msMedio: Math.round(ms), nivelMax: Math.max(0, ...hist.map((h) => h.nivel)) };
}

// ——— Modo «Mente estratégica»: preguntas de opción múltiple del repertorio ———
// Nivel 1-10 → dificultad de pregunta 1-5. Evita repetir y reparte categorías dentro de la sesión.
export function generarMente(pool, nivel, r, evitar = new Set(), catsSesion = []) {
  const n = Math.ceil(nivel / 2);
  for (const d of [0, -1, 1, -2, 2, -3, 3, -4, 4]) {
    let l = pool.filter((q) => q.n === n + d && !evitar.has(q.id));
    if (!l.length) continue;
    const nuevas = l.filter((q) => !catsSesion.includes(q.cat)); if (nuevas.length) l = nuevas;
    const q = l[Math.floor(r() * l.length)];
    return { id: q.id, tipo: q.cat, q: q.q, op: q.op, ok: q.ok, exp: q.exp, n: q.n, texto: q.id };
  }
  if (!pool.length) return null;
  const q = pool[Math.floor(r() * pool.length)];
  return { id: q.id, tipo: q.cat, q: q.q, op: q.op, ok: q.ok, exp: q.exp, n: q.n, texto: q.id };
}
export const CATS_MENTE = { logica: 'Lógica', agilidad: 'Agilidad', psicologia: 'Psicología', autocontrol: 'Autocontrol', emprender: 'Emprender', decision: 'Decisiones', etica: 'Ética' };

// Ejemplo representativo de un nivel (para enseñarlo antes de empezar).
export function ejemplo(modo, nivel) { try { return generar(modo, nivel, () => 0.37).texto; } catch { return ''; } }
