// Repetición espaciada (variante sencilla de SM-2). Cada elemento: 'tipo:ref' → { tipo, ref, due, int, ease, reps, fallos, ult, nota }.
// Tipos: vocab (ref = palabra), en (palabra inglesa), fr (frase inglesa), concepto (ref = 'leccion#i'), pregunta (ref = id de lección: su consolidación).
import { sumarDias } from '../lib/util.js';

export const NOTAS = [
  { v: 0, t: 'Otra vez', c: 'mal' },
  { v: 1, t: 'Difícil', c: 'dificil' },
  { v: 2, t: 'Bien', c: 'bien' },
  { v: 3, t: 'Fácil', c: 'facil' },
];

export function anadir(p, tipo, ref, fecha, dentro = 1) {
  const k = `${tipo}:${ref}`;
  if (!p.repaso[k]) p.repaso[k] = { tipo, ref, due: sumarDias(fecha, dentro), int: 0, ease: 2.5, reps: 0, fallos: 0, ult: null, nota: null, creado: fecha };
}

export function calificar(it, nota, fecha) {
  let { int, ease, reps, fallos } = it;
  if (nota === 0) { int = 1; reps = 0; fallos += 1; ease = Math.max(1.3, ease - 0.2); }
  else if (nota === 1) { int = Math.max(1, Math.round((int || 1) * 1.2)); ease = Math.max(1.3, ease - 0.15); reps += 1; }
  else if (nota === 2) { int = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(int * ease); reps += 1; }
  else { int = reps === 0 ? 3 : Math.round(Math.max(int, 1) * ease * 1.3); ease = Math.min(3, ease + 0.15); reps += 1; }
  int = Math.min(int, 365);
  return { ...it, int, ease, reps, fallos, ult: fecha, nota, due: sumarDias(fecha, int) };
}

// Pendientes hoy, primero los más atrasados.
export const pendientes = (p, fecha) => Object.entries(p.repaso).filter(([, x]) => x.due <= fecha).sort((a, b) => a[1].due.localeCompare(b[1].due)).map(([k, x]) => ({ k, ...x }));
export const proximos = (p, fecha, dias = 7) => Object.values(p.repaso).filter((x) => x.due > fecha && x.due <= sumarDias(fecha, dias)).length;
export const dificiles = (p) => Object.entries(p.repaso).filter(([, x]) => x.fallos >= 2 || x.nota === 1 || x.ease < 2).map(([k, x]) => ({ k, ...x }));
// Palabras recordadas: repasadas al menos una vez y la última con «Bien» o «Fácil».
export const recordadas = (p, tipo = 'vocab') => Object.values(p.repaso).filter((x) => x.tipo === tipo && x.reps > 0 && x.nota >= 2).length;
