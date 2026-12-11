// Utilidades puras (sin React ni navegador): fechas, azar reproducible y comparación de textos.

const dos = (n) => String(n).padStart(2, '0');
export const fechaDe = (d) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
export const hoy = () => fechaDe(new Date());
export const aFecha = (s) => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d, 12); };
export const sumarDias = (s, n) => { const d = aFecha(s); d.setDate(d.getDate() + n); return fechaDe(d); };
export const diasEntre = (a, b) => Math.round((aFecha(b) - aFecha(a)) / 86400000);
export const ultimosDias = (n, fin = hoy()) => Array.from({ length: n }, (_, i) => sumarDias(fin, i - n + 1));
// Lunes de la semana de una fecha.
export const lunes = (s) => { const d = aFecha(s); const w = (d.getDay() + 6) % 7; return sumarDias(s, -w); };

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const fechaLarga = (s) => { const d = aFecha(s); return `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`; };
export const fechaCorta = (s) => { const d = aFecha(s); return `${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`; };
export const nombreMes = (s) => MESES[aFecha(s).getMonth()];
export const inicialDia = (s) => 'DLMXJVS'[aFecha(s).getDay()];

// Azar reproducible: la misma semilla da la misma secuencia.
export function hashTexto(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
export function azar(semilla) {
  let a = typeof semilla === 'number' ? semilla >>> 0 : hashTexto(String(semilla));
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const entre = (r, min, max) => min + Math.floor(r() * (max - min + 1));
export const uno = (r, l) => l[Math.floor(r() * l.length)];
export function barajar(l, r = Math.random) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// Comparación de palabras: sin mayúsculas, tildes ni signos.
export const clave = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ0-9 ]/g, '').replace(/\s+/g, ' ').trim();
// Raíz aproximada para detectar variantes evidentes (ecuánime / ecuánimemente, inmiscuir / inmiscuirse, sagaz / sagaces).
export function raiz(s) {
  let k = clave(s);
  if (k.includes(' ')) return k;
  k = k.replace(/mente$/, '').replace(/(ar|er|ir)se$/, '$1').replace(/ces$/, 'z').replace(/(es|s)$/, '');
  return k.length > 4 ? k.replace(/[aeo]$/, '') : k;
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
export const fmtNum = (n, dec = 0) => Number(n).toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const sum = (l) => l.reduce((a, b) => a + b, 0);
