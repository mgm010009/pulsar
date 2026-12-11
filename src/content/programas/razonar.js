export default {
  id: 'razonar',
  area: 'critico',
  titulo: 'Detectar errores de razonamiento',
  descripcion: 'Aprende a ver cómo está construido un argumento, a reconocer las falacias más habituales y a pillar las trampas que te pone tu propia mente. Para discutir mejor y que no te la cuelen.',
  nivel: 1,
  modulos: [
    {
      titulo: 'Cómo se construye un argumento',
      lecciones: [
        {
          id: 'razonar-1',
          titulo: 'Hechos, opiniones e inferencias',
          minutos: 7,
          visual: 'balanza',
          bloques: [
            {
              t: 'texto',
              p: [
                'Casi todas las discusiones que se atascan lo hacen por lo mismo: se mezclan tres cosas distintas como si fueran una. Un **hecho** es algo que se puede comprobar. Una **opinión** es una valoración, un gusto o una postura. Una **inferencia** es una conclusión que sacas a partir de los hechos.',
                '«Mi hermano llegó a las diez y media» es un hecho. «Llegar tarde es una falta de respeto» es una opinión. «No le importa la familia» es una inferencia. Las tres pueden aparecer en la misma frase, y ahí empieza el lío.',
                'Saber separarlas no te da la razón, pero te dice qué tipo de desacuerdo tienes delante. Y eso cambia por completo cómo conviene responder.',
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Hecho', definicion: 'Afirmación que se puede comprobar con datos, registros u observación, y que sería verdadera o falsa con independencia de lo que pienses.' },
                { termino: 'Opinión', definicion: 'Valoración, preferencia o juicio moral. No es verdadera ni falsa en sentido estricto, pero puede estar mejor o peor razonada.' },
                { termino: 'Inferencia', definicion: 'Conclusión que va más allá de lo observado. Puede ser razonable o precipitada según cuántas explicaciones alternativas haya.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'La comida del domingo',
              escena: 'Comida familiar. Tu prima Lucía no ha contestado al grupo de WhatsApp en toda la semana y hoy no ha venido.',
              dialogo: [
                { quien: 'Tu tía', dice: 'Lucía ya pasa de nosotros. Desde que tiene ese trabajo nuevo se cree más que nadie.' },
                { quien: 'Tu padre', dice: 'Eso no es verdad, la chica está agobiada.' },
                { quien: 'Tu tía', dice: '¿Cómo que no es verdad? ¡Si no ha venido!' },
              ],
              comentario: 'El único hecho es que Lucía no ha contestado y no ha venido. «Pasa de nosotros» y «se cree más que nadie» son inferencias sobre lo que siente; «está agobiada», también. Las dos personas discuten como si hablaran de hechos, y por eso ninguna puede convencer a la otra: ninguna tiene datos de lo que pasa por la cabeza de Lucía.',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué las inferencias se disfrazan de hechos',
              p: [
                'Tu cerebro no guarda por separado lo que ve y lo que deduce. Cuando ves a alguien con el ceño fruncido, no registras «cejas juntas» y luego razonas: percibes directamente «está enfadado». La inferencia llega tan rápido que se siente como observación.',
                'Esto es útil casi siempre: te ahorra tiempo. El problema aparece cuando la inferencia es dudosa y la defiendes con la misma seguridad que un dato. Por eso, en una discusión, preguntar «¿qué has visto exactamente?» suele desactivar más tensión que cualquier contraargumento.',
                'Con las opiniones pasa algo parecido al revés: a veces se presentan valoraciones como si fueran hechos («esa película es mala») y otras se descartan hechos como si fueran opiniones («eso es tu opinión», ante una cifra comprobable). Las dos maniobras empobrecen la conversación.',
              ],
            },
            {
              t: 'clasifica',
              enunciado: 'Clasifica cada frase según lo que es principalmente.',
              grupos: ['Hecho', 'Opinión', 'Inferencia'],
              items: [
                { texto: 'El alquiler del piso ha subido 80 euros este año.', grupo: 0, porque: 'Se puede comprobar con el contrato o los recibos.' },
                { texto: 'El casero es un aprovechado.', grupo: 1, porque: 'Es una valoración moral sobre una persona. Puede argumentarse, pero no se comprueba.' },
                { texto: 'Si sube el alquiler es porque quiere que nos vayamos.', grupo: 2, porque: 'Deduce una intención a partir de un hecho. Hay otras explicaciones posibles: impuestos, precios de la zona, gastos.' },
                { texto: 'Mi compañero no ha dicho nada en la reunión.', grupo: 0, porque: 'Es observable: estuviste allí y lo viste.' },
                { texto: 'No dijo nada porque no tiene ni idea del tema.', grupo: 2, porque: 'Es una explicación de su silencio, no una observación. Podía estar cansado, ser prudente o no querer chocar con el jefe.' },
                { texto: 'Las reuniones de los lunes son una pérdida de tiempo.', grupo: 1, porque: 'Es un juicio. Podría apoyarse en hechos (duración, decisiones tomadas), pero tal cual es una valoración.' },
              ],
            },
            {
              t: 'escala',
              titulo: 'No todas las inferencias son iguales',
              izq: 'Muy precipitada',
              der: 'Muy razonable',
              items: [
                { titulo: '«No me ha saludado: me odia»', texto: 'Un único dato y una conclusión enorme sobre sentimientos ajenos.', pos: 8 },
                { titulo: '«Ha llegado tarde tres veces: algo le pasa»', texto: 'Hay un patrón, pero la causa sigue abierta.', pos: 45 },
                { titulo: '«El suelo está mojado: ha llovido»', texto: 'Probable, aunque alguien pudo haber regado.', pos: 70 },
                { titulo: '«Hay huellas de barro hasta la cocina: alguien ha entrado con los zapatos sucios»', texto: 'Pocas explicaciones alternativas compiten con esta.', pos: 92 },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Distinguir hechos de opiniones cuesta más de lo que parece. En una encuesta del Pew Research Center (2018), se pidió a adultos estadounidenses que clasificaran frases sacadas de noticias; solo una minoría acertó todas, y la gente tendía a etiquetar como «hecho» lo que encajaba con su postura política. La habilidad mejoraba en quienes tenían más conocimientos digitales y confianza en las fuentes informativas.',
            },
            {
              t: 'pasos',
              titulo: 'Desmontar una frase cargada',
              items: [
                { titulo: 'Busca lo comprobable', texto: '¿Qué parte de la frase se podría verificar? Sepárala del resto.' },
                { titulo: 'Señala el salto', texto: '¿Dónde se pasa de lo observado a una explicación o intención? Ahí está la inferencia.' },
                { titulo: 'Pide alternativas', texto: '¿Qué otras dos explicaciones encajarían con los mismos hechos?' },
                { titulo: 'Nombra la valoración', texto: 'Si hay un juicio («mal», «injusto», «vergonzoso»), dilo como opinión y da tus razones.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Los hechos se comprueban, las opiniones se argumentan y las inferencias se ponen a prueba.',
              texto: 'Antes de responder en una discusión, pregúntate cuál de las tres cosas tienes delante. Te ahorrarás pelear con datos contra una opinión, o con opiniones contra un dato.',
            },
            {
              t: 'reto',
              titulo: 'Tres columnas',
              texto: 'Elige una discusión de esta semana (en casa, en el trabajo o en redes). Escribe en tres columnas qué se dijo que era hecho, qué era opinión y qué era inferencia. Fíjate en qué columna estaba realmente el desacuerdo.',
            },
            {
              t: 'resumen',
              puntos: [
                'Hecho: comprobable. Opinión: valoración. Inferencia: conclusión que va más allá de lo observado.',
                'Las inferencias se sienten como observaciones porque el cerebro las produce muy rápido.',
                'Preguntar «¿qué has visto exactamente?» separa el dato de la interpretación.',
                'Una inferencia es más sólida cuantas menos explicaciones alternativas compiten con ella.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '«Mi jefa no ha respondido a mi correo; seguro que está molesta por el informe.» ¿Qué parte es la inferencia?',
              opciones: ['Que no ha respondido al correo', 'Que está molesta por el informe', 'Ninguna: todo es un hecho'],
              ok: 1,
              explicacion: 'Que no haya respondido es comprobable. Que esté molesta, y además por el informe, es una explicación posible entre varias (está ocupada, no lo ha visto, lo contestará mañana).',
            },
          ],
        },
        {
          id: 'razonar-2',
          titulo: 'Anatomía de un argumento',
          minutos: 8,
          visual: 'engranajes',
          bloques: [
            {
              t: 'texto',
              p: [
                'Un argumento no es una pelea ni una opinión dicha con fuerza. Es una estructura: unas **premisas** (razones) que apoyan una **conclusión** (lo que se quiere demostrar). Si quitas las premisas, solo queda una afirmación.',
                'Casi todos los argumentos cotidianos llevan además una pieza invisible: un **supuesto oculto**, una premisa que no se dice porque se da por obvia. Y muchas veces es justo ahí donde falla todo.',
                'Aprender a ver esas tres piezas te sirve en las dos direcciones: para evaluar lo que te dicen y para construir argumentos que aguanten una pregunta incómoda.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El anuncio del gimnasio',
              escena: 'Ves un anuncio en Instagram: «El 90 % de nuestros socios dice sentirse mejor después de un mes. Apúntate y siéntete mejor tú también».',
              comentario: 'Premisa: el 90 % de los socios dice sentirse mejor. Conclusión: si te apuntas, te sentirás mejor. Supuesto oculto: que es el gimnasio lo que les hace sentirse mejor, y que tú te parecerás a esos socios. Pero quienes siguen apuntados al mes son justo los que estaban a gusto; los que lo dejaron no responden la encuesta. El argumento parece sólido hasta que sacas a la luz lo que no dice.',
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Premisa', definicion: 'Razón que se ofrece para apoyar una conclusión. Puede ser un dato, un principio o una experiencia.' },
                { termino: 'Conclusión', definicion: 'Lo que el argumento intenta que aceptes. Suele ir tras palabras como «por tanto», «así que» o «por eso».' },
                { termino: 'Supuesto oculto', definicion: 'Premisa que no se dice pero que hace falta para que las razones lleven a la conclusión.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Dos maneras de que un argumento falle',
              p: [
                'Un argumento puede fallar porque **alguna premisa es falsa** («los jóvenes ya no leen», cuando hay datos que dicen otra cosa) o porque **las premisas no conducen a la conclusión** aunque sean verdaderas. Lo segundo es más traicionero, porque todo lo que se dice suena correcto.',
                'Ejemplo: «Mi abuelo fumó toda su vida y llegó a los 95. Fumar no es tan malo». La premisa puede ser cierta; lo que falla es el salto de un caso a una regla general. El supuesto oculto es «lo que le pasó a una persona le pasa a todas».',
                'Por eso, cuando algo no te convence pero no sabes por qué, pregúntate dos cosas por separado: ¿son verdad las razones? Y si lo fueran, ¿obligarían a aceptar la conclusión?',
              ],
            },
            {
              t: 'ordena',
              enunciado: 'Ordena las piezas para reconstruir este argumento sobre el teletrabajo, desde la razón hasta la conclusión.',
              items: [
                'En casa paso dos horas menos al día en transporte.',
                'Ese tiempo lo dedico a descansar y a trabajar con menos prisa.',
                'Supuesto: descansar más y tener menos prisa mejora mi rendimiento.',
                'Por tanto, teletrabajar dos días por semana me hace rendir mejor.',
              ],
              explicacion: 'Las premisas van de lo concreto (el tiempo ahorrado) a lo que haces con él. El supuesto une ese tiempo con el rendimiento. Si tu jefe lo cuestiona, ya sabes qué parte tienes que respaldar con datos: por ejemplo, tareas cerradas o errores antes y después.',
            },
            {
              t: 'pasos',
              titulo: 'Construir un argumento que aguante',
              items: [
                { titulo: 'Escribe la conclusión', texto: 'En una frase. Si no puedes, aún no sabes qué defiendes.' },
                { titulo: 'Da dos o tres razones', texto: 'Mejor pocas y comprobables que muchas y vagas.' },
                { titulo: 'Saca el supuesto', texto: 'Pregúntate: ¿qué tiene que ser cierto para que estas razones lleven a mi conclusión?' },
                { titulo: 'Ataca tu propio argumento', texto: 'Busca la objeción más fuerte que te haría alguien inteligente que no esté de acuerdo.' },
                { titulo: 'Ajusta el alcance', texto: 'Si la objeción tiene peso, rebaja la conclusión («casi siempre», «en mi caso») en vez de ignorarla.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Está bien documentado que, al razonar sobre un tema en el que tienes postura, generas con facilidad argumentos a tu favor y muy pocos en contra; en psicología se llama sesgo del propio bando. Algunos autores, como Hugo Mercier y Dan Sperber, proponen que el razonamiento evolucionó sobre todo para convencer a otros y evaluar sus argumentos, y que por eso funciona mejor en grupo que en solitario. Esa explicación de fondo es una hipótesis discutida, aunque el fenómeno en sí es sólido.',
            },
            {
              t: 'elige',
              enunciado: 'Tu pareja dice: «Deberíamos vender el coche: casi no lo usamos». ¿Cuál es la mejor respuesta para evaluar el argumento?',
              opciones: [
                { texto: '«Pues a mí me gusta tener coche.»', valor: 'mala', porque: 'Es una preferencia legítima, pero no responde al argumento. Cambia de tema en vez de examinarlo.' },
                { texto: '«¿Cuánto nos cuesta al año y cuánto nos costaría alquilar o pedir un taxi las veces que lo necesitamos?»', valor: 'buena', porque: 'Saca a la luz el supuesto oculto («usarlo poco hace que no compense») y lo convierte en algo comprobable.' },
                { texto: '«Bueno, lo usamos algo, en verano sobre todo.»', valor: 'aceptable', porque: 'Matiza la premisa, que está bien, pero no llega a la cuestión de fondo: si compensa o no.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Un argumento honesto enseña sus piezas; uno tramposo esconde la que más le pesa.',
              texto: 'Cuando defiendas algo importante, di en voz alta tu supuesto oculto. Si te da apuro decirlo, probablemente es el punto débil que necesitas revisar o respaldar mejor.',
            },
            {
              t: 'reto',
              titulo: 'Disecciona un mensaje',
              texto: 'Coge un anuncio, un titular o un mensaje reenviado que veas hoy. Escribe su conclusión, sus premisas y el supuesto oculto que necesita. Luego pregúntate si ese supuesto es razonable.',
            },
            {
              t: 'resumen',
              puntos: [
                'Un argumento tiene premisas (razones), una conclusión y casi siempre un supuesto oculto.',
                'Puede fallar porque una premisa es falsa o porque las premisas no llevan a la conclusión.',
                'Pasar de un caso a una regla general es uno de los saltos más frecuentes.',
                'Un buen argumento propio busca su mejor objeción y ajusta el alcance de la conclusión.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '«Este restaurante siempre está lleno, así que tiene que ser bueno.» ¿Cuál es el supuesto oculto?',
              opciones: ['Que el restaurante está lleno', 'Que si mucha gente va a un sitio es porque la comida es buena', 'Que el restaurante es caro'],
              ok: 1,
              explicacion: 'El dato (está lleno) es la premisa. Para llegar a «es bueno» hace falta suponer que la afluencia indica calidad, y podría deberse a la ubicación, el precio o que sale en todas las guías.',
            },
          ],
        },
        {
          id: 'razonar-3',
          titulo: 'Las falacias que oirás esta semana',
          minutos: 9,
          visual: 'voz',
          bloques: [
            {
              t: 'texto',
              p: [
                'Una **falacia** es un argumento que parece válido pero no lo es. No hace falta aprenderse cuarenta nombres en latín: con reconocer cinco o seis cubres la mayoría de lo que escucharás en casa, en el trabajo o en una tertulia.',
                'Ojo con una cosa: detectar una falacia no demuestra que la conclusión sea falsa. Solo demuestra que **ese** argumento no la apoya. Alguien puede tener razón y defenderla fatal.',
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Ad hominem', definicion: 'Atacar a la persona en lugar de a su argumento: «¿Tú hablando de ahorrar, con lo que gastas?».' },
                { termino: 'Hombre de paja', definicion: 'Deformar lo que dice el otro hasta hacerlo fácil de rebatir, y luego rebatir esa versión.' },
                { termino: 'Falso dilema', definicion: 'Presentar solo dos opciones cuando hay más: «O estás conmigo o contra mí».' },
                { termino: 'Pendiente resbaladiza', definicion: 'Afirmar que un primer paso llevará sin remedio a una cadena de consecuencias extremas, sin justificar cada eslabón.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Una discusión de pareja, en cuatro falacias',
              escena: 'Álex propone apuntar a su hija de diez años a un móvil con control parental. Sam no está de acuerdo.',
              dialogo: [
                { quien: 'Sam', dice: 'O sea, que quieres que la niña se pase el día enganchada a la pantalla.' },
                { quien: 'Álex', dice: 'No he dicho eso. Digo un móvil con límites.' },
                { quien: 'Sam', dice: 'Hoy un móvil, mañana redes sociales, y en dos años no sabemos con quién habla.' },
                { quien: 'Álex', dice: 'Todos los niños de su clase lo tienen ya.' },
                { quien: 'Sam', dice: 'Mira quién habla de pantallas, que no sueltas el móvil ni para cenar.' },
              ],
              comentario: 'Hombre de paja (de «móvil con límites» a «enganchada todo el día»), pendiente resbaladiza (móvil, redes, peligro, sin justificar los pasos), apelación a la mayoría («todos lo tienen») y ad hominem (el uso que Álex hace del móvil no cambia si la propuesta es buena). Ninguno ha hablado aún de lo importante: qué necesita la niña y qué riesgos concretos hay.',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué funcionan aunque sean trampas',
              p: [
                'Las falacias funcionan porque se apoyan en atajos que casi siempre son útiles. Fiarte de lo que hace la mayoría es razonable cuando no sabes nada de un tema; desconfiar de alguien incoherente también tiene su lógica. El problema es usar ese atajo como si fuera una prueba.',
                'Además, en una discusión acalorada no buscas la verdad: buscas no perder. Y la forma más rápida de no perder es cambiar el terreno: hablar de la persona, de una versión exagerada de su idea o de un futuro catastrófico.',
                'Hay matices. Señalar un conflicto de intereses («este estudio lo paga el fabricante») no es ad hominem: es información relevante sobre la fiabilidad de una fuente. Y algunas pendientes son reales si se justifica cada paso. La falacia está en dar el salto sin justificarlo.',
              ],
            },
            {
              t: 'clasifica',
              enunciado: '¿Qué falacia hay en cada frase?',
              grupos: ['Ad hominem', 'Hombre de paja', 'Falso dilema'],
              items: [
                { texto: '«Si no apoyas esta subida de sueldo para el equipo, es que te da igual la gente.»', grupo: 2, porque: 'Reduce todo a dos posturas. Se puede apreciar al equipo y pensar que hay otras formas de reconocerlo.' },
                { texto: '«¿Qué va a saber de economía alguien que ni terminó la carrera?»', grupo: 0, porque: 'Descalifica a la persona en vez de examinar lo que dice. Su formación no hace verdadero ni falso su argumento.' },
                { texto: '«Los ecologistas quieren que volvamos a vivir en cuevas.»', grupo: 1, porque: 'Caricaturiza una postura (reducir emisiones) para que sea fácil de ridiculizar.' },
                { texto: '«O cambiamos de proveedor ya o la empresa se hunde.»', grupo: 2, porque: 'Omite opciones intermedias: renegociar, probar otro proveedor en paralelo, ajustar pedidos.' },
                { texto: '«Dices que hay que revisar el gasto en fiestas; o sea, que quieres cargarte las tradiciones del pueblo.»', grupo: 1, porque: 'De «revisar el gasto» se pasa a «cargarse las tradiciones», una posición que nadie ha defendido.' },
                { texto: '«Eres de ciudad, no entiendes los problemas del campo.»', grupo: 0, porque: 'Usa el origen de la persona para no tener que responder a sus razones.' },
              ],
            },
            {
              t: 'comparar',
              titulo: 'Apelación a la mayoría y a la autoridad',
              a: {
                titulo: 'Cuándo es falacia',
                puntos: [
                  '«Millones de personas no pueden estar equivocadas.»',
                  'Citar a un famoso sobre un tema que no es el suyo.',
                  'Usar la popularidad como prueba de que algo es cierto.',
                  '«Lo dice un doctor», sin decir de qué ni con qué base.',
                ],
              },
              b: {
                titulo: 'Cuándo es razonable',
                puntos: [
                  'Apoyarte en el consenso de los expertos de ese campo.',
                  'Tener en cuenta reseñas cuando no tienes otra información.',
                  'Reconocer que la mayoría puede ser un indicio, no una prueba.',
                  'Dar más peso a una fuente con historial de acertar.',
                ],
              },
            },
            {
              t: 'evidencia',
              tipo: 'filosofia',
              texto: 'El catálogo de falacias viene de la lógica y la retórica, desde Aristóteles hasta la teoría de la argumentación actual; no es un hallazgo experimental. Los especialistas debaten dónde está la línea: muchas «falacias» son argumentos razonables en ciertos contextos (fiarse de un experto, prever consecuencias). Por eso conviene usarlas como preguntas («¿esto apoya realmente la conclusión?») y no como etiquetas para ganar discusiones.',
            },
            {
              t: 'elige',
              enunciado: 'En una reunión, un compañero responde a tu propuesta: «Claro, como tú no tienes hijos, te da igual quedarte hasta tarde». ¿Cómo respondes?',
              opciones: [
                { texto: '«Eso es un ad hominem de libro.»', valor: 'aceptable', porque: 'Es correcto, pero nombrar la falacia suele sonar a ataque y no reconduce la conversación.' },
                { texto: '«Puede que mi situación influya, por eso me interesa tu punto de vista: ¿qué problema concreto ves en la propuesta?»', valor: 'buena', porque: 'Reconoce lo que pueda tener de razonable y devuelve la conversación al argumento, que es donde debe estar.' },
                { texto: '«Pues tú siempre te vas pronto con la excusa de los niños.»', valor: 'mala', porque: 'Respondes con otro ataque personal. La discusión ya no va de la propuesta.' },
              ],
            },
            {
              t: 'reto',
              titulo: 'Caza de falacias',
              texto: 'Durante tres días, apunta en el móvil cada falacia que oigas en una tertulia, en redes o en una conversación. Junto a cada una, escribe cómo sería la versión honesta del argumento. Al final, fíjate si alguna la usaste tú.',
            },
            {
              t: 'resumen',
              puntos: [
                'Una falacia es un argumento que parece válido pero no apoya su conclusión.',
                'Las más comunes: ad hominem, hombre de paja, falso dilema, pendiente resbaladiza y apelación a la mayoría.',
                'Detectar una falacia no demuestra que la conclusión sea falsa.',
                'Funciona mejor reconducir al argumento que acusar al otro de cometer una falacia.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '«Si dejamos que los empleados elijan un día de teletrabajo, pronto nadie vendrá a la oficina y la empresa se desmoronará.» ¿Qué falacia es?',
              opciones: ['Ad hominem', 'Pendiente resbaladiza', 'Apelación a la mayoría'],
              ok: 1,
              explicacion: 'Encadena consecuencias cada vez más graves sin justificar por qué un paso llevaría necesariamente al siguiente.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Las trampas de tu propia mente',
      lecciones: [
        {
          id: 'razonar-4',
          titulo: 'Sesgo de confirmación y razonamiento motivado',
          minutos: 9,
          visual: 'espejo',
          bloques: [
            {
              t: 'texto',
              p: [
                'Hasta ahora has visto errores en los argumentos de los demás. Ahora toca lo difícil: los tuyos. El más estudiado es el **sesgo de confirmación**, la tendencia a buscar, recordar e interpretar la información de forma que confirme lo que ya piensas.',
                'Su primo cercano es el **razonamiento motivado**: cuando quieres que algo sea verdad (o que no lo sea), tu mente actúa más como un abogado que defiende a su cliente que como un juez que pesa las pruebas.',
                'No es un defecto de gente poco lista. Afecta a todo el mundo, y algunos estudios sugieren que tener más formación te da más herramientas para defender lo que ya creías.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El compañero que «siempre» llega tarde',
              escena: 'Tienes la convicción de que tu compañero Dani es poco responsable. Un martes llega diez minutos tarde y piensas: «Lo de siempre». El miércoles llega puntual y ni lo registras. El jueves entrega un informe impecable y piensas: «Se lo habrá hecho otro».',
              comentario: 'Las tres fases del sesgo en una semana: te fijas en lo que confirma tu idea (el retraso), ignoras lo que no encaja (la puntualidad) y reinterpretas lo que la contradice (el buen informe). Tu opinión sale reforzada, aunque los datos de la semana apuntaban en otra dirección.',
            },
            {
              t: 'ejemplo',
              titulo: 'La búsqueda en internet',
              escena: 'Te duele la espalda desde hace días y sospechas que es por el colchón. Escribes en el buscador: «dolor de espalda por colchón viejo». Lees tres artículos que lo confirman y encargas uno nuevo.',
              comentario: 'La propia búsqueda ya estaba sesgada: preguntaste por tu hipótesis, no por las causas posibles del dolor de espalda. Si hubieras buscado «causas de dolor de espalda» habrías visto también la postura en el trabajo, el estrés o el ejercicio. Los buscadores y las redes te devuelven lo que pides, y si pides una confirmación, la encuentras.',
            },
            {
              t: 'ciclo',
              titulo: 'Cómo se refuerza una creencia',
              items: [
                { titulo: 'Creencia inicial', texto: 'Tienes una idea sobre alguien o algo, a menudo con pocos datos.' },
                { titulo: 'Búsqueda sesgada', texto: 'Te fijas antes en lo que encaja y buscas fuentes que la apoyan.' },
                { titulo: 'Lectura a favor', texto: 'Lo ambiguo lo lees como confirmación; lo contrario, como excepción.' },
                { titulo: 'Memoria selectiva', texto: 'Recuerdas mejor los casos que te daban la razón.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'El sesgo de confirmación es uno de los hallazgos más replicados de la psicología del razonamiento. En la tarea clásica de Peter Wason (1960), la mayoría de participantes intentaba averiguar una regla numérica probando solo ejemplos que la confirmaban, nunca los que podían refutarla. Lo que está más discutido es el llamado «efecto rebote»: la idea de que corregir a alguien con datos hace que se aferre más a su error. Estudios posteriores con muestras grandes lo encuentran raramente; lo habitual es que las correcciones ayuden algo, aunque menos de lo deseable.',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué tu mente hace de abogado',
              p: [
                'Cambiar de opinión tiene un coste. Si una creencia forma parte de tu identidad (tu equipo, tu ideología, la imagen que tienes de tu familia), aceptar que estaba equivocada se vive casi como una amenaza personal. Es más cómodo encontrar un fallo en la prueba que en uno mismo.',
                'Por eso el mismo estudio parece riguroso cuando confirma lo que piensas y lleno de defectos cuando lo contradice. No es que mientas: aplicas sin darte cuenta un listón distinto. Con lo que te gusta preguntas «¿puedo creerlo?»; con lo que no, «¿tengo que creerlo?».',
                'Las redes sociales amplifican el efecto: el algoritmo te enseña más de lo que ya te ha enganchado, y tu entorno tiende a pensar parecido. El resultado es la sensación de que «todo el mundo sabe» algo que en realidad es discutido.',
              ],
            },
            {
              t: 'verdad',
              enunciado: '¿Verdadero o falso?',
              items: [
                { texto: 'Las personas con más estudios son inmunes al sesgo de confirmación.', ok: false, porque: 'La formación no protege por sí sola; puede incluso dar más recursos para defender lo que ya crees.' },
                { texto: 'El mismo dato puede parecerte más fiable o menos según si te da la razón.', ok: true, porque: 'Es el núcleo del razonamiento motivado: aplicas un listón de exigencia distinto según lo que prefieres.' },
                { texto: 'Está demostrado que corregir a alguien con datos siempre empeora su error.', ok: false, porque: 'Ese «efecto rebote» es raro en los estudios recientes. Las correcciones suelen ayudar, aunque poco y no siempre de forma duradera.' },
                { texto: 'Buscar activamente pruebas que contradigan tu idea es una forma eficaz de comprobarla.', ok: true, porque: 'Una idea que sobrevive a un intento serio de refutarla es más fiable que una que solo has intentado confirmar.' },
              ],
            },
            {
              t: 'pasos',
              titulo: 'Antídotos prácticos',
              items: [
                { titulo: 'Pregunta qué te haría cambiar', texto: 'Antes de discutir, define qué dato te haría cambiar de opinión. Si no hay ninguno, no estás razonando.' },
                { titulo: 'Usa el mismo listón', texto: 'Ante un dato que te da la razón, imagina que dijera lo contrario. ¿Lo aceptarías igual de rápido?' },
                { titulo: 'Busca al mejor rival', texto: 'Lee o escucha la versión más sólida de la postura contraria, no la más ridícula.' },
                { titulo: 'Lleva un registro', texto: 'Si tienes una opinión sobre alguien, apunta durante una semana los casos a favor y en contra.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Cambiar de opinión ante buenas razones no es perder: es lo que hace que tus opiniones valgan algo.',
              texto: 'Elige un tema en el que tengas mucha seguridad y pregúntate con honestidad cuándo fue la última vez que revisaste tu postura.',
            },
            {
              t: 'reto',
              titulo: 'La prueba del contrario',
              texto: 'Escoge una opinión firme que tengas sobre una persona cercana, un tema de actualidad o tu trabajo. Busca durante diez minutos el mejor argumento en contra que encuentres, escrito por alguien serio. Resúmelo en tres líneas sin caricaturizarlo.',
            },
            {
              t: 'resumen',
              puntos: [
                'El sesgo de confirmación te hace buscar, interpretar y recordar lo que encaja con lo que ya piensas.',
                'El razonamiento motivado aplica un listón más bajo a lo que te gusta y más alto a lo que no.',
                'Es uno de los sesgos mejor documentados; el «efecto rebote» está mucho más discutido.',
                'Definir de antemano qué te haría cambiar de opinión es el antídoto más útil.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Lees un estudio que contradice tu dieta favorita y enseguida buscas quién lo financió. Con uno que la apoya, no lo haces. ¿Qué está pasando?',
              opciones: ['Estás siendo riguroso con las fuentes', 'Razonamiento motivado: aplicas un listón distinto según el resultado', 'Efecto rebote'],
              ok: 1,
              explicacion: 'Revisar la financiación es buena práctica, pero si solo lo haces con lo que te contradice, el rigor está sesgado.',
            },
          ],
        },
        {
          id: 'razonar-5',
          titulo: 'Anclaje, disponibilidad y otros atajos',
          minutos: 9,
          visual: 'mente',
          bloques: [
            {
              t: 'texto',
              p: [
                'Tu cerebro toma miles de decisiones al día y no puede analizarlas todas. Para eso usa **heurísticos**: atajos mentales que dan una respuesta rápida y casi siempre aceptable. El problema es que, en ciertas situaciones, fallan de forma predecible.',
                'Conocer los tres más estudiados (anclaje, disponibilidad y representatividad) no te vuelve inmune, pero te permite reconocer los momentos en que conviene frenar y pensar despacio.',
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Anclaje', definicion: 'Tendencia a quedarte cerca del primer número que oyes al estimar algo, aunque ese número no tenga relación con lo que estimas.' },
                { termino: 'Disponibilidad', definicion: 'Juzgar lo frecuente o probable que es algo según lo fácil que te resulta recordar ejemplos.' },
                { termino: 'Representatividad', definicion: 'Juzgar la probabilidad de algo por lo mucho que se parece a un estereotipo, olvidando cuántos casos hay en realidad.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El sofá de segunda mano',
              escena: 'Vas a comprar un sofá de segunda mano. El vendedor pide 600 euros. Tú pensabas que valía unos 300, pero acabas pagando 450 y te vas con la sensación de haber negociado bien.',
              comentario: 'Los 600 euros actuaron como ancla: toda la negociación giró a su alrededor. Si el vendedor hubiera pedido 400, probablemente habrías pagado menos. Por eso en las rebajas aparece el precio tachado: no es información, es un ancla.',
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Amos Tversky y Daniel Kahneman describieron estos heurísticos en 1974. En un experimento, una ruleta trucada daba 10 o 65 antes de preguntar qué porcentaje de países de la ONU eran africanos; quienes vieron el 65 daban estimaciones claramente más altas. El anclaje y la disponibilidad se han replicado muchas veces, también con expertos como jueces o agentes inmobiliarios. En cambio, otros efectos populares de la época, como que leer palabras sobre la vejez te haga andar más despacio, no han superado bien los intentos de replicación.',
            },
            {
              t: 'profundiza',
              titulo: 'La disponibilidad y las noticias',
              p: [
                'Si te preguntan qué mata más, los accidentes de avión o las caídas en casa, la mayoría piensa en el avión. Un accidente aéreo ocupa portadas durante días; una caída doméstica, no. Lo que recuerdas con facilidad te parece frecuente, aunque no lo sea.',
                'Esto explica por qué el miedo social no siempre sigue a los datos. Tras una noticia muy mediática sobre un tipo de delito, la sensación de inseguridad sube aunque las cifras no cambien. Y lo mismo pasa en tu vida: el último error de un compañero pesa más que sus diez aciertos anteriores.',
                'La representatividad funciona parecido: si alguien es tímido, ordenado y le encantan los libros, piensas «bibliotecario» antes que «comercial», aunque hay muchísimos más comerciales que bibliotecarios. El parecido con el estereotipo eclipsa el número real de casos.',
              ],
            },
            {
              t: 'comparar',
              titulo: 'Cuándo ayudan y cuándo engañan',
              a: {
                titulo: 'Te ayudan',
                puntos: [
                  'Decisiones pequeñas y reversibles (qué comer, qué ruta coger).',
                  'Entornos que conoces bien y donde tienes experiencia.',
                  'Cuando el coste de equivocarte es bajo.',
                  'Cuando no hay tiempo y una respuesta rápida es mejor que ninguna.',
                ],
              },
              b: {
                titulo: 'Te engañan',
                puntos: [
                  'Precios, salarios y negociaciones (anclaje).',
                  'Riesgos con mucha cobertura mediática (disponibilidad).',
                  'Juicios sobre personas a partir de pocos rasgos (representatividad).',
                  'Decisiones caras, difíciles de deshacer o sobre temas nuevos para ti.',
                ],
              },
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Hay un debate de fondo sobre cómo interpretar estos atajos. La línea de Kahneman y Tversky subraya los errores; investigadores como Gerd Gigerenzer insisten en que, en entornos reales e inciertos, heurísticos sencillos a menudo aciertan tanto o más que cálculos complejos. Ambas visiones tienen apoyo: los atajos son útiles en su terreno y fallan fuera de él.',
            },
            {
              t: 'clasifica',
              enunciado: '¿Qué atajo está actuando en cada caso?',
              grupos: ['Anclaje', 'Disponibilidad', 'Representatividad'],
              items: [
                { texto: 'Tras ver un reportaje sobre okupas, crees que es muy probable que ocupen tu piso.', grupo: 1, porque: 'Un caso vívido y reciente hace que lo sientas más probable de lo que indican los datos.' },
                { texto: 'En la entrevista te preguntan tu sueldo actual y la oferta se ajusta a esa cifra.', grupo: 0, porque: 'Tu sueldo anterior funciona como ancla para la oferta, aunque el puesto nuevo valga más.' },
                { texto: 'Un candidato con traje y buena labia te parece más competente que otro más callado.', grupo: 2, porque: 'Se parece a tu imagen de «persona competente», aunque eso dice poco de cómo trabaja.' },
                { texto: 'Te piden 25 euros por una camiseta «antes 60» y te parece una ganga.', grupo: 0, porque: 'El precio tachado fija una referencia alta que hace que 25 parezca poco.' },
                { texto: 'Crees que hay más tiburones peligrosos de lo que hay porque recuerdas varias películas.', grupo: 1, porque: 'La facilidad para evocar imágenes no refleja la frecuencia real.' },
              ],
            },
            {
              t: 'pasos',
              titulo: 'Frenar el atajo cuando importa',
              items: [
                { titulo: 'Detecta la situación', texto: 'Dinero, riesgo o un juicio sobre alguien: son las tres alarmas.' },
                { titulo: 'Pon tu propia ancla', texto: 'Antes de oír una cifra, decide la tuya con datos (precios de mercado, tablas salariales).' },
                { titulo: 'Pregunta por la base', texto: '«¿Cuántos casos hay en total?» corrige la disponibilidad y la representatividad.' },
                { titulo: 'Duerme la decisión', texto: 'Si es cara o irreversible, deja pasar un día. El atajo pierde fuerza con la distancia.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Los atajos no son el enemigo; el problema es tomarlos sin darte cuenta en el camino que más importa.',
              texto: 'Deja que los heurísticos te resuelvan lo pequeño del día a día. Guarda tu atención lenta para el dinero, los riesgos y los juicios sobre las personas.',
            },
            {
              t: 'reto',
              titulo: 'Tu ancla primero',
              texto: 'Antes de tu próxima compra importante, negociación o petición de aumento, busca tres referencias objetivas y escribe tu cifra antes de oír la del otro. Después compara dónde habrías acabado sin ella.',
            },
            {
              t: 'resumen',
              puntos: [
                'Los heurísticos son atajos útiles que fallan de forma predecible en ciertos contextos.',
                'Anclaje: el primer número condiciona tu estimación.',
                'Disponibilidad: lo que recuerdas fácilmente te parece más frecuente.',
                'Representatividad: el parecido con un estereotipo te hace olvidar cuántos casos hay.',
                'Frena el atajo cuando haya dinero, riesgo o un juicio sobre personas.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Después de ver varias noticias sobre robos en tu barrio, crees que la delincuencia se ha disparado, aunque las cifras oficiales están estables. ¿Qué atajo actúa?',
              opciones: ['Anclaje', 'Disponibilidad', 'Representatividad'],
              ok: 1,
              explicacion: 'Los casos recientes y llamativos se recuerdan con facilidad y hacen que el fenómeno parezca más frecuente de lo que es.',
            },
          ],
        },
        {
          id: 'razonar-6',
          titulo: 'Manipulación argumentativa: cómo evaluar un mensaje',
          minutos: 10,
          visual: 'escudo',
          bloques: [
            {
              t: 'texto',
              p: [
                'Ya conoces las falacias y los atajos de tu mente. Quien quiere convencerte (un anuncio, un político, un vídeo viral, a veces un familiar) los usa, a propósito o sin saberlo. Esta lección junta todo en una caja de herramientas para evaluar cualquier mensaje.',
                'Las tres trampas más frecuentes no son mentiras burdas: son **fuentes poco fiables**, **cifras sin contexto** y **correlaciones presentadas como causas**. Con unas pocas preguntas se desmontan casi todas.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El vídeo que te reenvían',
              escena: 'Tu tío reenvía al grupo familiar un vídeo: «¡Los casos de una enfermedad se han duplicado este año! Los médicos no quieren que lo sepas. Compártelo antes de que lo borren».',
              comentario: 'Hay varias señales a la vez. «Duplicado» sin cifras: pasar de 2 casos a 4 también es duplicar. «Los médicos no quieren que lo sepas»: no hay fuente, y se presenta la falta de pruebas como prueba de un ocultamiento. «Antes de que lo borren»: urgencia para que compartas sin pensar. Ninguna de las tres cosas dice si el contenido es verdadero, pero todas indican que conviene comprobarlo.',
            },
            {
              t: 'profundiza',
              titulo: 'Cifras sin contexto',
              p: [
                'Un número suelto casi nunca significa nada. «Un fármaco reduce el riesgo un 50 %» suena enorme, pero si el riesgo pasa de 2 de cada 1.000 a 1 de cada 1.000, la diferencia real es de una persona por cada mil. Es el truco del **riesgo relativo frente al absoluto**.',
                'Otras preguntas útiles ante una cifra: ¿comparado con qué? ¿En cuánto tiempo? ¿Sobre cuántas personas? Un gráfico cuyo eje vertical no empieza en cero puede convertir una subida del 2 % en lo que parece un precipicio.',
                'Y una muy sencilla: ¿la cifra es grande o pequeña para el tamaño del país, la empresa o el grupo? Mil casos en una ciudad de cien mil habitantes no es lo mismo que en un país de cincuenta millones.',
              ],
            },
            {
              t: 'comparar',
              titulo: 'Correlación no es causa',
              a: {
                titulo: 'Lo que dice el titular',
                puntos: [
                  '«Los que desayunan sacan mejores notas: desayunar te hace más listo.»',
                  '«Las ciudades con más policía tienen más delitos.»',
                  '«Los países que comen más chocolate tienen más premios Nobel.»',
                ],
              },
              b: {
                titulo: 'Lo que puede estar pasando',
                puntos: [
                  'Un tercer factor: familias con más tiempo y recursos favorecen ambas cosas.',
                  'Causa al revés: donde hay más delitos se pone más policía.',
                  'Casualidad o riqueza: los países ricos consumen más chocolate e invierten más en ciencia.',
                ],
              },
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'El efecto de la verdad ilusoria está bien establecido: una afirmación repetida varias veces se percibe como más creíble, incluso cuando la persona tenía conocimientos para saber que era falsa. Por eso los bulos funcionan por repetición. La relación chocolate-Nobel se publicó en 2012 en una revista médica como observación curiosa y se usa desde entonces en clases de estadística como ejemplo de correlación sin causalidad demostrada.',
            },
            {
              t: 'pasos',
              titulo: 'Seis preguntas para desmontar un mensaje',
              items: [
                { titulo: '¿Quién lo dice?', texto: 'Busca la fuente original. ¿Tiene conocimientos sobre esto? ¿Gana algo si le crees?' },
                { titulo: '¿Qué dicen otros?', texto: 'Sal de la página y busca la misma noticia en dos medios distintos o en un verificador.' },
                { titulo: '¿Comparado con qué?', texto: 'Pide el número absoluto, el periodo y el total del que sale la cifra.' },
                { titulo: '¿Causa o coincidencia?', texto: 'Piensa en un tercer factor o en la causa al revés.' },
                { titulo: '¿Qué emoción busca?', texto: 'Miedo, indignación o urgencia suelen ser señal de que quieren que no pienses.' },
                { titulo: '¿Qué falta?', texto: 'Muchas manipulaciones no mienten: omiten el dato que lo cambiaría todo.' },
              ],
            },
            {
              t: 'verdad',
              enunciado: 'Detecta el error en cada afirmación. ¿Es un razonamiento correcto?',
              items: [
                { texto: '«Desde que se instalaron antenas 5G en mi barrio, hay más gente con dolor de cabeza. Las antenas lo causan.»', ok: false, porque: 'Coincidencia temporal no es causa. Además, cuando la gente espera un efecto tiende a notarlo más.' },
                { texto: '«Esta crema reduce las arrugas un 40 %», sin decir en cuántas personas ni comparado con qué.', ok: false, porque: 'Cifra sin contexto. Sin grupo de comparación ni tamaño de muestra no puedes evaluar nada.' },
                { texto: '«Varios estudios independientes con miles de participantes encuentran el mismo resultado; lo tomo como bastante probable.»', ok: true, porque: 'La replicación independiente y las muestras grandes son justo lo que da solidez a un hallazgo.' },
                { texto: '«Lo he visto en cinco cuentas distintas, así que será verdad.»', ok: false, porque: 'Si todas copian la misma fuente, son una sola. La repetición aumenta la sensación de verdad, no la verdad.' },
              ],
            },
            {
              t: 'elige',
              enunciado: 'Una amiga comparte un titular alarmante sobre un alimento cotidiano. ¿Qué haces?',
              opciones: [
                { texto: 'Le respondes en el grupo que eso es un bulo, sin más.', valor: 'mala', porque: 'Puede que tengas razón, pero sin razones ni fuente la pones a la defensiva y no ayudas a nadie a comprobarlo.' },
                { texto: 'Buscas la fuente original y, si no se sostiene, se lo dices en privado con el enlace.', valor: 'buena', porque: 'Compruebas antes de opinar y corriges sin humillar, lo que hace más probable que te escuche.' },
                { texto: 'Lo ignoras: no merece la pena discutir.', valor: 'aceptable', porque: 'Es comprensible y a veces lo más sensato, pero si el bulo puede afectar a la salud de alguien, quizá merezca un mensaje.' },
              ],
            },
            {
              t: 'reto',
              titulo: 'Un mensaje, seis preguntas',
              texto: 'Coge la próxima noticia o publicación que te provoque indignación o miedo. Antes de compartirla o comentarla, pásale las seis preguntas. Anota qué has descubierto y si cambió tu primera impresión.',
            },
            {
              t: 'resumen',
              puntos: [
                'Las manipulaciones más eficaces no mienten: dan cifras sin contexto, omiten datos o confunden correlación con causa.',
                'Ante una cifra pregunta: ¿comparado con qué, en cuánto tiempo y sobre cuántos?',
                'Una correlación puede deberse a un tercer factor, a la causa al revés o al azar.',
                'La repetición hace que algo parezca verdad; la urgencia y la indignación buscan que no lo pienses.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Un anuncio dice: «Nuestro suplemento reduce el riesgo de resfriado un 50 %». ¿Qué pregunta es la más útil para evaluarlo?',
              opciones: ['¿Qué famoso lo recomienda?', '¿De cuánto a cuánto baja el riesgo y comparado con qué grupo?', '¿Cuánta gente lo ha comprado?'],
              ok: 1,
              explicacion: 'Un 50 % relativo puede ser una diferencia mínima en términos absolutos. Sin el riesgo de partida y un grupo de comparación, la cifra no dice casi nada.',
            },
          ],
        },
      ],
    },
  ],
};
