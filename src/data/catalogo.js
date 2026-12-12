// Catálogo completo: contenido incluido + contenido generado con IA y guardado en el dispositivo.
import { useMemo } from 'react';
import { APLICAR, FRASES_EN, MENTE, PALABRAS_EN, PRACTICA_VOCAB, PREGUNTAS, PROGRAMAS, SIMULACIONES, USO_VOCAB, VOCAB } from '../content/index.js';
import { clave } from '../lib/util.js';

export function construirCatalogo(gen = {}) {
  const vistos = new Set(VOCAB.map((v) => clave(v.p)));
  const vocabIA = (gen.vocab || []).flatMap((l) => l.items).filter((v) => { const k = clave(v.p); if (vistos.has(k)) return false; vistos.add(k); return true; });
  const vocab = [...VOCAB, ...vocabIA];
  // Las lecciones escritas con IA se guardan aparte (clase 'leccion') y sustituyen a su esbozo.
  const genL = new Map((gen.leccion || []).map((l) => [l.id, l]));
  const conGen = (p) => ({ ...p, modulos: p.modulos.map((m) => ({ ...m, lecciones: m.lecciones.map((l) => (l.bloques ? l : genL.get(l.id) || l)) })) });
  const programas = [...PROGRAMAS.map((p) => conGen({ ...p, incluido: true })), ...(gen.programa || []).map((p) => conGen({ ...p, ia: true }))];
  const lecciones = new Map();
  for (const p of programas) p.modulos.forEach((m, mi) => m.lecciones.forEach((l, li) => lecciones.set(l.id, { leccion: l, programa: p, modulo: mi, pos: li })));
  const sims = [...SIMULACIONES, ...(gen.sim || []).map((s) => ({ ...s, ia: true }))];
  return {
    mente: MENTE, usoVocab: USO_VOCAB, practVocab: PRACTICA_VOCAB, aplicar: APLICAR,
    vocab, vocabIA: vocabIA.length, palabras: PALABRAS_EN, frases: FRASES_EN, preguntas: PREGUNTAS, programas, lecciones, sims,
    vocabPor: new Map(vocab.map((v) => [v.p, v])),
    enPor: new Map([...PALABRAS_EN, ...FRASES_EN].map((x) => [x.en, x])),
    preguntaPor: new Map(PREGUNTAS.map((q) => [q.id, q])),
    programaPor: new Map(programas.map((p) => [p.id, p])),
    simPor: new Map(sims.map((s) => [s.id, s])),
  };
}
export const useCatalogo = (gen) => useMemo(() => construirCatalogo(gen), [gen]);

// Lecciones de un programa en orden, con su estado.
export const leccionesDe = (prog) => prog.modulos.flatMap((m) => m.lecciones);
export const esCompleta = (l) => Array.isArray(l.bloques);
export function estadoPrograma(prog, p) {
  const ls = leccionesDe(prog); const hechas = ls.filter((l) => p.lecciones[l.id]?.fin).length;
  const siguiente = ls.find((l) => !p.lecciones[l.id]?.fin) || null;
  return { total: ls.length, hechas, siguiente, terminado: ls.length > 0 && hechas === ls.length, empezado: ls.some((l) => p.lecciones[l.id]) };
}

// Pantallas de una lección: un bloque por pantalla; los textos largos se parten de dos en dos párrafos.
// El cierre siempre es: resumen → comprobación → «aplícalo» (reto y cuándo usarlo).
export function pantallas(l) {
  const out = []; const fin = [];
  l.bloques.forEach((b, bi) => {
    if (b.t === 'reto') return fin.push({ bi, tipo: 'aplica' });
    if (b.t === 'resumen' || b.t === 'consolida') return fin.push({ bi });
    if ((b.t === 'texto') && b.p.length > 2) { for (let k = 0; k < b.p.length; k += 2) out.push({ bi, desde: k, hasta: k + 2 }); return; }
    out.push({ bi });
  });
  const orden = { resumen: 0, consolida: 1, reto: 2 };
  return [...out, ...fin.sort((a, b) => orden[l.bloques[a.bi].t] - orden[l.bloques[b.bi].t])];
}
// Minutos de lectura del recorrido principal (lo opcional, «Profundiza» más allá del primer párrafo, no cuenta).
export function minutosLeccion(l) {
  if (!l.bloques) return null;
  let palabras = 0; let inter = 0;
  for (const b of l.bloques) {
    if (b.t === 'profundiza') { palabras += (b.titulo || '').split(' ').length + b.p[0].split(/\s+/).length; continue; }
    if (['elige', 'clasifica', 'ordena', 'verdad', 'consolida'].includes(b.t)) inter++;
    palabras += JSON.stringify(b).replace(/"[a-z]+":/g, ' ').split(/\s+/).length;
  }
  return Math.max(3, Math.round(palabras / 220 + inter * 0.25));
}
