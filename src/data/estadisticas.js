// Indicadores de Evolución. Solo cuentan actividad y resultados observables: nada de puntuaciones de inteligencia o personalidad.
import { AREAS, DIMENSIONES, ORDEN_AREAS } from '../content/areas.js';
import { diaActivo, habitosHechos } from './diario.js';
import { recordadas, pendientes } from './repaso.js';
import { estadoPrograma } from './catalogo.js';
import { lunes, sumarDias, ultimosDias, diasEntre, hoy } from '../lib/util.js';

export const diasActivos = (p) => Object.keys(p.dias).filter((f) => diaActivo(p.dias[f])).sort();
export function racha(p, fecha = hoy()) {
  let n = 0; let f = diaActivo(p.dias[fecha]) ? fecha : sumarDias(fecha, -1);
  while (diaActivo(p.dias[f])) { n++; f = sumarDias(f, -1); }
  return n;
}
const dimDeArea = (a) => AREAS[a]?.dim || 'conocimiento';

// Lista plana de acciones con fecha y dimensión: base de todos los gráficos.
export function acciones(p, cat) {
  const out = [];
  for (const [id, st] of Object.entries(p.lecciones)) {
    const info = cat.lecciones.get(id); const a = info?.programa.area || 'libre';
    if (st.fin) { out.push({ f: st.fin, dim: dimDeArea(a), tipo: 'leccion', area: a, nota: st.nota }); out.push({ f: st.fin, dim: 'conocimiento', tipo: 'leccion-c', area: a }); }
    if (info?.leccion.bloques) { const n = Object.keys(st.resp || {}).length; if (n) out.push({ f: st.fin || st.inicio, dim: dimDeArea(a), tipo: 'ejercicio', area: a, n }); }
  }
  for (const s of p.sims) out.push({ f: s.fecha, dim: dimDeArea(s.area), tipo: 'sim', area: s.area, valoracion: s.valoracion });
  for (const s of p.calculo.sesiones) out.push({ f: s.fecha, dim: 'critico', tipo: 'calculo', precision: s.precision });
  for (const [f, d] of Object.entries(p.dias)) {
    if (d.hecho?.vocab) out.push({ f, dim: 'comunicacion', tipo: 'vocab' });
    if (d.hecho?.ingles) out.push({ f, dim: 'cultura', tipo: 'ingles' });
    if (d.hecho?.pregunta) out.push({ f, dim: 'cultura', tipo: 'pregunta' });
    if (d.rep) out.push({ f, dim: 'cultura', tipo: 'repaso', n: d.rep });
  }
  return out;
}

export function porDimension(p, cat) {
  const acc = acciones(p, cat); const semanas = Array.from({ length: 8 }, (_, i) => lunes(sumarDias(hoy(), -7 * (7 - i))));
  const out = {};
  for (const k of Object.keys(DIMENSIONES)) {
    const a = acc.filter((x) => x.dim === k && !(k !== 'conocimiento' && x.tipo === 'leccion-c'));
    const lecc = a.filter((x) => x.tipo === 'leccion' || x.tipo === 'leccion-c');
    const notas = a.filter((x) => (x.tipo === 'leccion') && x.nota != null).map((x) => x.nota);
    const sims = a.filter((x) => x.tipo === 'sim');
    const calc = a.filter((x) => x.tipo === 'calculo');
    out[k] = {
      total: a.length,
      lecciones: k === 'conocimiento' ? a.filter((x) => x.tipo === 'leccion-c').length : lecc.length,
      ejercicios: a.filter((x) => x.tipo === 'ejercicio').reduce((s, x) => s + x.n, 0) + sims.length + calc.length,
      sims: sims.length,
      evaluacion: notas.length ? notas.reduce((s, x) => s + x, 0) / notas.length : null,
      solidas: sims.filter((x) => x.valoracion === 'solida').length,
      calcPrecision: calc.length ? calc.reduce((s, x) => s + x.precision, 0) / calc.length : null,
      semanas: semanas.map((w) => a.filter((x) => x.f >= w && x.f < sumarDias(w, 7)).length),
      habitos: { vocab: a.filter((x) => x.tipo === 'vocab').length, ingles: a.filter((x) => x.tipo === 'ingles').length, pregunta: a.filter((x) => x.tipo === 'pregunta').length, repaso: a.filter((x) => x.tipo === 'repaso').reduce((s, x) => s + x.n, 0) },
      areas: [...new Set(lecc.map((x) => x.area))],
    };
  }
  return out;
}

