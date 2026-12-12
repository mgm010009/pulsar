# Formato del contenido de Púlsar

Todo el contenido es JavaScript plano en `src/content/`, separado del progreso de quien usa la app.
Cada archivo hace `export default [ ... ]`. Texto en español de España, de tú, sin marcar el género de quien lee.
Comprobar siempre con `node scripts/validar.mjs` (dice errores, recuentos y duplicados).

En cualquier texto se admite `**negrita**` y nada más de Markdown. Comillas españolas «» para citas y ejemplos.

## Vocabulario español — `src/content/vocabulario/<parte>.js`

```js
{ p: 'condescendiente', d: 'Significado breve y preciso.', e: 'Frase de ejemplo natural, sin comillas exteriores.', t: 'adj', c: 'conducta', n: 2 }
```

- `p` palabra o expresión en minúscula (salvo nombre propio). Sin artículo delante.
- `d` significado: 1 frase, 60-170 caracteres, preciso y comprensible. Nada de definiciones circulares.
- `e` ejemplo: 1-2 frases, 50-190 caracteres, situación creíble de la vida adulta (trabajo, conversación, relaciones, debate). Debe mostrar el uso correcto y el matiz.
- `t` tipo: `sust` `adj` `verbo` (en infinitivo) `adv` `conector` `expresion` (varias palabras) `locucion` (frase hecha).
- `c` categoría: `emociones` `personalidad` `conducta` `pensamiento` `relaciones` `discurso` (argumentar, estructurar) `general`.
- `n` dificultad: 1 culta pero conocida de oídas · 2 media-alta · 3 alta pero usable en una conversación.

## Inglés — `src/content/ingles/palabras.js` y `frases.js`

```js
{ en: 'resilience', es: 'resiliencia', n: 2 }            // palabras
{ en: 'Stay calm under pressure.', es: 'Mantén la calma bajo presión.', n: 1 }   // frases
```

`n` de 1 a 4 (progresivo). Sin vocabulario de principiante absoluto.

## Preguntas del día — `src/content/preguntas/preguntas.js`

```js
{ id: 'q-razon', q: '¿Por qué algunas personas necesitan tener siempre la razón?', a: 'psicologia', r: ['Párrafo 1', 'Párrafo 2', 'Párrafo 3'], idea: 'Idea para llevarse, una frase.', nivel: 'ciencia' }
```

- `a` área: `psicologia` `conducta` `filosofia` `emociones` `sociedad` `critico` `ciencia` `cultura`.
- `r` explicación: 2-4 párrafos de 1-3 frases (120-260 palabras en total). Bien elaborada, con mecanismos, matices y, si procede, qué se sabe y qué no.
- `nivel`: `ciencia` (respaldo empírico sólido) · `debate` (hay evidencia pero discutida) · `filosofia` (reflexión, no se demuestra).

## Programas y lecciones — `src/content/programas/<id-programa>.js`

Un archivo por programa, `export default { ... }`:

```js
{
  id: 'calma', area: 'emocional', titulo: 'Aprender a mantener la calma', descripcion: '1-2 frases',
  nivel: 1,             // 1 inicial, 2 intermedio, 3 avanzado
  modulos: [ { titulo: 'Qué pasa cuando te alteras', lecciones: [ LECCION, ... ] }, ... ],
}
```

Áreas: `emocional` (inteligencia emocional, autocontrol y estoicismo) · `social` (lenguaje corporal y psicología social) · `critico` (pensamiento crítico y razonamiento) · `comunicacion` (comunicación, oratoria y carisma) · `psicologia` (psicología y comportamiento humano) · `fortaleza` (fortaleza mental, mentalidad y motivación).

Un programa **esbozado** (para generarlo después con IA) lleva lecciones con solo `{ id, titulo, objetivo }`.

### Lección

```js
{ id: 'calma-1', titulo: 'Por qué el enfado llega antes que la razón', minutos: 7, visual: 'ola', bloques: [ ... ] }
```

`id` = `<id-programa>-<número>`. `minutos` de 5 a 10. `visual` = animación de portada: `ola` (emoción que sube y baja) · `chispa` (desencadenante) · `balanza` · `red` (conexiones) · `mirada` · `mente` · `escalera` (progreso) · `escudo` · `voz` (ondas) · `brujula` · `engranajes` · `espejo`.

### Bloques (objetos con `t`)

Explicación:
- `{ t: 'texto', titulo?, p: ['párrafo', ...] }` explicación principal. Párrafos de 1-3 frases. Máximo 4 párrafos por bloque.
- `{ t: 'ejemplo', titulo, escena: 'situación', dialogo?: [{ quien, dice }], comentario: 'qué se ve aquí' }` ejemplo cotidiano.
- `{ t: 'profundiza', titulo, p: [...] }` por qué ocurre, mecanismos, consecuencias.
- `{ t: 'evidencia', tipo: 'ciencia'|'debate'|'filosofia', texto }` qué está demostrado, qué se discute, qué es filosofía. Al menos uno por lección cuando haya psicología o filosofía de por medio.
- `{ t: 'reflexion', frase: 'reflexión original breve', texto: 'cómo aplicarla, 1-2 frases' }` motivación con dignidad, nunca arrogancia.

