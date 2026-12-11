// Validación del formato del contenido. La usan la app (para lo que genera la IA) y scripts/validar.mjs.
// Cada función devuelve una lista de errores (vacía si todo está bien).
export const AREAS_IDS = ['emocional', 'social', 'critico', 'comunicacion', 'psicologia', 'fortaleza', 'libre'];
export const VISUALES = ['ola', 'chispa', 'balanza', 'red', 'mirada', 'mente', 'escalera', 'escudo', 'voz', 'brujula', 'engranajes', 'espejo'];
export const TIPOS = ['sust', 'adj', 'verbo', 'adv', 'conector', 'expresion', 'locucion'];
export const CATS = ['emociones', 'personalidad', 'conducta', 'pensamiento', 'relaciones', 'discurso', 'general'];
const VIS = ['pasos', 'ciclo', 'comparar', 'escala', 'linea', 'conceptos'];
const INTER = ['elige', 'clasifica', 'ordena', 'verdad'];
const MARCAS = ['calma', 'firmeza', 'retirada', 'impulso', 'empatia', 'analisis', 'evasion'];

export const txt = (v, min, max) => typeof v === 'string' && v.trim().length >= min && v.length <= max;
const lista = (l, min, max) => Array.isArray(l) && l.length >= min && l.length <= max;
export const palabras = (o) => JSON.stringify(o).split(/\s+/).length;

export function validarVocab(v) {
  const e = [];
  if (!txt(v?.p, 2, 60)) e.push('p'); if (!txt(v?.d, 40, 200)) e.push(`d (${v?.d?.length})`); if (!txt(v?.e, 35, 230)) e.push(`e (${v?.e?.length})`);
  if (!TIPOS.includes(v?.t)) e.push(`t «${v?.t}»`); if (!CATS.includes(v?.c)) e.push(`c «${v?.c}»`); if (![1, 2, 3].includes(v?.n)) e.push('n');
  return e;
}

export function validarBloque(b) {
  const ok = (c) => (c ? [] : [`bloque ${b?.t} incompleto`]);
  switch (b?.t) {
    case 'texto': case 'profundiza': return ok(lista(b.p, 1, 5) && b.p.every((p) => txt(p, 20, 700)));
    case 'ejemplo': return ok(txt(b.escena, 20, 900) && txt(b.comentario, 20, 700) && (!b.dialogo || (Array.isArray(b.dialogo) && b.dialogo.every((x) => x.quien && x.dice))));
    case 'evidencia': return ok(['ciencia', 'debate', 'filosofia'].includes(b.tipo) && txt(b.texto, 20, 700));
    case 'reflexion': return ok(txt(b.frase, 10, 220) && txt(b.texto, 10, 400));
    case 'pasos': case 'ciclo': case 'linea': return ok(lista(b.items, 3, 6) && b.items.every((x) => x.titulo && x.texto && (b.t !== 'linea' || x.marca)));
    case 'comparar': return ok(b.a?.titulo && b.b?.titulo && lista(b.a.puntos, 1, 7) && lista(b.b.puntos, 1, 7));
    case 'escala': return ok(b.izq && b.der && lista(b.items, 2, 6) && b.items.every((x) => x.titulo && x.pos >= 0 && x.pos <= 100));
    case 'conceptos': return ok(lista(b.items, 1, 5) && b.items.every((x) => txt(x.termino, 2, 60) && txt(x.definicion, 15, 300)));
    case 'elige': return ok(b.enunciado && lista(b.opciones, 2, 5) && b.opciones.every((o) => o.texto && ['buena', 'aceptable', 'mala'].includes(o.valor) && o.porque));
    case 'clasifica': return ok(b.enunciado && lista(b.grupos, 2, 3) && lista(b.items, 3, 8) && b.items.every((x) => x.texto && Number.isInteger(x.grupo) && x.grupo < b.grupos.length && x.porque));
    case 'ordena': return ok(b.enunciado && lista(b.items, 3, 6) && new Set(b.items).size === b.items.length && b.explicacion);
    case 'verdad': return ok(b.enunciado && lista(b.items, 2, 6) && b.items.every((x) => x.texto && typeof x.ok === 'boolean' && x.porque));
    case 'reto': return ok(b.titulo && txt(b.texto, 20, 600));
    case 'resumen': return ok(lista(b.puntos, 2, 6));
    case 'consolida': return ok(b.pregunta && lista(b.opciones, 2, 4) && Number.isInteger(b.ok) && b.ok < b.opciones.length && b.explicacion);
    default: return [`tipo de bloque desconocido «${b?.t}»`];
  }
}

