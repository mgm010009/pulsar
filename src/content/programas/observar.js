export default {
  id: 'observar',
  area: 'social',
  titulo: 'Observar a las personas con criterio',
  descripcion: 'Aprende a fijarte en el comportamiento de los demás sin caer en mitos: línea base, contexto, conjuntos de señales y explicaciones alternativas. Menos sentencias y mejores preguntas.',
  nivel: 1,
  modulos: [
    {
      titulo: 'Aprender a mirar',
      lecciones: [
        {
          id: 'observar-1',
          titulo: 'Qué puede y qué no puede decirte el lenguaje corporal',
          minutos: 8,
          visual: 'mente',
          bloques: [
            {
              t: 'texto',
              p: [
                'Seguramente has visto vídeos o artículos del tipo «7 gestos que delatan a un mentiroso» o «si cruza los brazos, te está rechazando». Son atractivos porque prometen algo muy tentador: leer a la gente como si fuera un libro abierto.',
                'La realidad es más modesta y más interesante. El cuerpo sí transmite información: si alguien está tenso o relajado, si está a gusto en una conversación, si algo le ha sorprendido. Pero casi nunca te dice **por qué**. Un mismo gesto puede tener diez causas distintas.',
                'Esta lección separa lo que la investigación respalda de lo que es folclore, para que observes más y concluyas menos deprisa.',
              ],
            },
            {
              t: 'verdad',
              enunciado: '¿Mito o realidad?',
              items: [
                { texto: 'Quien miente suele apartar la mirada.', ok: false, porque: 'Es una de las creencias más extendidas en todo el mundo, pero los estudios no encuentran que la mirada distinga de forma fiable a quien miente de quien dice la verdad.' },
                { texto: 'Cruzar los brazos significa que la persona está a la defensiva.', ok: false, porque: 'Puede ser incomodidad, pero también frío, cansancio, costumbre o simple comodidad. Sin contexto, no significa nada concreto.' },
                { texto: 'El lenguaje corporal ayuda a percibir el estado de ánimo general de alguien.', ok: true, porque: 'Postura, tono de voz y ritmo transmiten bastante bien el nivel de activación y, en parte, si la persona está a gusto o no. Lo difícil es saber la causa.' },
                { texto: 'Hay un gesto que delata la mentira en casi todo el mundo.', ok: false, porque: 'No se ha encontrado ninguna «nariz de Pinocho». Las diferencias entre quien miente y quien no son pequeñas e inconsistentes.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Un metaanálisis de Bond y DePaulo (2006), que reunió cientos de estudios, encontró que la gente acierta al distinguir mentiras de verdades en torno al 54 % de las veces, apenas por encima del 50 % que daría lanzar una moneda. Los grupos profesionales (policías, jueces, interrogadores) no salieron mucho mejor, aunque solían sentirse más seguros de sus juicios.',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué no existe un diccionario de gestos',
              p: [
                'Cada gesto está **multideterminado**: lo producen a la vez el estado emocional, la personalidad, la cultura, el cansancio, el espacio físico y hasta la ropa. Rascarse la nariz puede ser picor, alergia o un hábito de toda la vida.',
                'Además, las señales que solemos atribuir a la mentira (nervios, titubeos, mirada esquiva) son en realidad señales de **tensión**. Y una persona sincera también se pone tensa cuando sabe que la están juzgando o que no la creen.',
                'Paul Ekman llamó **error de Otelo** a esto: interpretar como culpa el miedo de alguien que dice la verdad pero teme no ser creído. Es el error típico de quien se fía demasiado de los gestos.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'La entrevista de trabajo',
              escena: 'Nerea entrevista a un candidato para un puesto de administración. Él responde bien, pero apenas la mira a los ojos, se toca a menudo el reloj y habla algo deprisa. Al terminar, un compañero le comenta: «Ese esconde algo, se le notaba».',
              comentario: 'Lo que se observa es tensión, no ocultación. Una entrevista es una situación de evaluación: casi todo el mundo se pone nervioso. Además, hay personas a las que mantener la mirada les cuesta por timidez, por cultura o por cómo procesan la información. Lo útil sería mirar el contenido: ¿sus respuestas son concretas?, ¿encajan con lo que dice su currículum?',
            },
            {
              t: 'escala',
              titulo: '¿Cuánto puedes fiarte de lo que observas?',
              izq: 'Muy poco fiable',
              der: 'Bastante fiable',
              items: [
                { titulo: 'Un gesto aislado como prueba de mentira', texto: 'Prácticamente nada mejor que el azar.', pos: 5 },
                { titulo: 'Una postura como prueba de atracción', texto: 'Hay demasiadas causas posibles para una sola postura.', pos: 18 },
                { titulo: 'Un cambio claro respecto a lo habitual', texto: 'Indica que algo ha cambiado, aunque no qué.', pos: 55 },
                { titulo: 'Nivel general de tensión o calma', texto: 'Se percibe razonablemente bien, sobre todo en gente conocida.', pos: 72 },
                { titulo: 'Varias señales coherentes y en contexto', texto: 'Lo más informativo, pero sigue siendo una hipótesis.', pos: 82 },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'La famosa «regla 7-38-55» (solo el 7 % del mensaje serían las palabras) procede de experimentos de Albert Mehrabian de finales de los sesenta, con palabras sueltas y personas que juzgaban si el hablante les transmitía agrado o desagrado cuando palabras y tono se contradecían. El propio Mehrabian ha advertido que no se puede aplicar a la comunicación en general. Si fuera cierta, entenderías el 93 % de una película en un idioma que no hablas.',
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Señal multideterminada', definicion: 'Conducta que puede deberse a muchas causas distintas a la vez, por lo que no permite deducir una sola explicación.' },
                { termino: 'Error de Otelo', definicion: 'Interpretar la tensión de alguien sincero que teme no ser creído como si fuera una señal de engaño.' },
                { termino: 'Conglomerado de señales', definicion: 'Conjunto de varias conductas que aparecen juntas y apuntan en la misma dirección; más informativo que cualquier gesto aislado.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Observar bien no es adivinar mejor, sino sospechar con más prudencia.',
              texto: 'Cuando notes que ya tienes una conclusión sobre alguien por un gesto, cámbiala por una pregunta: «¿qué más podría explicar esto?».',
            },
            {
              t: 'reto',
              titulo: 'Tres explicaciones por gesto',
              texto: 'Hoy, cuando te llame la atención un gesto de alguien (brazos cruzados, mirada al móvil, ceño fruncido), escribe mentalmente tres explicaciones distintas antes de quedarte con ninguna. Al final del día, piensa cuántas veces tu primera idea era la única que habías considerado.',
            },
            {
              t: 'resumen',
              puntos: [
                'El cuerpo transmite bien el nivel de tensión o comodidad, pero casi nunca la causa.',
                'Detectar mentiras por gestos apenas supera el azar, también en profesionales.',
                'Un gesto aislado no prueba nada; importan el contexto y el conjunto de señales.',
                'La regla 7-38-55 se refiere a un experimento muy concreto y no vale para la comunicación en general.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Un amigo dice que su cuñado miente porque «se toca mucho la cara cuando habla». ¿Qué es lo más acertado?',
              opciones: [
                'Tiene razón: tocarse la cara es un signo clásico de mentira.',
                'Ese gesto puede tener muchas causas; por sí solo no indica engaño.',
                'Solo sería mentira si además aparta la mirada.',
              ],
              ok: 1,
              explicacion: 'Tocarse la cara puede ser hábito, nervios, picor o concentración. Ni solo ni sumado a apartar la mirada constituye una prueba: la investigación no respalda esos indicadores como detectores de mentira.',
            },
          ],
        },
        {
          id: 'observar-2',
          titulo: 'La línea base: lo que importa es el cambio',
          minutos: 8,
          visual: 'balanza',
          bloques: [
            {
              t: 'texto',
              p: [
                'Imagina que tienes dos compañeros. Uno habla siempre rápido, gesticula mucho y se mueve en la silla. La otra es tranquila, habla despacio y casi no se mueve. Si un día la segunda empieza a hablar deprisa y no para quieta, eso llama la atención. Si lo hace el primero, es un martes cualquiera.',
                'Eso es la **línea base**: la forma habitual en que una persona se comporta en una situación concreta. Sin ella, cualquier gesto es difícil de interpretar, porque no sabes si es raro o es su manera de ser.',
                'La idea central de esta lección es sencilla: **lo informativo no es el gesto, sino el cambio respecto a lo habitual**.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Lucía en la comida del viernes',
              escena: 'Lucía suele ser la que anima las comidas del equipo: cuenta anécdotas, hace preguntas y se ríe con facilidad. Este viernes contesta con monosílabos, mira el móvil varias veces y se va antes del café. Al lado, Andrés, que es reservado y siempre se va pronto, hace exactamente lo mismo.',
              comentario: 'La conducta es casi idéntica, pero solo en Lucía supone un cambio. Eso no te dice qué le pasa: puede estar preocupada por algo familiar, haber dormido mal, esperar una llamada o estar molesta con alguien de la mesa. Lo que sí te dice es que quizá merezca la pena preguntarle, con tacto y en privado, si va todo bien.',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué cada persona tiene su propio punto de partida',
              p: [
                'La forma de moverse, mirar y hablar varía mucho entre personas por **temperamento** (hay gente más inquieta y gente más contenida), por **cultura** (cuánto se gesticula, cuánto se toca, cuánto se mira a los ojos) y por **historia personal**.',
                'También influyen condiciones que no se ven: dolor de espalda, miopía, sueño, cafeína, medicación, ansiedad social o neurodivergencia. Muchas personas autistas, por ejemplo, mantienen menos contacto visual sin que eso tenga relación con el interés o la sinceridad.',
                'Por eso aplicar a todo el mundo la misma tabla de significados produce errores sistemáticos: castiga a quien, por su forma de ser, se aleja de lo que se considera «normal».',
              ],
            },
            {
              t: 'pasos',
              titulo: 'Cómo construir una línea base razonable',
              items: [
                { titulo: 'Observa en situaciones neutras', texto: 'Fíjate en cómo habla, mira y se mueve la persona cuando no hay nada en juego: charlas informales, temas cotidianos.' },
                { titulo: 'Busca situaciones comparables', texto: 'La línea base de una charla relajada no sirve para una reunión tensa. Compara la conducta con la de otras ocasiones parecidas.' },
                { titulo: 'Anota varios canales', texto: 'Ritmo y volumen de la voz, cantidad de gestos, postura, contacto visual, tiempo de respuesta.' },
                { titulo: 'Detecta cambios, no gestos', texto: 'Pregúntate: «¿esto es distinto de lo que suele hacer en una situación así?».' },
                { titulo: 'Busca qué ha cambiado alrededor', texto: 'Antes de atribuirlo a la persona, mira si cambió el tema, quién entró, la hora o el lugar.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'En investigación sobre detección de mentiras, algunos estudios han encontrado mejoras modestas cuando el observador conoce antes la conducta habitual de la persona. Pero la técnica tiene un problema serio: si la línea base se toma en una charla relajada y se compara con preguntas comprometidas, la diferencia puede deberse solo a la tensión de la situación. Un cambio indica activación o incomodidad, no culpa.',
            },
            {
              t: 'comparar',
              titulo: 'Juzgar con y sin línea base',
              a: {
                titulo: 'Sin línea base',
                puntos: [
                  '«Habla muy rápido, estará nervioso.»',
                  'Comparas con cómo lo harías tú.',
                  'Confundes forma de ser con estado de ánimo.',
                  'Penalizas a quien es distinto.',
                ],
              },
              b: {
                titulo: 'Con línea base',
                puntos: [
                  '«Hoy habla más rápido de lo que suele.»',
                  'Comparas a la persona consigo misma.',
                  'Detectas cambios que merecen atención.',
                  'Sigues sin saber la causa, y lo asumes.',
                ],
              },
            },
            {
              t: 'clasifica',
              enunciado: '¿Es un cambio respecto a la línea base o probablemente solo su forma de ser?',
              grupos: ['Cambio que merece atención', 'Probablemente su forma de ser'],
              items: [
                { texto: 'Tu hermano, que siempre contesta los mensajes con bromas, lleva tres días respondiendo «ok».', grupo: 0, porque: 'Es una diferencia clara con su patrón habitual. No sabes la causa, pero puedes preguntar.' },
                { texto: 'Una compañera nueva casi no te mira cuando habla, desde el primer día.', grupo: 1, porque: 'No tienes una referencia anterior distinta: parece su manera de comunicarse, no un cambio.' },
                { texto: 'Un amigo muy puntual llega tarde dos veces seguidas y evita hablar del motivo.', grupo: 0, porque: 'Rompe un patrón estable. Puede ser cualquier cosa, pero es razonable interesarse.' },
                { texto: 'Un cliente que mueve la pierna sin parar en todas las reuniones.', grupo: 1, porque: 'Si lo hace siempre, es probable que sea un hábito o inquietud general, no una reacción a algo concreto.' },
                { texto: 'Tu pareja, habitualmente expresiva, habla con voz plana justo después de una llamada.', grupo: 0, porque: 'Hay un cambio y un posible desencadenante cercano. Sigue siendo una hipótesis que conviene comprobar preguntando.' },
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Línea base', definicion: 'Forma habitual de comportarse de una persona en un tipo de situación concreta, que sirve de referencia para detectar cambios.' },
                { termino: 'Línea base comparable', definicion: 'Referencia tomada en circunstancias parecidas a las que se quieren evaluar, para no confundir el efecto de la situación con el de la persona.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Antes de preguntarte qué significa un gesto, pregúntate si es nuevo.',
              texto: 'Con la gente que más te importa ya tienes una línea base construida durante años. Úsala para notar cuándo alguien necesita una pregunta, no para dictar sentencias.',
            },
            {
              t: 'reto',
              titulo: 'La ficha de una persona',
              texto: 'Elige a alguien con quien hablas a menudo. Esta semana fíjate, en dos conversaciones tranquilas, en tres cosas: su ritmo al hablar, cuánto gesticula y cuánto te mira. Así tendrás una referencia propia en lugar de una tabla genérica de gestos.',
            },
            {
              t: 'resumen',
              puntos: [
                'La línea base es cómo se comporta alguien normalmente en una situación parecida.',
                'Lo informativo es el cambio respecto a esa referencia, no el gesto en sí.',
                'Un cambio indica que algo pasa, no qué pasa: puede ser cansancio, preocupación o el propio contexto.',
                'La línea base debe tomarse en situaciones comparables para no confundir tensión con otra cosa.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Notas que una compañera, normalmente muy charlatana, apenas habla en una reunión. ¿Qué conclusión es la más sensata?',
              opciones: [
                'Está enfadada contigo.',
                'Algo distinto le ocurre hoy; podría ser muchas cosas y, si hay confianza, puedes preguntarle.',
                'No significa nada, porque los gestos no sirven para nada.',
              ],
              ok: 1,
              explicacion: 'El cambio respecto a su línea base es un dato real, pero no revela la causa. Ignorarlo del todo desaprovecha información; interpretarlo como algo personal es un salto sin pruebas.',
            },
          ],
        },
        {
          id: 'observar-3',
          titulo: 'Caras y miradas: lo que se sabe de verdad',
          minutos: 9,
          visual: 'mirada',
          bloques: [
            {
              t: 'texto',
              p: [
                'Durante décadas se ha repetido que existen unas pocas emociones básicas (alegría, tristeza, miedo, ira, asco y sorpresa) con expresiones faciales universales que cualquiera reconoce. Esta idea, asociada sobre todo a Paul Ekman, tiene una base real: en muchos países la gente asocia ciertas caras con ciertas emociones por encima del azar.',
                'Pero la imagen se ha matizado mucho. La gente no siempre pone la cara «de manual» cuando siente algo, las mismas caras se interpretan de forma distinta según la cultura y, sobre todo, **el contexto cambia por completo lo que creemos ver**.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Una revisión amplia dirigida por Lisa Feldman Barrett (2019) concluyó que las personas fruncen el ceño cuando están enfadadas más a menudo que por azar, pero lejos de hacerlo siempre, y que fruncen el ceño también por muchas otras razones, como concentrarse o tener el sol de cara. Otros investigadores defienden que sí hay expresiones con un núcleo universal. El debate sigue abierto; lo que comparten ambos bandos es que una cara sola no basta para saber lo que alguien siente.',
            },
            {
              t: 'profundiza',
              titulo: 'El contexto pinta la cara',
              p: [
                'En un estudio de Aviezer y colegas (2012) se mostraron fotos de tenistas justo al ganar o perder un punto decisivo. Cuando se veía solo la cara, la gente no distinguía bien si era euforia o desesperación: las expresiones intensas se parecen mucho. Con el cuerpo visible, acertaban.',
                'Las culturas también enseñan **reglas de exhibición**: cuándo es apropiado mostrar una emoción y con qué intensidad. En algunos entornos se considera de mala educación mostrar enfado ante una persona mayor; en otros, sonreír a desconocidos es raro.',
                'Y se ha observado una **ventaja del propio grupo**: tendemos a reconocer algo mejor las emociones de personas de nuestra misma cultura, porque conocemos sus matices.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Las **microexpresiones** (expresiones muy breves que supuestamente revelan una emoción oculta) existen, pero su valor para detectar mentiras está muy discutido. En un estudio de Porter y ten Brinke (2008) fueron raras y aparecían tanto en expresiones fingidas como en sinceras. En 2013, la oficina de auditoría del Gobierno de EE. UU. criticó un programa de vigilancia en aeropuertos basado en este tipo de señales por falta de respaldo científico.',
            },
            {
              t: 'ejemplo',
              titulo: 'La cara seria de Marcos',
              escena: 'En una cena, Marcos escucha con el ceño fruncido mientras Elena cuenta su nuevo proyecto. Elena se corta a mitad de frase y, más tarde, comenta en voz baja: «Creo que a Marcos no le ha gustado nada mi idea».',
              comentario: 'El ceño de Marcos puede ser desacuerdo, pero también concentración, la forma habitual de su cara en reposo, que no ve bien sin gafas o que le duele la cabeza. Elena interpretó una expresión sin contrastarla. Una pregunta sencilla («¿qué te parece?») habría salido de dudas y quizá descubierto que a Marcos le interesaba mucho.',
            },
            {
              t: 'verdad',
              enunciado: 'Sobre la mirada: ¿verdadero o falso?',
              items: [
                { texto: 'Mirar arriba a la derecha indica que alguien se está inventando algo.', ok: false, porque: 'Es una idea popular derivada de la programación neurolingüística. Un estudio de Wiseman y colegas (2012) la puso a prueba y no encontró relación entre la dirección de la mirada y la mentira.' },
                { texto: 'Apartar la mirada puede ayudar a pensar.', ok: true, porque: 'Al pensar algo difícil, mucha gente desvía la mirada; hay estudios que sugieren que reduce la carga de procesar una cara mientras se busca una respuesta.' },
                { texto: 'La cantidad de contacto visual considerada «normal» es igual en todas las culturas.', ok: false, porque: 'Varía mucho. En algunos lugares mirar fijamente a una figura de autoridad es descortés; en otros, no mirar parece frialdad.' },
                { texto: 'Mantener la mirada muy fija puede resultar incómodo o intimidante.', ok: true, porque: 'Hay un punto óptimo que depende de la persona y la situación; mirar sin descanso no transmite sinceridad, sino a menudo tensión.' },
              ],
            },
            {
              t: 'comparar',
              titulo: 'Lo que una cara puede y no puede decirte',
              a: {
                titulo: 'Puede orientarte sobre',
                puntos: [
                  'Si hay una reacción en ese momento.',
                  'El tono emocional general, con contexto.',
                  'Si conviene preguntar algo más.',
                  'Cambios en alguien a quien conoces bien.',
                ],
              },
              b: {
                titulo: 'No puede decirte por sí sola',
                puntos: [
                  'Qué emoción exacta siente la persona.',
                  'A qué o a quién se debe esa reacción.',
                  'Si alguien miente o es sincero.',
                  'Qué piensa de ti.',
                ],
              },
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Reglas de exhibición', definicion: 'Normas culturales aprendidas sobre cuándo, cómo y con qué intensidad es apropiado mostrar cada emoción.' },
                { termino: 'Microexpresión', definicion: 'Expresión facial muy breve; existe, pero su uso para detectar mentiras carece de respaldo sólido.' },
                { termino: 'Ventaja del propio grupo', definicion: 'Tendencia a reconocer algo mejor las emociones de personas de la propia cultura que las de otras.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Una cara es una frase suelta; el contexto es el párrafo entero.',
              texto: 'Antes de interpretar una expresión, mira qué estaba pasando justo antes y qué hace el resto del cuerpo. Si aun así dudas, pregunta.',
            },
            {
              t: 'reto',
              titulo: 'Tapa el contexto',
              texto: 'Busca una foto deportiva o de una celebración en las noticias y tapa todo excepto la cara. Intenta adivinar la emoción. Luego destapa el resto. Observa cuánto cambia tu lectura cuando ves el cuerpo y la situación.',
            },
            {
              t: 'resumen',
              puntos: [
                'Algunas expresiones se reconocen en muchas culturas, pero no siempre aparecen cuando se siente la emoción.',
                'El contexto y el cuerpo cambian mucho lo que creemos ver en una cara.',
                'Las microexpresiones no son un detector fiable de mentiras.',
                'El contacto visual depende de la persona y de la cultura, y no indica sinceridad.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Qué muestran las fotos de tenistas en el momento de ganar o perder un punto?',
              opciones: [
                'Que las caras de alegría y desesperación son siempre fáciles de distinguir.',
                'Que con solo la cara cuesta distinguir emociones intensas y el contexto corporal ayuda mucho.',
                'Que las expresiones faciales no tienen ninguna relación con las emociones.',
              ],
              ok: 1,
              explicacion: 'Las caras intensas se parecían mucho entre sí; el cuerpo y la situación aportaban la información decisiva. La cara informa, pero rara vez basta.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Leer el contexto',
      lecciones: [
        {
          id: 'observar-4',
          titulo: 'Nervios, incomodidad y tensión: señales y explicaciones alternativas',
          minutos: 9,
          visual: 'ola',
          bloques: [
            {
              t: 'texto',
              p: [
                'Hay un tipo de señal que sí se percibe con bastante facilidad: la **tensión**. Cuando alguien está nervioso o incómodo, el cuerpo suele cambiar: más movimiento o, al contrario, rigidez; voz más aguda o entrecortada; manos que buscan algo que tocar.',
                'El problema llega en el paso siguiente. Ver tensión es fácil; saber de dónde viene, no. Y la tentación es elegir la causa que confirma lo que ya sospechábamos.',
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Gestos de autocontacto', definicion: 'Tocarse la cara, el cuello, el pelo o frotarse las manos. Se asocian a veces con tensión, pero también con hábito, picor o concentración.' },
                { termino: 'Conductas de bloqueo', definicion: 'Interponer algo entre uno y el otro: brazos cruzados, una carpeta, un bolso o una taza sostenidos delante del cuerpo.' },
                { termino: 'Conductas de alejamiento', definicion: 'Echarse hacia atrás, girar el cuerpo hacia otro lado o aumentar la distancia física con alguien o algo.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Qué está pasando por dentro',
              p: [
                'Cuando algo nos inquieta, el sistema nervioso se activa: el corazón se acelera, los músculos se tensan, la respiración cambia. Parte de esos cambios se ven por fuera. Tocarse puede funcionar como una forma de calmarse, y alejarse o bloquear, como una forma de ganar espacio.',
                'Pero esa activación no lleva etiqueta. La provoca igual el miedo a hablar en público, la prisa por llegar a otra cita, el hambre, un recuerdo doloroso, la atracción o sentirse bajo sospecha. **La señal dice «activación», no «culpa» ni «rechazo hacia ti»**.',
                'Y muchas veces ni siquiera hay activación: hay frío, una silla incómoda, ropa que aprieta o una forma de estar que la persona ha tenido siempre.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'La reunión de presupuesto',
              escena: 'Durante una reunión, Raúl presenta las cifras de su departamento. Mientras habla la directora financiera, él cruza los brazos, se frota el cuello, se echa hacia atrás en la silla y mira hacia la ventana. Una compañera piensa: «Está a la defensiva, seguro que los números no cuadran».',
              comentario: 'Las señales sí forman un conjunto coherente de incomodidad, y eso es más informativo que un gesto suelto. Pero las causas posibles son muchas: el tema le preocupa aunque las cifras sean correctas, le duele el cuello tras horas de ordenador, el aire acondicionado está fuerte o le molesta el tono de la directora. La conclusión «los números no cuadran» no se deduce de su cuerpo.',
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'En una gran revisión de DePaulo y colegas (2003) sobre señales de engaño, la mayoría de las conductas estudiadas apenas diferían entre quien mentía y quien no. Algunas relacionadas con la tensión aparecían algo más en las mentiras, pero con diferencias pequeñas y muy solapadas, insuficientes para juzgar a una persona concreta. Inquietarse con las manos o desviar la mirada no resultaron indicadores fiables.',
            },
            {
              t: 'clasifica',
              enunciado: '¿La conclusión es una observación razonable o un salto?',
              grupos: ['Observación razonable', 'Salto injustificado'],
              items: [
                { texto: '«Se ha echado hacia atrás cuando ha salido el tema de las vacaciones; quizá le incomoda ese tema.»', grupo: 0, porque: 'Relaciona el cambio con un momento concreto y lo plantea como posibilidad, no como certeza.' },
                { texto: '«Se rasca la nariz: está mintiendo.»', grupo: 1, porque: 'Un gesto aislado con muchas causas posibles no permite deducir engaño.' },
                { texto: '«Lleva toda la tarde más inquieta que de costumbre; puede que le preocupe algo.»', grupo: 0, porque: 'Compara con su línea base y no se inventa la causa.' },
                { texto: '«Ha cruzado los brazos cuando he hablado yo: no le caigo bien.»', grupo: 1, porque: 'Supone una causa personal sin más datos. Podría tener frío o ser su postura de siempre.' },
                { texto: '«Está tenso en la entrevista; es normal en una situación de evaluación.»', grupo: 0, porque: 'Tiene en cuenta el contexto, que por sí solo genera tensión en casi todo el mundo.' },
              ],
            },
            {
              t: 'pasos',
              titulo: 'Qué hacer cuando notas tensión en alguien',
              items: [
                { titulo: 'Nómbralo como observación', texto: 'Piensa «veo tensión», no «está mintiendo» ni «está enfadado conmigo».' },
                { titulo: 'Compara con lo habitual', texto: '¿Es distinto de cómo suele estar esta persona en situaciones parecidas?' },
                { titulo: 'Busca el momento', texto: '¿Empezó con un tema, una persona o un comentario concreto, o ya venía así?' },
                { titulo: 'Repasa causas físicas y de contexto', texto: 'Temperatura, cansancio, prisa, espacio, dolor. Las aburridas suelen ser las más probables.' },
                { titulo: 'Facilita en vez de acorralar', texto: 'Baja la presión, ofrece una pausa o pregunta de forma abierta si procede.' },
              ],
            },
            {
              t: 'elige',
              enunciado: 'Le preguntas a tu compañero de piso si ha visto tu cargador. Dice que no, se toca la nuca y cambia de tema. ¿Qué haces?',
              opciones: [
                { texto: '«Te has puesto nervioso, lo tienes tú, ¿verdad?»', valor: 'mala', porque: 'Conviertes una señal ambigua en una acusación. Si no lo tiene, has dañado la confianza por un gesto.' },
                { texto: 'Sigues buscando y más tarde, con calma, le preguntas si le importa mirar en el salón contigo.', valor: 'buena', porque: 'Buscas datos, no confesiones. Si lo tiene, aparecerá; si no, no has acusado a nadie.' },
                { texto: 'No dices nada, pero desde entonces desconfías de él.', valor: 'aceptable', porque: 'No acusas, lo cual está bien, pero mantener una sospecha basada en un gesto deteriora la relación sin motivo comprobado.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Los nervios de otra persona hablan de cómo está, no de lo que ha hecho.',
              texto: 'Cuando veas a alguien tenso, prueba a preguntarte qué podría hacer que se sintiera más cómodo en lugar de qué podría estar ocultando.',
            },
            {
              t: 'reto',
              titulo: 'Explicaciones aburridas primero',
              texto: 'Esta semana, cada vez que notes incomodidad en alguien, busca primero una explicación física o del entorno (frío, prisa, cansancio, ruido) antes de pensar en una emocional o en ti. Apunta cuántas veces la explicación aburrida era plausible.',
            },
            {
              t: 'resumen',
              puntos: [
                'Autocontacto, bloqueo y alejamiento pueden indicar tensión, pero también hábitos o causas físicas.',
                'La tensión no lleva etiqueta: puede venir de mil fuentes, incluido sentirse bajo sospecha.',
                'Un conjunto de señales que cambia en un momento concreto es más informativo que un gesto suelto.',
                'Ante la tensión, facilitar y preguntar funciona mejor que acusar.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Alguien se frota las manos, se echa hacia atrás y mira a la puerta mientras le hablas. ¿Qué es lo más preciso decir?',
              opciones: [
                'Quiere irse porque le aburres.',
                'Muestra señales compatibles con incomodidad o prisa, cuya causa todavía desconoces.',
                'Está ocultando algo importante.',
              ],
              ok: 1,
              explicacion: 'El conjunto apunta a cierta incomodidad o ganas de moverse, pero la causa puede ser la prisa, el frío, el tema o algo ajeno a ti. Describir sin atribuir es lo más honesto.',
            },
          ],
        },
        {
          id: 'observar-5',
          titulo: 'Distancias y posturas: cómo usamos el espacio',
          minutos: 8,
          visual: 'red',
          bloques: [
            {
              t: 'texto',
              p: [
                'Todos llevamos una especie de burbuja invisible. Cuando alguien entra en ella sin la confianza suficiente, nos incomoda; cuando alguien se queda demasiado lejos, puede parecer frío. El estudio de cómo usamos el espacio al relacionarnos se llama **proxémica**.',
                'El antropólogo Edward T. Hall propuso en los años sesenta cuatro zonas: íntima, personal, social y pública. Son una herramienta útil para pensar, siempre que recuerdes que sus medidas se basaron en observaciones de una cultura concreta.',
              ],
            },
            {
              t: 'escala',
              titulo: 'Las zonas de Hall (orientativas)',
              izq: 'Más cerca',
              der: 'Más lejos',
              items: [
                { titulo: 'Íntima (hasta unos 45 cm)', texto: 'Pareja, familia cercana, consuelo. En el metro la invaden extraños y lo compensamos evitando mirarnos.', pos: 8 },
                { titulo: 'Personal (hasta 1,2 m)', texto: 'Amistades y conversaciones de confianza.', pos: 35 },
                { titulo: 'Social (hasta 3,5 m)', texto: 'Trato profesional, conocidos, una tienda.', pos: 65 },
                { titulo: 'Pública (más allá)', texto: 'Una clase, una conferencia, un acto.', pos: 92 },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Hall tomó sus medidas observando sobre todo a estadounidenses de clase media. Un estudio de Sorokowska y colegas (2017), con participantes de 42 países, confirmó que la distancia preferida con desconocidos, conocidos y personas cercanas varía bastante entre países, y también según el género, la edad e incluso la temperatura media del lugar. No hay una distancia «correcta» universal.',
            },
            {
              t: 'ejemplo',
              titulo: 'El compañero que se acerca demasiado',
              escena: 'Iván se ha incorporado a la oficina hace poco. Cuando habla con alguien, se coloca bastante más cerca de lo que es costumbre en el equipo y a veces toca el brazo al hacer una broma. Carla retrocede un paso; él, sin darse cuenta, avanza otro. Así cruzan media sala.',
              comentario: 'Ninguno de los dos está haciendo nada «raro» según su propia norma: Iván puede venir de una familia o un lugar donde esa distancia es normal, y Carla necesita más espacio. El baile de pasos muestra que la distancia es una negociación. Lo razonable es no leer intenciones ocultas en Iván y que Carla pueda decirlo con sencillez si le incomoda.',
            },
            {
              t: 'profundiza',
              titulo: 'Orientación y postura: qué se puede leer y qué no',
              p: [
                'La **orientación del cuerpo** da pistas sobre la atención: en un grupo, solemos girar el torso hacia quien nos interesa o hacia la conversación en la que participamos. Pero el espacio manda: una mesa, una pantalla o una ventana condicionan hacia dónde nos ponemos.',
                'Se repite mucho que «los pies apuntan hacia donde quieres ir». Es una idea llamativa, pero no hay estudios sólidos que la respalden como indicador fiable; los pies también se colocan por comodidad, por el suelo o por la forma de los zapatos.',
                'Las **posturas abiertas o cerradas** suelen asociarse a comodidad o reserva, aunque dependen del frío, del cansancio y de la costumbre. En espacios abarrotados, como un ascensor, todos adoptamos posturas cerradas y evitamos mirarnos: no es rechazo, es una norma social para respetar la intimidad ajena en poco espacio.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Las «posturas de poder» se hicieron famosas por un estudio de 2010 que afirmaba que adoptar posturas expansivas durante dos minutos cambiaba los niveles de testosterona y cortisol. Investigaciones posteriores más amplias no replicaron esos efectos hormonales, y una de las autoras originales dejó de respaldarlos. Si hay algún efecto sobre cómo se siente uno, parece pequeño y sigue en discusión.',
            },
            {
              t: 'comparar',
              titulo: 'Dos formas de leer la distancia',
              a: {
                titulo: 'Como dato fijo',
                puntos: [
                  '«Se acerca mucho: quiere algo.»',
                  '«Se queda lejos: es frío.»',
                  'Una única norma para todos.',
                ],
              },
              b: {
                titulo: 'Como relación y contexto',
                puntos: [
                  '«¿Es su distancia habitual?»',
                  '«¿Cómo es el espacio en el que estamos?»',
                  '«¿Ha cambiado la distancia a lo largo de la charla?»',
                ],
              },
            },
            {
              t: 'elige',
              enunciado: 'Hablas con una vecina en el portal y notas que, cada vez que das un paso hacia ella, retrocede un poco. ¿Qué es lo más adecuado?',
              opciones: [
                { texto: 'Mantenerte donde estás o dar medio paso atrás y seguir la conversación con normalidad.', valor: 'buena', porque: 'Respetas su espacio sin dramatizar. Puede ser su distancia cómoda, sin que eso diga nada sobre ti.' },
                { texto: 'Preguntarle directamente: «¿Te molesto?».', valor: 'aceptable', porque: 'Es respetuoso, pero puede crear incomodidad por algo que se resuelve con solo ajustar la distancia.' },
                { texto: 'Concluir que le caes mal y cortar la conversación.', valor: 'mala', porque: 'Conviertes una preferencia de espacio en un juicio sobre ti, sin más datos.' },
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Proxémica', definicion: 'Estudio de cómo las personas usan y regulan el espacio físico entre ellas al relacionarse, y de cómo influye la cultura en ello.' },
                { termino: 'Desatención cortés', definicion: 'Norma, descrita por el sociólogo Erving Goffman, de reconocer brevemente la presencia de desconocidos y retirar la mirada para respetar su intimidad, por ejemplo en un ascensor.' },
                { termino: 'Orientación del cuerpo', definicion: 'Hacia dónde dirige alguien el torso y la cara; puede indicar dónde está su atención, siempre teniendo en cuenta cómo está organizado el espacio.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'El espacio que alguien necesita no es un mensaje sobre ti.',
              texto: 'Ajustar la distancia a la comodidad de la otra persona es una forma sencilla de respeto que no exige ninguna interpretación.',
            },
            {
              t: 'reto',
              titulo: 'Observa el espacio, no a las personas',
              texto: 'En un lugar con gente (una cafetería, una cola, una reunión), fíjate en las distancias: quién se acerca a quién, cómo cambian cuando hay más o menos espacio, cómo se reorganiza el grupo cuando alguien llega. Intenta describir lo que ves sin atribuir intenciones.',
            },
            {
              t: 'resumen',
              puntos: [
                'Las zonas de Hall son útiles como idea, pero sus medidas no son universales.',
                'La distancia preferida varía según cultura, género, edad, relación y espacio disponible.',
                'La orientación del torso puede indicar atención, pero el entorno la condiciona.',
                'Los efectos hormonales de las «posturas de poder» no se han replicado.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Qué conclusión sobre la distancia interpersonal está mejor respaldada?',
              opciones: [
                'Existe una distancia correcta universal para cada tipo de relación.',
                'Varía entre culturas y personas, así que conviene compararla con lo habitual y con el contexto.',
                'Quien se acerca mucho siempre busca dominar la conversación.',
              ],
              ok: 1,
              explicacion: 'La investigación entre países muestra grandes diferencias. La distancia informa sobre todo cuando cambia respecto a lo habitual en esa persona y situación.',
            },
          ],
        },
        {
          id: 'observar-6',
          titulo: 'Cuando las palabras y el cuerpo no encajan',
          minutos: 9,
          visual: 'voz',
          bloques: [
            {
              t: 'texto',
              p: [
                'A veces lo que alguien dice y cómo lo dice van en direcciones distintas. «Estoy bien», con voz apagada y la mirada en el suelo. «Me parece genial», con un suspiro. A esto se le llama **incongruencia** entre lo verbal y lo no verbal.',
                'Notar una incongruencia es útil: indica que quizá haya algo más que lo que se ha dicho. Pero es justo el momento en que más fácil resulta equivocarse, porque solemos completar el hueco con nuestra propia interpretación y la tratamos como si fuera un hecho.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: '«Vale, haz lo que quieras»',
              escena: 'Sara le cuenta a su pareja, Dani, que este fin de semana irá a ver a unos amigos en lugar de quedarse juntos como habían hablado. Dani sigue fregando, sin girarse.',
              dialogo: [
                { quien: 'Sara', dice: '¿Te parece bien?' },
                { quien: 'Dani', dice: 'Sí, sí. Vale, haz lo que quieras.' },
                { quien: 'Sara', dice: 'Te noto un poco seco. ¿Te ha sentado mal que cambie el plan?' },
                { quien: 'Dani', dice: 'Un poco, la verdad. Tenía ganas de hacer algo juntos.' },
              ],
              comentario: 'Las palabras decían «sí»; el tono y no girarse sugerían otra cosa. Sara no concluyó «está enfadado» ni «me está manipulando»: describió lo que notaba y preguntó. Eso permitió que Dani dijera algo que quizá no habría dicho por su cuenta.',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué aparecen las incongruencias',
              p: [
                'Una incongruencia **no equivale a mentira**. A menudo se debe a la cortesía: decimos «no pasa nada» porque no queremos generar un conflicto o no es el momento.',
                'También puede reflejar **ambivalencia**: sentir dos cosas a la vez. Alguien puede alegrarse de verdad por el ascenso de una amiga y sentir a la vez algo de envidia. Las palabras recogen una parte y el cuerpo deja ver otra.',
                'Otras veces la persona no sabe todavía qué siente, está cansada o simplemente tiene un tono plano por costumbre. Y, por supuesto, también puede estar ocultando algo. Lo que no puedes saber desde fuera es cuál de estas opciones es.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Los experimentos de Mehrabian que dieron origen a la regla 7-38-55 estudiaban precisamente este caso: palabras sueltas cuyo tono contradecía su significado. En esa situación concreta, al juzgar si alguien transmitía agrado o desagrado, el tono pesaba más que la palabra. Es un hallazgo sobre incongruencias emocionales, no una ley general sobre la comunicación.',
            },
            {
              t: 'ejemplo',
              titulo: 'El «sin problema» del proveedor',
              escena: 'Marina llama a un proveedor para pedirle que adelante una entrega una semana. Él responde «sin problema, lo miramos», pero tarda en contestar, habla más despacio que al principio de la llamada y no concreta ninguna fecha.',
              comentario: 'Las palabras dicen que sí; la pausa, el ritmo y la falta de concreción sugieren duda. No significa que vaya a incumplir ni que mienta: quizá no quiere decir que no a un cliente o aún no sabe si podrá. Lo útil es pedir algo verificable: «Perfecto, ¿me confirmas por escrito la fecha antes del jueves?». Así la incongruencia se resuelve con datos y no con suposiciones.',
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Gilovich y colegas (1998) describieron la **ilusión de transparencia**: tendemos a creer que nuestros estados internos se notan desde fuera más de lo que realmente se notan. Afecta en las dos direcciones: quien está incómodo cree que es evidente, y quien observa cree haber visto más de lo que ha visto.',
            },
            {
              t: 'comparar',
              titulo: 'Concluir o preguntar',
              a: {
                titulo: 'Concluir',
                puntos: [
                  '«Dices que sí, pero se nota que no.»',
                  '«Estás enfadado, no lo niegues.»',
                  '«Sé que me estás mintiendo.»',
                  'La otra persona se defiende.',
                ],
              },
              b: {
                titulo: 'Preguntar',
                puntos: [
                  '«Te noto más callado, ¿va todo bien?»',
                  '«Me ha parecido que dudabas, ¿lo ves claro?»',
                  '«Si prefieres hablarlo luego, también vale.»',
                  'La otra persona puede explicarse.',
                ],
              },
            },
            {
              t: 'pasos',
              titulo: 'Cómo preguntar ante una incongruencia',
              items: [
                { titulo: 'Describe lo que ves', texto: 'Habla de conductas concretas («te noto más serio», «has dudado») y no de intenciones.' },
                { titulo: 'Habla en primera persona', texto: '«Me ha parecido…» deja claro que es tu percepción, no un hecho.' },
                { titulo: 'Haz una pregunta abierta', texto: '«¿Cómo lo ves?» invita a hablar; «¿estás enfadado?» empuja a negar.' },
                { titulo: 'Ofrece una salida', texto: 'Deja espacio para no hablarlo ahora: «si no te apetece ahora, no pasa nada».' },
                { titulo: 'Acepta la respuesta', texto: 'Si dice que está bien, créelo por el momento. Puedes volver a interesarte más adelante.' },
              ],
            },
            {
              t: 'ordena',
              enunciado: 'Ordena la secuencia más respetuosa ante una incongruencia.',
              items: [
                'Notar que palabras y tono no encajan.',
                'Recordar que hay varias explicaciones posibles.',
                'Describir lo que observas sin interpretar.',
                'Hacer una pregunta abierta.',
                'Aceptar la respuesta y dejar la puerta abierta.',
              ],
              explicacion: 'Primero observas y frenas la conclusión automática; luego describes y preguntas; por último respetas lo que la otra persona decide contar.',
            },
            {
              t: 'reflexion',
              frase: 'Una buena pregunta vale más que la interpretación más brillante.',
              texto: 'Cuando notes que algo no encaja, tu objetivo no es descubrir la verdad, sino abrir un espacio en el que la otra persona pueda contarla si quiere.',
            },
            {
              t: 'reto',
              titulo: 'Una pregunta en lugar de una conclusión',
              texto: 'La próxima vez que alguien te diga «está bien» con un tono que no te convence, prueba esta fórmula: «Me ha parecido que [lo que observas]. ¿Cómo lo ves tú?». Fíjate en si la conversación va mejor que cuando das por hecho lo que siente.',
            },
            {
              t: 'resumen',
              puntos: [
                'Una incongruencia indica que puede haber algo más, no qué es.',
                'Puede deberse a cortesía, ambivalencia, cansancio, costumbre o, a veces, ocultación.',
                'Tendemos a creer que vemos en los demás más de lo que realmente se nota.',
                'Describir y preguntar con una salida abierta funciona mejor que concluir.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Un amigo dice «me alegro mucho por ti» con voz plana. ¿Qué respuesta refleja mejor lo aprendido?',
              opciones: [
                '«No hace falta que finjas, sé que te fastidia.»',
                'Ignorarlo, porque lo no verbal no significa nada.',
                'Agradecerlo y, si hay ocasión, preguntar cómo está él, sin dar por hecho lo que siente.',
              ],
              ok: 2,
              explicacion: 'La voz plana puede ser envidia, cansancio, un mal día o su forma de hablar. Tampoco hay que ignorarlo: interesarte por él abre la puerta sin acusar.',
            },
          ],
        },
      ],
    },
  ],
};
