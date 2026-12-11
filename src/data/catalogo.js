// Catálogo completo: contenido incluido + contenido generado con IA y guardado en el dispositivo.
import { useMemo } from 'react';
import { FRASES_EN, PALABRAS_EN, PREGUNTAS, PROGRAMAS, SIMULACIONES, VOCAB } from '../content/index.js';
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
