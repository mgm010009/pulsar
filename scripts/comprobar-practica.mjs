// Comprueba un archivo de src/content/vocabulario-practica: node scripts/comprobar-practica.mjs a adjetivos
import { pathToFileURL } from 'node:url';
const [, , letra, ...fuentes] = process.argv;
const ps = (await Promise.all(fuentes.map((f) => import(pathToFileURL(`src/content/vocabulario/${f}.js`).href)))).flatMap((m) => m.default.map((v) => v.p));
const o = (await import(pathToFileURL(`src/content/vocabulario-practica/${letra}.js`).href)).default;
const mal = [];
for (const p of ps) {
  const x = o[p]; if (!x) { mal.push(`${p}: falta`); continue; }
  if (!(x.corta?.length >= 15 && x.corta.length <= 75)) mal.push(`${p}: corta (${x.corta?.length})`);
  if (!(x.hueco?.includes('___') && x.hueco.length <= 170)) mal.push(`${p}: hueco`);
  if (!x.forma || x.hueco?.replace('___', x.forma).length > 200) mal.push(`${p}: forma`);
  if (!Array.isArray(x.distractores) || x.distractores.length !== 3 || x.distractores.includes(x.forma) || new Set(x.distractores).size !== 3) mal.push(`${p}: distractores`);
  if (!(x.plantilla?.includes('___') && x.plantilla.length <= 110)) mal.push(`${p}: plantilla`);
}
console.log(`${ps.length} palabras, ${Object.keys(o).length} entradas, ${mal.length} problemas`); mal.slice(0, 40).forEach((m) => console.log(' ', m));
