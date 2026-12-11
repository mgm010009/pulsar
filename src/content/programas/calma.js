export default {
  id: 'calma',
  area: 'emocional',
  titulo: 'Aprender a mantener la calma',
  nivel: 1,
  descripcion: 'Entiende qué ocurre en tu cuerpo y en tu cabeza cuando te alteras y aprende técnicas concretas para no perder los papeles. Psicología con base, algo de estoicismo y mucha práctica.',
  modulos: [
    {
      titulo: 'Qué pasa cuando te alteras',
      lecciones: [
        // ───────────────────────── calma-1 ─────────────────────────
        {
          id: 'calma-1',
          titulo: 'Qué son las emociones y para qué sirven',
          minutos: 8,
          visual: 'ola',
          bloques: [
            {
              t: 'texto',
              p: [
                'Mucha gente piensa que mantener la calma consiste en no sentir nada. Es un malentendido que hace daño: quien intenta no sentir acaba sintiendo lo mismo, pero sin entenderlo y con menos margen para decidir qué hacer.',
                'Una emoción es una respuesta rápida y coordinada de todo el organismo ante algo que te importa. No es solo un sentimiento: incluye una valoración de la situación, cambios en el cuerpo (pulso, respiración, tensión muscular), una expresión en la cara y la voz y un **impulso de acción**.',
                'Ese último elemento es la clave de este programa. El enfado te empuja a atacar o a defenderte, el miedo a huir o a quedarte quieto, la vergüenza a esconderte. Sentir el impulso es automático; seguirlo no tiene por qué serlo.',
              ],
            },
            {
              t: 'ciclo',
              titulo: 'Cómo se forma una emoción',
              items: [
                { titulo: 'Situación', texto: 'Algo pasa fuera (un comentario, un retraso) o dentro de ti (un recuerdo, un pensamiento).' },
                { titulo: 'Valoración', texto: 'En milésimas de segundo, tu cerebro decide si aquello te afecta y cómo: amenaza, pérdida, ofensa, oportunidad.' },
                { titulo: 'Cuerpo', texto: 'Se prepara para actuar: sube el pulso, se tensan los hombros, cambia la respiración.' },
                { titulo: 'Impulso', texto: 'Aparecen las ganas de hacer algo concreto: replicar, irte, defenderte, callarte.' },
                { titulo: 'Conducta', texto: 'Lo que finalmente haces cambia la situación y alimenta una nueva valoración.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Para qué sirven, aunque a veces estorben',
              p: [
                'Las emociones existen porque resolvieron problemas durante millones de años. El miedo te aparta del peligro antes de que lo analices; el enfado te da energía para defender lo que consideras tuyo o justo; la tristeza te frena y señala a los demás que necesitas apoyo; el asco te protege de lo que puede enfermarte.',
                'También son información. Un enfado que aparece cada vez que alguien decide por ti sin consultarte te está diciendo algo sobre lo que valoras: tu autonomía. Ignorar esa señal es tan poco útil como obedecerla a ciegas.',
                'El problema es que este sistema está calibrado para amenazas físicas e inmediatas. Un correo seco de tu jefa no es un depredador, pero tu cuerpo puede reaccionar con una intensidad parecida. De ahí que muchas reacciones sean desproporcionadas: no porque estés mal hecho, sino porque el sistema es rápido y poco fino.',
              ],
            },
            {
              t: 'comparar',
              titulo: 'Emoción y reacción no son lo mismo',
              a: {
                titulo: 'Emoción',
                puntos: [
                  'Aparece sola, no la eliges',
                  'Es una señal: algo te importa',
                  'Se siente en el cuerpo',
                  'Sube y baja si no la alimentas',
                  'No es buena ni mala',
                ],
              },
              b: {
                titulo: 'Reacción',
                puntos: [
                  'Es lo que haces con la emoción',
                  'Tiene consecuencias para ti y para otros',
                  'Se puede entrenar',
                  'Puede alargar o apagar la emoción',
                  'Aquí sí eres responsable',
                ],
              },
            },
            {
              t: 'ejemplo',
              titulo: 'El mismo enfado, dos salidas',
              escena: 'Andrea ha preparado durante una semana una propuesta. En la reunión, su compañero Julián la presenta como si fuera suya. Andrea nota calor en la cara y un nudo en el estómago.',
              dialogo: [
                { quien: 'Julián', dice: 'Bueno, como os comentaba, esta idea la he estado madurando estos días…' },
                { quien: 'Andrea (versión 1)', dice: '¿Que tú la has madurado? ¡Si no has hecho nada!' },
                { quien: 'Andrea (versión 2)', dice: 'Julián, para completar: el borrador lo preparé yo el martes, te lo paso a ti y al equipo para que lo tengáis todo.' },
              ],
              comentario: 'En las dos versiones Andrea siente lo mismo: injusticia y rabia. La diferencia está en la reacción. La primera es la descarga directa del impulso y la deja a ella como la que monta un número. La segunda usa la energía del enfado para defender lo suyo con datos. El enfado no era el problema; era el combustible.',
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Está bien establecido que las emociones implican cambios fisiológicos, expresivos y de tendencia a la acción, y que la forma de manejarlas importa. Los estudios del psicólogo James Gross muestran que reprimir la expresión (poner cara de póquer) no reduce lo que sientes y aumenta la activación del cuerpo, mientras que reinterpretar la situación suele reducir la emoción sin ese coste.',
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Qué es exactamente una emoción sigue en discusión. Una tradición defiende un pequeño conjunto de emociones básicas universales (miedo, ira, asco…); otra, la de las emociones construidas, sostiene que el cerebro las fabrica a partir de sensaciones corporales, contexto y conceptos aprendidos. Para lo práctico ambas coinciden en algo útil: la interpretación que haces influye mucho en lo que sientes.',
            },
            {
              t: 'verdad',
              enunciado: '¿Mito o realidad?',
              items: [
                { texto: 'Las personas tranquilas no sienten enfado.', ok: false, porque: 'Lo sienten como todo el mundo. La diferencia está en lo que hacen con él y en lo rápido que lo dejan bajar.' },
                { texto: 'Aguantarte el enfado con cara impasible lo hace desaparecer.', ok: false, porque: 'Reprimir la expresión mantiene la emoción y suele aumentar la tensión física. Sirve como freno de urgencia, no como estrategia habitual.' },
                { texto: 'Una emoción puede darte información útil sobre lo que valoras.', ok: true, porque: 'Señala qué te importa: respeto, justicia, seguridad. Escucharla no significa obedecerla.' },
                { texto: 'El modo de interpretar una situación cambia la emoción que sientes.', ok: true, porque: 'Es uno de los hallazgos más sólidos de la investigación sobre regulación emocional.' },
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Emoción', definicion: 'Respuesta rápida de todo el organismo ante algo que te importa: valoración, cambios corporales, expresión e impulso de acción.' },
                { termino: 'Impulso de acción', definicion: 'Las ganas de hacer algo concreto que trae cada emoción. Sentirlo es automático; seguirlo no.' },
                { termino: 'Supresión expresiva', definicion: 'Ocultar por fuera lo que sientes por dentro. Frena la conducta, pero no la emoción, y aumenta la activación física.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'No eliges la ola, pero sí eliges si te subes a ella o la dejas pasar bajo tus pies.',
              texto: 'Cuando notes una emoción fuerte, recuerda que ya ha llegado y no hace falta pelearse con ella. Tu trabajo empieza en el siguiente paso: qué haces ahora.',
            },
            {
              t: 'reto',
              titulo: 'Separa emoción y reacción',
              texto: 'Esta noche piensa en un momento del día en que te alteraste, aunque fuera poco. Escribe tres líneas: qué sentiste (la emoción), qué te dieron ganas de hacer (el impulso) y qué hiciste de verdad (la reacción). Solo observar ya empieza a separar las tres cosas.',
            },
            {
              t: 'resumen',
              puntos: [
                'Una emoción combina valoración, cambios corporales, expresión e impulso de acción.',
                'Las emociones son útiles y aportan información, aunque estén calibradas para amenazas más físicas que las de hoy.',
                'Emoción y reacción son distintas: la primera llega sola, la segunda se puede entrenar.',
                'Reprimir la expresión no apaga la emoción; reinterpretar la situación suele funcionar mejor.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Según lo que has visto, ¿qué significa mantener la calma?',
              opciones: [
                'No llegar a sentir enfado ni nervios',
                'Sentir la emoción, pero decidir qué hacer con ella en lugar de seguir el impulso',
                'Poner cara neutra y aguantar hasta que pase',
              ],
              ok: 1,
              explicacion: 'La emoción aparece sola y no es el enemigo. Mantener la calma es abrir un margen entre el impulso y la conducta. Reprimir la expresión solo oculta la emoción y suele mantener la tensión.',
            },
          ],
        },

        // ───────────────────────── calma-2 ─────────────────────────
        {
          id: 'calma-2',
          titulo: 'Qué enciende tu enfado',
          minutos: 8,
          visual: 'chispa',
          bloques: [
            {
              t: 'texto',
              p: [
                'El enfado casi nunca sale de la nada. Detrás suele haber uno de estos cuatro desencadenantes, solos o combinados: una **amenaza** (a tu seguridad, tu imagen o tu estatus), una **injusticia** (alguien rompe una norma que consideras justa), una **frustración** (algo bloquea un objetivo que perseguías) o un **estado de cansancio** que baja tu umbral.',
                'Los tres primeros están fuera; el cuarto está dentro. Esa diferencia importa, porque el mismo comentario puede resbalarte un sábado descansado y hacerte saltar un jueves a las nueve de la noche.',
                'Conocer tus detonantes no es un ejercicio de autoayuda vago: es la forma más barata de prevenir. Si sabes dónde está la chispa, puedes apartar la gasolina antes.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Un atasco y una frase de más',
              escena: 'Rubén lleva cuarenta minutos en un atasco, no ha comido y llega tarde a recoger a su hija. Al entrar en casa, su pareja, sin levantar la vista del móvil, le hace una pregunta.',
              dialogo: [
                { quien: 'Pareja', dice: '¿Te has acordado de comprar el pan?' },
                { quien: 'Rubén', dice: '¡Pues no! ¿Algo más que se me haya olvidado? ¡Porque aquí parece que todo lo tengo que hacer yo!' },
              ],
              comentario: 'La pregunta era neutra. Lo que estalló fue la suma: frustración (el atasco bloqueó su objetivo), cansancio y hambre (bajaron el umbral) y una interpretación de injusticia («todo lo hago yo»). El detonante visible fue el pan; la carga venía de antes. Por eso analizar solo la última frase casi nunca explica un enfado.',
            },
            {
              t: 'clasifica',
              enunciado: '¿Es un detonante externo o un estado interno que te hace más vulnerable?',
              grupos: ['Detonante externo', 'Estado interno'],
              items: [
                { texto: 'Alguien te interrumpe tres veces en una reunión', grupo: 0, porque: 'Es una conducta ajena que puede leerse como falta de respeto (amenaza al estatus).' },
                { texto: 'Has dormido cinco horas', grupo: 1, porque: 'No provoca enfado por sí solo, pero hace que reacciones con más intensidad ante lo que llegue.' },
                { texto: 'Te cobran un recargo que nadie te avisó', grupo: 0, porque: 'Encaja con la injusticia: se rompe una norma que consideras razonable.' },
                { texto: 'Llevas toda la mañana sin comer', grupo: 1, porque: 'El hambre y la incomodidad física suelen aumentar la irritabilidad.' },
                { texto: 'El ordenador se cuelga justo antes de guardar', grupo: 0, porque: 'Frustración pura: un obstáculo bloquea lo que estabas haciendo.' },
                { texto: 'Estás preocupado por un problema de salud', grupo: 1, porque: 'La preocupación de fondo ocupa recursos y deja menos margen para lo demás.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'No reaccionas al hecho, sino a lo que crees que significa',
              p: [
                'Entre el detonante y el enfado hay siempre una interpretación. Si alguien choca contigo en el metro, tu reacción cambia por completo si piensas «lo ha hecho a propósito» o «el vagón ha frenado de golpe». El hecho es idéntico; la lectura, no.',
                'Los psicólogos llaman **sesgo de atribución hostil** a la tendencia a leer intención de hacer daño en actos ambiguos. Todos lo tenemos en algún grado, y aumenta cuando estamos cansados, estresados o ya predispuestos contra alguien. Las personas que lo tienen muy marcado se enfadan más a menudo, no porque les pasen más cosas, sino porque interpretan más cosas como ataques.',
                'Por eso muchos detonantes funcionan como botones personales. Si de pequeño te ignoraban, que alguien no conteste tu mensaje puede tocar algo más hondo que un simple retraso. No hace falta hacer terapia de cada botón, pero sí conviene saber dónde están.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'La falta de sueño aumenta de forma fiable la reactividad emocional negativa y empeora la capacidad de regularla; lo muestran tanto experimentos de privación de sueño como estudios de vida diaria. También está bien documentado el sesgo de atribución hostil y su relación con la agresividad, sobre todo en investigaciones con niños y adolescentes.',
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'La vieja hipótesis de que toda frustración produce agresión se ha matizado: la frustración aumenta la probabilidad de enfado, sobre todo si parece injusta o intencionada, pero no lo garantiza. Sobre el hambre («estar de mala leche por no comer») hay estudios que apoyan un efecto en el estado de ánimo, aunque es modesto y no explica por sí solo un estallido.',
            },
            {
              t: 'pasos',
              titulo: 'Cómo hacer tu mapa de detonantes',
              items: [
                { titulo: 'Recoge tres episodios', texto: 'Piensa en las tres últimas veces que te enfadaste de verdad. No las juzgues; solo apúntalas.' },
                { titulo: 'Busca el desencadenante', texto: 'Para cada una, ¿fue amenaza, injusticia o frustración? Puede haber más de uno.' },
                { titulo: 'Anota tu estado previo', texto: '¿Cómo habías dormido? ¿Tenías hambre, prisa, una preocupación? Esto suele pasar desapercibido.' },
                { titulo: 'Escribe la interpretación', texto: '¿Qué pensaste que significaba lo que pasó? «No me respeta», «siempre igual», «se ríe de mí».' },
                { titulo: 'Detecta el patrón', texto: 'Mira qué se repite: personas, horas, temas, frases. Ahí está tu mapa.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Conocer tus puntos débiles no te hace más frágil; te da ventaja sobre ellos.',
              texto: 'Quien sabe que a última hora del día tiene menos paciencia puede dejar las conversaciones difíciles para la mañana. Eso no es debilidad, es estrategia.',
            },
            {
              t: 'reto',
              titulo: 'Tu primer mapa',
              texto: 'Esta semana, cada vez que notes enfado o irritación, apunta en el móvil cuatro cosas: qué pasó, qué tipo de desencadenante era, cómo estabas antes y qué pensaste. El domingo léelo entero y subraya lo que se repite.',
            },
            {
              t: 'resumen',
              puntos: [
                'El enfado suele surgir de una amenaza, una injusticia o una frustración, y el cansancio baja el umbral.',
                'El detonante visible muchas veces solo es la gota que colma una carga acumulada.',
                'Reaccionas a tu interpretación de los hechos; el sesgo de atribución hostil te hace ver ataques donde hay ambigüedad.',
                'Un mapa personal de detonantes permite prevenir en lugar de apagar fuegos.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Un compañero no te saluda al llegar. Te molesta mucho. ¿Qué es lo primero que conviene revisar?',
              opciones: [
                'Si tiene motivos para estar enfadado contigo',
                'Qué has interpretado tú y en qué estado estabas antes',
                'Cómo devolverle el mismo trato mañana',
              ],
              ok: 1,
              explicacion: 'El gesto es ambiguo: puede ir distraído, con prisa o sin verte. Antes de buscar sus motivos conviene revisar tu interpretación y tu estado, porque ahí está buena parte de la intensidad del enfado.',
            },
          ],
        },

        // ───────────────────────── calma-3 ─────────────────────────
        {
          id: 'calma-3',
          titulo: 'Por qué reaccionas antes de pensar',
          minutos: 9,
          visual: 'mente',
          bloques: [
            {
              t: 'texto',
              p: [
                'Seguro que alguna vez has dicho algo y, un segundo después, has pensado «¿por qué he dicho eso?». No es que seas incapaz de pensar: es que, en ese momento, la respuesta rápida llegó antes que la lenta.',
                'Tu mente funciona en dos velocidades. Una es automática, rápida y emocional: reconoce patrones y lanza respuestas sin pedir permiso. La otra es deliberada, lenta y costosa: compara opciones y piensa en consecuencias. Las dos son necesarias, pero cuando sube la activación la rápida tiende a ganar.',
                'Esta lección explica tres piezas de ese mecanismo: la **activación fisiológica**, la **ventana breve** en la que todavía puedes elegir y la **interpretación automática** que lo pone todo en marcha.',
              ],
            },
            {
              t: 'linea',
              titulo: 'Lo que pasa en los primeros segundos',
              items: [
                { marca: '0 s', titulo: 'El estímulo', texto: 'Oyes una frase, ves un gesto, lees un mensaje.' },
                { marca: 'Menos de 1 s', titulo: 'Valoración automática', texto: 'Tu cerebro lo clasifica como amenaza u ofensa antes de que lo pienses de forma consciente.' },
                { marca: '1-3 s', titulo: 'El cuerpo se activa', texto: 'El sistema nervioso simpático acelera el pulso y la respiración; se liberan hormonas como la adrenalina.' },
                { marca: '2-5 s', titulo: 'La ventana', texto: 'Notas el impulso y aún puedes frenarlo. Es breve, pero existe.' },
                { marca: 'Minutos', titulo: 'La resaca', texto: 'Aunque la situación pase, la activación tarda en bajar y te deja más irritable un rato.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'La activación: por qué piensas peor cuando hierves',
              p: [
                'Cuando el cuerpo se activa, se prepara para actuar rápido, no para matizar. Con el pulso alto tiendes a ver la situación en blanco y negro, a recordar sobre todo agravios y a tomarte las cosas de forma más personal.',
                'Además, la activación no desaparece de golpe. Las hormonas del estrés siguen en circulación un tiempo, de modo que una segunda provocación, aunque sea pequeña, te encuentra con el depósito lleno. Por eso a veces la reacción más dura no llega con la primera ofensa, sino con la tercera tontería.',
                'Este efecto de arrastre explica algo que mucha gente nota: después de una discusión en el trabajo, llegas a casa y saltas con quien no tiene nada que ver. No es que esa persona te haya hecho nada; es que tu cuerpo todavía no ha terminado.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Se habla mucho del «secuestro de la amígdala»: la idea de que una zona del cerebro toma el control y apaga la razón. Es una simplificación divulgativa. La amígdala participa en detectar lo relevante y lo amenazante, pero trabaja en red con muchas otras áreas, y la corteza prefrontal no se apaga. Lo que sí está respaldado es que, con alta activación, el control deliberado se vuelve más difícil y menos eficaz. Desconfía también de cifras exactas como «una emoción dura 90 segundos»: no hay un dato sólido que lo sostenga.',
            },
            {
              t: 'ejemplo',
              titulo: 'El mensaje del grupo',
              escena: 'Lucía lee en el grupo de amigos un mensaje de Dani sobre la cena que ella organizó: «Bueno, el sitio era lo de menos». Lo lee a las once de la noche, cansada.',
              dialogo: [
                { quien: 'Pensamiento automático de Lucía', dice: 'Se está riendo de mí delante de todos.' },
                { quien: 'Lucía, escribiendo', dice: 'Pues la próxima la organizas tú, que se ve que sabes más…' },
                { quien: 'Lucía, antes de enviar', dice: '(Espera. ¿«Lo de menos» puede querer decir que lo importante fue estar juntos?)' },
              ],
              comentario: 'La interpretación automática eligió la lectura más ofensiva, y el cuerpo reaccionó a esa lectura. La ventana estuvo entre escribir y enviar. En los mensajes escritos esa ventana es mucho más amplia que en persona: aprovecharla es una de las formas más fáciles de entrenar.',
            },
            {
              t: 'evidencia',
              tipo: 'filosofia',
              texto: 'Los estoicos ya distinguían algo parecido. Llamaban «primeros movimientos» a las sacudidas involuntarias ante un golpe o una ofensa (palidecer, sobresaltarse) y decían que incluso el sabio las siente. Para Séneca, la ira de verdad empieza después, cuando das tu asentimiento a la idea de que te han ofendido y mereces vengarte. Es una intuición filosófica, no un experimento, pero encaja bien con la distinción moderna entre reacción automática y elección.',
            },
            {
              t: 'ordena',
              enunciado: 'Ordena lo que ocurre en una reacción impulsiva típica.',
              items: [
                'Percibes algo (una frase, un gesto)',
                'Lo interpretas en automático como ataque',
                'El cuerpo se activa: pulso, calor, tensión',
                'Sientes el impulso de responder',
                'Actúas, salvo que uses la ventana para frenar',
              ],
              explicacion: 'La interpretación llega antes de la activación y la alimenta. Por eso actuar sobre la interpretación (y no solo sobre el cuerpo) también funciona. El último paso es el único que depende de forma clara de ti.',
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Activación fisiológica', definicion: 'Preparación del cuerpo para actuar: más pulso, más tensión, respiración rápida. Reduce la capacidad de matizar.' },
                { termino: 'Ventana de elección', definicion: 'Los pocos segundos entre notar el impulso y actuar, en los que aún puedes frenar o redirigir la respuesta.' },
                { termino: 'Arrastre de la activación', definicion: 'La activación de una situación tarda en bajar y hace que reacciones con más fuerza ante la siguiente, aunque no tenga relación.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'La fuerza no está en no tener impulsos, sino en ensanchar el instante que te separa de ellos.',
              texto: 'Cada vez que usas la ventana, aunque sea para respirar una vez antes de contestar, esa ventana se hace un poco más fácil de encontrar la próxima vez.',
            },
            {
              t: 'reto',
              titulo: 'Encuentra tu ventana por escrito',
              texto: 'Durante tres días, antes de enviar cualquier mensaje escrito con algo de carga emocional, léelo una vez más en voz baja y pregúntate: «¿Qué otra intención podría tener lo que me han dicho?». Envía solo después.',
            },
            {
              t: 'resumen',
              puntos: [
                'Ante una provocación, la valoración automática y la activación del cuerpo llegan antes que el pensamiento deliberado.',
                'Con alta activación piensas en blanco y negro, y esa activación tarda en bajar.',
                'Hay una ventana breve entre el impulso y la acción: ahí se entrena la calma.',
                'El «secuestro de la amígdala» es una simplificación: el control se vuelve más difícil, no imposible.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Por qué una tontería puede hacerte estallar justo después de una discusión?',
              opciones: [
                'Porque la amígdala apaga del todo la razón durante horas',
                'Porque la activación de la discusión aún no ha bajado y te pilla con el depósito lleno',
                'Porque esa tontería en realidad era lo que más te molestaba',
              ],
              ok: 1,
              explicacion: 'La activación fisiológica tarda en disiparse y se suma a lo siguiente que llega. No hace falta que el cerebro se apague: basta con que el cuerpo siga preparado para pelear.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Técnicas para no perder los papeles',
      lecciones: [
        // ───────────────────────── calma-4 ─────────────────────────
        {
          id: 'calma-4',
          titulo: 'La pausa: calmar el cuerpo para poder pensar',
          minutos: 9,
          visual: 'brujula',
          bloques: [
            {
              t: 'texto',
              p: [
                'Ya sabes que en una reacción impulsiva el cuerpo va por delante de la cabeza. La consecuencia práctica es directa: muchas veces no podrás razonar contigo hasta que hayas bajado un poco la activación. Intentar pensar con claridad con el corazón a cien es como intentar leer en un coche dando botes.',
                'La pausa es la técnica más simple y más infravalorada. No consiste en callarte para siempre, sino en **retrasar la respuesta** el tiempo justo para que la parte lenta de tu mente pueda participar. Unos segundos en una conversación; unos minutos o unas horas en un conflicto serio.',
                'Esta lección te da tres herramientas concretas para esa pausa: respirar despacio, nombrar lo que sientes y salir físicamente del lugar.',
              ],
            },
            {
              t: 'pasos',
              titulo: 'Protocolo de pausa en cuatro pasos',
              items: [
                { titulo: 'Detecta la señal', texto: 'Aprende tus avisos corporales: calor en la cara, mandíbula apretada, voz que sube. Son la alarma de que la ventana está abierta.' },
                { titulo: 'Exhala despacio', texto: 'Haz dos o tres respiraciones en las que la espiración dure más que la inspiración: por ejemplo, toma aire en 4 tiempos y suéltalo en 6 u 8.' },
                { titulo: 'Ponle nombre', texto: 'Dite en silencio qué sientes con la palabra más precisa que encuentres: «estoy humillado», «estoy frustrado», no solo «estoy fatal».' },
                { titulo: 'Decide el siguiente paso', texto: 'Con algo menos de activación, elige: contestar, preguntar, aplazar o salir un momento.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Por qué funciona respirar despacio',
              p: [
                'La respiración es una de las pocas funciones automáticas del cuerpo que también puedes controlar a voluntad. Al inspirar, el pulso tiende a acelerarse un poco; al espirar, a frenarse. Si alargas la espiración, inclinas la balanza hacia el freno, que depende en buena parte del nervio vago.',
                'Esto no es magia ni una técnica secreta: es fisiología básica. Respirar a un ritmo lento, alrededor de seis respiraciones por minuto, aumenta la variabilidad del ritmo cardíaco, un indicador asociado a una mejor capacidad de regulación.',
                'Lo importante es no convertirlo en un ritual llamativo. En medio de una conversación nadie tiene que notar que estás respirando de forma distinta. Basta con soltar el aire despacio por la nariz mientras escuchas.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'La respiración lenta reduce el estrés percibido y algunos marcadores físicos en muchos estudios, pero los efectos suelen ser moderados y gran parte de los trabajos son pequeños o de corta duración. Es una herramienta útil para bajar unos grados la activación, no un interruptor que apaga cualquier emoción. Desconfía de quien venda una técnica respiratoria concreta como la única que funciona.',
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Poner nombre a lo que sientes (en psicología, etiquetado afectivo) tiende a reducir la intensidad emocional: en experimentos de laboratorio, describir con palabras una emoción ante imágenes desagradables reduce la respuesta emocional comparado con solo mirarlas. Una revisión de estudios publicada en 2024 encontró que las actividades que bajan la activación (respirar despacio, relajarse) reducen el enfado, mientras que desahogarse con actividades intensas no lo hace de forma fiable.',
            },
            {
              t: 'verdad',
              enunciado: '¿Qué ayuda de verdad a bajar el enfado?',
              items: [
                { texto: 'Golpear un cojín o un saco para «sacar la rabia».', ok: false, porque: 'Los experimentos sobre la llamada catarsis muestran que desahogarse con agresividad tiende a mantener o aumentar el enfado, no a vaciarlo.' },
                { texto: 'Darle vueltas una y otra vez a lo que te dijeron.', ok: false, porque: 'Rumiar mantiene viva la activación. Distraerte o cambiar de foco suele ayudar más a que baje.' },
                { texto: 'Soltar el aire despacio varias veces.', ok: true, porque: 'Alargar la espiración favorece el freno fisiológico y baja algo la activación.' },
                { texto: 'Describirte con precisión lo que sientes.', ok: true, porque: 'El etiquetado afectivo reduce la intensidad y te da algo de distancia.' },
                { texto: 'Salir un momento de la habitación.', ok: true, porque: 'Quitar el estímulo de delante corta la realimentación. Funciona mejor si avisas de que vuelves.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Salir sin dar un portazo',
              escena: 'Marcos y su hermana Elena discuten sobre quién se ocupa de su padre este fin de semana. La conversación se acelera; Marcos nota que tiene la mandíbula apretada y que está a punto de sacar un reproche antiguo.',
              dialogo: [
                { quien: 'Elena', dice: 'Claro, como siempre tienes algo más importante que hacer.' },
                { quien: 'Marcos', dice: 'Me estoy calentando y no quiero decir algo injusto. Voy a dar una vuelta de diez minutos y seguimos, ¿vale?' },
                { quien: 'Elena', dice: 'Siempre te vas cuando no te interesa.' },
                { quien: 'Marcos', dice: 'Vuelvo en diez minutos. Esto quiero resolverlo contigo.' },
              ],
              comentario: 'Marcos nombra lo que le pasa, explica para qué sale, pone un tiempo y se compromete a volver. Eso distingue una pausa de una huida. La respuesta de Elena es habitual: no hace falta que la pausa le guste para que sea una buena decisión. Lo que la valida es cumplir y volver.',
            },
            {
              t: 'elige',
              enunciado: 'En una reunión, alguien critica tu trabajo con un tono que te parece despectivo. Notas calor en la cara. ¿Qué haces?',
              opciones: [
                { texto: 'Contestas al momento defendiendo tu trabajo punto por punto.', valor: 'mala', porque: 'Con la activación alta es fácil que el tono te traicione y la discusión pase del contenido a lo personal.' },
                { texto: 'Exhalas despacio, tomas nota y dices: «Déjame revisarlo y lo comentamos».', valor: 'buena', porque: 'Usas la pausa sin desaparecer: ganas tiempo, bajas la activación y mantienes la puerta abierta para responder con calma.' },
                { texto: 'Te quedas en silencio, con cara de póquer, y no vuelves a sacar el tema.', valor: 'aceptable', porque: 'Evitas el choque, pero si no retomas el asunto la crítica queda sin respuesta y el malestar se acumula.' },
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Respiración lenta', definicion: 'Respirar unas seis veces por minuto con espiración más larga que la inspiración. Favorece el freno fisiológico.' },
                { termino: 'Etiquetado afectivo', definicion: 'Poner nombre preciso a lo que sientes. Suele reducir la intensidad emocional y aportar distancia.' },
                { termino: 'Catarsis', definicion: 'Idea de que desahogar la rabia con agresividad la vacía. La investigación no la respalda.' },
              ],
            },
            {
              t: 'reto',
              titulo: 'Entrena en frío',
              texto: 'Durante cinco días, practica dos minutos al día la respiración de 4 tiempos para inspirar y 6 para espirar, en un momento tranquilo. Así, cuando la necesites en caliente, el cuerpo ya conocerá el gesto. Si te alteras esta semana, prueba al menos una vez a nombrar la emoción con precisión.',
            },
            {
              t: 'resumen',
              puntos: [
                'La pausa no es callarse para siempre, sino retrasar la respuesta hasta que puedas pensar.',
                'Alargar la espiración baja la activación; los efectos son reales pero moderados.',
                'Nombrar con precisión lo que sientes reduce su intensidad.',
                'Desahogarse con agresividad o rumiar no vacía el enfado; lo mantiene.',
                'Salir del lugar funciona si avisas, pones un tiempo y vuelves.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Qué convierte una salida en pausa y no en huida?',
              opciones: [
                'Salir sin decir nada para no empeorar las cosas',
                'Explicar que necesitas un momento, decir cuándo vuelves y cumplirlo',
                'Salir y no volver hasta que la otra persona se disculpe',
              ],
              ok: 1,
              explicacion: 'Una pausa tiene propósito y regreso: sirve para bajar la activación y retomar la conversación en mejores condiciones. Sin aviso ni vuelta, la otra persona lo vive como abandono o castigo.',
            },
          ],
        },

        // ───────────────────────── calma-5 ─────────────────────────
        {
          id: 'calma-5',
          titulo: 'Discutir sin perder los papeles',
          minutos: 9,
          visual: 'voz',
          bloques: [
            {
              t: 'texto',
              p: [
                'Las discusiones tienen su propia física. El tono de uno arrastra el del otro: si subes la voz, es muy probable que te la suban; si la bajas, también es más fácil que el otro baje. Ese contagio no es inevitable, pero sí es la corriente por defecto.',
                'Mantener la calma en una discusión no significa darle la razón al otro ni tragarte lo que piensas. Significa **no dejar que el intercambio se convierta en un combate** en el que lo único que importa es ganar el siguiente punto.',
                'Hay cuatro conductas concretas que cambian el rumbo de casi cualquier discusión: bajar el tono, preguntar, no contestar a cada provocación y no insultar nunca.',
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Por qué las discusiones escalan',
              p: [
                'Cada persona tiende a recordar el golpe que recibe más que el que da. Tú ves tu frase como una respuesta proporcionada a lo que te dijeron; el otro la vive como un ataque nuevo y contesta un poco más fuerte. Así, sin que nadie lo decida, la intensidad sube por escalones.',
                'Además, cuando una persona se siente atacada, deja de escuchar argumentos y empieza a defender su imagen. A partir de ese punto, tener razón en el contenido sirve de poco: el otro ya no está discutiendo sobre el tema, sino sobre quién queda por encima.',
                'Por eso la habilidad clave no es tener mejores argumentos, sino detectar el momento en que la discusión cambia de tema a combate y hacer algo para devolverla al tema.',
              ],
            },
            {
              t: 'escala',
              titulo: 'El termómetro de una discusión',
              izq: 'Conversación',
              der: 'Combate',
              items: [
                { titulo: 'Desacuerdo', texto: 'Cada uno expone su punto y escucha el del otro.', pos: 10 },
                { titulo: 'Defensa', texto: 'Se interrumpe, se repite el propio argumento sin responder al otro.', pos: 35 },
                { titulo: 'Generalización', texto: 'Aparecen «siempre», «nunca», «tú eres así».', pos: 60 },
                { titulo: 'Ataque personal', texto: 'Se critica a la persona en lugar de la conducta; sale el sarcasmo.', pos: 80 },
                { titulo: 'Insulto o desprecio', texto: 'Se busca herir. Lo que se dice aquí se recuerda durante años.', pos: 97 },
              ],
            },
            {
              t: 'pasos',
              titulo: 'Cuatro conductas para desescalar',
              items: [
                { titulo: 'Baja el tono a propósito', texto: 'Habla un punto más despacio y más grave de lo que te pide el cuerpo. El otro tiende a ajustarse sin darse cuenta.' },
                { titulo: 'Pregunta antes de rebatir', texto: '«¿Qué es lo que más te molesta de esto?» Preguntar obliga al otro a pensar y te da información real.' },
                { titulo: 'Deja pasar las provocaciones', texto: 'No tienes que contestar a cada pulla. Vuelve al asunto: «Eso lo hablamos otro día; ahora quiero resolver lo del viaje».' },
                { titulo: 'No insultes nunca', texto: 'Ni en broma ni «porque te lo merecías». Un insulto convierte cualquier razón que tuvieras en una ofensa tuya.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Una discusión que se reconduce',
              escena: 'Sara y Nacho comparten piso. Nacho ha vuelto a dejar la cocina sin recoger y Sara saca el tema en cuanto lo ve entrar.',
              dialogo: [
                { quien: 'Sara', dice: 'Otra vez la cocina hecha un asco. Es que eres un desastre.' },
                { quien: 'Nacho', dice: 'Ya empezamos. Como si tú fueras perfecta.' },
                { quien: 'Sara', dice: '(Baja el tono) Vale, lo de desastre sobraba. ¿Qué pasa con la cocina últimamente?' },
                { quien: 'Nacho', dice: 'Llego reventado del turno de noche y lo dejo para la mañana, pero tú te levantas antes.' },
                { quien: 'Sara', dice: 'Entiendo. ¿Te parece si lo dejas al menos en el fregadero y por la mañana lo friegas tú?' },
              ],
              comentario: 'La primera frase de Sara mezcla una queja legítima con una etiqueta («eres un desastre») y la discusión arranca en el escalón del ataque personal. Ella misma la reconduce: retira la etiqueta, baja el tono y pregunta. La pregunta descubre un dato que cambia el problema. No hizo falta ganar; hizo falta entender.',
            },
            {
              t: 'comparar',
              titulo: 'Frases que encienden y frases que enfrían',
              a: {
                titulo: 'Encienden',
                puntos: [
                  '«Siempre haces lo mismo»',
                  '«Cálmate» (dicho en tono seco)',
                  '«No tienes ni idea»',
                  '«Lo que tú digas»',
                  'Reírte de lo que dice',
                ],
              },
              b: {
                titulo: 'Enfrían',
                puntos: [
                  '«Esta vez ha pasado esto»',
                  '«Creo que los dos nos estamos calentando»',
                  '«Explícame cómo lo ves tú»',
                  '«En esto tienes razón; en esto otro no lo veo»',
                  'Repetir con tus palabras lo que ha dicho',
                ],
              },
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'El contagio emocional, la tendencia a imitar sin querer la expresión, el tono y la postura de otros, está bien documentado. En investigación sobre conflictos de pareja, las conductas de desprecio y las críticas a la persona se asocian de forma consistente con peores resultados que las quejas sobre conductas concretas. También hay evidencia de que mirar el conflicto desde fuera, como un observador, reduce el enfado y la rumiación en comparación con revivirlo en primera persona.',
            },
            {
              t: 'elige',
              enunciado: 'En plena discusión te sueltan: «Claro, tú nunca te equivocas, ¿verdad?». ¿Qué respondes?',
              opciones: [
                { texto: '«Más que tú seguro que no.»', valor: 'mala', porque: 'Contestas a la provocación con otra y subes un escalón. La discusión deja de tratar del tema.' },
                { texto: '«Me equivoco, claro. Ahora estamos hablando de esto otro; ¿qué propones?»', valor: 'buena', porque: 'Reconoces lo razonable sin morder el anzuelo y devuelves la conversación al asunto.' },
                { texto: 'No dices nada y sigues con tu argumento como si no lo hubieras oído.', valor: 'aceptable', porque: 'Evita la escalada, aunque ignorar del todo puede sonar a desdén. Funciona mejor con un breve reconocimiento.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Quien no necesita ganar cada frase suele ser quien acaba siendo escuchado.',
              texto: 'Renunciar a la última palabra no es rendirse. Es elegir el objetivo que de verdad importa: resolver algo, no quedar por encima.',
            },
            {
              t: 'reto',
              titulo: 'Una pregunta antes de rebatir',
              texto: 'En la próxima discusión o desacuerdo, aunque sea pequeño, haz al menos una pregunta sincera antes de dar tu argumento: «¿Qué es lo que más te preocupa?» o «¿Cómo lo ves tú?». Después, fíjate en si el tono cambió.',
            },
            {
              t: 'resumen',
              puntos: [
                'El tono se contagia: bajar el tuyo ayuda a que baje el del otro.',
                'Las discusiones escalan porque cada uno percibe más el golpe que recibe que el que da.',
                'Preguntar antes de rebatir da información y saca al otro del modo defensa.',
                'No tienes que contestar a cada provocación; vuelve al tema.',
                'El insulto y el desprecio convierten cualquier razón en ofensa.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'La discusión ha pasado de «la cocina» a «eres un desastre». ¿Qué es lo más útil?',
              opciones: [
                'Demostrar con ejemplos que el otro también es un desastre',
                'Retirar la etiqueta, bajar el tono y volver a la conducta concreta',
                'Cortar la conversación sin decir nada más',
              ],
              ok: 1,
              explicacion: 'Cuando la discusión pasa de la conducta a la persona, conviene devolverla al terreno concreto. Contraatacar sube otro escalón y cortar sin más deja el problema sin resolver.',
            },
          ],
        },

        // ───────────────────────── calma-6 ─────────────────────────
        {
          id: 'calma-6',
          titulo: 'Retirarte a tiempo de lo que no merece tu atención',
          minutos: 8,
          visual: 'escudo',
          bloques: [
            {
              t: 'texto',
              p: [
                'No todas las batallas merecen librarse. Un desconocido que te pita en un semáforo, un comentario provocador en redes, una discusión que ya has tenido diez veces con la misma persona y con el mismo final: entrar en ellas cuesta tiempo, energía y, a menudo, dignidad.',
                'Retirarse a tiempo es una habilidad, no una derrota. Consiste en reconocer cuándo seguir no va a cambiar nada que te importe y en salir **de forma deliberada**, sin rendirte por dentro ni dejar un portazo detrás.',
                'Pero hay una trampa: también se puede llamar «retirada inteligente» a evitar todo lo que incomoda. Esta lección te ayuda a distinguir una cosa de otra.',
              ],
            },
            {
              t: 'comparar',
              titulo: 'Retirarse no es lo mismo que huir',
              a: {
                titulo: 'Retirarse',
                puntos: [
                  'Decides tú, con la cabeza fría',
                  'Lo que dejas no afecta a tus valores ni a algo importante',
                  'Sales sin humillar ni humillarte',
                  'Te deja tranquilidad después',
                  'Si hace falta, vuelves al tema en otro momento',
                ],
              },
              b: {
                titulo: 'Huir',
                puntos: [
                  'Te mueve el miedo o la incomodidad',
                  'Abandonas algo que sí te importa',
                  'Lo dejas a medias, sin explicación',
                  'Te deja rumiando o con culpa',
                  'El problema crece mientras no lo miras',
                ],
              },
            },
            {
              t: 'profundiza',
              titulo: 'Cuándo merece la pena irse',
              p: [
                'Hay tres preguntas útiles. Primera: ¿lo que está en juego me importa de verdad dentro de una semana? Segunda: ¿la otra persona está buscando entender o solo quiere ganar, provocar o desahogarse? Tercera: ¿tengo algún control real sobre el resultado?',
                'Si la respuesta es «no me importará», «solo quiere provocar» y «no puedo cambiarlo», seguir es casi siempre un mal negocio. Si la respuesta es «sí me importa» o «puedo hacer algo», la retirada puede ser una pausa, pero no un abandono.',
                'Hay un coste oculto que se suele olvidar: la atención que pones en algo sigue ocupándote después. Una discusión de cinco minutos con un desconocido en internet puede costarte una tarde entera de rumiar. Retirarte a tiempo protege también ese después.',
              ],
            },
            {
              t: 'clasifica',
              enunciado: '¿Merece tu atención o es mejor retirarte?',
              grupos: ['Merece atención', 'Mejor retirarte'],
              items: [
                { texto: 'Un desconocido te insulta en los comentarios de una publicación', grupo: 1, porque: 'No hay relación que cuidar ni intención de entender. Contestar solo alarga el malestar.' },
                { texto: 'Tu pareja te dice que se siente sola últimamente', grupo: 0, porque: 'Es incómodo, pero afecta a algo que valoras. Retirarte aquí sería huir.' },
                { texto: 'Un conductor te pita y gesticula en una rotonda', grupo: 1, porque: 'En diez segundos no volverás a verle. Responder puede escalar a algo peligroso.' },
                { texto: 'Tu jefe te atribuye un error que no cometiste', grupo: 0, porque: 'Afecta a tu trabajo y a tu reputación. Conviene aclararlo, aunque sea en frío y más tarde.' },
                { texto: 'Un familiar repite en cada comida la misma provocación política', grupo: 1, porque: 'Si ya sabes que no busca diálogo, puedes no entrar y cambiar de tema con amabilidad.' },
              ],
            },
            {
              t: 'pasos',
              titulo: 'Cómo retirarte con dignidad',
              items: [
                { titulo: 'Decide antes de explotar', texto: 'La mejor retirada se toma con la activación aún baja. Si esperas a estar al límite, saldrás con un portazo.' },
                { titulo: 'Di una frase breve y neutra', texto: '«Aquí no nos vamos a poner de acuerdo; lo dejo aquí.» Sin sarcasmo ni última pulla.' },
                { titulo: 'Sal de verdad', texto: 'Cambia de conversación, de sala o de pantalla. Retirarse a medias, contestando por dentro, no sirve.' },
                { titulo: 'Cierra en tu cabeza', texto: 'Cuando te descubras repasando lo que dijeron, recuérdate que ya decidiste no gastar más ahí y cambia de actividad.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'La cena familiar',
              escena: 'En cada comida familiar, el tío de Irene saca el mismo tema para provocarla. Antes ella entraba siempre y la comida acababa mal. Esta vez lo ha decidido antes de llegar.',
              dialogo: [
                { quien: 'Tío', dice: 'Bueno, Irene, ¿y tú sigues pensando esas cosas de tu generación?' },
                { quien: 'Irene', dice: 'Sigo pensando lo mismo, sí. Hoy prefiero no discutir de eso. ¿Qué tal te fue el viaje a Asturias?' },
                { quien: 'Tío', dice: 'Ya, claro, porque no tienes argumentos.' },
                { quien: 'Irene', dice: '(Sonríe) Puede ser. ¿Y el viaje?' },
              ],
              comentario: 'Irene no reniega de lo que piensa ni se humilla: lo afirma en una frase y marca el límite. Cuando llega la segunda provocación, no la contesta en el fondo. Perder esa pequeña «batalla» le permite ganar lo que le importa, que es disfrutar de la comida. Lo decidió en frío, antes de llegar, y por eso le salió en caliente.',
            },
            {
              t: 'evidencia',
              tipo: 'filosofia',
              texto: 'Epicteto abría su manual distinguiendo entre lo que depende de nosotros (nuestros juicios, intenciones y acciones) y lo que no (lo que otros piensan o hacen). Para los estoicos, gastar energía en lo segundo es fuente de perturbación inútil. No es una conclusión científica, sino una guía de vida que muchas personas encuentran útil para decidir dónde poner la atención.',
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Está bien documentado que rumiar un agravio mantiene y aumenta el enfado, mientras que distraerse o cambiar de foco lo reduce. En el modelo de regulación emocional de James Gross, elegir o modificar la situación es una estrategia legítima y a menudo eficaz. A la vez, la evitación sistemática de lo que incomoda se asocia con más ansiedad a largo plazo: retirarse ayuda cuando es selectivo, no cuando se convierte en norma. La idea de que el autocontrol es un depósito que se agota con cada uso no se ha replicado bien; lo que sí sabemos es que el cansancio y el estrés hacen más difícil mantener la calma.',
            },
            {
              t: 'reflexion',
              frase: 'Tu atención es lo más valioso que tienes: no se la regales a quien solo quiere ver si pierdes el control.',
              texto: 'Cuando decidas no entrar, hazlo con serenidad y sin desprecio. No se trata de sentirte por encima del otro, sino de cuidar lo que te importa.',
            },
            {
              t: 'reto',
              titulo: 'Elige tu batalla no librada',
              texto: 'Piensa en una situación recurrente que te saca de quicio y no te aporta nada (un tema, una persona, un tipo de comentario). Escribe la frase breve y neutra con la que te retirarás la próxima vez. Cuando ocurra, úsala y apunta cómo te sentiste una hora después.',
            },
            {
              t: 'resumen',
              puntos: [
                'Retirarse a tiempo es una decisión deliberada; huir es dejarse llevar por la incomodidad.',
                'Pregúntate si te importará en una semana, si el otro busca entender y si tienes control real.',
                'Sal con una frase breve y neutra, de verdad y sin última pulla.',
                'Rumiar alarga el enfado; retirarte también protege tu atención de después.',
                'Si algo afecta a tus valores o a una relación importante, no lo evites: aplázalo y vuelve.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Cuál de estas situaciones es una retirada sana y no una huida?',
              opciones: [
                'Dejar de contestar los mensajes de tu pareja cuando quiere hablar de un problema',
                'No responder a un desconocido que te provoca en redes y cerrar la aplicación',
                'Evitar ir a una revisión médica porque te da miedo el resultado',
              ],
              ok: 1,
              explicacion: 'Con el desconocido no hay nada importante en juego ni control posible, y seguir solo alimenta el malestar. En los otros dos casos se evita algo que sí importa: eso es huir, aunque al principio alivie.',
            },
          ],
        },
      ],
    },
  ],
};
