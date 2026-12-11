export default {
  id: 'disciplina',
  area: 'fortaleza',
  titulo: 'Disciplina cuando no hay motivación',
  descripcion: 'Técnicas concretas para hacer lo que toca aunque no tengas ganas, sostener el esfuerzo en el tiempo y mantener la cabeza firme ante el fracaso y la opinión ajena.',
  nivel: 1,
  modulos: [
    {
      titulo: 'Hacer lo que toca',
      lecciones: [
        {
          id: 'disciplina-1',
          titulo: 'Disciplina sin ganas: no esperes a la motivación',
          minutos: 8,
          visual: 'engranajes',
          bloques: [
            {
              t: 'texto',
              p: [
                'Mucha gente cree que las personas disciplinadas tienen más ganas que el resto. No es así: tienen las mismas dudas, la misma pereza y los mismos días grises. La diferencia es que **no dejan que su estado de ánimo decida por ellas**.',
                'La motivación es una emoción, y como toda emoción sube y baja sin pedirte permiso. Si tu plan depende de sentirte con energía, tu plan depende del tiempo que haga, de cómo hayas dormido o de un comentario que te amargó la mañana.',
                'La disciplina es otra cosa: es un acuerdo contigo que se cumple **con ganas o sin ellas**. Y no se sostiene a base de fuerza bruta, sino de sistemas bien diseñados que hacen fácil lo que toca.',
              ],
            },
            {
              t: 'reflexion',
              frase: 'Las ganas son visita, no inquilinas. Si llegan, bienvenidas; si no, el trabajo se hace igual.',
              texto: 'Cuando notes que estás esperando «sentirte a punto», cambia la pregunta: no «¿me apetece?», sino «¿qué es lo mínimo que puedo hacer ahora?».',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué la acción suele ir antes que las ganas',
              p: [
                'Solemos pensar que primero llega la motivación y después actuamos. En la práctica ocurre muchas veces al revés: empiezas con desgana, y a los pocos minutos la tarea deja de ser una amenaza abstracta y se convierte en algo manejable. Lo más pesado de muchas tareas es arrancar.',
                'Cuando aplazas, tu cerebro recibe un alivio inmediato: la incomodidad desaparece al instante. Ese alivio refuerza el aplazamiento, y la siguiente vez la tarea parece todavía más pesada. Por eso la procrastinación tiene más que ver con **gestionar emociones incómodas** que con la vagancia.',
                'Romper ese circuito no exige heroicidades. Exige bajar tanto el umbral de entrada que no merezca la pena negociar contigo.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'La idea de que la fuerza de voluntad es un depósito que se agota con el uso fue muy popular, pero las réplicas a gran escala no la han confirmado de forma clara y sigue en discusión. Hay más respaldo para otra observación: en estudios que siguen a personas en su día a día, quienes puntúan alto en autocontrol parecen afrontar **menos tentaciones**, no resistir más. Organizan su entorno y sus rutinas para no tener que luchar a cada rato.',
            },
            {
              t: 'pasos',
              titulo: 'Cómo montar un sistema que funcione sin ganas',
              items: [
                { titulo: 'Define una regla mínima', texto: 'Una versión tan pequeña que puedas cumplirla en tu peor día: dos minutos de lectura, una serie de flexiones, abrir el documento y escribir una frase.' },
                { titulo: 'Decide cuándo y dónde', texto: 'Formula un plan «si… entonces…»: «Si termino de cenar, entonces me siento diez minutos con los apuntes en la mesa del salón». Decidir de antemano evita negociar en el momento.' },
                { titulo: 'Reduce la fricción', texto: 'Deja preparado lo necesario: la ropa de deporte a la vista, el móvil en otra habitación, el archivo ya abierto. Cada obstáculo que quitas es una excusa menos.' },
                { titulo: 'Protege el arranque, no el rendimiento', texto: 'Tu único compromiso es empezar. Si después sigues, perfecto; si paras tras la regla mínima, también cuenta como cumplido.' },
                { titulo: 'Habla en términos de identidad', texto: 'En vez de «tengo que entrenar», prueba «soy alguien que no se salta su entrenamiento corto». Cada repetición es un voto a favor de esa persona.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El informe que nadie quería escribir',
              escena: 'Lucía tiene que preparar un informe trimestral. Lleva tres días diciéndose que lo hará «cuando tenga la cabeza despejada». Esa cabeza no llega. El jueves cambia de táctica: se pone una regla de quince minutos justo después del café de las nueve, con el correo cerrado. Solo tiene que escribir el índice.',
              comentario: 'Lucía no esperó a sentirse motivada: rebajó la entrada, fijó un momento concreto y quitó distracciones. Ese día escribió el índice y dos apartados. La motivación apareció cuando ya estaba en marcha, no antes.',
            },
            {
              t: 'elige',
              enunciado: 'Son las ocho de la tarde, notas el cansancio y te tocaba tu sesión de estudio de una hora. ¿Qué haces?',
              opciones: [
                { texto: 'Lo dejo para mañana: hoy no rendiría y sería perder el tiempo.', valor: 'mala', porque: 'Puede ser cierto que hoy rindas menos, pero el mensaje que te das es que el plan depende de tu ánimo. Mañana tendrás otra excusa disponible.' },
                { texto: 'Hago la versión mínima: quince minutos repasando lo más fácil.', valor: 'buena', porque: 'Mantienes el compromiso y la identidad sin exigirte lo imposible. Muchas veces, una vez dentro, aguantas más de lo previsto.' },
                { texto: 'Me obligo a hacer la hora completa, aunque me cueste horrores.', valor: 'aceptable', porque: 'Cumples, y eso tiene mérito. Pero si convertir cada sesión en una batalla se vuelve costumbre, acabarás asociando el estudio al sufrimiento y lo evitarás más.' },
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Regla mínima', definicion: 'La versión más pequeña de un hábito que te comprometes a cumplir siempre, incluso en tu peor día.' },
                { termino: 'Intención de implementación', definicion: 'Plan del tipo «si ocurre X, entonces hago Y» que ata una acción a un momento o situación concretos y reduce la negociación interna.' },
                { termino: 'Fricción', definicion: 'Todo pequeño obstáculo que separa la intención de la acción. Quitarla a lo que quieres hacer y añadirla a lo que quieres evitar es una forma de autocontrol.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Tu palabra contigo vale tanto como la que das a los demás. Cúmplela aunque nadie te mire.',
              texto: 'Cada vez que cumples un compromiso pequeño, refuerzas la confianza en ti. Empieza por promesas que puedas sostener: es mejor cumplir algo modesto que incumplir algo grandioso.',
            },
            {
              t: 'reto',
              titulo: 'Tu regla mínima de esta semana',
              texto: 'Elige una sola tarea que llevas tiempo aplazando. Escribe su regla mínima y un plan «si… entonces…» con hora y lugar. Cúmplela cinco días de los siete, aunque solo hagas la versión mínima.',
            },
            {
              t: 'resumen',
              puntos: [
                'La motivación fluctúa; la disciplina es un acuerdo que se cumple con o sin ganas.',
                'Muchas veces las ganas llegan después de empezar, no antes.',
                'El autocontrol eficaz se apoya más en sistemas y entorno que en fuerza bruta.',
                'Regla mínima, plan «si… entonces…», menos fricción e identidad: cuatro herramientas concretas.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Cuál es la estrategia más sólida para hacer algo cuando no tienes ganas?',
              opciones: [
                'Esperar a un momento de inspiración para hacerlo bien de una vez.',
                'Bajar el umbral de entrada con una versión mínima y un momento fijado de antemano.',
                'Obligarte siempre a hacer la versión completa para fortalecer la voluntad.',
              ],
              ok: 1,
              explicacion: 'Reducir lo que cuesta arrancar y decidir de antemano cuándo hacerlo elimina la negociación con tu estado de ánimo. La inspiración no es fiable y la fuerza bruta constante tiende a desgastar.',
            },
          ],
        },
        {
          id: 'disciplina-2',
          titulo: 'Constancia y paciencia: el progreso que no se ve',
          minutos: 8,
          visual: 'escalera',
          bloques: [
            {
              t: 'texto',
              p: [
                'Casi todo lo que merece la pena mejora de forma lenta y poco espectacular: la forma física, un idioma, la calma en las discusiones, un proyecto propio. Al principio el esfuerzo es grande y el resultado apenas se nota.',
                'Ahí abandona la mayoría. No porque el método falle, sino porque **esperaban ver el progreso a la misma velocidad a la que ponen el esfuerzo**. Y el progreso real casi nunca funciona así.',
                'La constancia es la habilidad de seguir cuando todavía no hay recompensa visible. La paciencia es entender que esa fase no es un fracaso, sino parte del camino.',
              ],
            },
            {
              t: 'linea',
              titulo: 'Cómo suele sentirse un proceso de mejora',
              items: [
                { marca: 'Primeras semanas', titulo: 'Entusiasmo', texto: 'Todo es nuevo y cualquier avance se nota. Es fácil confundir esta energía con disciplina.' },
                { marca: 'Primer mes', titulo: 'El valle', texto: 'La novedad se apaga y los resultados se frenan. Aparece la pregunta «¿para qué?». Es el punto de abandono más común.' },
                { marca: 'Meses siguientes', titulo: 'Acumulación silenciosa', texto: 'Lo que haces cada día parece insignificante, pero se va sumando. El hábito empieza a costar menos.' },
                { marca: 'Más adelante', titulo: 'El salto visible', texto: 'De pronto otros notan el cambio. En realidad no fue de pronto: llevabas mucho tiempo construyéndolo.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Mesetas: por qué el progreso se estanca',
              p: [
                'Una meseta es un periodo en el que, pese a seguir esforzándote, no notas mejora. Puede deberse a que tu cuerpo o tu mente están consolidando lo aprendido, a que has llegado al límite de tu método actual o, simplemente, a que el progreso real es irregular.',
                'Hay dos errores típicos ante una meseta: abandonar por desánimo o cambiarlo todo de golpe por impaciencia. Lo sensato es otra cosa: **mantener la constancia y ajustar una sola variable**, como la intensidad, la técnica o el tipo de práctica.',
                'También ayuda medir el proceso y no solo el resultado. Si apuntas cuántos días cumpliste, tienes una prueba de avance aunque la báscula, la nota o el marcador no se muevan.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'En un estudio conocido sobre formación de hábitos sencillos, el tiempo hasta que la conducta se volvía casi automática varió muchísimo entre participantes: de unas semanas a bastantes meses, con una mediana de alrededor de dos meses. Además, saltarse un día aislado no pareció afectar de forma importante al proceso. Es un solo estudio con una muestra pequeña, pero desmonta la idea de que un hábito se forma en 21 días fijos.',
            },
            {
              t: 'comparar',
              titulo: 'Fallar un día frente a fallar dos seguidos',
              a: {
                titulo: 'Fallo aislado',
                puntos: ['Es normal y no borra lo construido.', 'Lo tratas como un dato, no como un juicio.', 'Al día siguiente vuelves a la regla mínima.'],
              },
              b: {
                titulo: 'Dos fallos seguidos',
                puntos: ['Empieza a formarse un nuevo patrón: no hacerlo.', 'Aparece el «total, ya lo he roto».', 'Cada día más hace más difícil volver.'],
              },
            },
            {
              t: 'reflexion',
              frase: 'Puedes caerte un día. Lo que define tu carácter es que no te caigas dos veces en el mismo sitio.',
              texto: 'Convierte esto en una regla práctica: si fallas un día, el siguiente es innegociable, aunque solo hagas la versión mínima. No necesitas una racha perfecta; necesitas no romperla dos veces.',
            },
            {
              t: 'ejemplo',
              titulo: 'Tres meses de inglés y la sensación de no avanzar',
              escena: 'Álex lleva tres meses estudiando inglés veinte minutos al día. Una tarde ve una serie sin subtítulos y sigue sin entender la mitad. Piensa en dejarlo: «No sirvo para esto». Antes de decidir, revisa su cuaderno: hace tres meses no entendía casi nada de ese tipo de series, y ahora sigue la trama general.',
              comentario: 'El progreso existía, pero comparado con la meta final parecía nulo. Comparar con el punto de partida, y no con el ideal, ayuda a ver lo que ya has construido y a sostener la paciencia.',
            },
            {
              t: 'texto',
              titulo: 'Paciencia activa, no espera pasiva',
              p: [
                'Ser paciente no significa sentarse a esperar que el tiempo haga el trabajo. Significa **seguir haciendo lo que toca mientras el resultado tarda**, sin exigir pruebas inmediatas de que merece la pena.',
                'Una forma práctica de cultivarla es fijar revisiones en fechas concretas: por ejemplo, evaluar tu método cada cuatro u ocho semanas, y no cada noche según cómo te haya ido el día. Entre revisión y revisión, tu única tarea es cumplir.',
                'Así separas dos funciones que suelen mezclarse: el momento de ejecutar y el momento de juzgar. Mezclarlas es lo que lleva a abandonar en el peor día posible.',
              ],
            },
            {
              t: 'verdad',
              enunciado: '¿Verdad o mito sobre la constancia?',
              items: [
                { texto: 'Un hábito se forma exactamente en 21 días.', ok: false, porque: 'El tiempo varía mucho según la persona y la conducta. Hay hábitos que tardan semanas y otros, meses.' },
                { texto: 'Saltarse un día aislado no arruina un hábito.', ok: true, porque: 'Lo que pesa es el patrón. Un fallo suelto apenas afecta; varios seguidos sí empiezan a cambiar la tendencia.' },
                { texto: 'Si no ves resultados en un mes, el método no funciona.', ok: false, porque: 'Muchos procesos tienen una fase larga de acumulación silenciosa. Conviene revisar el método, no abandonarlo de forma automática.' },
                { texto: 'Medir los días cumplidos ayuda a mantener la motivación en las mesetas.', ok: true, porque: 'Te da una prueba de avance que no depende del resultado final, que siempre llega con retraso.' },
              ],
            },
            {
              t: 'reto',
              titulo: 'Registro de constancia',
              texto: 'Durante dos semanas, marca en un calendario o en una nota cada día que cumplas tu hábito, aunque sea la versión mínima. Si fallas uno, escribe al lado «mañana sí» y cúmplelo. Al final, cuenta los días: esa cifra es tu progreso real.',
            },
            {
              t: 'resumen',
              puntos: [
                'El progreso valioso suele ser lento al principio y visible mucho después.',
                'Las mesetas son normales: mantén la constancia y ajusta una sola variable.',
                'Un fallo aislado no destruye un hábito; dos seguidos empiezan a crear otro.',
                'Compárate con tu punto de partida y mide el proceso, no solo el resultado.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Llevas dos meses entrenando y notas que no mejoras desde hace semanas. ¿Qué es lo más sensato?',
              opciones: [
                'Dejarlo: si no hay mejora, es que no tienes condiciones.',
                'Cambiar de golpe toda la rutina, horarios y objetivos.',
                'Mantener la constancia y ajustar una sola variable, midiendo lo que haces.',
              ],
              ok: 2,
              explicacion: 'Las mesetas forman parte del progreso. Mantener el hábito y modificar un solo elemento te permite saber qué funciona sin perder lo que ya has construido.',
            },
          ],
        },
        {
          id: 'disciplina-3',
          titulo: 'Tolerancia a la frustración: entrenar con dosis pequeñas',
          minutos: 8,
          visual: 'ola',
          bloques: [
            {
              t: 'texto',
              p: [
                'La frustración aparece cuando algo que quieres choca con un obstáculo: el ordenador que se cuelga, el proyecto que no sale, la persona que no responde como esperabas. Es una emoción normal y útil, porque te avisa de que algo no va como querías.',
                'El problema no es sentirla, sino **lo que haces para quitártela de encima**: abandonar, explotar, buscar una distracción inmediata o culpar a otros. Cuando la frustración manda, tus decisiones las toma la urgencia de dejar de sentirte mal.',
                'La tolerancia a la frustración es la capacidad de sentir ese malestar sin que dirija tu conducta. Y, como un músculo, se entrena.',
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Tolerancia a la frustración', definicion: 'Capacidad de soportar el malestar que produce un obstáculo o una espera sin abandonar, explotar ni buscar alivio inmediato a cualquier precio.' },
                { termino: 'Evitación', definicion: 'Alejarse de lo que incomoda. Alivia en el momento, pero enseña a tu mente que esa incomodidad era insoportable y la hace crecer.' },
                { termino: 'Exposición gradual', definicion: 'Acercarse poco a poco y de forma voluntaria a lo que incomoda, en dosis manejables, para que pierda fuerza con la práctica.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Por qué huir del malestar lo hace más grande',
              p: [
                'Cada vez que escapas de una incomodidad, obtienes un alivio rápido. Ese alivio funciona como premio y refuerza la huida. Con el tiempo, el umbral baja: cosas cada vez más pequeñas te parecen insoportables.',
                'Ocurre lo contrario cuando te quedas un rato con el malestar sin obedecerlo. Descubres que sube, alcanza un punto y después baja, aunque no hagas nada para eliminarlo. Esa experiencia repetida es la que enseña a tu mente que **puedes con ello**.',
                'Por eso la tolerancia no se construye pensando en ser fuerte, sino viviendo muchas veces la experiencia de aguantar un poco más de lo que te pedía el cuerpo.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'La exposición gradual a lo que se evita es uno de los componentes con más respaldo de las terapias psicológicas para la ansiedad. Aplicarla a frustraciones cotidianas, como esperar o insistir en una tarea difícil, es una extensión razonable de ese principio, aunque esta aplicación concreta está menos estudiada que el tratamiento clínico.',
            },
            {
              t: 'pasos',
              titulo: 'Entrenamiento en dosis pequeñas',
              items: [
                { titulo: 'Elige una incomodidad menor', texto: 'Algo que te frustre un poco, no mucho: esperar sin mirar el móvil, terminar un ejercicio difícil, ducharte con agua templada en vez de caliente.' },
                { titulo: 'Ponle nombre', texto: 'Di por dentro: «Esto es frustración. Es desagradable, pero no peligroso». Nombrar la emoción te da algo de distancia.' },
                { titulo: 'Quédate un poco más', texto: 'Cuando sientas el impulso de abandonar, añade un margen corto: cinco minutos más, un intento más, una página más.' },
                { titulo: 'Observa cómo cambia', texto: 'Fíjate en que el malestar no crece sin límite: sube, se estabiliza y suele bajar.' },
                { titulo: 'Sube la dosis poco a poco', texto: 'Cuando algo te cueste menos, pasa al siguiente nivel. El progreso se mide en semanas, no en un día.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El ejercicio que no sale',
              escena: 'Marcos lleva veinte minutos con un problema de programación que no funciona. Nota el calor en la cara y las ganas de cerrar el portátil.',
              dialogo: [
                { quien: 'Marcos (por dentro)', dice: 'Esto es una pérdida de tiempo, lo dejo.' },
                { quien: 'Marcos (por dentro)', dice: 'Vale, esto es frustración. Me doy diez minutos más y, si no sale, pido ayuda.' },
              ],
              comentario: 'Marcos no reprime lo que siente ni le obedece. Lo nombra, se da un margen concreto y prepara una salida digna. A los siete minutos encuentra el error. Aunque no lo hubiera encontrado, habría entrenado justo lo que quería entrenar.',
            },
            {
              t: 'ordena',
              enunciado: 'Ordena los pasos para gestionar un momento de frustración intensa.',
              items: [
                'Notar las señales físicas del malestar',
                'Nombrar la emoción sin juzgarla',
                'Decidir un margen concreto antes de abandonar',
                'Actuar durante ese margen',
                'Revisar qué ha pasado y ajustar',
              ],
              explicacion: 'Primero detectas, luego pones distancia al nombrarla, después te comprometes con un margen y actúas. Revisar al final convierte cada episodio en aprendizaje.',
            },
            {
              t: 'texto',
              titulo: 'Cuando la frustración viene de otras personas',
              p: [
                'Muchas frustraciones no las causa una tarea, sino alguien: quien llega tarde, quien no contesta, quien repite el mismo error. Aquí la tolerancia no significa aguantarlo todo en silencio, sino **no responder desde el pico del malestar**.',
                'Una regla útil: si notas que vas a escribir o decir algo en caliente, espera a que baje un poco la intensidad. Después decide con la cabeza fría si hace falta hablarlo, poner un límite o dejarlo pasar.',
                'Aguantar la frustración y defender lo que es justo no se contradicen. Lo primero te permite hacer lo segundo con más acierto.',
              ],
            },
            {
              t: 'reflexion',
              frase: 'Lo difícil no es una señal de que vas mal. Muchas veces es la prueba de que vas por donde hay que ir.',
              texto: 'La próxima vez que algo se resista, en lugar de pensar «esto no es para mí», piensa «esto es justo lo que estoy entrenando». Y añade cinco minutos.',
            },
            {
              t: 'reto',
              titulo: 'Tres dosis esta semana',
              texto: 'Elige tres incomodidades pequeñas y practica una cada día durante una semana: esperar sin el móvil, alargar cinco minutos una tarea pesada, terminar algo que querías dejar a medias. Apunta del 1 al 10 cuánto te costó al principio y al final.',
            },
            {
              t: 'resumen',
              puntos: [
                'La frustración es normal; el problema es dejar que decida por ti.',
                'Huir del malestar da alivio rápido pero baja tu umbral con el tiempo.',
                'Quedarte un poco más con la incomodidad enseña a tu mente que puedes con ello.',
                'Se entrena con dosis pequeñas y crecientes, no con pruebas heroicas.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Por qué evitar siempre lo que te frustra tiende a empeorar la tolerancia a la frustración?',
              opciones: [
                'Porque el alivio inmediato refuerza la huida y hace que cada vez toleres menos.',
                'Porque la frustración es una emoción dañina que hay que eliminar cuanto antes.',
                'Porque evitar es siempre un signo de debilidad de carácter.',
              ],
              ok: 0,
              explicacion: 'La evitación funciona como premio: alivia y por eso se repite. A la larga, cosas cada vez más pequeñas parecen insoportables. No se trata de debilidad, sino de un aprendizaje que se puede invertir.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Mente sólida',
      lecciones: [
        {
          id: 'disciplina-4',
          titulo: 'Gestionar el fracaso sin perder tu valor',
          minutos: 9,
          visual: 'espejo',
          bloques: [
            {
              t: 'texto',
              p: [
                'Fracasar duele. Suspender, perder un cliente, no conseguir un puesto o ver cómo un proyecto se hunde provoca tristeza, vergüenza y, a menudo, una pregunta peligrosa: **¿qué dice esto de mí?**',
                'Ahí está la trampa. Un resultado dice algo sobre lo que hiciste, sobre las circunstancias y sobre lo que te faltaba en ese momento. No dice qué vales como persona.',
                'Separar el resultado de tu valor no es una forma de consolarte ni de quitarle importancia. Es justo lo que te permite **mirar el fracaso de frente**, porque deja de ser una amenaza contra tu identidad.',
              ],
            },
            {
              t: 'reflexion',
              frase: 'Perdiste una partida, no tu nombre. Levántate con la misma dignidad con la que te sentaste a jugar.',
              texto: 'Cuando algo salga mal, describe lo ocurrido en tercera persona y con hechos: «El proyecto no cumplió el plazo porque…». Así hablas del resultado, no de tu valía.',
            },
            {
              t: 'comparar',
              titulo: 'Dos formas de reaccionar ante un fallo',
              a: {
                titulo: 'Autocastigo',
                puntos: ['«Soy un desastre, siempre igual».', 'Generaliza a toda tu persona.', 'Produce vergüenza y ganas de esconderse.', 'Lleva a evitar intentarlo de nuevo.'],
              },
              b: {
                titulo: 'Análisis honesto',
                puntos: ['«Esto salió mal por estas razones».', 'Se ciñe a una situación concreta.', 'Reconoce la responsabilidad sin humillación.', 'Lleva a un ajuste y a un nuevo intento.'],
              },
            },
            {
              t: 'profundiza',
              titulo: 'Exigencia sí, crueldad no',
              p: [
                'Mucha gente teme que tratarse con amabilidad tras un fracaso la vuelva blanda o conformista. Piensa que, si no se machaca, no mejorará. Pero el autocastigo suele producir lo contrario: como duele tanto mirar el error, se aparta la vista y se evita repetir el intento.',
                'La **autocompasión** no consiste en decirte que todo está bien. Consiste en tratarte como tratarías a alguien a quien respetas y que ha fallado: reconoces el golpe, recuerdas que fallar es parte de cualquier vida humana y te preguntas qué necesitas para volver a intentarlo.',
                'Es la combinación de un estándar alto con un trato digno hacia ti. Ambas cosas caben juntas, y se refuerzan.',
                'Una prueba sencilla: si lo que te dices tras un fallo no se lo dirías a una persona querida en tu misma situación, probablemente no te ayuda a mejorar. Solo te hace daño.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'La autocompasión tiene un respaldo razonable. Revisiones de muchos estudios la asocian con menos ansiedad y menos síntomas depresivos, y algunos experimentos sugieren que, tras un fallo, tratarse con comprensión aumenta la disposición a esforzarse para mejorar en vez de reducirla. Matiz: buena parte de la investigación es correlacional y los efectos de las intervenciones breves son modestos.',
            },
            {
              t: 'pasos',
              titulo: 'Revisión del fracaso en cuatro preguntas',
              items: [
                { titulo: '¿Qué pasó exactamente?', texto: 'Solo hechos, sin adjetivos sobre ti. Como si lo contaras en un acta.' },
                { titulo: '¿Qué dependía de mí?', texto: 'Separa lo que podías controlar (preparación, decisiones, tiempo) de lo que no (azar, decisiones ajenas, contexto).' },
                { titulo: '¿Qué haría distinto?', texto: 'Elige una o dos cosas concretas, no una lista infinita de reproches.' },
                { titulo: '¿Cuál es mi siguiente paso?', texto: 'Una acción pequeña y fechada que te devuelva al juego. El análisis termina cuando empiezas a actuar.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'La entrevista que no salió',
              escena: 'Sara no consigue un puesto al que llevaba semanas aspirando. Esa noche piensa: «No valgo para esto, se me notaba el miedo». Al día siguiente, más tranquila, hace la revisión de cuatro preguntas. Descubre que preparó muy bien la parte técnica pero improvisó las preguntas sobre su experiencia, y que el otro candidato llevaba años en el sector, algo que ella no controlaba.',
              comentario: 'El fracaso se vuelve información: una parte se puede trabajar (preparar ejemplos concretos de su experiencia) y otra no dependía de ella. Su valor no estaba en juego; su preparación, sí, y eso se puede mejorar.',
            },
            {
              t: 'texto',
              titulo: 'Fracasar delante de otros',
              p: [
                'Lo que más pesa de muchos fracasos no es el resultado, sino la mirada ajena: qué pensarán quienes lo han visto. Esa vergüenza empuja a esconderse, a quitarle importancia con bromas forzadas o a culpar a otros.',
                'Hay una alternativa más digna y más eficaz: **asumirlo con sencillez**. Una frase como «No salió como esperaba; ya sé qué voy a cambiar» cierra el tema sin dramatismo y sin excusas. Quien reconoce un error con calma suele transmitir más solidez que quien finge que no ha pasado nada.',
                'Y recuerda que los demás piensan en tu fracaso mucho menos de lo que imaginas. Cada cual está ocupado con sus propios asuntos.',
              ],
            },
            {
              t: 'clasifica',
              enunciado: '¿Estas frases son análisis útil o autocastigo?',
              grupos: ['Análisis útil', 'Autocastigo'],
              items: [
                { texto: 'No dormí bien y llegué sin repasar los últimos temas.', grupo: 0, porque: 'Describe causas concretas que puedes cambiar la próxima vez.' },
                { texto: 'Soy incapaz de terminar nada de lo que empiezo.', grupo: 1, porque: 'Generaliza un fallo a toda tu persona con un «nunca» implícito.' },
                { texto: 'La próxima vez pediré feedback a mitad del proyecto.', grupo: 0, porque: 'Convierte el error en una acción concreta.' },
                { texto: 'Me lo merezco por ser tan torpe.', grupo: 1, porque: 'Es un juicio sobre tu valor, no sobre lo que hiciste. No aporta nada para mejorar.' },
                { texto: 'Hubo factores que no dependían de mí, como el presupuesto.', grupo: 0, porque: 'Reconocer lo incontrolable no es excusarse si también asumes tu parte.' },
              ],
            },
            {
              t: 'reto',
              titulo: 'Revisa un fracaso reciente',
              texto: 'Escoge un fallo de los últimos meses que todavía te pese. Responde por escrito las cuatro preguntas de la revisión. Termina con una frase que empiece por «Mi siguiente paso es…» y ponle fecha.',
            },
            {
              t: 'resumen',
              puntos: [
                'Un resultado habla de lo que hiciste y de las circunstancias, no de tu valor como persona.',
                'El autocastigo generaliza y lleva a evitar; el análisis honesto concreta y lleva a actuar.',
                'La autocompasión es compatible con la exigencia y tiene respaldo razonable.',
                'Cuatro preguntas: qué pasó, qué dependía de ti, qué harías distinto y cuál es tu siguiente paso.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Qué describe mejor la autocompasión tras un fracaso?',
              opciones: [
                'Decirte que no pasa nada y olvidarlo cuanto antes.',
                'Reconocer el golpe y tu responsabilidad, tratarte con respeto y preparar el siguiente intento.',
                'Culpar a las circunstancias para proteger tu autoestima.',
              ],
              ok: 1,
              explicacion: 'La autocompasión no niega el error ni lo minimiza. Combina honestidad sobre lo ocurrido con un trato digno hacia ti, lo que facilita mirar el fallo y volver a intentarlo.',
            },
          ],
        },
        {
          id: 'disciplina-5',
          titulo: 'Seguridad personal: no necesitas que te aprueben',
          minutos: 9,
          visual: 'escudo',
          bloques: [
            {
              t: 'texto',
              p: [
                'Querer gustar es humano. Somos animales sociales y la aceptación del grupo importa. El problema empieza cuando la opinión ajena se convierte en **el termómetro de tu valor**: si te aprueban, vales; si te critican o te ignoran, no.',
                'Vivir así es agotador. Te obliga a demostrar constantemente, a ganar cada discusión, a medir cada palabra para no decepcionar y a dejar que el humor de los demás decida el tuyo.',
                'La seguridad personal no consiste en que nada te afecte. Consiste en que lo que otros piensan **pese, pero no mande**.',
                'Y no tiene nada que ver con mirar por encima a nadie. La seguridad auténtica es tranquila: no necesita rebajar a otros para sentirse a la altura.',
              ],
            },
            {
              t: 'reflexion',
              frase: 'Quien está en paz con lo que vale no necesita exhibirlo a cada paso.',
              texto: 'Cuando notes el impulso de justificarte de más, de enumerar méritos o de tener la última palabra, pregúntate: «¿Esto lo hago para resolver algo o para que me aprueben?».',
            },
            {
              t: 'profundiza',
              titulo: 'Validación interna y externa',
              p: [
                'La **validación externa** es el reconocimiento que viene de fuera: elogios, aprobación, «me gusta». Es agradable y no tiene nada de malo. El riesgo está en depender solo de ella, porque no la controlas y nunca es suficiente.',
                'La **validación interna** nace de vivir de acuerdo con tus valores y tus estándares: saber que has actuado bien aunque nadie lo haya visto, o que has hecho lo correcto aunque no haya sido popular.',
                'Las personas seguras usan la opinión ajena como información, no como veredicto. Escuchan una crítica, se quedan con lo útil y descartan lo demás sin sentir que se derrumba su identidad.',
                'Eso permite también algo liberador: **no tienes que ganar todas las discusiones**. Puedes dejar que otra persona se quede con la última palabra sin sentir que pierdes algo de ti.',
              ],
            },
            {
              t: 'escala',
              titulo: '¿Cuánto pesa la opinión de los demás?',
              izq: 'Dependencia',
              der: 'Indiferencia',
              items: [
                { titulo: 'Necesidad de aprobación', texto: 'Cualquier crítica te hunde y cualquier elogio te salva. Tu ánimo depende de otros.', pos: 8 },
                { titulo: 'Sensibilidad alta', texto: 'Te importa mucho y te cuesta poner límites, pero ya distingues lo que vales de lo que opinan.', pos: 35 },
                { titulo: 'Seguridad sana', texto: 'Escuchas, valoras y aprendes de otros, pero decides según tus criterios.', pos: 65 },
                { titulo: 'Desconexión', texto: 'Nada de lo que digan te importa. Parece fortaleza, pero suele ser una coraza que te aísla y te impide aprender.', pos: 95 },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'La discusión en la cena',
              escena: 'En una cena, un conocido de Daniel critica con sorna su decisión de cambiar de carrera a los treinta.',
              dialogo: [
                { quien: 'Conocido', dice: 'Bueno, a tu edad empezar de cero… muy valiente, o muy inconsciente.' },
                { quien: 'Daniel', dice: 'Puede parecerlo desde fuera. Lo he pensado mucho y estoy a gusto con la decisión.' },
                { quien: 'Conocido', dice: 'Ya, pero los números no salen, eso lo sabe cualquiera.' },
                { quien: 'Daniel', dice: 'Lo vemos distinto, y no pasa nada. ¿Qué tal tu viaje a Lisboa?' },
              ],
              comentario: 'Daniel no se justifica con una lista de argumentos ni contraataca. Expone su postura una vez, con calma, y cierra el tema con un límite amable. La conducta del otro no determina la suya: el tono provocador no consigue arrastrarle.',
            },
            {
              t: 'elige',
              enunciado: 'Un compañero comenta delante de todos que tu propuesta «no tiene mucho sentido». ¿Cómo respondes?',
              opciones: [
                { texto: '«¿Qué parte te parece que no encaja? Si hay algo que mejorar, me interesa.»', valor: 'buena', porque: 'Tratas la crítica como información, sin ponerte a la defensiva. Muestras seguridad porque no necesitas tener razón de entrada.' },
                { texto: 'Respondo con todos mis argumentos hasta que reconozca que me ha entendido mal.', valor: 'mala', porque: 'Conviertes una crítica en una batalla por la aprobación. Aunque ganes la discusión, el mensaje es que su opinión te desestabiliza.' },
                { texto: 'Me callo y luego paso el día dándole vueltas.', valor: 'aceptable', porque: 'Evitas el conflicto, lo que a veces es prudente. Pero si se repite, la opinión ajena acaba ocupando demasiado espacio en tu cabeza.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Hay investigación sobre la autoestima «contingente», la que depende de cumplir ciertas condiciones como la aprobación ajena o el éxito. Se ha asociado con más estrés y reacciones más intensas ante el rechazo o el fracaso. Son datos sobre todo correlacionales, así que no permiten afirmar que una cosa cause la otra, pero apuntan en la misma dirección que la experiencia clínica.',
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Validación interna', definicion: 'Sensación de valor que nace de actuar según tus propios valores y estándares, sin necesitar que otros lo confirmen.' },
                { termino: 'Autoestima contingente', definicion: 'Valor personal que solo se sostiene si se cumplen ciertas condiciones externas, como la aprobación o el éxito. Es frágil e inestable.' },
                { termino: 'Límite', definicion: 'Decisión clara sobre qué aceptas y qué no en el trato contigo, expresada con calma y sin necesidad de justificarla en exceso.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'El tono de los demás es asunto suyo. El tuyo lo eliges tú.',
              texto: 'Ante alguien que provoca o desprecia, decide de antemano cómo quieres comportarte: con calma, con firmeza y sin rebajarte. Esa decisión previa es la que te protege cuando llega el momento.',
            },
            {
              t: 'reto',
              titulo: 'Un día sin justificarte de más',
              texto: 'Durante un día, cada vez que vayas a dar explicaciones que nadie ha pedido o a insistir para tener la última palabra, detente. Di lo esencial una sola vez y deja que el otro piense lo que quiera. Por la noche, apunta cómo te sentiste.',
            },
            {
              t: 'resumen',
              puntos: [
                'Que la opinión ajena importe es humano; que mande sobre tu valor es el problema.',
                'La validación interna nace de actuar según tus valores, aunque nadie lo vea.',
                'No necesitas ganar todas las discusiones ni demostrar tu valor constantemente.',
                'La seguridad sana escucha y aprende, sin caer en la dependencia ni en la indiferencia.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Qué caracteriza mejor a una persona con seguridad personal sana?',
              opciones: [
                'No le importa en absoluto lo que piensen los demás.',
                'Escucha la opinión ajena como información, pero decide según sus propios criterios.',
                'Siempre defiende su postura hasta que los demás le den la razón.',
              ],
              ok: 1,
              explicacion: 'La seguridad sana no es indiferencia ni necesidad de ganar. Es poder escuchar y aprender de los demás sin que su opinión determine tu valor ni tu conducta.',
            },
          ],
        },
        {
          id: 'disciplina-6',
          titulo: 'Mentalidad de crecimiento sin autoengaño',
          minutos: 9,
          visual: 'brujula',
          bloques: [
            {
              t: 'texto',
              p: [
                'La idea de la **mentalidad de crecimiento** es sencilla: si crees que tus capacidades pueden desarrollarse, afrontarás los retos con más disposición que si crees que vienen fijadas de serie. Se ha hecho enormemente popular en colegios, empresas y redes.',
                'Por el camino, se ha simplificado hasta convertirse en eslóganes del tipo «si crees, lo consigues» o «el éxito es solo actitud». Eso no es crecimiento, es autoengaño, y puede hacer daño: si fracasas, la conclusión implícita es que no creíste lo suficiente.',
                'En esta lección verás qué hay de cierto, qué no, y qué funciona de verdad para mejorar.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Los estudios originales sobre mentalidad de crecimiento mostraron resultados llamativos, pero las réplicas y los metaanálisis posteriores han encontrado una relación débil entre esta creencia y el rendimiento, y efectos pequeños de las intervenciones, más visibles en algunos grupos concretos, como estudiantes con dificultades. El tema sigue discutido. Conclusión prudente: creer que puedes mejorar ayuda algo, pero por sí solo no transforma resultados.',
            },
            {
              t: 'profundiza',
              titulo: 'Lo que sí mueve la aguja',
              p: [
                'La creencia de que puedes mejorar es solo la puerta. Lo que de verdad produce progreso es lo que haces después de cruzarla: **esfuerzo bien dirigido**, no simplemente más horas.',
                'Eso incluye practicar en el borde de tu capacidad, con objetivos concretos; buscar feedback que te diga qué falla; cambiar de **estrategia** cuando una no da resultado, en vez de insistir con más fuerza en lo mismo; y **pedir ayuda** a quien sabe más.',
                'También incluye aceptar límites reales. No todo el mundo puede llegar a todo, y reconocerlo no es rendirse: es elegir con inteligencia dónde poner tu energía.',
              ],
            },
            {
              t: 'ciclo',
              titulo: 'El ciclo del progreso real',
              items: [
                { titulo: 'Intento concreto', texto: 'Practicas algo definido, un poco por encima de tu nivel actual.' },
                { titulo: 'Feedback', texto: 'Obtienes información sobre qué ha funcionado y qué no: un resultado, una corrección, una opinión experta.' },
                { titulo: 'Ajuste', texto: 'Cambias la estrategia en función de lo que has aprendido, no solo el esfuerzo.' },
                { titulo: 'Nuevo intento', texto: 'Vuelves a practicar con el ajuste incorporado, y el ciclo empieza otra vez.' },
              ],
            },
            {
              t: 'verdad',
              enunciado: '¿Verdad o mito?',
              items: [
                { texto: 'Con la actitud correcta, cualquiera puede lograr cualquier cosa.', ok: false, porque: 'La actitud influye, pero también importan las capacidades de partida, los recursos, el contexto y el azar. Negarlo lleva a culparte de lo que no controlas.' },
                { texto: 'Esforzarse más no sirve si la estrategia es mala.', ok: true, porque: 'Insistir con más intensidad en un método que no funciona suele dar el mismo resultado. Cambiar de estrategia a menudo rinde más que apretar.' },
                { texto: 'Las intervenciones de mentalidad de crecimiento tienen efectos enormes y probados.', ok: false, porque: 'Los estudios más amplios encuentran efectos pequeños y concentrados en algunos grupos. Es útil, pero modesto.' },
                { texto: 'Pedir ayuda es parte de crecer, no una señal de incapacidad.', ok: true, porque: 'Aprender de quien sabe más acorta el camino. Las personas que mejoran rápido suelen buscar feedback activamente.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Más horas no era la respuesta',
              escena: 'Irene lleva meses preparando oposiciones y cada vez estudia más horas, pero sus notas en los simulacros no suben. Se repite que tiene que creer más en sí misma. Un día pide a una persona que aprobó el año anterior que revise su método. Descubre que pasa casi todo el tiempo releyendo y subrayando, y apenas practica recordando sin mirar.',
              comentario: 'El problema no era su actitud ni su esfuerzo, sino su estrategia. Al dedicar parte del tiempo a autoevaluarse y a hacer simulacros, empezó a mejorar. Creer que podía avanzar la mantuvo en pie; el cambio de método y la ayuda fueron lo que la hizo avanzar.',
            },
            {
              t: 'texto',
              titulo: 'Calma ante la adversidad',
              p: [
                'Crecer también implica atravesar etapas en las que todo va cuesta arriba. En esos momentos, la calma no es resignación ni optimismo forzado: es la decisión de **no añadir drama a la dificultad** y centrarte en el siguiente paso útil.',
                'Una pregunta ayuda mucho: «¿Qué es lo más sensato que puedo hacer ahora mismo, con lo que tengo?». Te saca del bucle de la queja y te devuelve a lo que controlas.',
              ],
            },
            {
              t: 'elige',
              enunciado: 'Llevas semanas preparando una presentación y, el día anterior, te cambian el enfoque por completo. ¿Qué haces?',
              opciones: [
                { texto: 'Me tomo diez minutos para respirar, separo lo que puedo reaprovechar y hago un plan para las próximas horas.', valor: 'buena', porque: 'Reconoces el golpe sin añadir drama y vuelves enseguida a lo que controlas. Es calma con dirección.' },
                { texto: 'Me repito que todo pasa por algo y que seguro que saldrá genial.', valor: 'aceptable', porque: 'Mantener el ánimo ayuda, pero sin un plan concreto el optimismo se queda en deseo. La actitud necesita acompañarse de acción.' },
                { texto: 'Me quejo con el equipo de lo injusto que es y espero a que alguien lo solucione.', valor: 'mala', porque: 'Puede que sea injusto, pero quejarse no prepara la presentación. Consume la energía que necesitas para adaptarte.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Tu única competencia constante es quien eras ayer. Gánale por poco, pero gánale a menudo.',
              texto: 'Al final de cada semana, compara lo que sabes y haces con lo de la semana anterior, no con el éxito de otros. Pequeñas mejoras sostenidas, con un buen método, llegan más lejos que los arranques heroicos.',
            },
            {
              t: 'reto',
              titulo: 'Revisa tu estrategia, no solo tu esfuerzo',
              texto: 'Elige un área en la que lleves tiempo sin avanzar. Escribe cómo practicas ahora y busca una fuente de feedback esta semana: una persona experta, un tutorial de calidad o una prueba objetiva. Cambia una sola cosa del método y mantenla dos semanas.',
            },
            {
              t: 'resumen',
              puntos: [
                'Creer que puedes mejorar ayuda algo, pero los efectos medidos son pequeños y discutidos.',
                '«El éxito es solo actitud» es falso y puede llevarte a culparte de lo que no controlas.',
                'Lo que funciona: esfuerzo bien dirigido, feedback, cambiar de estrategia y pedir ayuda.',
                'Ante la adversidad, calma y una pregunta: qué es lo más sensato que puedo hacer ahora.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Según la evidencia disponible, ¿qué papel tiene la mentalidad de crecimiento?',
              opciones: [
                'Es el factor decisivo del éxito: con ella, el resultado está garantizado.',
                'Puede ayudar algo, pero el progreso depende sobre todo de cómo practicas, del feedback y de la ayuda que buscas.',
                'Está demostrado que no sirve para nada y conviene ignorarla.',
              ],
              ok: 1,
              explicacion: 'Las réplicas muestran efectos pequeños, no nulos ni enormes. La creencia abre la puerta, pero lo que produce mejora es el esfuerzo bien dirigido, el ajuste de estrategias y el apoyo de otros.',
            },
          ],
        },
      ],
    },
  ],
};