// Devuelve { tipo: 'completa'|'esbozo', errores, avisos }
export function validarLeccion(l) {
  const errores = []; const avisos = [];
  if (!l?.id || !l?.titulo) return { tipo: null, errores: ['id o título'], avisos };
  if (!l.bloques) { if (!l.objetivo) errores.push('esbozo sin objetivo'); return { tipo: 'esbozo', errores, avisos }; }
  if (!(l.minutos >= 5 && l.minutos <= 10)) errores.push('minutos'); if (!VISUALES.includes(l.visual)) errores.push(`visual «${l.visual}»`);
  if (!Array.isArray(l.bloques)) return { tipo: 'completa', errores: [...errores, 'bloques'], avisos };
  if (l.bloques.length < 9 || l.bloques.length > 16) errores.push(`${l.bloques.length} bloques (9-15)`);
  l.bloques.forEach((b, i) => validarBloque(b).forEach((x) => errores.push(`bloque ${i}: ${x}`)));
  const t = l.bloques.map((b) => b.t);
  for (const k of ['texto', 'ejemplo', 'profundiza', 'reto', 'resumen', 'consolida']) if (!t.includes(k)) errores.push(`falta ${k}`);
  if (!t.some((x) => VIS.includes(x))) errores.push('falta un visual'); if (!t.some((x) => INTER.includes(x))) errores.push('falta una interacción');
  if (t.at(-1) !== 'consolida') errores.push('debe terminar en consolida');
  const w = palabras(l.bloques); if (w < 750) avisos.push(`solo ${w} palabras`);
  return { tipo: 'completa', errores, avisos };
}

export function validarSim(s) {
  const errores = []; const avisos = [];
  if (!s?.id || !AREAS_IDS.includes(s.area) || !s.titulo || !s.resumen || !s.nodos?.[s.inicio]) return { errores: ['id, área, título, resumen o inicio'], avisos };
  const alcanzados = new Set(); const pila = [s.inicio]; let finales = 0;
  while (pila.length) {
    const k = pila.pop(); if (alcanzados.has(k)) continue; alcanzados.add(k);
    const n = s.nodos[k]; if (!n) { errores.push(`el nodo «${k}» no existe`); continue; }
    if (n.final) { finales++; const f = n.final; if (!f.titulo || !['solida', 'razonable', 'arriesgada'].includes(f.valoracion) || !f.consecuencias || !Array.isArray(f.bien) || !Array.isArray(f.mejorar)) errores.push(`final ${k} incompleto`); continue; }
    for (const x of n.dialogo || []) if (x.quien !== 'tu' && !s.personajes?.[x.quien]) errores.push(`${k}: personaje «${x.quien}» sin definir`);
    if (!n.opciones?.length) errores.push(`${k}: sin opciones ni final`);
    for (const o of n.opciones || []) { if (!o.texto || !o.va) errores.push(`${k}: opción incompleta`); if (o.marca && !MARCAS.includes(o.marca)) errores.push(`${k}: marca «${o.marca}»`); pila.push(o.va); }
  }
  if (finales < 3) errores.push(`solo ${finales} finales alcanzables`);
  for (const k of Object.keys(s.nodos)) if (!alcanzados.has(k)) avisos.push(`nodo ${k} inalcanzable`);
  return { errores, avisos };
}
