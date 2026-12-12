// Elección del contenido de cada día, sin repeticiones. Funciones puras: reciben el progreso (que modifican) y los repertorios.
import { azar, barajar, clave, diasEntre, raiz, sumarDias } from '../lib/util.js';

export const N_VOCAB = 3;   // palabras nuevas al día
// Palabras fijadas a mano para un día concreto (las demás de ese día se devuelven al repertorio).
export const FIJADAS = { '2026-12-12': ['dogmático', 'evasiva', 'en contrapartida'] };
export const GRUPOS_VOCAB = [['adj'], ['sust'], ['verbo'], ['conector', 'adv'], ['expresion', 'locucion']];
export const grupoDe = (t) => GRUPOS_VOCAB.findIndex((g) => g.includes(t));

// Peso de cada dificultad según cuántos días se lleva: progresión suave.
function pesoDificultad(n, dias) {
  const t = Math.min(1, dias / 150);
  return [0, 0.35 - 0.25 * t, 0.55, 0.1 + 0.25 * t][n] || 0.1;
}
function elegirPonderado(r, l, peso) { const tot = l.reduce((a, x) => a + peso(x), 0); let u = r() * tot; for (const x of l) { u -= peso(x); if (u <= 0) return x; } return l.at(-1); }

// Raíces ya vistas (para no dar «ecuánime» si ya salió «ecuánimemente»).
const raicesVistas = (vistos, pool) => { const s = new Set(); const porClave = new Map(pool.map((v) => [clave(v.p), v.p])); for (const k of Object.keys(vistos)) s.add(raiz(porClave.get(k) || k)); return s; };

export function candidatosVocab(pool, vistos, excluir = []) {
  const raices = raicesVistas(vistos, pool); excluir.forEach((p) => raices.add(raiz(p)));
  return pool.filter((v) => !vistos[clave(v.p)] && !raices.has(raiz(v.p)));
}

function elegirVocab(pool, p, fecha, grupo, r, ya) {
  const dias = Object.values(p.dias).filter((d) => d.vocab).length;
  let cand = candidatosVocab(pool, p.vistos.vocab, ya);
  const delGrupo = cand.filter((v) => GRUPOS_VOCAB[grupo].includes(v.t));
  if (delGrupo.length) cand = delGrupo;
  if (cand.length) return elegirPonderado(r, cand, (v) => pesoDificultad(v.n, dias));
  // Sin palabras nuevas: la que se vio hace más tiempo (nunca una de los últimos 60 días).
  const viejas = pool.filter((v) => !ya.includes(v.p)).map((v) => [v, p.vistos.vocab[clave(v.p)]?.f || '0000-00-00']).filter(([, f]) => f === '0000-00-00' || diasEntre(f, fecha) > 60).sort((a, b) => a[1].localeCompare(b[1]));
  return viejas[0]?.[0] || null;
}
const marcar = (vistos, k, fecha, extra = {}) => { vistos[k] = { f: fecha, ...extra }; };

function elegirEn(pool, vistos, nivel, r) {
  const nuevas = pool.filter((x) => !vistos[clave(x.en)]);
  for (const cond of [(x) => x.n === nivel, (x) => x.n < nivel, (x) => x.n > nivel]) { const l = nuevas.filter(cond); if (l.length) return l[Math.floor(r() * l.length)]; }
  return [...pool].sort((a, b) => (vistos[clave(a.en)]?.f || '').localeCompare(vistos[clave(b.en)]?.f || ''))[0] || null;
}
export const nivelIngles = (p) => Math.min(4, 1 + Math.floor(Object.values(p.dias).filter((d) => d.en).length / 45));

function elegirPregunta(pool, p, fecha, r) {
  const ayer = p.dias[sumarDias(fecha, -1)]?.q; const areaAyer = pool.find((q) => q.id === ayer)?.a;
  const nuevas = pool.filter((q) => !p.vistos.q[q.id]);
  const otras = nuevas.filter((q) => q.a !== areaAyer);
  const l = otras.length ? otras : nuevas;
  if (l.length) return l[Math.floor(r() * l.length)];
  return [...pool].sort((a, b) => (p.vistos.q[a.id]?.f || '').localeCompare(p.vistos.q[b.id]?.f || ''))[0] || null;
}

export const diaVacio = () => ({ hecho: {}, seg: 0 });

