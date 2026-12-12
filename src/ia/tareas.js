// Lo que la IA hace en Púlsar. Cada tarea pide JSON estructurado, lo valida con las mismas reglas que el contenido incluido
// y, si falla, lo pide una vez más indicando los errores. Lo generado se guarda y se reutiliza: nunca se regenera al abrir.
import FORMATO from '../../FORMATO.md?raw';
import { pedir, leerJSON } from './cliente.js';
import { validarLeccion, validarSim, validarVocab, AREAS_IDS } from '../content/formato.js';
import { AREAS } from '../content/areas.js';
import { leccionesDe } from '../data/catalogo.js';
import { clave, raiz, uid } from '../lib/util.js';

const EDITOR = `Eres el equipo editorial de Púlsar, una app personal de evolución personal y aprendizaje que se lee en un iPhone. Escribes en español de España, de tú, sin marcar el género de quien lee, con rigor: distingues hechos científicos, hipótesis y opiniones; no inventas datos, estudios ni citas; evitas la pseudociencia y no presentas como demostrado lo que no lo está. Contenido profundo y práctico, nunca genérico ni de relleno. Respondes solo con JSON válido, sin texto alrededor.`;

async function conReintento(clave, op, validar) {
  let txt = await pedir(clave, op); let obj; let err;
  try { obj = leerJSON(txt); err = validar(obj); } catch (e) { err = [e.message]; }
  if (!err.length) return obj;
  txt = await pedir(`${clave}:2`, { ...op, mensaje: `${op.mensaje}\n\nTu respuesta anterior tenía estos errores de formato; corrígelos y devuelve el JSON completo:\n- ${err.slice(0, 15).join('\n- ')}\n\nRespuesta anterior:\n${txt.slice(0, 30000)}` });
  obj = leerJSON(txt); err = validar(obj);
  if (err.length) throw new Error(`La IA no ha cumplido el formato (${err[0]}). Vuelve a intentarlo.`);
  return obj;
}

// 1. Proponer un programa a partir de una petición en lenguaje natural.
export async function proponerPrograma(peticion, cat) {
  const existentes = cat.programas.map((p) => `- ${p.titulo} (${p.area})`).join('\n');
  const mensaje = `Quien usa la app pide: «${peticion}»\n\nDiseña un itinerario de aprendizaje estructurado y progresivo sobre ese tema. Devuelve:\n{ "area": una de ${JSON.stringify(AREAS_IDS)} (usa "libre" si no encaja en ninguna: ${Object.entries(AREAS).map(([k, a]) => `${k} = ${a.largo}`).join('; ')}), "titulo", "descripcion" (1-2 frases), "nivel": 1|2|3, "modulos": [{ "titulo", "lecciones": [{ "titulo", "objetivo": "qué se aprende, una frase concreta" }] }] }\nEntre 2 y 4 módulos y entre 2 y 4 lecciones por módulo, de lo básico a lo aplicado, con ejemplos reales y ejercicios en mente. Títulos que digan algo, no «Introducción a X». Evita repetir estos programas que ya existen:\n${existentes}`;
  const val = (o) => { const e = []; if (!AREAS_IDS.includes(o.area)) e.push('area'); if (!o.titulo || !o.descripcion) e.push('titulo/descripcion'); if (![1, 2, 3].includes(o.nivel)) e.push('nivel'); if (!Array.isArray(o.modulos) || o.modulos.length < 2) e.push('modulos'); else o.modulos.forEach((m, i) => { if (!m.titulo || !Array.isArray(m.lecciones) || !m.lecciones.length || m.lecciones.some((l) => !l.titulo || !l.objetivo)) e.push(`módulo ${i}`); }); return e; };
  const o = await conReintento(`prog:${peticion}`, { sistema: EDITOR, mensaje, max: 6000 }, val);
  return { ...o, peticion };
}
// Pone ids definitivos a un programa propuesto (y quizá editado).
export function fijarIds(o) {
  const base = clave(o.titulo).split(' ').filter((w) => w.length > 3).slice(0, 3).join('-') || 'tema';
  const id = `ia-${base}-${uid().slice(-4)}`; let n = 0;
  return { id, clase: 'programa', area: o.area === 'libre' ? 'libre' : o.area, titulo: o.titulo.trim(), descripcion: o.descripcion.trim(), nivel: o.nivel, peticion: o.peticion, creado: Date.now(), modulos: o.modulos.filter((m) => m.lecciones.length).map((m) => ({ titulo: m.titulo.trim(), lecciones: m.lecciones.map((l) => ({ id: `${id}-${++n}`, titulo: l.titulo.trim(), objetivo: (l.objetivo || '').trim() })) })) };
}