Visuales (al menos uno por lección, elegido porque ayuda a entender):
- `{ t: 'pasos', titulo, items: [{ titulo, texto }] }` 3-6 pasos numerados (técnicas, protocolos).
- `{ t: 'ciclo', titulo, items: [{ titulo, texto }] }` 3-5 fases que se realimentan (títulos de 18 letras como mucho).
- `{ t: 'comparar', titulo, a: { titulo, puntos: [] }, b: { titulo, puntos: [] } }` dos columnas.
- `{ t: 'escala', titulo, izq, der, items: [{ titulo, texto, pos: 0-100 }] }` espectro entre dos polos.
- `{ t: 'linea', titulo, items: [{ marca, titulo, texto }] }` secuencia temporal (segundos, minutos, siglos…).
- `{ t: 'conceptos', items: [{ termino, definicion }] }` 2-4 tarjetas. **Se guardan en la biblioteca y entran en el repaso.**

Interacción (al menos una por lección, además de la consolidación):
- `{ t: 'elige', enunciado, opciones: [{ texto, valor: 'buena'|'aceptable'|'mala', porque }] }` decidir en una situación. Puede haber varias razonables: explícalo en `porque`.
- `{ t: 'clasifica', enunciado, grupos: ['A', 'B'], items: [{ texto, grupo: 0|1, porque }] }` 4-6 elementos.
- `{ t: 'ordena', enunciado, items: ['en el orden correcto', ...], explicacion }` 3-5 elementos (la app los desordena).
- `{ t: 'verdad', enunciado, items: [{ texto, ok: true|false, porque }] }` mitos y realidades, 3-5.

Cierre (obligatorios, en este orden al final):
- `{ t: 'reto', titulo, texto }` pequeña tarea para hoy o esta semana, concreta.
- `{ t: 'resumen', puntos: ['', ...] }` 3-5 ideas clave.
- `{ t: 'consolida', pregunta, opciones: ['', '', ''], ok: índice, explicacion }` comprobar la comprensión. Entra en el repaso.

Cada lección completa tiene **entre 9 y 15 bloques**, 900-1500 palabras en total, al menos: 1 `texto`, 1 `ejemplo`, 1 `profundiza`, 1 visual, 1 interacción, `reto`, `resumen` y `consolida`. Varía el orden y los recursos según el tema.

## Simulaciones — `src/content/simulaciones/<parte>.js`

```js
{
  id: 'sim-provocacion', area: 'emocional', titulo: 'El comentario en la reunión', nivel: 1,
  resumen: 'Una frase que explica la situación',
  lecciones: ['calma-1'],            // ids relacionados (pueden no existir aún: se ignoran)
  personajes: { marta: { nombre: 'Marta', rol: 'compañera de equipo', color: 'a' } },   // color: a b c d
  inicio: 'n1',
  nodos: {
    n1: { escena: 'Narración breve', dialogo: [{ quien: 'marta', dice: '...', gesto: 'cruza los brazos' }], opciones: [{ texto: 'Lo que haces o dices', va: 'n2', marca: 'calma' }] },
    f1: { final: { titulo, valoracion: 'solida'|'razonable'|'arriesgada', consecuencias: 'qué pasó y por qué', bien: [''], mejorar: [''], alternativa: 'mejor opción si la hay', conceptos: ['nombre de idea aprendida'] } },
  },
}
```

- `marca` de cada opción: `calma` `firmeza` `retirada` `impulso` `empatia` `analisis` `evasion` (sirve para el informe final).
- `quien: 'tu'` es quien juega. Se juega en 2-4 decisiones. 3-5 finales distintos. Ningún final es «perfecto» sin matices: varias respuestas pueden ser razonables.
- Las situaciones evolucionan de verdad según lo elegido (el otro personaje reacciona distinto).

## Entreno mental: preguntas — `src/content/mente/<parte>.js`

```js
{ id: 'r-001', cat: 'logica', n: 3, q: 'Enunciado (230 caracteres como mucho)', op: ['3 o 4 opciones, 95 caracteres'], ok: 1, exp: 'Por qué (300 caracteres)' }
```

`cat`: logica · agilidad · psicologia · autocontrol · emprender · decision · etica. `n` de 1 a 5 (nivel del entreno = 2 × n). Una respuesta defendible por razonamiento, no opiniones.

## Aplicar cada lección — `src/content/aplicar.js`

`{ 'id-leccion': { cuando (140), como (220), senal (110) } }`: se muestra al final de la lección, con el reto.

## Uso del vocabulario — `src/content/vocabulario-uso/*.js`

`{ 'palabra': { envez: 'expresión simple que mejora (70)', donde: 'situación donde usarla (80)' } }`
