# Púlsar

## 👉 [ABRIR LA APP](https://mgm010009.github.io/pulsar/)

Evolución personal en el móvil: pequeñas acciones diarias, conocimientos acumulativos y mejora a largo plazo.

React + Vite, sin servidor ni cuentas. Los datos se guardan solo en el navegador del dispositivo (IndexedDB, base `pulsar`).

## Qué tiene

- **Inicio**: lo que toca hoy (lección), hábitos, pregunta del día, repaso, constancia y evolución.
- **Hábitos**: cinco palabras al día (660, sin repetir) en tres pasos —descubrir con «en vez de… di…», practicar con frases y usar una en la vida real—, inglés con pronunciación y adivinanza del significado, entreno mental con cuatro modos (cálculo rápido, combinadas, desafío numérico y mente estratégica con 240 preguntas de lógica, sesgos, decisiones, autocontrol, emprender y ética), diez niveles elegibles, tiempo por pregunta y sesiones de unos 3 minutos, y pregunta inesperada (130).
- **Aprendizaje**: lecciones de unos 5 minutos en pantallas cortas que terminan con una comprobación y «llévalo a tu vida» (cuándo, la señal y qué hacer); seis áreas, 15 programas (7 completos con 42 lecciones; 8 esbozados, con 48 lecciones que se escriben con IA al abrirlas), programas propios creados con IA desde una petición, «Poner en práctica» con 12 simulaciones ramificadas, biblioteca y repaso espaciado.
- **Evolución**: nivel de práctica, seis atributos con nivel y radar, semana actual frente a la anterior, hitos, progreso del entreno mental e informes. Los puntos miden actividad, no capacidad.

## Usarla en el ordenador

```
npm install
npm run dev       # http://localhost:5340
npm test          # valida el contenido y prueba la lógica
npm run build     # versión final en dist/
node scripts/iconos.mjs   # vuelve a dibujar los iconos
```

## Publicarla

`npm run publicar` prueba, compila y sube la versión final a la rama `gh-pages`, que es la que sirve GitHub Pages.

## Cómo está organizada

- `src/content`: contenido incluido, separado del progreso. Formato en `FORMATO.md`, validación en `src/content/formato.js` y `scripts/validar.mjs`.
- `src/data`: guardado (`store.js`: progreso y contenido generado por separado), elección diaria sin repeticiones (`diario.js`), repaso espaciado (`repaso.js`), recomendaciones, biblioteca y estadísticas.
- `src/lib/calculo.js`: generador y evaluador del cálculo mental.
- `src/ia`: llamada a Claude (`cliente.js`) y tareas (`tareas.js`). Todo lo generado se valida con las mismas reglas que el contenido incluido y se guarda para no regenerarlo.
- `src/features`: una carpeta por apartado.

## Dependencias externas

- **IA**: necesita una clave de la API de Anthropic, que se añade en Ajustes y solo se guarda en el dispositivo. Sin ella, la app funciona entera salvo generar lecciones esbozadas, programas propios, simulaciones nuevas, ampliar vocabulario y relacionar conceptos.
- **Sincronización entre dispositivos**: no está activada (necesitaría un servidor con cuentas). Mientras tanto, Ajustes permite descargar y restaurar una copia.
- **Notificaciones**: no hay.
