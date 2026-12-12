// Reúne el contenido incluido en la app. El generado con IA se suma en tiempo de ejecución (ver data/catalogo.js).
import { clave } from '../lib/util.js';

const cargar = (mods) => Object.keys(mods).sort().map((k) => mods[k].default);
const unicos = (l, f) => { const s = new Set(); return l.filter((x) => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };

export const VOCAB = unicos(cargar(import.meta.glob('./vocabulario/*.js', { eager: true })).flat(), (v) => clave(v.p));
const ing = import.meta.glob('./ingles/*.js', { eager: true });
export const PALABRAS_EN = unicos(ing['./ingles/palabras.js']?.default || [], (v) => clave(v.en));
export const FRASES_EN = unicos(ing['./ingles/frases.js']?.default || [], (v) => clave(v.en));
export const PREGUNTAS = unicos(cargar(import.meta.glob('./preguntas/*.js', { eager: true })).flat(), (q) => q.id);
export const PROGRAMAS = cargar(import.meta.glob('./programas/*.js', { eager: true }));
export const SIMULACIONES = cargar(import.meta.glob('./simulaciones/*.js', { eager: true })).flat();
export const MENTE = cargar(import.meta.glob('./mente/*.js', { eager: true })).flat();
const usos = cargar(import.meta.glob('./vocabulario-uso/*.js', { eager: true }));
export const USO_VOCAB = Object.assign({}, ...usos);
export const PRACTICA_VOCAB = Object.assign({}, ...cargar(import.meta.glob('./vocabulario-practica/*.js', { eager: true })));
export const APLICAR = Object.values(import.meta.glob('./aplicar.js', { eager: true }))[0]?.default || {};
