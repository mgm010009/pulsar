export default {
  id: 'mente',
  area: 'psicologia',
  titulo: 'Cómo funciona tu mente en el día a día',
  descripcion: 'Hábitos, procrastinación, motivación, atención, memoria y presión social explicados con lo que de verdad sabe la psicología, sin mitos y con aplicaciones concretas.',
  nivel: 1,
  modulos: [
    {
      titulo: 'Hábitos y voluntad',
      lecciones: [
        {
          id: 'mente-1',
          titulo: 'Cómo se forma un hábito (y cuánto tarda de verdad)',
          minutos: 8,
          visual: 'engranajes',
          bloques: [
            {
              t: 'texto',
              p: [
                'Gran parte de lo que haces cada día no lo decides: lo repites. Coger el móvil al despertar, la ruta al trabajo, el café después de comer. En estudios con diarios, una parte muy grande de las conductas cotidianas se repetía casi a diario y en el mismo sitio, a menudo mientras la persona pensaba en otra cosa.',
                'En psicología, un **hábito** no es simplemente algo que haces a menudo. Es una conducta que se dispara casi sola ante una situación concreta, porque tu cerebro ha asociado ese contexto con esa respuesta a fuerza de repetirla.',
                'Entender cómo se forma esa asociación es útil por dos motivos: te ayuda a construir hábitos que quieres y a desmontar los que no, sin depender de una fuerza de voluntad heroica que, como verás, nadie tiene de forma constante.',
              ],
            },
            {
              t: 'ciclo',
              titulo: 'El bucle del hábito',
              items: [
                { titulo: 'Señal', texto: 'Algo del contexto: un lugar, una hora, una emoción, una persona o la acción anterior. Por ejemplo, sentarte en el sofá después de cenar.' },
                { titulo: 'Rutina', texto: 'La conducta que sigue: encender la tele, abrir una aplicación, picar algo. Al principio la eliges; con la repetición, sale sola.' },
                { titulo: 'Recompensa', texto: 'Lo que obtienes enseguida: alivio, placer, distracción, sensación de logro. Refuerza la conexión entre señal y rutina.' },
                { titulo: 'Repetición', texto: 'Cada vez que la secuencia ocurre en el mismo contexto, la asociación se fortalece y necesita menos atención y menos decisión.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Cuando la recompensa ya no hace falta',
              p: [
                'El bucle «señal, rutina, recompensa» es una simplificación divulgativa útil, pero la investigación añade un matiz importante: la recompensa pesa mucho mientras el hábito se forma, y mucho menos cuando ya está formado. Entonces es el contexto el que tira de la conducta.',
                'En un estudio del equipo de Wendy Wood se dieron palomitas rancias a espectadores en un cine. Quienes tenían la costumbre de comer palomitas en el cine comieron casi tanto de las rancias como de las frescas, aunque luego dijeran que no les gustaban. Fuera del cine, ese efecto desaparecía.',
                'Esto explica por qué un hábito puede seguir aunque ya no te aporte nada, y por qué las buenas intenciones fallan: la intención vive en tu cabeza, pero el hábito vive en el contexto. Cambiar el contexto suele ser más eficaz que discutir contigo.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El móvil en la cama',
              escena: 'Cada noche, al meterte en la cama, coges el móvil «solo un momento» y acabas cuarenta minutos deslizando vídeos. Te has propuesto muchas veces no hacerlo. Una semana dejas el cargador en el pasillo y pones un libro en la mesilla. Las primeras noches notas el impulso de buscar el móvil; hacia la tercera semana ya casi no aparece.',
              comentario: 'La señal (meterte en la cama) seguía ahí, pero la rutina habitual ya no estaba al alcance y había otra preparada. No ganaste con fuerza de voluntad en cada noche: cambiaste la fricción del entorno. Esa es la palanca más fiable.',
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'En un estudio de Phillippa Lally y colaboradores (2010), personas que eligieron un hábito sencillo, como beber agua con la comida o salir a caminar, tardaron de mediana unos 66 días en llegar a su nivel máximo de automatismo, con enormes diferencias: desde unas pocas semanas hasta más de ocho meses según la persona y la conducta. Saltarse un día suelto no estropeaba el proceso. Es un solo estudio con una muestra modesta, pero apunta a algo sólido: no hay un plazo universal.',
            },
            {
              t: 'verdad',
              enunciado: '¿Verdadero o falso?',
              items: [
                { texto: 'Un hábito se forma en 21 días.', ok: false, porque: 'La cifra procede de un libro de autoayuda de los años sesenta sobre cuánto tardaban pacientes en acostumbrarse a cambios físicos. Los datos disponibles muestran plazos muy variables, normalmente bastante más largos.' },
                { texto: 'Si fallas un día, vuelves a empezar de cero.', ok: false, porque: 'En el estudio de Lally un fallo aislado no frenaba de forma apreciable la automatización. Lo que importa es retomar pronto y no convertir un fallo en abandono.' },
                { texto: 'Una mudanza o un trabajo nuevo son buenos momentos para cambiar hábitos.', ok: true, porque: 'Al cambiar el contexto, desaparecen muchas señales de los hábitos antiguos. Hay estudios que apoyan esta «ventana de oportunidad», aunque no garantiza nada por sí sola.' },
                { texto: 'Las personas con mucho autocontrol resisten tentaciones constantemente.', ok: false, porque: 'Estudios de muestreo de experiencias sugieren lo contrario: suelen tener menos tentaciones que resistir, porque organizan su entorno y apoyan más su conducta en hábitos.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Durante años se dio por hecho que la fuerza de voluntad es un depósito que se agota con el uso («agotamiento del ego»). Una réplica coordinada en más de veinte laboratorios (2016) encontró un efecto cercano a cero, y el tema sigue en discusión. Lo prudente es no tratarlo como un hecho firme: la fatiga y la motivación influyen, pero la idea de un depósito fijo no está bien respaldada.',
            },
            {
              t: 'pasos',
              titulo: 'Cómo construir un hábito nuevo',
              items: [
                { titulo: 'Empieza muy pequeño', texto: 'Elige una versión tan fácil que no requiera motivación: dos minutos de lectura, una flexión, sacar las zapatillas. Lo que buscas al principio es repetición, no rendimiento.' },
                { titulo: 'Átalo a una señal estable', texto: 'Formula un plan «cuando ocurra X, haré Y»: «Cuando sirva el café de la mañana, escribiré tres líneas». Una señal que ya existe cada día es mejor que una hora vaga.' },
                { titulo: 'Reduce la fricción', texto: 'Deja preparado lo necesario y pon obstáculos a lo que compite. Cada paso que quitas aumenta la probabilidad de hacerlo en un día malo.' },
                { titulo: 'Busca algo agradable inmediato', texto: 'Una marca en un calendario, un podcast que solo escuchas mientras caminas, la sensación de cumplir. El beneficio a largo plazo no basta para fijar la asociación.' },
                { titulo: 'Mantén el mismo contexto', texto: 'Misma hora, mismo lugar, misma acción previa. Variar mucho al principio retrasa la automatización.' },
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Hábito', definicion: 'Asociación aprendida entre un contexto y una respuesta, que hace que la conducta se active casi automáticamente ante esa señal, con poca intención consciente.' },
                { termino: 'Intención de implementación', definicion: 'Plan del tipo «cuando ocurra X, haré Y» que conecta una acción con una situación concreta. Metaanálisis muestran que mejora el cumplimiento de objetivos de forma moderada.' },
                { termino: 'Fricción', definicion: 'Esfuerzo o pasos necesarios para hacer algo. Pequeños cambios de fricción en el entorno alteran mucho la frecuencia de una conducta.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'No eres lo que decides una vez, sino lo que tu entorno te pone fácil repetir.',
              texto: 'Antes de exigirte más disciplina, pregúntate qué cambio pequeño en tu espacio haría que lo que quieres sea lo más cómodo.',
            },
            {
              t: 'reto',
              titulo: 'Un hábito, una señal',
              texto: 'Elige un solo hábito pequeño y escribe tu plan: «Cuando [señal que ya ocurre cada día], haré [acción de menos de dos minutos]». Prepara hoy lo que necesitas para que mañana no haya fricción, y cuenta cuántos días lo repites esta semana.',
            },
            {
              t: 'resumen',
              puntos: [
                'Un hábito es una asociación entre contexto y conducta, no una cuestión de carácter.',
                'La recompensa ayuda a formarlo; una vez formado, es el contexto el que lo dispara.',
                'No hay 21 días mágicos: los plazos varían de semanas a meses, y un fallo suelto no lo arruina.',
                'Cambiar la fricción y las señales del entorno funciona mejor que confiar en la fuerza de voluntad.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Quieres dejar de picar entre horas en la oficina. ¿Qué estrategia encaja mejor con lo que se sabe de los hábitos?',
              opciones: [
                'Proponerte con más firmeza no hacerlo durante 21 días.',
                'Quitar el picoteo de tu mesa y dejar fruta o agua a mano en su lugar.',
                'Esperar a tener más motivación para empezar.',
              ],
              ok: 1,
              explicacion: 'Los hábitos se apoyan en señales del contexto. Cambiar lo que tienes a mano elimina la señal y facilita una alternativa; la firmeza y la motivación fluctúan, y el plazo de 21 días es un mito.',
            },
          ],
        },
        {
          id: 'mente-2',
          titulo: 'Procrastinar no es pereza: es huir de una emoción',
          minutos: 8,
          visual: 'ola',
          bloques: [
            {
              t: 'texto',
              p: [
                'Procrastinar es retrasar de forma voluntaria algo que tienes intención de hacer, aun sabiendo que el retraso probablemente te perjudicará. Esa última parte es clave: no es descansar ni priorizar otra cosa con criterio, es aplazar contra tu propio interés.',
                'La explicación popular es la pereza, pero quien procrastina a menudo está muy activo: ordena, contesta correos, limpia. Lo que evita no es el esfuerzo en general, sino una tarea concreta que le produce malestar.',
                'Por eso muchas investigadoras e investigadores describen la procrastinación como un problema de **regulación emocional**: elegimos el alivio inmediato de no enfrentarnos a algo desagradable y pagamos el coste después.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El informe que no empieza',
              escena: 'Tienes que entregar un informe el viernes. El lunes abres el documento, ves la página en blanco y sientes una mezcla de agobio y duda: no sabes por dónde empezar y temes que salga mal. Decides revisar el correo «un segundo». Luego ordenas la carpeta de descargas. El miércoles la tensión es mayor y el jueves trabajas hasta tarde, con prisas y peor resultado.',
              dialogo: [
                { quien: 'Tu voz interior', dice: 'Ahora no estoy en el momento, mañana lo haré mejor.' },
                { quien: 'Tu voz interior, el jueves', dice: '¿Por qué siempre me pasa lo mismo?' },
              ],
              comentario: 'El correo no era más importante: era más cómodo. Cada aplazamiento alivió el malestar unos minutos y a la vez hizo la tarea más amenazante. La autocrítica del jueves añade más malestar, que alimenta la siguiente huida.',
            },
            {
              t: 'ciclo',
              titulo: 'El círculo de la procrastinación',
              items: [
                { titulo: 'Tarea aversiva', texto: 'Aburrida, ambigua, difícil o con miedo al juicio. Cuanto más de esto tenga, más probable es aplazarla.' },
                { titulo: 'Malestar', texto: 'Aparece ansiedad, aburrimiento, inseguridad o frustración al pensar en empezar.' },
                { titulo: 'Evitar y aliviar', texto: 'Haces otra cosa y el malestar baja al momento. Ese alivio refuerza la evitación.' },
                { titulo: 'Culpa y presión', texto: 'El plazo se acerca, llega la autocrítica y la tarea parece aún más pesada.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Por qué el cerebro elige el alivio',
              p: [
                'Las personas descontamos el futuro: un beneficio lejano pesa menos que un alivio ahora. Cuanto más lejana es la recompensa de una tarea, y más inmediato el malestar de empezarla, más tiende a ganar el aplazamiento.',
                'Además, la tarea se percibe peor cuando es ambigua («hacer el informe») que cuando es concreta («escribir tres títulos de apartado»). La ambigüedad genera incertidumbre, y la incertidumbre es un malestar en sí mismo.',
                'Por último, hay un papel del juicio sobre uno mismo. Si un resultado mediocre se vive como prueba de que no vales, empezar se vuelve amenazante. Por eso el perfeccionismo y el miedo a la evaluación aparecen a menudo junto a la procrastinación, aunque la relación con el perfeccionismo es más compleja de lo que se suele decir.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Un metaanálisis de Piers Steel (2007) encontró que la procrastinación se asocia de forma consistente con lo desagradable que resulta la tarea, con la impulsividad y con lo lejos que está la recompensa. Trabajos de Fuschia Sirois y Timothy Pychyl la describen como una forma de «reparar el ánimo a corto plazo». Que sea sobre todo emocional está bien apoyado; los detalles de cada mecanismo se siguen estudiando.',
            },
            {
              t: 'clasifica',
              enunciado: '¿Qué hace cada estrategia con el malestar?',
              grupos: ['Solo lo esquiva un rato', 'Hace la tarea menos aversiva'],
              items: [
                { texto: 'Mirar el móvil «para despejarte» antes de empezar.', grupo: 0, porque: 'Alivia unos minutos, pero la tarea sigue igual de amenazante y el plazo, más cerca.' },
                { texto: 'Convertir «el informe» en «escribir el índice en 10 minutos».', grupo: 1, porque: 'Reduce la ambigüedad y el tamaño percibido: empezar deja de ser tan desagradable.' },
                { texto: 'Esperar a sentirte con ganas.', grupo: 0, porque: 'Las ganas suelen llegar después de empezar, no antes. Esperar mantiene el círculo.' },
                { texto: 'Decirte que el primer borrador puede ser malo.', grupo: 1, porque: 'Baja la amenaza de evaluación y facilita arrancar.' },
                { texto: 'Perdonarte el aplazamiento de ayer sin dramatizar.', grupo: 1, porque: 'Reduce la culpa que alimenta la siguiente evitación.' },
              ],
            },
            {
              t: 'pasos',
              titulo: 'Técnicas con respaldo razonable',
              items: [
                { titulo: 'Nombra lo que sientes', texto: 'Antes de huir, di qué te provoca la tarea: «me agobia no saber por dónde empezar». Ponerle nombre a la emoción ayuda a no actuar de forma automática sobre ella.' },
                { titulo: 'Define el primer paso físico', texto: 'No «trabajar en el proyecto», sino «abrir el documento y escribir el título». Una acción visible y pequeña reduce la ambigüedad.' },
                { titulo: 'Decide cuándo y dónde', texto: 'Usa una intención de implementación: «Mañana a las 9, en mi mesa, antes de abrir el correo, escribiré el índice». Es de las técnicas con más apoyo.' },
                { titulo: 'Cambia la fricción', texto: 'Deja la tarea abierta y el móvil en otra habitación. Lo que compite debe costar más que empezar.' },
                { titulo: 'Compromete solo un rato', texto: 'Acuerda contigo trabajar diez minutos y poder parar después. A menudo sigues, porque lo difícil era empezar.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Algunas técnicas famosas tienen poca investigación directa: la técnica Pomodoro se usa mucho y puede ayudar a estructurar, pero hay pocos estudios rigurosos sobre ella. En un estudio con estudiantes, quienes se perdonaron haber procrastinado antes de un examen procrastinaron menos en el siguiente; es un hallazgo prometedor, pero con muestras pequeñas. Combinar algo agradable con la tarea pendiente («solo escucho mi podcast favorito mientras plancho») mostró un efecto modesto que no siempre se ha replicado con fuerza.',
            },
            {
              t: 'elige',
              enunciado: 'Llevas tres días aplazando llamar para reclamar una factura. Te sientes mal por ello. ¿Qué haces?',
              opciones: [
                { texto: 'Te reprochas ser un desastre para ver si así reaccionas.', valor: 'mala', porque: 'La autocrítica dura aumenta el malestar asociado a la tarea, justo lo que alimenta la evitación.' },
                { texto: 'Escribes en un papel el número y las dos frases que dirás, y decides llamar justo después de comer.', valor: 'buena', porque: 'Reduces la ambigüedad, preparas el primer paso y lo atas a un momento concreto.' },
                { texto: 'Lo dejas para el fin de semana, cuando tendrás más tiempo.', valor: 'aceptable', porque: 'Puede ser razonable si de verdad no hay hueco antes, pero si el problema es el malestar, el fin de semana seguirá ahí. Conviene que sea un plan concreto, no un «ya veré».' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'No necesitas ganas para empezar; a menudo las ganas son lo que aparece al empezar.',
              texto: 'Cuando notes que huyes de algo, pregúntate qué emoción estás evitando y cuál es el paso más pequeño que puedes dar con ella presente.',
            },
            {
              t: 'reto',
              titulo: 'Diez minutos con la tarea que esquivas',
              texto: 'Elige hoy la tarea que más llevas aplazando. Escribe qué emoción te genera y su primer paso físico. Decide hora y lugar, deja el móvil fuera de tu alcance y trabaja solo diez minutos. Después, anota cómo te sentiste antes y después de empezar.',
            },
            {
              t: 'resumen',
              puntos: [
                'Procrastinar es aplazar algo contra tu propio interés, y suele ser una forma de evitar un malestar.',
                'Las tareas ambiguas, aburridas o con miedo al juicio son las que más se aplazan.',
                'La autocrítica dura alimenta el círculo; perdonarte y retomar ayuda más.',
                'Concretar el primer paso, decidir cuándo y dónde y cambiar la fricción son técnicas con respaldo.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Según la investigación, ¿qué describe mejor la procrastinación?',
              opciones: [
                'Falta de capacidad para esforzarse.',
                'Una forma de aliviar a corto plazo el malestar que provoca una tarea.',
                'Una buena manera de trabajar bajo presión.',
              ],
              ok: 1,
              explicacion: 'Quien procrastina suele estar activo en otras cosas: lo que evita es el malestar de una tarea concreta. Ese alivio inmediato refuerza la evitación y el coste llega después.',
            },
          ],
        },
        {
          id: 'mente-3',
          titulo: 'Por qué la motivación va y viene',
          minutos: 8,
          visual: 'brujula',
          bloques: [
            {
              t: 'texto',
              p: [
                'Hay días en que empezarías cualquier proyecto y días en que cuesta hasta contestar un mensaje. Es fácil concluir que «no tienes motivación», como si fuera un depósito que unas personas tienen lleno y otras vacío.',
                'La psicología la describe de otra manera: la motivación es un estado que cambia con el cuerpo, el contexto y el significado de lo que haces. No solo importa cuánta tienes, sino de dónde viene.',
                'Se suele distinguir entre **motivación intrínseca**, cuando haces algo porque la actividad en sí te interesa o te satisface, y **motivación extrínseca**, cuando lo haces por algo externo: dinero, notas, aprobación o evitar un castigo. Casi todo en la vida adulta mezcla las dos.',
              ],
            },
            {
              t: 'escala',
              titulo: 'De dónde viene lo que te mueve',
              izq: 'Controlada desde fuera',
              der: 'Elegida desde dentro',
              items: [
                { titulo: 'Externa', texto: 'Lo haces por un premio o para evitar un castigo: «Voy porque si no, me despiden».', pos: 10 },
                { titulo: 'Introyectada', texto: 'Lo haces por culpa, orgullo o para no sentirte mal: «Debería ir al gimnasio».', pos: 35 },
                { titulo: 'Identificada', texto: 'No te encanta, pero valoras para qué sirve: «Estudio esto porque lo necesito para lo que quiero».', pos: 65 },
                { titulo: 'Intrínseca', texto: 'La actividad en sí te resulta interesante o agradable: «Toco la guitarra porque me gusta».', pos: 92 },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Tres necesidades que alimentan la motivación',
              p: [
                'La teoría de la autodeterminación, de Edward Deci y Richard Ryan, propone que la motivación de calidad aparece cuando se cubren tres necesidades psicológicas: **autonomía** (sentir que eliges), **competencia** (sentir que avanzas y puedes) y **vínculo** (sentirte en conexión con otras personas).',
                'La motivación de la derecha de la escala tiende a ser más estable: si valoras de verdad por qué haces algo, dependes menos de premios y de estados de ánimo. La de la izquierda funciona, pero suele apagarse cuando desaparece la presión.',
                'Esto no significa que tengas que amar todo lo que haces. Muchas tareas valiosas son aburridas. La clave práctica es conectar esas tareas con algo que sí valoras, y no sostenerlas solo con culpa.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'La teoría de la autodeterminación tiene décadas de investigación en educación, trabajo, salud y deporte, en muchos países. De forma bastante consistente, sentir autonomía, competencia y vínculo se asocia con más bienestar y con una motivación más duradera. Gran parte de los datos son correlacionales, pero también hay intervenciones que apoyan la idea.',
            },
            {
              t: 'ejemplo',
              titulo: 'Cuando el premio cambia el sentido',
              escena: 'Te gusta salir a correr. Instalas una aplicación que te da puntos e insignias y empiezas a correr para no romper la racha. Un día se rompe por una gripe y, de repente, ya no te apetece volver: sientes que «has perdido» algo.',
              comentario: 'El motivo de correr se desplazó de disfrutarlo a mantener una cifra. Cuando la cifra se pierde, la motivación externa se cae y la interna ha quedado en segundo plano. No todos los premios hacen esto, pero conviene notar cuándo empiezan a sustituir al motivo original.',
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'En un experimento clásico (Lepper, Greene y Nisbett, 1973), niñas y niños a quienes se prometió un premio por dibujar dibujaron menos después, en su tiempo libre, que quienes no esperaban premio. Un metaanálisis posterior concluyó que los premios materiales esperados y ligados a hacer la tarea pueden reducir la motivación intrínseca, mientras que el elogio sincero no suele hacerlo. Otros autores discuten el tamaño y la generalidad del efecto: los premios no siempre son dañinos.',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué fluctúa de un día a otro',
              p: [
                'Parte de la variación es corporal: el sueño, el cansancio, el hambre o el estado de ánimo cambian lo costoso que parece cualquier esfuerzo. No es falta de carácter que un día de poco sueño todo cueste más.',
                'Otra parte depende del progreso percibido. Cuando no ves avances, la sensación de competencia baja y con ella las ganas. Por eso dividir un objetivo en partes visibles ayuda tanto.',
                'Y hay un dato práctico importante: a menudo la acción precede a la motivación. En el tratamiento de la depresión, la activación conductual, que consiste en hacer actividades valiosas aunque no apetezcan, tiene buen respaldo, y el ánimo suele mejorar después de actuar, no antes.',
              ],
            },
            {
              t: 'verdad',
              enunciado: 'Mitos y realidades sobre la motivación',
              items: [
                { texto: 'Hay que esperar a tener motivación para empezar.', ok: false, porque: 'Con frecuencia, empezar con algo pequeño genera la motivación. Esperar a sentirla puede alargar la inacción.' },
                { texto: 'Cualquier premio destruye la motivación interna.', ok: false, porque: 'El efecto aparece sobre todo con premios materiales esperados por hacer algo que ya te gustaba. El reconocimiento sincero no suele dañarla.' },
                { texto: 'Lo que un niño hace ante una golosina define su éxito futuro.', ok: false, porque: 'Una réplica amplia del famoso experimento del malvavisco (2018) encontró una relación mucho más pequeña con logros posteriores, en buena parte explicada por el entorno familiar.' },
                { texto: 'Sentir que avanzas aumenta las ganas de seguir.', ok: true, porque: 'La sensación de competencia es uno de los motores mejor documentados de la motivación.' },
              ],
            },
            {
              t: 'comparar',
              titulo: 'Dos formas de sostener un objetivo',
              a: { titulo: 'Depender de las ganas', puntos: ['Funciona los días buenos.', 'Se cae con cansancio o mal humor.', 'Lleva a ciclos de entusiasmo y abandono.', 'Hace que cada día haya que decidir otra vez.'] },
              b: { titulo: 'Apoyarse en sentido y sistema', puntos: ['Conecta la tarea con algo que valoras.', 'Tiene una versión mínima para días malos.', 'Hace visible el progreso.', 'Usa hábitos y entorno para no decidir cada vez.'] },
            },
            {
              t: 'elige',
              enunciado: 'Quieres aprender inglés, pero llevas una semana sin ganas. ¿Qué opción es más sensata?',
              opciones: [
                { texto: 'Prometerte un gran premio si estudias una hora diaria todo el mes.', valor: 'aceptable', porque: 'Puede darte un empujón, pero si la motivación depende solo del premio, puede caer cuando lo consigas o lo pierdas.' },
                { texto: 'Recordar para qué lo quieres, bajar a 10 minutos diarios y apuntar cada día cumplido.', valor: 'buena', porque: 'Conecta la tarea con un valor, reduce el esfuerzo y hace visible el progreso: autonomía y competencia.' },
                { texto: 'Dejarlo hasta que vuelvan las ganas.', valor: 'mala', porque: 'La motivación suele volver al actuar. Esperar puede alargar la pausa indefinidamente.' },
              ],
            },
            {
              t: 'reto',
              titulo: 'El porqué y la versión mínima',
              texto: 'Elige un objetivo que se te esté atascando. Escribe en una frase por qué te importa de verdad, sin «debería». Después, define su versión mínima para días malos (5-10 minutos) y hazla al menos tres días esta semana, aunque no tengas ganas.',
            },
            {
              t: 'resumen',
              puntos: [
                'La motivación no es un depósito fijo, sino un estado que cambia con el cuerpo, el contexto y el sentido de lo que haces.',
                'La motivación autónoma (porque lo valoras o te gusta) suele ser más estable que la controlada por presión o culpa.',
                'Autonomía, competencia y vínculo son necesidades con buen respaldo.',
                'Con frecuencia actuar viene antes que tener ganas, no después.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Qué tipo de motivación describe la frase «No me encanta, pero lo hago porque valoro para qué sirve»?',
              opciones: ['Externa', 'Identificada', 'Intrínseca'],
              ok: 1,
              explicacion: 'Es motivación identificada: no surge del placer de la actividad, pero sí de valorar su propósito. Es bastante autónoma y suele ser estable, aunque la tarea no sea agradable.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Atención, memoria y los demás',
      lecciones: [
        {
          id: 'mente-4',
          titulo: 'Tu atención es limitada: cómo protegerla',
          minutos: 8,
          visual: 'mirada',
          bloques: [
            {
              t: 'texto',
              p: [
                'A tus sentidos llega mucha más información de la que puedes procesar. La atención es el mecanismo que selecciona una pequeña parte y deja el resto en segundo plano. Sin ese filtro no podrías leer esta frase con ruido alrededor.',
                'El precio de seleccionar es que lo no atendido apenas se procesa. No vemos el mundo como una cámara, sino como un foco que ilumina una zona mientras el resto queda en penumbra.',
                'Esto tiene consecuencias muy prácticas: cuánto rindes, cuántos errores cometes y cuánto recuerdas dependen en gran parte de dónde está ese foco y de cuántas veces lo obligas a saltar.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'En el famoso estudio de Daniel Simons y Christopher Chabris (1999), se pidió contar pases de balón en un vídeo. Una persona disfrazada de gorila cruzaba la escena, y una parte muy importante de quienes contaban, alrededor de la mitad, no la vio. Este fenómeno, la ceguera por falta de atención, se ha replicado muchas veces con distintas variantes.',
            },
            {
              t: 'ejemplo',
              titulo: 'La reunión y el correo',
              escena: 'En una videollamada de trabajo decides aprovechar para contestar correos. Escribes un mensaje mientras alguien explica un cambio de plazos. Al final de la reunión te preguntan qué opinas del nuevo calendario y no sabes de qué hablan. Además, el correo que enviaste tenía una errata en el nombre del destinatario.',
              comentario: 'No hiciste dos cosas a la vez: alternaste entre ellas, y cada salto dejó huecos. Perdiste parte de la reunión y el correo salió peor. La sensación de aprovechar el tiempo no coincidió con el resultado.',
            },
            {
              t: 'profundiza',
              titulo: 'La multitarea es alternancia',
              p: [
                'Cuando dos tareas exigen pensar, el cerebro no las procesa en paralelo: cambia de una a otra. Cada cambio tiene un coste, porque hay que soltar las reglas de una tarea y recuperar las de la otra. En laboratorio, estos costes de cambio se miden en tiempo y errores, y aumentan con la complejidad.',
                'Hay excepciones: una tarea muy automatizada, como caminar, se combina bien con hablar. El problema surge cuando ambas necesitan atención, como conducir en tráfico denso y mantener una conversación telefónica. Los estudios muestran que hablar por teléfono empeora la conducción incluso con manos libres, porque el límite es mental, no de manos.',
                'Al dejar una tarea a medias, además, parte de tu atención se queda en ella. Sophie Leroy llamó a esto **residuo atencional**: la tarea anterior sigue ocupando la mente y rindes peor en la siguiente.',
              ],
            },
            {
              t: 'verdad',
              enunciado: '¿Mito o realidad?',
              items: [
                { texto: 'Solo usamos el 10 % del cerebro.', ok: false, porque: 'Las técnicas de imagen muestran actividad en prácticamente todo el cerebro a lo largo del día. Distintas zonas trabajan en distintos momentos, pero no hay un 90 % ocioso.' },
                { texto: 'Con práctica se puede hacer multitarea sin perder rendimiento.', ok: false, porque: 'Con tareas que requieren pensar, alternar casi siempre tiene un coste. La práctica puede automatizar una tarea, pero entonces deja de competir por la atención.' },
                { texto: 'La mente divaga una parte considerable del tiempo.', ok: true, porque: 'Un estudio con muestreo de experiencias por móvil (Killingsworth y Gilbert, 2010) encontró que las personas pensaban en otra cosa distinta de lo que hacían en casi la mitad de los momentos registrados.' },
                { texto: 'Tener el móvil a la vista reduce siempre tu capacidad mental.', ok: false, porque: 'Un estudio de 2017 lo sugirió, pero réplicas posteriores no han encontrado el mismo efecto con claridad. Lo que sí afecta es que te interrumpa o que lo consultes.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Se discute si usar mucho varios medios a la vez (redes, mensajes, vídeo) empeora la atención de forma duradera. Algunos estudios iniciales encontraron peor filtrado de distracciones en quienes más lo hacían, pero los resultados posteriores son mixtos y no permiten saber qué es causa y qué es consecuencia. Lo que está mejor establecido es el coste inmediato de las interrupciones y los cambios de tarea.',
            },
            {
              t: 'profundiza',
              titulo: 'Divagar no siempre es malo',
              p: [
                'Que la mente divague es normal. En el estudio de Killingsworth y Gilbert, las personas decían sentirse algo peor en los momentos de divagación que cuando estaban en lo que hacían, aunque esa relación no prueba por sí sola qué causa qué.',
                'Al mismo tiempo, divagar sirve para planificar el futuro, conectar ideas o resolver un problema tras dejarlo reposar. El problema no es divagar, sino no darte cuenta cuando necesitas estar en algo concreto.',
                'Por eso la habilidad útil no es «no distraerte nunca», que es imposible, sino notar antes que te has ido y volver con amabilidad, sin enfado. Esa vuelta repetida es, en esencia, lo que se entrena en muchas prácticas de atención.',
              ],
            },
            {
              t: 'pasos',
              titulo: 'Cómo proteger tu atención',
              items: [
                { titulo: 'Una tarea por bloque', texto: 'Decide qué harás en los próximos 25-50 minutos y solo eso. Para tareas que exigen pensar, el bloque único rinde más que alternar.' },
                { titulo: 'Quita señales', texto: 'Silencia notificaciones y deja el móvil fuera de la vista o en otra habitación. Aunque el efecto de su mera presencia es dudoso, sí evitas interrupciones y la tentación de mirarlo.' },
                { titulo: 'Agrupa lo pequeño', texto: 'Mira correo y mensajes en momentos fijos, no cada vez que llegan.' },
                { titulo: 'Aparca lo pendiente', texto: 'Si te asalta otra tarea, apúntala en una lista y vuelve. Hay estudios que sugieren que hacer un plan para lo pendiente reduce los pensamientos intrusivos sobre ello.' },
                { titulo: 'Cierra antes de cambiar', texto: 'Al dejar una tarea, anota en una línea dónde te quedas y cuál es el siguiente paso. Reduce el residuo atencional y facilita retomarla.' },
              ],
            },
            {
              t: 'clasifica',
              enunciado: '¿Se pueden combinar sin gran coste?',
              grupos: ['Se combinan bien', 'Compiten por la atención'],
              items: [
                { texto: 'Caminar y escuchar un pódcast.', grupo: 0, porque: 'Caminar está muy automatizado y apenas exige atención.' },
                { texto: 'Escribir un correo y seguir una reunión.', grupo: 1, porque: 'Ambas tareas usan lenguaje y atención: alternas y pierdes partes de las dos.' },
                { texto: 'Conducir en ciudad y mantener una discusión por teléfono.', grupo: 1, porque: 'Aunque sea con manos libres, la conversación exigente resta atención a la conducción.' },
                { texto: 'Doblar ropa y escuchar música.', grupo: 0, porque: 'Una tarea motora rutinaria y una escucha sin exigencia apenas interfieren.' },
                { texto: 'Estudiar y contestar mensajes a la vez.', grupo: 1, porque: 'Cada mensaje es un cambio de tarea que interrumpe la comprensión y la memoria.' },
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Ceguera por falta de atención', definicion: 'No percibir algo bien visible porque la atención está centrada en otra cosa. Demuestra que vemos lo que atendemos, no todo lo que tenemos delante.' },
                { termino: 'Coste de cambio de tarea', definicion: 'Tiempo y errores extra que aparecen al alternar entre tareas que exigen atención. Es la razón por la que la multitarea suele rendir menos.' },
                { termino: 'Residuo atencional', definicion: 'Parte de la atención que se queda en una tarea anterior inacabada y reduce el rendimiento en la siguiente.' },
              ],
            },
            {
              t: 'reto',
              titulo: 'Un bloque sin interrupciones',
              texto: 'Mañana elige una tarea que requiera pensar y dedícale un bloque de 30 minutos sin móvil a la vista ni notificaciones. Ten un papel al lado para aparcar lo que te venga a la cabeza. Al terminar, compara cuánto avanzaste con un rato similar en el que alternabas.',
            },
            {
              t: 'resumen',
              puntos: [
                'La atención selecciona: lo que no atiendes apenas lo procesas.',
                'La multitarea con tareas exigentes es alternancia, y cada cambio cuesta tiempo y errores.',
                'Divagar es normal y a veces útil; la habilidad es notar que te has ido y volver.',
                'Proteger la atención depende más del entorno (notificaciones, bloques, listas) que del esfuerzo.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Por qué hablar por teléfono con manos libres sigue empeorando la conducción?',
              opciones: [
                'Porque el problema principal es tener las manos ocupadas.',
                'Porque la conversación consume atención que la conducción también necesita.',
                'Porque el sonido del coche impide oír bien.',
              ],
              ok: 1,
              explicacion: 'El límite es atencional, no manual. Una conversación exigente compite con la conducción por los mismos recursos y aumenta el riesgo de no ver lo importante.',
            },
          ],
        },
        {
          id: 'mente-5',
          titulo: 'Por qué olvidas y cómo recordar mejor',
          minutos: 9,
          visual: 'mente',
          bloques: [
            {
              t: 'texto',
              p: [
                'Tu memoria no es una grabación que se guarda y se reproduce. Es un proceso con tres momentos: **codificar** (convertir lo que vives en algo que se puede guardar), **consolidar** (estabilizarlo con el tiempo) y **recuperar** (traerlo de vuelta cuando lo necesitas).',
                'Cada vez que recuerdas algo, lo reconstruyes. Por eso los recuerdos pueden cambiar, mezclarse o rellenarse con detalles plausibles sin que lo notes.',
                'Olvidar no es un fallo del sistema: es parte de su funcionamiento. Lo interesante es que hay formas de estudiar y repasar que reducen mucho el olvido, y no son las que la mayoría usa por instinto.',
              ],
            },
            {
              t: 'linea',
              titulo: 'La curva del olvido',
              items: [
                { marca: 'Al aprender', titulo: 'Todo parece claro', texto: 'Justo después de leer o escuchar algo, la información está accesible y da sensación de dominio.' },
                { marca: 'Primeras horas', titulo: 'La caída más rápida', texto: 'Hermann Ebbinghaus, estudiándose a sí mismo en el siglo XIX, observó que la mayor pérdida ocurre poco después de aprender.' },
                { marca: 'Días después', titulo: 'El olvido se frena', texto: 'Lo que sobrevive a los primeros días se pierde más despacio, aunque sigue desvaneciéndose si no se usa.' },
                { marca: 'Con repasos', titulo: 'Cada vez dura más', texto: 'Recuperar la información a intervalos crecientes hace que se olvide más despacio tras cada repaso.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Las causas reales del olvido',
              p: [
                '**Nunca se codificó.** Has visto miles de monedas, pero probablemente no sabrías dibujar una con detalle. Si no prestaste atención, no hay nada que olvidar: simplemente no entró.',
                '**Interferencia.** Los recuerdos parecidos compiten entre sí. Lo nuevo dificulta recordar lo antiguo (tu contraseña nueva tapa la vieja) y lo antiguo estorba a lo nuevo.',
                '**Fallo de recuperación.** El recuerdo existe, pero no encuentras el camino. La sensación de «lo tengo en la punta de la lengua» es el ejemplo típico: con la pista adecuada, aparece.',
                '**Desuso.** Lo que no se recupera nunca se vuelve más difícil de encontrar con el tiempo. Cuánto se debe a un desgaste real y cuánto a interferencia sigue discutiéndose.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Dos formas de preparar lo mismo',
              escena: 'Dos personas preparan una presentación sobre un tema nuevo. Una relee sus apuntes tres veces y los subraya: al final todo le resulta muy familiar. La otra lee una vez, cierra los apuntes e intenta explicar en voz alta los puntos clave; se atasca, mira lo que falló y lo intenta de nuevo al día siguiente.',
              comentario: 'La primera tiene sensación de dominio, pero la familiaridad no es lo mismo que poder recordar sin ayuda. La segunda pasa un rato más incómodo, pero entrena justo lo que necesitará en la presentación: sacar la información de su cabeza.',
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'El efecto de la práctica de recuperación está entre los hallazgos más replicados de la psicología del aprendizaje. En un estudio de Roediger y Karpicke (2006), quienes intentaron recordar un texto lo retuvieron mejor una semana después que quienes lo releyeron más veces. Una revisión amplia de Dunlosky y colaboradores (2013) calificó la autoevaluación y el repaso espaciado como técnicas de alta utilidad, y releer o subrayar como de utilidad baja.',
            },
            {
              t: 'comparar',
              titulo: 'Lo que parece funcionar y lo que funciona',
              a: { titulo: 'Da sensación de aprender', puntos: ['Releer muchas veces seguidas.', 'Subrayar con colores.', 'Estudiar todo la noche antes.', 'Repasar solo lo que ya sabes.'] },
              b: { titulo: 'Hace que recuerdes', puntos: ['Intentar recordar sin mirar.', 'Repartir los repasos en días distintos.', 'Comprobar los errores y corregirlos.', 'Explicarlo con tus palabras.'] },
            },
            {
              t: 'profundiza',
              titulo: 'Dificultades deseables',
              p: [
                'Robert Bjork llamó **dificultades deseables** a las condiciones que hacen el aprendizaje más lento o incómodo en el momento pero mejoran la retención: recuperar en vez de releer, espaciar en vez de concentrar, mezclar temas en vez de repetir uno solo.',
                'El problema es que juzgamos lo aprendido por la fluidez del momento. Si algo se lee con facilidad, creemos que lo sabemos. Esa ilusión de fluidez hace que prefiramos los métodos menos eficaces.',
                'El sueño también cuenta: dormir después de aprender ayuda a consolidar lo aprendido, algo bien respaldado, aunque los mecanismos exactos se siguen investigando.',
              ],
            },
            {
              t: 'verdad',
              enunciado: '¿Mito o realidad?',
              items: [
                { texto: 'Cada persona aprende mejor si recibe la información en su estilo (visual, auditivo o kinestésico).', ok: false, porque: 'Revisiones rigurosas no encuentran que adaptar la enseñanza al «estilo» preferido mejore el aprendizaje. Lo que importa es el contenido: un mapa se aprende viéndolo, una pronunciación, escuchándola.' },
                { texto: 'Equivocarte al intentar recordar puede ayudarte a aprender.', ok: true, porque: 'Intentar recuperar, aunque falles, mejora el aprendizaje posterior siempre que después veas la respuesta correcta.' },
                { texto: 'Estudiar todo la víspera es tan eficaz como repartirlo.', ok: false, porque: 'Puede servir para el día siguiente, pero para retener a largo plazo el repaso espaciado gana con claridad.' },
                { texto: 'Recordar algo lo cambia un poco.', ok: true, porque: 'La memoria es reconstructiva: cada recuperación puede reforzar, modificar o añadir detalles al recuerdo.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Que espaciar los repasos funciona está muy bien establecido. Lo que se discute es el intervalo ideal. Algunos estudios sugieren que depende de cuánto tiempo quieres recordar algo: para retener durante meses, conviene separar más los repasos que para un examen la semana que viene. No hay una fórmula exacta que sirva para todo el mundo y todo material.',
            },
            {
              t: 'pasos',
              titulo: 'Un método sencillo para recordar',
              items: [
                { titulo: 'Atiende al aprender', texto: 'Sin atención no hay codificación. Lee o escucha sin interrupciones y piensa en qué significa.' },
                { titulo: 'Cierra y recupera', texto: 'Al terminar, sin mirar, escribe o di las ideas clave. Luego comprueba qué faltó.' },
                { titulo: 'Espacia los repasos', texto: 'Vuelve a intentar recordarlo al día siguiente, unos días después y a las pocas semanas. Si te cuesta un poco, está funcionando.' },
                { titulo: 'Conecta con lo que sabes', texto: 'Busca un ejemplo de tu vida. Lo que se relaciona con otros recuerdos se encuentra mejor.' },
                { titulo: 'Usa el repaso de Púlsar', texto: 'Los conceptos y preguntas de consolidación de cada lección vuelven en el repaso para que los recuperes a intervalos: es esta misma idea aplicada.' },
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Práctica de recuperación', definicion: 'Aprender intentando sacar la información de la memoria, en vez de volver a leerla. Es una de las técnicas de estudio con más respaldo.' },
                { termino: 'Repetición espaciada', definicion: 'Repasar lo aprendido en sesiones separadas por intervalos crecientes. Retiene más a largo plazo que concentrar el mismo tiempo en una sola sesión.' },
                { termino: 'Ilusión de fluidez', definicion: 'Creer que sabes algo porque te resulta familiar o fácil de leer, aunque no podrías recordarlo sin tenerlo delante.' },
              ],
            },
            {
              t: 'reto',
              titulo: 'Recupera en vez de releer',
              texto: 'Elige algo que quieras recordar (esta lección sirve). Mañana, sin mirar, escribe las tres ideas que recuerdes y comprueba. Repite dentro de tres días y otra vez la semana que viene. Haz también los repasos que te proponga la app.',
            },
            {
              t: 'resumen',
              puntos: [
                'La memoria codifica, consolida y recupera; cada recuerdo se reconstruye al usarlo.',
                'Olvidamos por falta de atención, interferencia, fallos de recuperación y desuso.',
                'Recuperar sin mirar y espaciar los repasos son de las técnicas con más evidencia.',
                'Releer da sensación de dominio, pero esa fluidez engaña.',
                'Los estilos de aprendizaje no tienen respaldo empírico.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Tienes un mes para aprender vocabulario. ¿Qué plan retendrá más a largo plazo?',
              opciones: [
                'Releer la lista entera cada noche de la última semana.',
                'Ponerte a prueba sin mirar en sesiones cortas repartidas a lo largo del mes.',
                'Copiar la lista varias veces con colores distintos el primer día.',
              ],
              ok: 1,
              explicacion: 'Combina práctica de recuperación y repetición espaciada, las dos estrategias con más respaldo para la retención a largo plazo.',
            },
          ],
        },
        {
          id: 'mente-6',
          titulo: 'La necesidad de aprobación y el peso del grupo',
          minutos: 9,
          visual: 'espejo',
          bloques: [
            {
              t: 'texto',
              p: [
                'Somos una especie que ha sobrevivido en grupo. Durante la mayor parte de nuestra historia, quedarse fuera era peligroso. Por eso no es raro que la aprobación de los demás importe tanto: no es vanidad, es una necesidad básica.',
                'Roy Baumeister y Mark Leary propusieron que la **necesidad de pertenencia** es una motivación humana fundamental. Cuando se ve amenazada, aparecen ansiedad, tristeza o dolor social.',
                'El problema no es querer aprobación, sino cuando dirige tus decisiones por encima de lo que piensas o valoras. Entender cómo funciona la influencia social te permite usarla a tu favor y depender menos de ella.',
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Dos razones para seguir al grupo',
              p: [
                'La psicología social distingue dos tipos de influencia. La **informativa**: sigues al grupo porque crees que sabe algo que tú no. Si no conoces una ciudad y todo el mundo evita una calle, tiene sentido evitarla.',
                'La **normativa**: sigues al grupo para encajar y evitar el rechazo, aunque en privado pienses distinto. Aquí no cambias de opinión, cambias lo que muestras.',
                'Las dos son normales. La primera suele ser útil cuando hay incertidumbre; la segunda es la que más pesa en la necesidad de aprobación, y la que conviene detectar cuando te lleva a callar lo que piensas.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'En los experimentos de Solomon Asch (años cincuenta), participantes debían decir qué línea era igual a otra, una tarea muy fácil, después de que varios cómplices dieran en voz alta una respuesta claramente errónea. Muchas personas cedieron al menos en algún ensayo, aunque la mayoría de respuestas siguieron siendo correctas. Cuando había un solo aliado que discrepaba, la conformidad bajaba mucho. Un metaanálisis posterior mostró que el efecto varía según la época y la cultura.',
            },
            {
              t: 'ejemplo',
              titulo: 'La propuesta en la reunión',
              escena: 'Tu responsable presenta un plan y pregunta si alguien ve algún problema. Tú ves un fallo de plazos claro. Miras alrededor: todo el mundo asiente. Piensas que quizá se te escapa algo y no dices nada. Al salir, dos compañeras y un compañero te comentan que también lo habían visto.',
              dialogo: [
                { quien: 'Responsable', dice: '¿Alguna objeción? ¿No? Perfecto, adelante.' },
                { quien: 'Compañera, al salir', dice: 'Oye, ¿no te parece que esos plazos no salen?' },
              ],
              comentario: 'Cada persona interpretó el silencio de las demás como acuerdo, y nadie habló. Es influencia normativa e informativa mezcladas: el miedo a quedar mal y la duda de si el resto sabe algo más. Basta una voz que discrepe para que otras se animen.',
            },
            {
              t: 'profundiza',
              titulo: 'Prueba social y el foco que crees tener',
              p: [
                'Robert Cialdini llamó **prueba social** a nuestra tendencia a fijarnos en lo que hacen otras personas para decidir qué es correcto, sobre todo en situaciones inciertas. Por eso funcionan tanto los «más vendidos», las reseñas y las colas delante de un restaurante.',
                'Es un atajo razonable, pero tiene trampas: la mayoría puede equivocarse, las cifras pueden estar infladas y, como en la reunión, el silencio de todos puede ser una ignorancia compartida.',
                'Además, sobreestimamos cuánto nos miran. En un estudio de Thomas Gilovich y colaboradores, estudiantes que llevaban una camiseta que les avergonzaba creían que la había notado mucha más gente de la que realmente lo hizo. A este sesgo se le llama **efecto foco**.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Algunos estudios famosos sobre normas sociales, como los carteles de hotel que decían que la mayoría de huéspedes reutilizaba la toalla, mostraron efectos que no siempre se han replicado con la misma fuerza. Que la conducta de los demás nos influye está bien establecido; cuánto mueve un mensaje concreto en la vida real depende mucho del contexto.',
            },
            {
              t: 'escala',
              titulo: '¿Dónde está el equilibrio sano?',
              izq: 'Vivir para la aprobación',
              der: 'Ignorar a los demás',
              items: [
                { titulo: 'Complacer siempre', texto: 'Dices que sí a todo, cambias de opinión según con quién estés y una crítica te dura días.', pos: 8 },
                { titulo: 'Mucha dependencia', texto: 'Te cuesta decidir sin confirmación y callas cuando discrepas.', pos: 30 },
                { titulo: 'Equilibrio', texto: 'Escuchas otras opiniones, te importan, pero decides desde tus valores y toleras no gustar a todo el mundo.', pos: 55 },
                { titulo: 'Desconexión', texto: 'Desprecias cualquier opinión ajena y pierdes información valiosa y relaciones.', pos: 90 },
              ],
            },
            {
              t: 'pasos',
              titulo: 'Cómo depender menos de la aprobación',
              items: [
                { titulo: 'Pregúntate qué influencia es', texto: '¿Te dejas llevar porque el grupo sabe algo o por miedo a quedar mal? Si es lo segundo, vale la pena revisar tu propia opinión.' },
                { titulo: 'Aclara tus valores', texto: 'Escribe qué te importa de verdad en tu trabajo y tus relaciones. Decidir desde ahí reduce la necesidad de confirmación externa.' },
                { titulo: 'Practica discrepancias pequeñas', texto: 'Expresa una opinión distinta en algo poco importante, con respeto. Como en otras formas de ansiedad, exponerte gradualmente suele reducir el miedo.' },
                { titulo: 'Separa conducta y valía', texto: 'Una crítica a lo que hiciste no es un juicio sobre lo que vales. Puedes aprender de ella sin que defina quién eres.' },
                { titulo: 'Elige a quién escuchar', texto: 'Busca la opinión sincera de pocas personas de confianza en lugar de la aprobación de todo el mundo.' },
              ],
            },
            {
              t: 'elige',
              enunciado: 'En una cena, alguien hace un comentario despectivo sobre un colectivo y el resto se ríe. A ti no te parece bien. ¿Qué haces?',
              opciones: [
                { texto: 'Te ríes para no desentonar.', valor: 'mala', porque: 'Es influencia normativa pura: muestras algo que no piensas y refuerzas la idea de que todo el mundo está de acuerdo.' },
                { texto: 'Dices con calma: «A mí eso no me hace gracia», y sigues la conversación.', valor: 'buena', porque: 'Expresas tu postura sin atacar. Como en Asch, una sola voz discrepante puede hacer que otras se sientan con permiso para pensar distinto.' },
                { texto: 'No te ríes, y luego lo hablas en privado con esa persona.', valor: 'aceptable', porque: 'Es una opción razonable si el ambiente no permite hablar o si conoces bien a la persona. Tiene menos efecto sobre el grupo, pero puede ser más eficaz con ella.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Gustar a todo el mundo es imposible; ser coherente contigo está a tu alcance.',
              texto: 'La próxima vez que calles algo por miedo a desentonar, pregúntate si dentro de un año te alegrarás de haberlo callado.',
            },
            {
              t: 'reto',
              titulo: 'Una pequeña discrepancia',
              texto: 'Esta semana, en una situación de poco riesgo, di tu opinión real cuando sea distinta de la del grupo: un restaurante, una película, una idea en una reunión. Hazlo con amabilidad. Después, anota qué temías que pasara y qué pasó de verdad.',
            },
            {
              t: 'resumen',
              puntos: [
                'La necesidad de pertenencia es básica; buscar aprobación no es un defecto.',
                'Seguimos al grupo por información o por miedo al rechazo, y conviene distinguir cuál pesa.',
                'Una sola voz discrepante reduce mucho la conformidad del resto.',
                'Sobreestimamos cuánto nos miran y juzgan los demás.',
                'Depender menos de la aprobación se entrena: valores claros y discrepancias pequeñas.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'En los experimentos de Asch, ¿qué reducía con más fuerza la conformidad?',
              opciones: [
                'Que la tarea fuera más difícil.',
                'Que hubiera al menos otra persona que diera una respuesta distinta a la del grupo.',
                'Que el grupo fuera más numeroso.',
              ],
              ok: 1,
              explicacion: 'Con un solo aliado discrepante, la conformidad bajaba mucho: deja de ser «tú contra todos». En cambio, una tarea más difícil suele aumentar la conformidad, porque crece la incertidumbre.',
            },
          ],
        },
      ],
    },
  ],
};
