import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { azar, clave, raiz, sumarDias } from '../src/lib/util.js';
import { evaluar, generar, esCorrecta, leerRespuesta, siguienteNivel } from '../src/lib/calculo.js';
import { prepararDia, cambiarPalabra, renovarPalabras, cambiarIngles, quedanPalabras, GRUPOS_VOCAB } from '../src/data/diario.js';
import { anadir, calificar, pendientes } from '../src/data/repaso.js';
import { progresoVacio } from '../src/data/store.js';

const cargar = async (dir) => (await Promise.all(readdirSync(new URL(`../src/content/${dir}/`, import.meta.url)).map((f) => import(`../src/content/${dir}/${f}`)))).flatMap((m) => m.default);
const rep = { vocab: await cargar('vocabulario'), palabras: (await import('../src/content/ingles/palabras.js')).default, frases: (await import('../src/content/ingles/frases.js')).default, preguntas: await cargar('preguntas') };

test('el evaluador respeta la prioridad de operaciones', () => {
  assert.equal(evaluar('2 + 3 × 4'), 14);
  assert.equal(evaluar('(2 + 3) × 4'), 20);
  assert.equal(evaluar('20 − 12 ÷ 4 × 2'), 14);
  assert.equal(evaluar('−3 + 5'), 2);
});

test('las operaciones generadas tienen la respuesta exacta y sin decimales raros', () => {
  const r = azar(1);
  for (const modo of ['rapidas', 'combinadas', 'desafio']) for (let n = 1; n <= 10; n++) for (let i = 0; i < 80; i++) {
    const p = generar(modo, n, r);
    assert.ok(Number.isFinite(p.respuesta), `${modo} ${n}: ${p.texto}`);
    assert.ok(Math.abs(p.respuesta * 100 - Math.round(p.respuesta * 100)) < 1e-9);
    if (modo !== 'desafio') assert.ok(Math.abs(evaluar(p.texto) - p.respuesta) < 0.005, p.texto);
  }
});

test('la respuesta se lee con coma o punto', () => {
  assert.equal(leerRespuesta('0,75'), 0.75); assert.equal(leerRespuesta('-12'), -12); assert.equal(leerRespuesta('abc'), null);
  assert.ok(esCorrecta(9.6, { respuesta: 9.6 }));
});

test('la dificultad sube con tres aciertos rápidos y baja con dos fallos', () => {
  const ok = (nivel) => ({ ok: true, ms: 1000, nivel });
  assert.equal(siguienteNivel('rapidas', 3, [ok(3), ok(3), ok(3)]), 4);
  assert.equal(siguienteNivel('rapidas', 3, [ok(3), { ok: false, ms: 9000, nivel: 3 }, { ok: false, ms: 9000, nivel: 3 }]), 2);
});

test('variantes evidentes de una palabra se detectan', () => {
  assert.equal(raiz('Ecuánime'), raiz('ecuánimemente'));
  assert.equal(raiz('inmiscuirse'), raiz('inmiscuir'));
  assert.equal(clave('Aun así'), 'aun asi');
});

test('tres palabras nuevas al día, de tipos distintos, sin repetir en 60 días', () => {
  const p = progresoVacio(); const vistas = new Set(); let f = '2026-01-01';
  for (let d = 0; d < 60; d++) {
    prepararDia(p, f, rep);
    const ws = p.dias[f].vocab; assert.equal(ws.length, 3);
    const grupos = new Set(ws.map((w) => GRUPOS_VOCAB.findIndex((g) => g.includes(rep.vocab.find((v) => v.p === w).t))));
    assert.equal(grupos.size, 3, `${f}: ${ws}`);
    for (const w of ws) { assert.ok(!vistas.has(raiz(w)), `${w} repetida`); vistas.add(raiz(w)); }
    f = sumarDias(f, 1);
  }
  const q = quedanPalabras(rep.vocab, p); assert.ok(q <= rep.vocab.length - 180 && q > rep.vocab.length - 200, String(q));
});