export function habilidadesDe(dim, p, cat) {
  return Object.entries(p.lecciones).filter(([, s]) => s.fin).map(([id]) => cat.lecciones.get(id)).filter((x) => x && (dim === 'conocimiento' || dimDeArea(x.programa.area) === dim)).sort((a, b) => (p.lecciones[b.leccion.id].fin).localeCompare(p.lecciones[a.leccion.id].fin)).map((x) => x.leccion.titulo);
}

export function generales(p, cat) {
  const dias = Object.values(p.dias);
  const seg = dias.reduce((s, d) => s + (d.seg || 0), 0); const segApr = dias.reduce((s, d) => s + (d.segApr || 0), 0);
  const palabras = Object.values(p.dias).filter((d) => d.hecho?.vocab).reduce((s, d) => s + (d.vocab?.length || 0), 0);
  const temas = {}; for (const [id, st] of Object.entries(p.lecciones)) if (st.fin) { const a = cat.lecciones.get(id)?.programa.area || 'libre'; temas[a] = (temas[a] || 0) + 1; }
  for (const s of p.sims) temas[s.area] = (temas[s.area] || 0) + 1;
  return {
    activos: diasActivos(p).length, racha: racha(p), seg, segApr,
    palabras, recordadas: recordadas(p, 'vocab'), ingles: dias.filter((d) => d.hecho?.ingles).length,
    lecciones: Object.values(p.lecciones).filter((x) => x.fin).length,
    programas: cat.programas.filter((x) => estadoPrograma(x, p).terminado).length,
    sims: p.sims.length, calculo: p.calculo.sesiones.length,
    temas: Object.entries(temas).sort((a, b) => b[1] - a[1]),
  };
}

// Informe de un periodo con comparación con el anterior y recomendaciones.
export function informe(p, cat, dias, fin = hoy()) {
  const ini = sumarDias(fin, -dias + 1); const iniPrev = sumarDias(ini, -dias); const finPrev = sumarDias(ini, -1);
  const en = (f, a, b) => f >= a && f <= b;
  const medir = (a, b) => {
    const ds = ultimosDias(diasEntre(a, b) + 1, b).map((f) => p.dias[f]).filter(Boolean);
    const ses = p.calculo.sesiones.filter((s) => en(s.fecha, a, b));
    return {
      activos: ds.filter(diaActivo).length, min: Math.round(ds.reduce((s, d) => s + (d.seg || 0), 0) / 60),
      habitos: ds.reduce((s, d) => s + habitosHechos(d), 0),
      lecciones: Object.values(p.lecciones).filter((x) => x.fin && en(x.fin, a, b)).length,
      sims: p.sims.filter((s) => en(s.fecha, a, b)).length,
      palabras: ds.filter((d) => d.hecho?.vocab).reduce((s, d) => s + (d.vocab?.length || 0), 0),
      repasos: ds.reduce((s, d) => s + (d.rep || 0), 0),
      calc: ses.length, precision: ses.length ? ses.reduce((s, x) => s + x.precision, 0) / ses.length : null,
    };
  };
  const act = medir(ini, fin); const prev = medir(iniPrev, finPrev);
  const dims = porDimension(p, cat);
  const recs = [];
  const posibles = dias * 4;
  if (act.habitos < posibles * 0.4) recs.push('Elige un solo hábito ancla (por ejemplo, las cinco palabras con el café) y hazlo cada día antes de añadir los demás. Mejor poco y diario que mucho a ratos.');
  const pend = pendientes(p, fin).length;
  if (pend > 15) recs.push(`Tienes ${pend} repasos acumulados. Hazlos en tandas de 10: cinco minutos al día bastan para ponerte al día.`);
  const flojas = Object.entries(p.lecciones).filter(([, x]) => x.fin && x.consolida === false).map(([id]) => cat.lecciones.get(id)?.leccion.titulo).filter(Boolean);
  if (flojas.length) recs.push(`Vuelve a leer el resumen de «${flojas[0]}»: la pregunta final no salió bien.`);
  const lecTotales = Object.values(p.lecciones).filter((x) => x.fin).length;
  if (lecTotales >= 2 && act.sims === 0) recs.push('Has aprendido conceptos que aún no has puesto a prueba: juega una situación de «Poner en práctica».');
  const menos = ORDEN_AREAS.map((a) => [a, Object.entries(p.lecciones).filter(([id, x]) => x.fin && cat.lecciones.get(id)?.programa.area === a).length]).sort((x, y) => x[1] - y[1])[0];
  if (lecTotales >= 3 && menos) recs.push(`El área menos trabajada es ${AREAS[menos[0]].largo.toLowerCase()}: prueba una lección de iniciación para equilibrar.`);
  if (act.precision !== null && act.precision < 0.65) recs.push('En cálculo mental fallas más de un tercio: baja el ritmo y prioriza acertar; la velocidad llega después.');
  if (act.precision !== null && act.precision > 0.9 && act.calc >= 2) recs.push('Tu precisión en cálculo es muy alta: prueba el modo «Desafío mental» para seguir progresando.');
  if (!recs.length) recs.push('Buen ritmo. Mantén la constancia y, si te sobra tiempo, empieza un programa de un nivel superior.');
  return { ini, fin, act, prev, dims, recs };
}

