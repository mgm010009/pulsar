// La biblioteca se construye a partir de lo que has hecho: no copia contenido, lo referencia.
import { area } from '../content/areas.js';

export function conceptosAprendidos(p, cat) {
  const out = [];
  for (const [id, st] of Object.entries(p.lecciones)) {
    if (!st.fin) continue; const info = cat.lecciones.get(id); if (!info?.leccion.bloques) continue;
    info.leccion.bloques.forEach((b, bi) => { if (b.t === 'conceptos') b.items.forEach((c, j) => out.push({ k: `${id}#${bi}#${j}`, termino: c.termino, definicion: c.definicion, leccion: info.leccion.titulo, leccionId: id, area: info.programa.area, areaN: area(info.programa.area).corto, fecha: st.fin })); });
  }
  return out;
}
export function ideasAprendidas(p, cat) {
  const out = [];
  for (const [id, st] of Object.entries(p.lecciones)) {
    if (!st.fin) continue; const info = cat.lecciones.get(id); if (!info?.leccion.bloques) continue;
    const r = info.leccion.bloques.find((b) => b.t === 'resumen');
    r?.puntos.forEach((x, i) => out.push({ k: `${id}#i${i}`, texto: x, leccion: info.leccion.titulo, leccionId: id, area: info.programa.area, fecha: st.fin }));
  }
  return out;
}
export function reflexionesAprendidas(p, cat) {
  const out = [];
  for (const [id, st] of Object.entries(p.lecciones)) {
    if (!st.fin) continue; const info = cat.lecciones.get(id); if (!info?.leccion.bloques) continue;
    info.leccion.bloques.forEach((b, i) => { if (b.t === 'reflexion') out.push({ k: `${id}#r${i}`, frase: b.frase, texto: b.texto, leccion: info.leccion.titulo, leccionId: id, area: info.programa.area, fecha: st.fin }); });
  }
  return out;
}
// Busca un elemento del repaso para mostrarlo: { frente, detalle, extra, tipo }
export function verItemRepaso(it, cat) {
  if (it.tipo === 'vocab') { const v = cat.vocabPor.get(it.ref); return v && { etq: 'Vocabulario', frente: v.p, pista: '¿Qué significa? Intenta usarla en una frase.', detalle: v.d, extra: `«${v.e}»` }; }
  if (it.tipo === 'en' || it.tipo === 'fr') { const x = cat.enPor.get(it.ref); return x && { etq: it.tipo === 'en' ? 'Inglés · palabra' : 'Inglés · frase', frente: x.en, pista: '¿Cómo se dice en español?', detalle: x.es, lang: 'en' }; }
  if (it.tipo === 'concepto') {
    const [id, bi, j] = it.ref.split('#'); const info = cat.lecciones.get(id); const c = info?.leccion.bloques?.[bi]?.items?.[j];
    return c && { etq: `Concepto · ${area(info.programa.area).corto}`, frente: c.termino, pista: 'Explícalo con tus palabras antes de mirar.', detalle: c.definicion, extra: `De «${info.leccion.titulo}»` };
  }
  if (it.tipo === 'pregunta') {
    const info = cat.lecciones.get(it.ref); const b = info?.leccion.bloques?.at(-1);
    return b?.t === 'consolida' && { etq: `Lección · ${area(info.programa.area).corto}`, frente: b.pregunta, opciones: b.opciones, ok: b.ok, pista: 'Elige una respuesta.', detalle: `${b.opciones[b.ok]}. ${b.explicacion}`, extra: `De «${info.leccion.titulo}»` };
  }
  return null;
}