test('cambiar una palabra conserva las demás y la descartada no vuelve', () => {
  const p = progresoVacio(); prepararDia(p, '2026-02-01', rep);
  const antes = [...p.dias['2026-02-01'].vocab];
  assert.ok(cambiarPalabra(p, '2026-02-01', 1, rep.vocab, 0.3));
  const despues = p.dias['2026-02-01'].vocab;
  assert.notEqual(despues[1], antes[1]);
  assert.deepEqual([despues[0], despues[2]], [antes[0], antes[2]]);
  assert.equal(p.vistos.vocab[clave(antes[1])].x, true);
  renovarPalabras(p, '2026-02-01', rep.vocab);
  for (let i = 0; i < 40; i++) prepararDia(p, sumarDias('2026-02-02', i), rep);
  const todas = Object.values(p.dias).flatMap((d) => d.vocab);
  assert.ok(!todas.includes(antes[1]));
});

test('el inglés cambia por separado y mantiene su traducción', () => {
  const p = progresoVacio(); prepararDia(p, '2026-03-01', rep);
  const { p: w, f } = p.dias['2026-03-01'].en;
  cambiarIngles(p, '2026-03-01', 'f', rep);
  assert.equal(p.dias['2026-03-01'].en.p, w); assert.notEqual(p.dias['2026-03-01'].en.f, f);
  assert.ok(rep.frases.find((x) => x.en === p.dias['2026-03-01'].en.f).es);
});

test('la pregunta del día cambia cada día y no se repite', () => {
  const p = progresoVacio(); const ids = new Set();
  for (let i = 0; i < 100; i++) { const f = sumarDias('2026-04-01', i); prepararDia(p, f, rep); assert.ok(!ids.has(p.dias[f].q)); ids.add(p.dias[f].q); }
});

test('el repaso espacia los intervalos según la respuesta', () => {
  const p = progresoVacio(); anadir(p, 'vocab', 'sagaz', '2026-05-01');
  assert.equal(p.repaso['vocab:sagaz'].due, '2026-05-02');
  assert.equal(pendientes(p, '2026-05-01').length, 0);
  assert.equal(pendientes(p, '2026-05-02').length, 1);
  let it = calificar(p.repaso['vocab:sagaz'], 2, '2026-05-02'); assert.equal(it.due, '2026-05-03');
  it = calificar(it, 2, '2026-05-03'); assert.equal(it.due, '2026-05-06');
  it = calificar(it, 3, '2026-05-06'); assert.ok(it.int > 3);
  const mal = calificar(it, 0, '2026-05-20'); assert.equal(mal.int, 1); assert.equal(mal.fallos, 1);
});

test('cada pregunta tiene su propio tiempo, mayor en niveles altos', async () => {
  const { limiteS, generarMente, MODOS } = await import('../src/lib/calculo.js');
  for (const m of Object.keys(MODOS)) assert.ok(limiteS(m, 10, { texto: '12 + 3', q: 'x'.repeat(120), op: ['a', 'b', 'c'], n: 5 }) > limiteS(m, 1, { texto: '12 + 3', q: 'x'.repeat(120), op: ['a', 'b', 'c'], n: 1 }));
  const pool = [...(await import('../src/content/mente/razonar.js')).default, ...(await import('../src/content/mente/estrategia.js')).default];
  const r = azar(3); const vistas = new Set(); const cats = [];
  for (let i = 0; i < 8; i++) { const q = generarMente(pool, 6, r, vistas, cats); assert.ok(!vistas.has(q.id)); vistas.add(q.id); cats.push(q.tipo); assert.ok(Math.abs(q.n - 3) <= 1); }
  assert.ok(new Set(cats).size >= 6, 'categorías variadas en una sesión');
});

test('un día guardado con cinco palabras pasa a las tres fijadas y las otras vuelven al repertorio', () => {
  const p = progresoVacio(); const f = '2026-12-12';
  p.dias[f] = { hecho: {}, seg: 0, vocab: ['pendenciero', 'dogmático', 'amonestar', 'evasiva', 'en contrapartida'] };
  for (const w of p.dias[f].vocab) p.vistos.vocab[clave(w)] = { f };
  prepararDia(p, f, rep);
  assert.deepEqual(p.dias[f].vocab, ['dogmático', 'evasiva', 'en contrapartida']);
  assert.ok(!p.vistos.vocab[clave('pendenciero')] && !p.vistos.vocab[clave('amonestar')]);
  prepararDia(p, f, rep); assert.equal(p.dias[f].vocab.length, 3);
  assert.ok(cambiarPalabra(p, f, 0, rep.vocab, 0.5)); prepararDia(p, f, rep);
  assert.notEqual(p.dias[f].vocab[0], 'dogmático', 'tras cambiar una, no se vuelve a forzar');
});