// ——— Puntos de práctica y niveles: miden actividad y constancia, nunca capacidad ———
export const PUNTOS = { leccion: 30, 'leccion-c': 15, ejercicio: 2, sim: 20, calculo: 10, vocab: 10, usada: 10, ingles: 6, pregunta: 6, repaso: 1 };
export function puntosPorDim(p, cat, desde = '0000') {
  const acc = acciones(p, cat);
  for (const [f, d] of Object.entries(p.dias)) if (d.usada) acc.push({ f, dim: 'comunicacion', tipo: 'usada' });
  const out = Object.fromEntries(Object.keys(DIMENSIONES).map((k) => [k, 0]));
  for (const x of acc) if (x.f >= desde) out[x.dim] += (PUNTOS[x.tipo] || 0) * (x.n || 1);
  return out;
}
const umbral = (n) => 25 * n * (n + 1);           // puntos para alcanzar el nivel n+1
export function nivelDe(pts, escala = 1) {
  let n = 0; while (pts >= umbral(n + 1) * escala) n++;
  const desde = umbral(n) * escala; const hasta = umbral(n + 1) * escala;
  return { nivel: n + 1, pts, desde, hasta, frac: (pts - desde) / (hasta - desde), faltan: hasta - pts };
}

export function hitos(p, cat) {
  const g = generales(p, cat);
  const usadas = Object.values(p.dias).filter((d) => d.usada).length;
  const sup = Math.max(0, ...Object.values(p.calculo.niveles || {}).flatMap((m) => Object.entries(m).filter(([, x]) => x.mejor >= 0.8).map(([n]) => Number(n))));
  const rep = Object.values(p.dias).reduce((s, d) => s + (d.rep || 0), 0);
  const l = [
    ['Primer paso', 'Completa tu primera lección', g.lecciones, 1, 'aprender'],
    ['Constante', '7 días activos', g.activos, 7, 'fuego'],
    ['Palabra en acción', 'Usa 5 palabras nuevas en la vida real', usadas, 5, 'palabra'],
    ['A prueba', 'Juega 3 simulaciones', g.sims, 3, 'practica'],
    ['Mente en forma', 'Supera el nivel 5 de un entreno', sup, 5, 'calculo'],
    ['Racha de 7', '7 días seguidos', g.racha, 7, 'fuego'],
    ['Lector', '10 lecciones completadas', g.lecciones, 10, 'libro'],
    ['Vocabulario vivo', '100 palabras aprendidas', g.palabras, 100, 'palabra'],
    ['Programa completo', 'Termina un programa entero', g.programas, 1, 'diana'],
    ['Memoria entrenada', '100 repasos hechos', rep, 100, 'repaso'],
    ['Un mes', '30 días activos', g.activos, 30, 'fuego'],
    ['Maestría', 'Supera el nivel 10 de un entreno', sup, 10, 'estrella'],
  ];
  return l.map(([t, d, v, meta, i]) => ({ t, d, v: Math.min(v, meta), meta, i, ok: v >= meta }));
}