// 2. Escribir una lección de un programa (incluido o propio) a partir de su esbozo.
export async function generarLeccion(info, p) {
  const { leccion, programa } = info;
  const todas = leccionesDe(programa);
  const pos = todas.findIndex((l) => l.id === leccion.id);
  const antes = todas.slice(0, pos).map((l) => `- ${l.titulo}${l.objetivo ? `: ${l.objetivo}` : ''}`).join('\n') || '(es la primera)';
  const despues = todas.slice(pos + 1).map((l) => `- ${l.titulo}`).join('\n') || '(es la última)';
  const hechas = Object.keys(p.lecciones).filter((k) => p.lecciones[k].fin).length;
  const mensaje = `Escribe la lección completa «${leccion.titulo}» (id "${leccion.id}").\nObjetivo: ${leccion.objetivo || 'el que indica el título'}\nPrograma: ${programa.titulo} — ${programa.descripcion}\nÁrea: ${AREAS[programa.area]?.largo || 'tema propio'}. Nivel ${programa.nivel}.\nLecciones anteriores del programa (no repitas su contenido, puedes apoyarte en él):\n${antes}\nLecciones posteriores (no adelantes su contenido):\n${despues}\nQuien lee ha completado ${hechas} lecciones en la app.\n\nSigue exactamente este formato (sección «Lección» y «Bloques»):\n${FORMATO}\n\nDevuelve solo el objeto de la lección: { "id": "${leccion.id}", "titulo", "minutos", "visual", "bloques": [...] }. Entre 10 y 13 bloques y 750-1100 palabras: se lee en unos 5 minutos sin contar el bloque «profundiza» (que es opcional), así que pon lo esencial fuera de él. Al menos un bloque «evidencia» si hay psicología, ciencia o filosofía de por medio. Termina en reto, resumen y consolida.`;
  const l = await conReintento(`lec:${leccion.id}`, { sistema: EDITOR, mensaje, max: 16000 }, (o) => validarLeccion(o).errores);
  return { ...l, id: leccion.id, objetivo: leccion.objetivo, generada: Date.now() };
}

// 3. Ampliar el repertorio de vocabulario sin repetir nada de lo que ya existe.
export async function ampliarVocabulario(cat, n = 40) {
  const raices = new Set(cat.vocab.map((v) => raiz(v.p)));
  const muestra = cat.vocab.map((v) => v.p).sort(() => Math.random() - 0.5).slice(0, 400).join(', ');
  const mensaje = `Propón ${n} palabras y expresiones nuevas para el vocabulario diario. Criterios: cultas, útiles y relativamente poco habituales, de dificultad intermedia y media-alta, para alguien que ya domina el vocabulario cotidiano; que mejoren la precisión al expresarse y se puedan usar de verdad en conversaciones, debates y textos (emociones, personalidad, conducta, pensamiento, relaciones, discurso). Nada de palabras muy comunes, infantiles, técnicas, arcaicas ni extravagantes. Mezcla equilibrada de sustantivos, adjetivos, verbos, adverbios, conectores, expresiones y locuciones.\n\nFormato de cada una (sección «Vocabulario español»):\n${FORMATO.split('## Inglés')[0]}\n\nYa existen estas (y muchas más; no repitas ninguna ni variantes suyas): ${muestra}\n\nDevuelve un array JSON.`;
  const l = await conReintento(`vocab:${Date.now()}`, { sistema: EDITOR, mensaje, max: 12000 }, (o) => (Array.isArray(o) && o.length >= 5 ? [] : ['debe ser un array de al menos 5']));
  const vistas = new Set();
  return l.filter((v) => !validarVocab(v).length).map((v) => ({ ...v, p: v.p.trim() })).filter((v) => { const r = raiz(v.p); if (raices.has(r) || vistas.has(r)) return false; vistas.add(r); return true; });
}

// 4. Crear una simulación adaptada a lo que se ha aprendido.
export async function generarSimulacion(areaId, cat, p) {
  const sabidas = Object.keys(p.lecciones).filter((k) => p.lecciones[k].fin).map((k) => cat.lecciones.get(k)).filter((x) => x && x.programa.area === areaId);
  const hechas = cat.sims.filter((s) => s.area === areaId).map((s) => `- ${s.titulo}: ${s.resumen}`).join('\n');
  const nivel = Math.min(3, 1 + Math.floor(sabidas.length / 3));
  const mensaje = `Crea una simulación interactiva nueva del área ${AREAS[areaId].largo}, nivel ${nivel}.\nLecciones que quien juega ya ha completado en esta área (apóyate en ellas y pon sus ids en "lecciones"):\n${sabidas.map((x) => `- ${x.leccion.id}: ${x.leccion.titulo}`).join('\n') || '(ninguna todavía: plantea una situación de iniciación y explica los conceptos en los finales)'}\nSimulaciones que ya existen (no las repitas):\n${hechas}\n\nFormato (sección «Simulaciones»):\n${FORMATO.split('## Simulaciones')[1]}\n\nLos personajes reaccionan de verdad a lo elegido; 2-4 decisiones, 3-5 finales con matices, 8-16 nodos. Devuelve solo el objeto JSON de la simulación, con "id": "sim-ia-…".`;
  const s = await conReintento(`sim:${areaId}:${Date.now()}`, { sistema: EDITOR, mensaje, max: 12000 }, (o) => validarSim(o).errores);
  return { ...s, id: `sim-ia-${uid()}`, area: areaId, nivel: s.nivel || nivel, clase: 'sim', creado: Date.now() };
}

// 5. Relacionar un concepto con otros aprendidos en áreas distintas.
export async function relacionar(concepto, otros) {
  const mensaje = `Concepto: «${concepto.termino}» — ${concepto.definicion} (de la lección «${concepto.leccion}», área ${concepto.area}).\nOtros conceptos que esta persona ha aprendido:\n${otros.slice(0, 60).map((o) => `- ${o.termino} (${o.area}): ${o.definicion}`).join('\n')}\n\nElige entre 2 y 4 de esos conceptos, preferiblemente de otras áreas, con los que tenga una relación real y útil. Devuelve { "relaciones": [{ "termino": exactamente como aparece arriba, "explicacion": 1-3 frases sobre cómo se conectan y cómo aprovecharlo en la vida diaria }] }. Si una relación es especulativa, dilo.`;
  const o = await conReintento(`rel:${concepto.termino}`, { sistema: EDITOR, mensaje, max: 3000 }, (x) => (Array.isArray(x?.relaciones) && x.relaciones.every((r) => r.termino && r.explicacion) ? [] : ['relaciones']));
  return o.relaciones;
}
