// Comprueba todo el contenido de src/content: formato, longitudes, duplicados y recuentos.
// Uso: node scripts/validar.mjs [carpeta]   (p. ej. «programas» para mirar solo esa parte)
import { readdirSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content');
const solo = process.argv[2];
const errores = [];
const avisos = [];
const mal = (donde, msg) => errores.push(`${donde}: ${msg}`);
const ojo = (donde, msg) => avisos.push(`${donde}: ${msg}`);
export const clave = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ0-9 ]/g, '').replace(/\s+/g, ' ').trim();

async function cargar(carpeta) {
  const dir = join(RAIZ, carpeta);
  if (!existsSync(dir)) return [];
  const out = [];
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.js')).sort()) {
    try { out.push([f, (await import(pathToFileURL(join(dir, f)).href)).default]); } catch (e) { mal(`${carpeta}/${f}`, `no se puede cargar: ${e.message}`); }
  }
  return out;
}
const txt = (v, min, max) => typeof v === 'string' && v.trim().length >= min && v.length <= max;
const palabras = (o) => JSON.stringify(o).split(/\s+/).length;

const TIPOS = ['sust', 'adj', 'verbo', 'adv', 'conector', 'expresion', 'locucion'];
const CATS = ['emociones', 'personalidad', 'conducta', 'pensamiento', 'relaciones', 'discurso', 'general'];
async function vocabulario() {
  const vistos = new Map(); let total = 0; const porTipo = {};
  for (const [f, lista] of await cargar('vocabulario')) {
    if (!Array.isArray(lista)) { mal(f, 'no es una lista'); continue; }
    lista.forEach((v, i) => {
      const d = `vocabulario/${f}#${i} «${v?.p}»`;
      if (!txt(v.p, 2, 60)) mal(d, 'p'); if (!txt(v.d, 40, 200)) mal(d, `d (${v.d?.length})`); if (!txt(v.e, 35, 230)) mal(d, `e (${v.e?.length})`);
      if (!TIPOS.includes(v.t)) mal(d, `t «${v.t}»`); if (!CATS.includes(v.c)) mal(d, `c «${v.c}»`); if (![1, 2, 3].includes(v.n)) mal(d, 'n');
      const k = clave(v.p || '');
      if (vistos.has(k)) mal(d, `repetida (también en ${vistos.get(k)})`); else vistos.set(k, f);
      total++; porTipo[v.t] = (porTipo[v.t] || 0) + 1;
    });
  }
  console.log(`Vocabulario: ${total} (${Object.entries(porTipo).map(([k, v]) => `${k} ${v}`).join(', ')})`);
}

async function ingles() {
  for (const [f, lista] of await cargar('ingles')) {
    const vistos = new Set();
    lista.forEach((v, i) => {
      const d = `ingles/${f}#${i} «${v?.en}»`;
      if (!txt(v.en, 2, 140) || !txt(v.es, 2, 160)) mal(d, 'en/es'); if (![1, 2, 3, 4].includes(v.n)) mal(d, 'n');
      const k = clave(v.en || ''); if (vistos.has(k)) mal(d, 'repetida'); vistos.add(k);
    });
    console.log(`Inglés ${f}: ${lista.length}`);
  }
}

const AREAS_Q = ['psicologia', 'conducta', 'filosofia', 'emociones', 'sociedad', 'critico', 'ciencia', 'cultura'];
async function preguntas() {
  const ids = new Set(); const qs = new Set(); let n = 0;
  for (const [f, lista] of await cargar('preguntas')) {
    lista.forEach((q, i) => {
      const d = `preguntas/${f}#${i} ${q?.id}`;
      if (!q.id || ids.has(q.id)) mal(d, 'id vacío o repetido'); ids.add(q.id);
      if (!txt(q.q, 15, 160) || !q.q.startsWith('¿')) mal(d, 'q'); if (qs.has(clave(q.q || ''))) mal(d, 'pregunta repetida'); qs.add(clave(q.q || ''));
      if (!AREAS_Q.includes(q.a)) mal(d, `a «${q.a}»`); if (!['ciencia', 'debate', 'filosofia'].includes(q.nivel)) mal(d, 'nivel');
      if (!Array.isArray(q.r) || q.r.length < 2 || q.r.length > 4) mal(d, 'r: 2-4 párrafos'); else { const w = q.r.join(' ').split(/\s+/).length; if (w < 90 || w > 300) ojo(d, `${w} palabras`); }
      if (!txt(q.idea, 15, 200)) mal(d, 'idea'); n++;
    });
  }
  console.log(`Preguntas: ${n}`);
}