// Prepara el día si falta algo. Devuelve true si ha cambiado.
export function prepararDia(p, fecha, rep) {
  const d = (p.dias[fecha] ||= diaVacio());
  const r = azar(`${fecha}:${Object.keys(p.vistos.vocab).length}`);
  let cambio = false;
  if (!d.vocab && rep.vocab.length) {
    d.vocab = [];
    for (const g of barajar([0, 1, 2, 3, 4], r).slice(0, N_VOCAB).sort((a, b) => a - b)) {
      const v = elegirVocab(rep.vocab, p, fecha, g, r, d.vocab); if (!v) continue;
      d.vocab.push(v.p); marcar(p.vistos.vocab, clave(v.p), fecha);
    }
    cambio = true;
  }
  // Días que se prepararon con más palabras (antes eran cinco) o con palabras fijadas: se ajustan y las sobrantes vuelven al repertorio.
  const fijadas = FIJADAS[fecha]?.filter((w) => rep.vocab.some((v) => v.p === w));
  if (d.vocab && ((fijadas?.length && d.vocab.join() !== fijadas.join() && !d.fijado) || d.vocab.length > N_VOCAB)) {
    const nuevas = fijadas?.length && !d.fijado ? fijadas : d.vocab.slice(0, N_VOCAB);
    for (const w of d.vocab) if (!nuevas.includes(w) && p.vistos.vocab[clave(w)]?.f === fecha) delete p.vistos.vocab[clave(w)];
    for (const w of nuevas) marcar(p.vistos.vocab, clave(w), fecha);
    d.vocab = nuevas; if (fijadas?.length) d.fijado = true; cambio = true;
  }
  if (!d.en && rep.palabras.length && rep.frases.length) {
    const nivel = nivelIngles(p);
    const w = elegirEn(rep.palabras, p.vistos.en, nivel, r), f = elegirEn(rep.frases, p.vistos.fr, nivel, r);
    d.en = { p: w.en, f: f.en }; marcar(p.vistos.en, clave(w.en), fecha); marcar(p.vistos.fr, clave(f.en), fecha);
    cambio = true;
  }
  if (!d.q && rep.preguntas.length) { const q = elegirPregunta(rep.preguntas, p, fecha, r); d.q = q.id; marcar(p.vistos.q, q.id, fecha); cambio = true; }
  return cambio;
}

// Cambia una palabra del día por otra del mismo tipo. La descartada queda en el historial como vista y no volverá.
export function cambiarPalabra(p, fecha, i, pool, semilla = Math.random()) {
  const d = p.dias[fecha]; const vieja = d.vocab[i]; const r = azar(semilla * 1e9);
  const v0 = pool.find((v) => v.p === vieja);
  marcar(p.vistos.vocab, clave(vieja), fecha, { x: true });
  const nueva = elegirVocab(pool, p, fecha, v0 ? grupoDe(v0.t) : i, r, d.vocab);
  if (!nueva) { delete p.vistos.vocab[clave(vieja)].x; return false; }
  d.vocab[i] = nueva.p; marcar(p.vistos.vocab, clave(nueva.p), fecha);
  d.hecho.vocab = false;
  return true;
}
export function renovarPalabras(p, fecha, pool) {
  const d = p.dias[fecha]; let ok = true;
  for (let i = 0; i < d.vocab.length; i++) ok = cambiarPalabra(p, fecha, i, pool, Math.random()) && ok;
  return ok;
}
export function cambiarIngles(p, fecha, cual, rep) {
  const d = p.dias[fecha]; const [pool, vistos] = cual === 'p' ? [rep.palabras, p.vistos.en] : [rep.frases, p.vistos.fr];
  marcar(vistos, clave(d.en[cual]), fecha, { x: true });
  const x = elegirEn(pool, vistos, nivelIngles(p), azar(Math.random() * 1e9));
  if (!x) return false;
  d.en = { ...d.en, [cual]: x.en }; marcar(vistos, clave(x.en), fecha); d.hecho.ingles = false;
  return true;
}
export function cambiarPregunta(p, fecha, rep) {
  const d = p.dias[fecha]; marcar(p.vistos.q, d.q, fecha, { x: true });
  const q = elegirPregunta(rep.preguntas, p, fecha, azar(Math.random() * 1e9)); if (!q) return false;
  d.q = q.id; marcar(p.vistos.q, q.id, fecha); d.revelada = false; d.hecho.pregunta = false; return true;
}

// Cuántas palabras nuevas quedan (para avisar con tiempo de ampliar el repertorio).
export const quedanPalabras = (pool, p) => candidatosVocab(pool, p.vistos.vocab).length;

// Historial de palabras mostradas y conservadas, de la más reciente a la más antigua.
export function historialVocab(p) {
  return Object.entries(p.dias).filter(([, d]) => d.vocab?.length).sort((a, b) => b[0].localeCompare(a[0])).map(([fecha, d]) => ({ fecha, palabras: d.vocab }));
}

export const HABITOS = ['vocab', 'ingles', 'calculo', 'pregunta'];
export const habitosHechos = (d) => HABITOS.filter((h) => d?.hecho?.[h]).length;
export const diaActivo = (d) => Boolean(d && (habitosHechos(d) > 0 || d.seg > 30 || d.lecc));
