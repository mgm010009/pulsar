// Guardado en el dispositivo (IndexedDB). Dos partes separadas:
//  · progreso: lo que haces tú (historiales, lecciones, repasos, sesiones). Un único registro.
//  · contenido generado con IA: programas, lecciones, palabras y simulaciones nuevas. Un registro por elemento.
// El contenido incluido en la app vive en src/content y nunca se mezcla con el progreso.
import { useSyncExternalStore } from 'react';
import { hoy } from '../lib/util.js';

const DB = 'pulsar';
export const VERSION_DATOS = 1;

export const progresoVacio = () => ({
  v: VERSION_DATOS, creado: hoy(),
  ajustes: { nombre: '', iaModelo: 'claude-opus-5-5', iaClave: '' },
  dias: {},            // fecha → { vocab: [claves], en: { p, f }, q: id, hecho: { vocab, ingles, calculo, pregunta }, seg: segundos de actividad }
  vistos: { vocab: {}, en: {}, fr: {}, q: {} },   // clave → { f: fecha, x?: true si se descartó }
  favoritos: { vocab: [], q: [], lecciones: [], conceptos: [] },
  calculo: { nivel: { rapidas: 1, combinadas: 1, desafio: 1, mente: 1 }, niveles: {}, sesiones: [], recientes: [] },   // niveles: modo → nivel → { mejor, veces, ult }
  lecciones: {},       // id → { inicio, fin?, paso, resp: { índice: respuesta }, aciertos, total }
  ultimaLeccion: null,
  programas: [],       // ids de programas activos
  sims: [],            // { id, fecha, final, valoracion, marcas }
  repaso: {},          // 'tipo:ref' → { tipo, ref, due, int, ease, reps, fallos, ult, creado }
  notas: [],           // { id, fecha, texto, ref?, titulo? }
  usadas: [],          // palabras usadas en la vida real: { p, fecha, donde, frase? }
  relaciones: {},      // concepto → texto de la IA
});

let db;
let estado = { listo: false, error: null, p: progresoVacio(), gen: {} };
const oyentes = new Set();
const avisar = () => oyentes.forEach((f) => f());

export const useDatos = () => useSyncExternalStore((f) => { oyentes.add(f); return () => oyentes.delete(f); }, () => estado);
export const datos = () => estado;

const pedir = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });

// Rellena campos que falten si el progreso es de una versión anterior.
export function completar(p) {
  const base = progresoVacio();
  const out = { ...base, ...p };
  for (const k of ['ajustes', 'vistos', 'favoritos', 'calculo']) out[k] = { ...base[k], ...(p[k] || {}) };
  out.calculo.nivel = { ...base.calculo.nivel, ...(p.calculo?.nivel || {}) };
  for (const k of Object.keys(base.vistos)) out.vistos[k] ||= {};
  for (const k of Object.keys(base.favoritos)) out.favoritos[k] ||= [];
  return out;
}

export async function abrir() {
  try {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('contenido', { keyPath: 'id' }); };
    db = await pedir(r);
    db.onversionchange = () => db.close();
    const t = db.transaction(['kv', 'contenido']);
    const [p, gen] = await Promise.all([pedir(t.objectStore('kv').get('progreso')), pedir(t.objectStore('contenido').getAll())]);
    estado = { listo: true, error: null, p: completar(p || {}), gen: agrupar(gen) };
  } catch (e) { estado = { ...estado, listo: true, error: e }; }
  avisar();
}
const agrupar = (l) => { const g = {}; for (const x of l) (g[x.clase] ||= []).push(x); return g; };

let pendiente = null;
let alFallar = () => {};
export const onFallo = (f) => { alFallar = f; };
function guardarProgreso() {
  clearTimeout(pendiente);
  pendiente = setTimeout(() => {
    if (!db) return;
    const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put(estado.p, 'progreso');
    t.onerror = () => alFallar(t.error);
  }, 250);
}
// Guarda ya (al cerrar o esconder la app).
export function guardarAhora() { if (pendiente) { clearTimeout(pendiente); pendiente = null; if (db) db.transaction('kv', 'readwrite').objectStore('kv').put(estado.p, 'progreso'); } }

// Cambia el progreso: fn recibe una copia que puede modificar libremente.
export function actualizar(fn) {
  const p = structuredClone(estado.p);
  const r = fn(p);
  estado = { ...estado, p: r || p };
  avisar(); guardarProgreso();
}

// Contenido generado: { id, clase: 'programa'|'vocab'|'sim'|'relacion', ... }
export async function guardarContenido(items) {
  const g = { ...estado.gen };
  for (const x of items) g[x.clase] = [...(g[x.clase] || []).filter((y) => y.id !== x.id), x];
  estado = { ...estado, gen: g }; avisar();
  if (!db) return;
  await new Promise((ok, no) => { const t = db.transaction('contenido', 'readwrite'); const s = t.objectStore('contenido'); for (const x of items) s.put(x); t.oncomplete = ok; t.onerror = () => no(t.error); });
}
export async function borrarContenido(item) {
  estado = { ...estado, gen: { ...estado.gen, [item.clase]: (estado.gen[item.clase] || []).filter((y) => y.id !== item.id) } }; avisar();
  if (db) db.transaction('contenido', 'readwrite').objectStore('contenido').delete(item.id);
}

// Copia de seguridad: todo menos la clave de IA.
export function exportar() {
  const p = structuredClone(estado.p); p.ajustes.iaClave = '';
  return JSON.stringify({ app: 'pulsar', version: VERSION_DATOS, fecha: new Date().toISOString(), progreso: p, contenido: Object.values(estado.gen).flat() });
}
export async function importar(texto) {
  const d = JSON.parse(texto);
  if (d.app !== 'pulsar' || !d.progreso) throw new Error('Este archivo no es una copia de Púlsar.');
  const clave = estado.p.ajustes.iaClave;
  const p = completar(d.progreso); p.ajustes.iaClave = clave;
  estado = { ...estado, p }; guardarProgreso(); guardarAhora();
  if (Array.isArray(d.contenido) && d.contenido.length) await guardarContenido(d.contenido);
  avisar();
}