import { validarLeccion as vl, validarSim as vs } from '../src/content/formato.js';
export const AREAS = ['emocional', 'social', 'critico', 'comunicacion', 'psicologia', 'fortaleza'];
function validarLeccion(l, d) { const r = vl(l); r.errores.forEach((e) => mal(d, e)); r.avisos.forEach((e) => ojo(d, e)); return r.tipo; }
async function programas() {
  const ids = new Set(); const cuenta = { completa: 0, esbozo: 0 }; const porArea = {};
  for (const [f, p] of await cargar('programas')) {
    const d = `programas/${f}`;
    if (!p?.id || ids.has(p.id)) mal(d, 'id del programa'); ids.add(p.id);
    if (!AREAS.includes(p.area)) mal(d, `área «${p.area}»`); if (!p.titulo || !p.descripcion || ![1, 2, 3].includes(p.nivel)) mal(d, 'título, descripción o nivel');
    if (!Array.isArray(p.modulos) || !p.modulos.length) { mal(d, 'sin módulos'); continue; }
    porArea[p.area] = (porArea[p.area] || 0) + 1;
    for (const m of p.modulos) for (const l of m.lecciones || []) {
      if (ids.has(l.id)) mal(d, `lección repetida ${l.id}`); ids.add(l.id);
      if (!l.id?.startsWith(`${p.id}-`)) mal(d, `id de lección ${l.id} debe empezar por ${p.id}-`);
      const r = validarLeccion(l, `${d} ${l.id}`); if (r) cuenta[r]++;
    }
  }
  console.log(`Programas: ${ids.size ? Object.entries(porArea).map(([a, n]) => `${a} ${n}`).join(', ') : 0} · lecciones completas ${cuenta.completa}, esbozadas ${cuenta.esbozo}`);
}

function validarSim(s, d) { const r = vs(s); r.errores.forEach((e) => mal(d, e)); r.avisos.forEach((e) => ojo(d, e)); }
async function simulaciones() {
  const ids = new Set(); let n = 0;
  for (const [f, lista] of await cargar('simulaciones')) for (const s of lista) {
    const d = `simulaciones/${f} ${s?.id}`; if (ids.has(s.id)) mal(d, 'id repetido'); ids.add(s.id); validarSim(s, d); n++;
  }
  console.log(`Simulaciones: ${n}`);
}

const CATS_M = ['logica', 'agilidad', 'psicologia', 'autocontrol', 'emprender', 'decision', 'etica'];
async function mente() {
  const ids = new Set(); let n = 0;
  for (const [f, l] of await cargar('mente')) for (const q of l) {
    const d = `mente/${f} ${q?.id}`; if (!q.id || ids.has(q.id)) mal(d, 'id'); ids.add(q.id);
    if (!CATS_M.includes(q.cat)) mal(d, 'cat'); if (![1, 2, 3, 4, 5].includes(q.n)) mal(d, 'n');
    if (!txt(q.q, 10, 230) || !Array.isArray(q.op) || q.op.length < 3 || q.op.length > 4 || !q.op.every((o) => txt(o, 1, 95)) || !(q.ok >= 0 && q.ok < q.op.length) || !txt(q.exp, 10, 300)) mal(d, 'formato'); n++;
  }
  console.log(`Mente: ${n}`);
}
async function extras() {
  const { default: ap } = await import(pathToFileURL(join(RAIZ, 'aplicar.js')).href);
  for (const [k, v] of Object.entries(ap)) if (!txt(v.cuando, 10, 140) || !txt(v.como, 10, 220) || !txt(v.senal, 5, 110)) mal(`aplicar ${k}`, 'formato');
  const usos = Object.assign({}, ...(await cargar('vocabulario-uso')).map(([, o]) => o));
  const vocab = (await cargar('vocabulario')).flatMap(([, l]) => l);
  const pract = Object.assign({}, ...(await cargar('vocabulario-practica')).map(([, o]) => o));
  for (const v of vocab) { const x = pract[v.p]; if (!x) { ojo('vocabulario-practica', `falta «${v.p}»`); continue; } if (!x.hueco?.includes('___') || !x.forma || x.distractores?.length !== 3 || x.distractores.includes(x.forma) || !txt(x.corta, 10, 80) || !x.plantilla?.includes('___')) mal(`práctica «${v.p}»`, 'formato'); }
  const sin = vocab.filter((v) => !usos[v.p]).length; if (sin) ojo('vocabulario-uso', `${sin} palabras sin «en vez de»`);
  console.log(`Aplicar: ${Object.keys(ap).length} lecciones · Uso de vocabulario: ${Object.keys(usos).length}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const partes = { vocabulario, ingles, preguntas, programas, simulaciones, mente, extras };
  for (const [k, f] of Object.entries(partes)) if (!solo || solo === k) await f();
  for (const a of avisos.slice(0, 40)) console.log('  aviso', a);
  if (avisos.length > 40) console.log(`  … y ${avisos.length - 40} avisos más`);
  for (const e of errores.slice(0, 80)) console.log('  ERROR', e);
  console.log(errores.length ? `\n${errores.length} errores` : '\nTodo correcto');
  process.exit(errores.length ? 1 : 0);
}
