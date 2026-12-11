// Qué toca ahora: lección para continuar, programas activos y simulaciones adecuadas a lo aprendido.
import { esCompleta, estadoPrograma, leccionesDe } from './catalogo.js';

export function programasActivos(p, cat) {
  const ult = (prog) => Math.max(0, ...leccionesDe(prog).map((l) => p.lecciones[l.id]?.t || 0));
  return p.programas.map((id) => cat.programaPor.get(id)).filter(Boolean).sort((a, b) => ult(b) - ult(a));
}

// La lección que conviene hacer ahora. { leccion, programa, motivo }
export function siguienteLeccion(p, cat) {
  const u = p.ultimaLeccion && cat.lecciones.get(p.ultimaLeccion);
  if (u && !p.lecciones[u.leccion.id]?.fin) return { ...u, motivo: 'continuar' };
  for (const prog of programasActivos(p, cat)) {
    const sig = leccionesDe(prog).find((l) => !p.lecciones[l.id]?.fin);
    if (sig) return { leccion: sig, programa: prog, motivo: esCompleta(sig) ? 'siguiente' : 'generar' };
  }
  // Sin programas activos: el primer programa de iniciación que no esté terminado, empezando por autocontrol.
  const orden = ['emocional', 'fortaleza', 'critico', 'comunicacion', 'psicologia', 'social'];
  const cands = cat.programas.filter((x) => x.nivel === 1 && leccionesDe(x).some(esCompleta) && !estadoPrograma(x, p).terminado).sort((a, b) => orden.indexOf(a.area) - orden.indexOf(b.area));
  const prog = cands[0];
  if (prog) return { leccion: leccionesDe(prog).find((l) => !p.lecciones[l.id]?.fin), programa: prog, motivo: 'empezar' };
  return null;
}

// Simulaciones: relacionadas con lo aprendido primero; nivel acorde a cuánto se sabe del área.
export function simsRecomendadas(p, cat) {
  const hechas = new Set(p.sims.map((s) => s.id));
  const sabidas = new Set(Object.keys(p.lecciones).filter((k) => p.lecciones[k].fin));
  const porArea = {}; for (const id of sabidas) { const x = cat.lecciones.get(id); if (x) porArea[x.programa.area] = (porArea[x.programa.area] || 0) + 1; }
  return cat.sims.map((s) => {
    const rel = (s.lecciones || []).filter((id) => cat.lecciones.has(id));
    const vistas = rel.filter((id) => sabidas.has(id)).length;
    const preparada = !rel.length || vistas > 0 || s.nivel <= 1;
    const nivelOk = s.nivel <= 1 + Math.floor((porArea[s.area] || 0) / 2);
    const puntos = (preparada ? 10 : 0) + (nivelOk ? 5 : 0) + vistas * 2 - (hechas.has(s.id) ? 8 : 0) - s.nivel;
    return { sim: s, rel, vistas, preparada, nivelOk, hecha: hechas.has(s.id), puntos };
  }).sort((a, b) => b.puntos - a.puntos);
}

// Lecciones cuya consolidación se falló: conviene repasarlas.
export const paraReforzar = (p, cat) => Object.entries(p.lecciones).filter(([, x]) => x.fin && x.consolida === false).map(([id]) => cat.lecciones.get(id)).filter(Boolean);
