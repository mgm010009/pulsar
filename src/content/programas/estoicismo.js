export default {
  id: 'estoicismo',
  area: 'emocional',
  titulo: 'Aplicar el estoicismo en situaciones cotidianas',
  descripcion: 'Herramientas estoicas llevadas a lo concreto: separar lo que depende de ti, distinguir hechos de juicios y responder con firmeza serena a críticas, provocaciones y reveses. Con lo que es filosofía y lo que dice la ciencia, bien separado.',
  nivel: 2,
  modulos: [
    {
      titulo: 'Lo que depende de ti',
      lecciones: [
        {
          id: 'estoicismo-1',
          titulo: 'La dicotomía del control, aplicada',
          minutos: 8,
          visual: 'balanza',
          bloques: [
            {
              t: 'texto',
              p: [
                'Lunes, 8:10. El tren llega con veinte minutos de retraso, tu jefe ha escrito «tenemos que hablar» sin más detalles y está lloviendo. En diez minutos has acumulado tres preocupaciones, y en ninguna de las tres puedes hacer gran cosa ahora mismo.',
                'Epicteto, un filósofo que había sido esclavo en Roma, abre su Manual con una distinción que parece obvia y casi nadie aplica: algunas cosas dependen de nosotros y otras no. Dependen de ti tus juicios, tus decisiones, tus deseos y lo que haces. No dependen de ti, al menos del todo, el cuerpo, la reputación, el dinero, los cargos ni lo que hagan los demás.',
                'La propuesta no es resignarse. Es colocar la energía donde produce algo y dejar de gastarla donde solo produce desgaste.',
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Dicotomía del control', definicion: 'Distinción estoica entre lo que depende de ti (juicios, decisiones, actos) y lo que no (resultados, opiniones ajenas, circunstancias). Sirve para decidir dónde poner el esfuerzo.' },
                { termino: 'Objetivo interno', definicion: 'Meta formulada en términos de lo que tú haces (prepararte bien, hablar con claridad) y no del resultado que no controlas (que te elijan, que te den la razón).' },
                { termino: 'Zona de influencia', definicion: 'Lo que no controlas pero en lo que puedes influir con tus actos: la relación con un compañero, tu salud, una negociación. Tu parte es el acto, no el desenlace.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'El arquero: cómo se reparte una situación',
              p: [
                'Cicerón recoge una imagen que usaban los estoicos: un arquero puede elegir el arco, tensarlo bien, apuntar con cuidado y soltar en el momento justo. Una vez sale la flecha, una ráfaga de viento puede desviarla. Acertar es deseable, pero lo que hace bueno al arquero es todo lo que hizo antes de soltar.',
                'Casi nada en la vida es puro control o pura impotencia. La mayoría de situaciones mezclan las dos cosas: no controlas si te ascienden, pero sí cómo trabajas y si pides la conversación. La utilidad del principio está en partir cada situación en sus piezas y quedarte con la tuya.',
                'Cuando el esfuerzo se pone en lo que no depende de ti, aparecen formas conocidas de malestar: la preocupación que da vueltas sin producir nada, el rencor contra quien no actúa como querías, la ansiedad por un resultado que ya está fuera de tus manos.',
              ],
            },
            {
              t: 'comparar',
              titulo: 'Dónde suele ir la atención y dónde rinde',
              a: { titulo: 'No depende de ti', puntos: ['Que te contesten pronto', 'Lo que opinen de tu trabajo', 'El tráfico, el tiempo, los retrasos', 'El humor con el que llega otra persona', 'El resultado final de una entrevista'] },
              b: { titulo: 'Depende de ti', puntos: ['Cómo escribes el mensaje', 'La calidad de lo que entregas', 'Salir antes o tener un plan B', 'Cómo respondes a ese humor', 'Cómo te preparas y cómo te explicas'] },
            },
            {
              t: 'ejemplo',
              titulo: 'Cambiar el objetivo sin rebajarlo',
              escena: 'Lucía tiene una entrevista para un puesto que le interesa mucho. La víspera no duerme pensando en si la elegirán. Se lo cuenta a su hermano.',
              dialogo: [
                { quien: 'Lucía', dice: 'Si no me cogen, me hundo. Llevo meses esperando algo así.' },
                { quien: 'Pablo', dice: '¿Y qué puedes hacer tú esta noche para que salga bien?' },
                { quien: 'Lucía', dice: 'Repasar los tres proyectos que quiero contar, preparar dos preguntas buenas y dormir.' },
                { quien: 'Pablo', dice: 'Pues ese es tu objetivo de mañana. Lo de que te elijan lo decide otra gente.' },
              ],
              comentario: 'Lucía no deja de querer el puesto: sigue siendo algo preferible. Lo que cambia es el criterio con el que se juzgará al salir. Si prepara, explica y pregunta bien, habrá cumplido su parte aunque elijan a otra persona, y la ansiedad tiene ahora un sitio donde convertirse en trabajo útil.',
            },
            {
              t: 'clasifica',
              enunciado: 'Clasifica cada elemento según dependa o no de ti.',
              grupos: ['Depende de ti', 'No depende de ti'],
              items: [
                { texto: 'Que tu amigo conteste hoy al mensaje', grupo: 1, porque: 'Puedes escribirle bien, pero su respuesta es suya.' },
                { texto: 'El tono con el que le escribes', grupo: 0, porque: 'Es un acto tuyo, y además influye en la respuesta.' },
                { texto: 'Lo que tu cuñado piense de tu trabajo', grupo: 1, porque: 'Su opinión se forma en su cabeza, no en la tuya.' },
                { texto: 'Volver a darle vueltas en la cena', grupo: 0, porque: 'No siempre es fácil, pero dirigir la atención es una habilidad entrenable, no algo que te pase sin más.' },
                { texto: 'Que llueva el día de la excursión', grupo: 1, porque: 'Es una circunstancia: puedes prepararte, no evitarla.' },
                { texto: 'Llevar chubasquero o cambiar de plan', grupo: 0, porque: 'Es tu respuesta a la circunstancia.' },
              ],
            },
            {
              t: 'pasos',
              titulo: 'Las tres preguntas ante cualquier contratiempo',
              items: [
                { titulo: '¿Qué está pasando exactamente?', texto: 'Descríbelo en una frase, sin adjetivos: «El tren llega veinte minutos tarde».' },
                { titulo: '¿Qué parte es mía?', texto: 'Tu juicio sobre lo ocurrido, lo que haces ahora y cómo respondes a los demás.' },
                { titulo: '¿Cuál es el mejor uso de esa parte?', texto: 'Avisar del retraso, aprovechar el trayecto, preparar la conversación con tu jefe.' },
                { titulo: 'Suelta el resto', texto: 'No significa que te dé igual: significa tratarlo como un dato del terreno, no como una ofensa personal.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'filosofia',
              texto: 'La dicotomía del control es un principio filosófico, no un resultado de laboratorio. Nadie ha demostrado que dividir el mundo así haga más feliz. Su valor es práctico: ordena la atención y evita esfuerzos inútiles. Conviene no confundirla con el concepto psicológico de «locus de control», que mide otra cosa.',
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'En psicología del estrés hay una idea cercana: afrontar el problema (planificar, actuar) suele funcionar mejor cuando la situación es controlable, y regular la emoción cuando no lo es. Algunos estudios apoyan este «ajuste» entre estrategia y controlabilidad, pero los resultados no son uniformes y dependen mucho del tipo de situación.',
            },
            {
              t: 'elige',
              enunciado: 'Tu amigo Iván llega tarde a la cena por tercera vez este mes. Estás esperando en la puerta del restaurante. ¿Qué haces?',
              opciones: [
                { texto: 'Pasar la espera repasando todas las veces que lo ha hecho y recibirle con un «como siempre».', valor: 'mala', porque: 'Alimentas el enfado con algo que ya no puedes cambiar y empiezas la cena con un reproche que él vivirá como ataque.' },
                { texto: 'Entrar, pedir algo y, ya en la cena, decirle con calma que te molesta esperar y proponer quedar más tarde o avisar antes.', valor: 'buena', porque: 'Usas tu parte: tu espera, tu mensaje y una propuesta concreta. Cómo reaccione Iván ya es cosa suya.' },
                { texto: 'No decir nada para no estropear la noche.', valor: 'aceptable', porque: 'Evita un mal rato hoy, pero renuncias a lo único que sí depende de ti: decir lo que necesitas. Si se repite, el malestar crecerá.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Tu libertad no está en que el mundo te obedezca, sino en que tu respuesta siga siendo tuya.',
              texto: 'Cuando algo se tuerza hoy, busca la pieza que te pertenece y trabaja solo con esa.',
            },
            {
              t: 'reto',
              titulo: 'Tu inventario de preocupaciones',
              texto: 'Esta noche escribe las tres cosas que más te han rondado hoy. Al lado de cada una, apunta qué parte depende de ti y un acto concreto para mañana. Si una no tiene ninguna parte tuya, escríbelo también: «Esto no es mío».',
            },
            {
              t: 'resumen',
              puntos: [
                'Dependen de ti tus juicios, tus decisiones y tus actos; los resultados y los demás, no del todo.',
                'Casi todo es mixto: divide la situación y quédate con tu pieza.',
                'Formula objetivos internos: lo que haces, no lo que te conceden.',
                'Es filosofía práctica, no un hallazgo científico, aunque encaja con lo que se sabe sobre el estrés.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Según la dicotomía del control, ¿cuál es el mejor objetivo para una entrevista de trabajo?',
              opciones: ['Que te elijan sí o sí', 'Prepararte bien, explicarte con claridad y hacer buenas preguntas', 'No darle importancia para no sufrir'],
              ok: 1,
              explicacion: 'Que te elijan es deseable pero no depende solo de ti. Restarle importancia tampoco es estoico: se trata de volcar el esfuerzo en tu parte y juzgarte por ella.',
            },
          ],
        },
        {
          id: 'estoicismo-2',
          titulo: 'No son las cosas, sino lo que piensas de ellas',
          minutos: 8,
          visual: 'mente',
          bloques: [
            {
              t: 'texto',
              p: [
                'Epicteto sostenía que a las personas no las perturban las cosas, sino las opiniones que se forman sobre ellas. La muerte, decía, no es terrible; lo terrible es el juicio de que es terrible.',
                'Dicho así suena exagerado, y aplicado a una tragedia lo sería. Pero en el día a día la idea es muy útil: entre lo que ocurre y lo que sientes hay casi siempre un paso intermedio, una interpretación rápida que no ves porque se presenta disfrazada de hecho.',
                'Esta lección va de aprender a ver ese paso y a separarlo del hecho.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El «visto» sin respuesta',
              escena: 'Dani le ha mandado a su amiga Claudia un audio largo contándole un problema. Han pasado cuatro horas: el mensaje aparece como escuchado y no hay respuesta. Dani se lo comenta a su compañero de piso.',
              dialogo: [
                { quien: 'Dani', dice: 'Le ha dado igual. Lo ha escuchado y ni una palabra.' },
                { quien: 'Rubén', dice: '¿Qué sabes seguro?' },
                { quien: 'Dani', dice: 'Que lo ha escuchado y no ha contestado.' },
                { quien: 'Rubén', dice: 'Vale. Lo de que le ha dado igual lo has puesto tú.' },
              ],
              comentario: 'El hecho es pequeño: audio escuchado, sin respuesta en cuatro horas. Encima Dani ha colocado una interpretación («le doy igual») que es la que duele. Puede ser cierta, pero también puede estar trabajando, querer contestar con calma o no saber qué decir. La emoción no sale del hecho: sale de la versión elegida.',
            },
            {
              t: 'linea',
              titulo: 'Lo que pasa en unos segundos',
              items: [
                { marca: '0 s', titulo: 'El hecho', texto: 'Algo ocurre: un mensaje, un gesto, un comentario.' },
                { marca: '0,5 s', titulo: 'La sacudida', texto: 'Un pequeño sobresalto involuntario: el pulso sube, notas un pinchazo.' },
                { marca: '1-2 s', titulo: 'El juicio', texto: 'Tu mente decide qué significa: «me ignora», «me falta al respeto».' },
                { marca: 'Minutos', titulo: 'La emoción plena', texto: 'Si das el juicio por bueno, llega el enfado o la tristeza en serio.' },
                { marca: 'Después', titulo: 'La acción', texto: 'Escribes ese mensaje seco o te pasas la tarde rumiando.' },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'La sacudida no es culpa tuya; el sí, en parte, sí',
              p: [
                'Los estoicos no pretendían que nada te afectara. Séneca distingue en su tratado sobre la ira entre los «primeros movimientos», reacciones involuntarias como palidecer o sobresaltarse, y la pasión propiamente dicha, que empieza cuando la mente da su aprobación a la idea de que te han ofendido.',
                'Epicteto llamaba «impresiones» a esas primeras apariencias y proponía hablarles: «Eres una impresión, no necesariamente lo que pareces». Es decir, examinarla antes de darle el sí. A ese sí lo llamaban asentimiento.',
                'Marco Aurelio lo resume a su manera en las Meditaciones: quita el juicio de «me han hecho daño» y desaparece buena parte del daño. No niega el hecho; niega que el hecho venga con su significado incorporado.',
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Impresión', definicion: 'Para los estoicos, la apariencia inicial de una situación tal como se presenta a la mente, antes de examinarla.' },
                { termino: 'Asentimiento', definicion: 'El acto de dar por buena una impresión. Según los estoicos, es ahí donde empieza la pasión y donde está tu margen de libertad.' },
                { termino: 'Reevaluación cognitiva', definicion: 'Estrategia psicológica que consiste en cambiar la interpretación de una situación para modificar la emoción que produce.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'La reevaluación cognitiva es una de las estrategias de regulación emocional con mejor respaldo. Los estudios comparan su efecto con suprimir la expresión de la emoción (poner cara de nada): reevaluar suele reducir la emoción y su coste, y suprimir tiende a funcionar peor. La terapia cognitiva y la terapia racional emotiva de Albert Ellis, que citaba expresamente a Epicteto, se basan en esta idea y tienen amplia evidencia.',
            },
            {
              t: 'pasos',
              titulo: 'La prueba de la cámara',
              items: [
                { titulo: '¿Qué grabaría una cámara?', texto: 'Solo lo observable: palabras exactas, actos, horas. «Ha escuchado el audio y no ha contestado en cuatro horas».' },
                { titulo: '¿Qué estoy añadiendo?', texto: 'Localiza la palabra que lleva la carga: «le doy igual», «siempre», «a propósito».' },
                { titulo: 'Busca dos explicaciones más', texto: 'No para engañarte, sino para comprobar que la tuya no es la única posible.' },
                { titulo: 'Elige la que te deja actuar mejor', texto: 'Entre las verosímiles, la que te permite responder con dignidad. Si dudas, pregunta.' },
              ],
            },
            {
              t: 'verdad',
              enunciado: '¿Verdadero o falso?',
              items: [
                { texto: 'Separar hecho e interpretación consiste en pensar en positivo.', ok: false, porque: 'Se trata de pensar con exactitud. A veces la interpretación negativa es la correcta, y entonces toca actuar en consecuencia.' },
                { texto: 'Un estoico no debería notar ni un pinchazo ante un insulto.', ok: false, porque: 'Séneca admite las reacciones involuntarias. Lo que se entrena es no dar el siguiente paso sin examinarlo.' },
                { texto: 'La misma situación puede provocar emociones muy distintas según cómo se interprete.', ok: true, porque: 'Es la base de la reevaluación cognitiva y está bien documentada.' },
                { texto: 'Todo sufrimiento es solo interpretación.', ok: false, porque: 'Un dolor físico, una pérdida o una injusticia real duelen. La idea sirve para no añadir capas de sufrimiento, no para negar el que hay.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'filosofia',
              texto: 'La afirmación de Epicteto de que solo los juicios perturban es una tesis filosófica fuerte, más radical que lo que respalda la psicología. La ciencia apoya una versión moderada: la interpretación influye mucho en la emoción, pero no lo explica todo.',
            },
            {
              t: 'reflexion',
              frase: 'El mundo te da los hechos; el significado lo pones tú. Ponlo con cuidado.',
              texto: 'Antes de responder a algo que te ha molestado, pregúntate qué parte has visto y qué parte has escrito tú.',
            },
            {
              t: 'reto',
              titulo: 'Tres frases de cámara',
              texto: 'Durante los próximos tres días, cuando algo te moleste, escribe en el móvil dos líneas: «Hecho: …» y «Mi añadido: …». Al final, revisa cuántos añadidos se confirmaron y cuántos no.',
            },
            {
              t: 'resumen',
              puntos: [
                'Entre lo que ocurre y lo que sientes hay un juicio rápido que parece un hecho.',
                'La sacudida inicial es involuntaria; dar el juicio por bueno tiene un margen de elección.',
                'La prueba de la cámara separa lo observable de lo añadido.',
                'La reevaluación cognitiva tiene buen respaldo; la tesis estoica completa es filosofía.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Tu jefa lee tu informe y no comenta nada. ¿Qué sería un hecho y no una interpretación?',
              opciones: ['No le ha gustado', 'Lo ha leído y no ha hecho comentarios', 'Piensa que trabajas mal'],
              ok: 1,
              explicacion: 'Solo lo segundo lo grabaría una cámara. Las otras dos son explicaciones posibles que conviene comprobar antes de reaccionar.',
            },
          ],
        },
        {
          id: 'estoicismo-3',
          titulo: 'Críticas e injusticias: qué hacer con cada una',
          minutos: 9,
          visual: 'espejo',
          bloques: [
            {
              t: 'texto',
              p: [
                'Una crítica activa a la vez dos cosas: la información que trae y la amenaza a tu imagen. Casi siempre reaccionamos a la amenaza antes de procesar la información, y por eso nos defendemos de críticas que eran útiles o encajamos en silencio ataques que no lo eran.',
                'Los estoicos daban una pauta sencilla: lo que digan de ti no depende de ti; lo que hagas con ello, sí. Y lo que conviene hacer cambia según el tipo de crítica.',
                'Las injusticias funcionan igual. Que alguien te atribuya un error ajeno o te juzgue sin conocer los datos no depende de ti; aclararlo una vez, con hechos y sin rencor, sí. Lo que no conviene es pasarte días repitiendo la defensa en tu cabeza: eso ya no corrige nada.',
              ],
            },
            {
              t: 'escala',
              titulo: 'No todas las críticas son iguales',
              izq: 'Útil',
              der: 'Malintencionada',
              items: [
                { titulo: 'Justa y bien dicha', texto: 'Cierta, concreta y con intención de ayudar.', pos: 5 },
                { titulo: 'Justa pero mal dicha', texto: 'Tiene razón, aunque el tono duela.', pos: 30 },
                { titulo: 'Equivocada', texto: 'Se basa en datos falsos o incompletos, sin mala fe.', pos: 60 },
                { titulo: 'Malintencionada', texto: 'Busca humillar, dejarte mal o desestabilizarte.', pos: 95 },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'La crítica justa, aunque duela',
              p: [
                'Marco Aurelio escribe que, si alguien puede demostrarle que se equivoca, cambiará con gusto, porque busca la verdad y la verdad nunca ha dañado a nadie; lo que daña es persistir en el error. Desde esta postura, una crítica cierta es un regalo incómodo.',
                'Lo difícil es que una crítica justa puede llegar con mal tono. El truco es separar el contenido de la forma: «¿Qué parte de esto es verdad?». Si hay una parte cierta, quédatela aunque el envoltorio sea feo. El tono, si es un problema, se puede tratar aparte.',
                'Epicteto proponía una respuesta casi humorística cuando te cuentan que alguien habla mal de ti: no te defiendas, di que esa persona no conocía tus otros defectos, o habría hablado también de ellos. No es falsa modestia: es no necesitar que la imagen salga intacta.',
              ],
            },
            {
              t: 'comparar',
              titulo: 'Equivocada o malintencionada: respuestas distintas',
              a: { titulo: 'Crítica equivocada', puntos: ['Pregunta en qué se basa', 'Aporta el dato que falta, una vez', 'Hazlo con calma y sin ironía', 'Acepta que quizá no cambie de opinión'] },
              b: { titulo: 'Crítica malintencionada', puntos: ['No alimentes la escena', 'Corrige solo si hay algo grave en juego', 'Respuesta breve y neutra, o ninguna', 'Si se repite, apunta hechos y fechas', 'Pon un límite o escala por los cauces'] },
            },
            {
              t: 'ejemplo',
              titulo: 'Una frase en la reunión',
              escena: 'En la reunión semanal, Sergio comenta delante de todos el informe de Nerea: «Esto se nota hecho deprisa y corriendo, como siempre». Hay un error real en una tabla. Lo de «como siempre» no es cierto.',
              dialogo: [
                { quien: 'Nerea', dice: 'Tienes razón en lo de la tabla 3, hay un dato mal. Lo corrijo hoy.' },
                { quien: 'Sergio', dice: 'Ya, como la otra vez.' },
                { quien: 'Nerea', dice: 'Si hay otros fallos concretos, pásamelos y los miro. Sigamos con el siguiente punto.' },
              ],
              comentario: 'Nerea reconoce la parte justa sin dramatizar, lo que desactiva el ataque: ya no hay nada que defender. Ignora el «como siempre» en público y redirige a lo concreto. Si el patrón se repite, podrá hablarlo con Sergio en privado. Su conducta queda a la altura que ella elige, no a la que marcó él.',
            },
            {
              t: 'pasos',
              titulo: 'Protocolo para cualquier crítica',
              items: [
                { titulo: 'Escucha hasta el final', texto: 'Sin preparar la defensa mientras el otro habla. Lo que interrumpes no lo entiendes.' },
                { titulo: 'Pide lo concreto', texto: '«¿Puedes darme un ejemplo?». Las críticas vagas no se pueden usar ni rebatir.' },
                { titulo: 'Busca la parte cierta', texto: 'Aunque sea un 10 %. Reconócela en voz alta si existe.' },
                { titulo: 'Clasifícala', texto: 'Justa, equivocada o malintencionada. No hace falta decidirlo en el momento: puedes decir «déjame pensarlo».' },
                { titulo: 'Decide qué haces', texto: 'Cambiar algo, aportar un dato o no responder. Cualquiera vale si es elegido y no un reflejo.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Un metaanálisis clásico de Kluger y DeNisi (1996) encontró que la retroalimentación mejora el rendimiento en promedio, pero en torno a un tercio de los casos lo empeora, sobre todo cuando desvía la atención de la tarea hacia la propia imagen. Centrarse en lo concreto y no en lo que la crítica dice de ti es justo lo que la hace útil.',
            },
            {
              t: 'evidencia',
              tipo: 'filosofia',
              texto: 'La idea de que una injusticia ajena no te daña a ti, sino a quien la comete, es una tesis estoica (Epicteto y Marco Aurelio la sostienen). Es una forma de mirar, no un hecho demostrable, y no impide reclamar cuando una injusticia tiene consecuencias reales.',
            },
            {
              t: 'elige',
              enunciado: 'Un familiar comenta en una comida: «Tú siempre has sido muy poco constante». Sabes que en parte es verdad, pero lo ha dicho delante de todos. ¿Qué respondes?',
              opciones: [
                { texto: '«Mira quién habla, con todo lo que has dejado tú a medias».', valor: 'mala', porque: 'Devuelves el golpe y conviertes la comida en un duelo. Además, pierdes la oportunidad de quedarte con la parte útil.' },
                { texto: '«Algo de razón tienes, me cuesta mantener las cosas. Ahora estoy con un plan para eso». Y cambias de tema.', valor: 'buena', porque: 'Reconoces lo cierto sin humillarte, cortas la escena y no das material para seguir.' },
                { texto: 'Sonreír y no decir nada.', valor: 'aceptable', porque: 'Evita el choque y a veces es suficiente. Si el comentario se repite o te afecta, convendrá hablarlo en privado.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Quien no necesita salir intacto de cada crítica puede permitirse escucharlas todas.',
              texto: 'La próxima vez que te critiquen, busca primero la parte cierta y deja la defensa para después, si hace falta.',
            },
            {
              t: 'reto',
              titulo: 'Pide una crítica a propósito',
              texto: 'Esta semana pide a alguien de confianza una crítica concreta sobre algo que haces: «¿Qué mejorarías de cómo presento?». Escucha sin justificarte, da las gracias y apunta qué parte vas a usar.',
            },
            {
              t: 'resumen',
              puntos: [
                'Una crítica trae información y una amenaza a tu imagen: atiende primero a la información.',
                'Crítica justa: quédate con el contenido aunque la forma sea mala.',
                'Crítica equivocada: aporta el dato una vez y con calma.',
                'Crítica malintencionada: no alimentes la escena; si se repite, límites y hechos.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Qué es lo primero que conviene hacer ante una crítica que te molesta?',
              opciones: ['Defenderte antes de que los demás se lo crean', 'Buscar qué parte puede ser cierta y pedir ejemplos concretos', 'Devolver otra crítica para equilibrar'],
              ok: 1,
              explicacion: 'Buscar la parte cierta y concretar te da la información necesaria para decidir si es justa, equivocada o malintencionada. Defenderte por reflejo te deja sin esa información.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Firmeza serena',
      lecciones: [
        {
          id: 'estoicismo-4',
          titulo: 'Provocaciones e insultos: no morder el anzuelo',
          minutos: 8,
          visual: 'escudo',
          bloques: [
            {
              t: 'texto',
              p: [
                'Una provocación es un anzuelo: alguien lanza una frase esperando una reacción concreta. Si la reacción llega, quien provoca consigue lo que buscaba, ya sea dejarte mal delante de otros, sentirse por encima o simplemente divertirse.',
                'Epicteto lo plantea de forma tajante: quien te insulta o te golpea no es quien te ofende, sino tu juicio de que eso es una ofensa. Cuando alguien te irrita, dice, es tu propia opinión la que te ha irritado. Por eso aconsejaba no dejarse arrastrar por la impresión y ganar tiempo antes de responder.',
              ],
            },
            {
              t: 'ciclo',
              titulo: 'Cómo se alimenta una escalada',
              items: [
                { titulo: 'Provocación', texto: 'Una frase pensada para picar: «Qué sensible estás hoy».' },
                { titulo: 'Reacción', texto: 'Respondes con el mismo tono o subes un grado.' },
                { titulo: 'Justificación', texto: 'Tu reacción le da la razón: «¿Ves? Te pones así por nada».' },
                { titulo: 'Nueva provocación', texto: 'Con público y con argumento, ahora más fuerte.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'La comida familiar',
              escena: 'En una comida, Álex comenta que ha empezado a correr. Su primo Javi, que suele buscar las cosquillas, sonríe y lanza la primera.',
              dialogo: [
                { quien: 'Javi', dice: 'Otro deporte más para la colección. ¿Cuánto te va a durar este, dos semanas?' },
                { quien: 'Álex', dice: 'Ojalá más. Ya te contaré.' },
                { quien: 'Javi', dice: 'Venga, no te pongas así.' },
                { quien: 'Álex', dice: 'Estoy bien. Oye, tía, ¿al final cómo fue lo del viaje?' },
              ],
              comentario: 'Álex no defiende su constancia ni contraataca. Responde breve, sin ironía, y gira la conversación. Cuando Javi intenta fabricar una reacción («no te pongas así»), Álex no entra a discutir cómo está. Sin reacción, la provocación se queda sin combustible.',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué no responder también es una respuesta',
              p: [
                'Séneca cuenta que a Catón le golpeó alguien en unos baños públicos sin reconocerle. Cuando el agresor fue a disculparse, Catón le dijo que no recordaba haber recibido ningún golpe. Séneca comenta que fue más noble no darse por enterado que perdonar.',
                'Marco Aurelio va en la misma línea: la mejor forma de defenderse de alguien es no volverse como él. Quien insulta marca un nivel de conducta; tú decides si bajas a ese nivel o te quedas en el tuyo. No rebajarse no es superioridad: es coherencia con quien quieres ser.',
                'Esto no significa tragarse todo. Hay provocaciones que conviene contestar: cuando hay terceros que se pueden llevar una idea falsa, cuando se repiten o cuando cruzan un límite. Pero se responde por decisión, no por anzuelo.',
              ],
            },
            {
              t: 'pasos',
              titulo: 'Cinco respuestas posibles, de menos a más',
              items: [
                { titulo: 'No darse por aludido', texto: 'Seguir con lo que hacías. Útil ante pullas pequeñas y aisladas.' },
                { titulo: 'Respuesta neutra y breve', texto: '«Puede ser». «Lo tendré en cuenta». Sin ironía: la ironía es otra forma de picar.' },
                { titulo: 'Redirigir', texto: 'Cambiar de tema o volver al asunto: «Volviendo a lo de las fechas…».' },
                { titulo: 'Nombrar lo que pasa', texto: '«Me parece que buscas que me enfade. No me apetece». Con calma, sin acusar.' },
                { titulo: 'Límite o retirada', texto: 'Si persiste, se dice una vez qué no vas a aceptar y, si hace falta, te vas.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'El llamado sesgo de atribución hostil, estudiado desde los años ochenta, consiste en leer intención hostil en actos ambiguos; se asocia con más agresividad y peores relaciones. Además, la investigación sobre desahogo (por ejemplo, Bushman, 2002) muestra que descargar la rabia rumiando sobre quien la provocó tiende a aumentarla, no a reducirla.',
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Anzuelo', definicion: 'Frase lanzada para provocar una reacción concreta. Pierde su efecto cuando la reacción esperada no llega.' },
                { termino: 'Sesgo de atribución hostil', definicion: 'Tendencia a interpretar como malintencionados actos o comentarios ambiguos. Aumenta los conflictos y la agresividad.' },
                { termino: 'Escalada simétrica', definicion: 'Dinámica en la que cada parte responde con un grado más que la anterior, hasta que la discusión olvida su origen.' },
              ],
            },
            {
              t: 'texto',
              titulo: 'Antes de responder, una pregunta',
              p: [
                'No toda frase molesta es una provocación. Antes de tratar algo como un ataque, pregúntate si podría ser torpeza, prisa o una broma mal medida. Si la duda es razonable, la respuesta más útil suele ser una pregunta: «¿Lo dices en serio?» o «¿Qué quieres decir?».',
                'Si de verdad era un anzuelo, la pregunta obliga a quien provoca a repetirlo en frío, y muchas veces se echa atrás. Si no lo era, te has ahorrado un conflicto que solo existía en tu interpretación.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'filosofia',
              texto: 'Que un insulto solo hace daño si lo juzgas dañino es una tesis estoica. Puede ser liberadora, pero no hay que usarla para culparte de que algo te duela: el objetivo es recuperar margen, no fingir que no sientes nada.',
            },
            {
              t: 'elige',
              enunciado: 'En un grupo de mensajes de amigos, alguien comenta tu foto: «Madre mía, ¿te has vestido a oscuras?». Varias personas ponen emojis de risa. ¿Qué haces?',
              opciones: [
                { texto: 'Contestar con un comentario hiriente sobre su aspecto.', valor: 'mala', porque: 'Bajas al nivel que él marcó y conviertes una broma pesada en una pelea pública.' },
                { texto: 'Responder con humor sin crueldad, como «Era la idea, gracias por fijarte», o no contestar.', valor: 'buena', porque: 'Ambas opciones dejan el anzuelo sin pez. El humor funciona si no esconde un ataque.' },
                { texto: 'Escribirle en privado que te ha molestado si es algo que se repite.', valor: 'aceptable', porque: 'Es razonable si hay un patrón. Por una sola broma puede ser darle más peso del que tiene.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'La verdadera fortaleza no es no sentir rabia, sino no dejar que decida por ti.',
              texto: 'La próxima vez que alguien busque tu reacción, nota la rabia, déjala estar y elige tú la respuesta.',
            },
            {
              t: 'reto',
              titulo: 'Detecta un anzuelo',
              texto: 'Esta semana identifica al menos una provocación, aunque sea pequeña. Responde con una de las dos primeras opciones de los cinco pasos y apunta luego qué hizo la otra persona después.',
            },
            {
              t: 'resumen',
              puntos: [
                'Una provocación busca una reacción; si no la recibe, pierde fuerza.',
                'Responder al mismo nivel alimenta la escalada y le da argumentos al otro.',
                'No rebajarte no es superioridad: es mantener tu propio nivel de conducta.',
                'Se puede contestar, pero por decisión: neutro, breve, redirigiendo o poniendo un límite.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Alguien te dice «no te pongas así» cuando estás hablando con normalidad. ¿Qué te conviene hacer?',
              opciones: ['Explicar con detalle que no te estás poniendo de ninguna manera', 'Responder breve, por ejemplo «estoy bien», y seguir con el tema', 'Devolverle «el que se pone así eres tú»'],
              ok: 1,
              explicacion: 'Discutir cómo estás es entrar en el terreno que propone la provocación. Una respuesta breve y seguir adelante la deja sin efecto.',
            },
          ],
        },
        {
          id: 'estoicismo-5',
          titulo: 'Firmeza sin agresividad: poner límites con calma',
          minutos: 9,
          visual: 'voz',
          bloques: [
            {
              t: 'texto',
              p: [
                'Hay un malentendido frecuente sobre el estoicismo: que consiste en aguantarlo todo sin decir nada. No es así. Para los estoicos la justicia era una de las cuatro virtudes principales, junto con la sabiduría, la valentía y la templanza. Defender lo justo, también para ti, forma parte del ideal.',
                'Lo que el estoicismo rechaza es la ira como forma de hacerlo. Séneca dedicó un tratado entero a defender que la ira no hace más eficaz a nadie: nubla el juicio y lleva a actuar de más. Se puede ser firme sin rabia, y es entonces cuando la firmeza funciona mejor.',
              ],
            },
            {
              t: 'escala',
              titulo: 'Cuatro formas de responder a un abuso',
              izq: 'Ceder',
              der: 'Atacar',
              items: [
                { titulo: 'Pasiva', texto: 'Dices que sí y te lo comes. El malestar se acumula.', pos: 5 },
                { titulo: 'Pasivo-agresiva', texto: 'Dices que sí y luego castigas: retrasos, silencios, indirectas.', pos: 35 },
                { titulo: 'Asertiva', texto: 'Dices lo que necesitas, con claridad y respeto.', pos: 55 },
                { titulo: 'Agresiva', texto: 'Impones o humillas. Ganas la escena y pierdes la relación.', pos: 95 },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Un límite habla de ti, no del otro',
              p: [
                'Un límite bien puesto no es una orden a otra persona, porque lo que haga el otro no depende de ti. Es la descripción de lo que tú vas a hacer. «No me grites» es una petición; «Si me gritas, dejo la conversación y la retomamos mañana» es un límite.',
                'Aquí se une con la dicotomía del control: las consecuencias que anuncies deben depender solo de ti. Si dices «haré que te despidan», prometes algo que no controlas y suena a amenaza. Si dices «lo hablaré con recursos humanos», describes un acto tuyo.',
                'Marco Aurelio escribe que la amabilidad es invencible si es auténtica y no una sonrisa fingida. La calma no resta fuerza a un límite: le quita el pretexto al otro para centrarse en tus formas en lugar de en el fondo.',
              ],
            },
            {
              t: 'pasos',
              titulo: 'Guion para poner un límite',
              items: [
                { titulo: 'Describe el hecho', texto: 'Concreto y sin adjetivos: «Esta es la tercera semana que me pasas tareas el viernes a las seis».' },
                { titulo: 'Di el efecto', texto: '«Eso me obliga a trabajar el fin de semana o a entregar tarde».' },
                { titulo: 'Pide algo concreto', texto: '«Necesito que lo que sea para el lunes me llegue como tarde el jueves».' },
                { titulo: 'Anuncia lo que harás', texto: '«Lo que llegue después lo haré el lunes por la mañana». Una consecuencia tuya, proporcionada.' },
                { titulo: 'Cumple', texto: 'Un límite que no se cumple enseña que tus palabras no cuentan.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El viernes a las seis',
              escena: 'Por tercera semana seguida, Marcos, coordinador del equipo de Irene, le manda un encargo urgente el viernes por la tarde. Irene pide hablar con él el lunes a primera hora.',
              dialogo: [
                { quien: 'Irene', dice: 'Quería comentarte algo. Las tres últimas semanas me han llegado encargos el viernes a partir de las seis, y he tenido que trabajar el fin de semana.' },
                { quien: 'Marcos', dice: 'Ya, es que las cosas surgen cuando surgen.' },
                { quien: 'Irene', dice: 'Lo entiendo. Te propongo que lo que no sea una emergencia real me llegue antes del jueves. Lo que llegue el viernes tarde lo haré el lunes por la mañana.' },
                { quien: 'Marcos', dice: '¿Y si es urgente de verdad?' },
                { quien: 'Irene', dice: 'Entonces me llamas y lo vemos. Pero que sea la excepción.' },
              ],
              comentario: 'Irene no acusa («siempre me haces lo mismo»), no se disculpa por pedir y no se deja desviar por la excusa. Repite el fondo con calma, reconoce el caso excepcional y deja clara su conducta futura. Marcos puede no estar de acuerdo, pero sabe exactamente qué esperar.',
            },
            {
              t: 'clasifica',
              enunciado: 'Clasifica cada frase según el estilo.',
              grupos: ['Pasiva', 'Asertiva', 'Agresiva'],
              items: [
                { texto: '«Bueno, vale, no pasa nada, ya lo hago yo».', grupo: 0, porque: 'Cedes aunque sí pasa algo. Es la semilla del resentimiento.' },
                { texto: '«Cuando entras en mi cuarto sin llamar, me incomoda. Llama antes, por favor».', grupo: 1, porque: 'Hecho, efecto y petición, sin atacar a la persona.' },
                { texto: '«Eres un maleducado, no hay quien te aguante».', grupo: 2, porque: 'Juzga a la persona en lugar de la conducta y no pide nada concreto.' },
                { texto: '«Prefiero no prestarte el coche este fin de semana».', grupo: 1, porque: 'Un no claro y sin excusas largas también es asertivo.' },
                { texto: '«Haz lo que quieras, como siempre».', grupo: 0, porque: 'Parece ceder, pero lleva un reproche escondido. Tiene un punto pasivo-agresivo.' },
                { texto: '«O cambias o ya verás».', grupo: 2, porque: 'Amenaza vaga que busca intimidar, no acordar.' },
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Asertividad', definicion: 'Capacidad de expresar lo que piensas, necesitas o no aceptas de forma clara y respetuosa, sin ceder por sistema ni atacar.' },
                { termino: 'Disco rayado', definicion: 'Técnica asertiva que consiste en repetir con calma la misma petición o negativa, sin entrar en discusiones laterales ni dar más justificaciones.' },
                { termino: 'Límite', definicion: 'Descripción de lo que tú harás si se repite una conducta. A diferencia de una amenaza, la consecuencia depende solo de ti y es proporcionada.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'El entrenamiento en asertividad se usa desde los años setenta y varios estudios encuentran mejoras en ansiedad social y autoestima. La evidencia es razonable pero de calidad desigual, y los efectos dependen del contexto: en algunas culturas y jerarquías, la misma frase asertiva se percibe de forma distinta.',
            },
            {
              t: 'reflexion',
              frase: 'La firmeza serena no necesita levantar la voz: le basta con no moverse.',
              texto: 'Cuando pongas un límite, baja el volumen y mantén el contenido. La calma hace que se escuche el fondo.',
            },
            {
              t: 'reto',
              titulo: 'Un límite pequeño',
              texto: 'Elige una situación menor que te moleste y se repita (alguien que te interrumpe, un favor que siempre te toca). Escribe el guion de cuatro frases: hecho, efecto, petición y lo que harás. Dilo esta semana con calma y cúmplelo.',
            },
            {
              t: 'resumen',
              puntos: [
                'El estoicismo no es aguantarlo todo: la justicia es una virtud central.',
                'Firmeza sin ira: decir lo que necesitas con claridad y respeto.',
                'Un límite describe lo que tú harás, no lo que el otro debe hacer.',
                'Guion: hecho, efecto, petición, consecuencia tuya. Y cumplirla.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Cuál de estas frases es un límite y no una petición o una amenaza?',
              opciones: ['«No me vuelvas a gritar nunca»', '«Si me gritas, dejo la conversación y la retomamos más tarde»', '«Si me gritas, vas a ver lo que es bueno»'],
              ok: 1,
              explicacion: 'La segunda describe un acto tuyo, proporcionado y que depende solo de ti. La primera pide algo que controla el otro; la tercera intimida sin concretar.',
            },
          ],
        },
        {
          id: 'estoicismo-6',
          titulo: 'Frustración y adversidad: entrenarse para lo que viene',
          minutos: 9,
          visual: 'escalera',
          bloques: [
            {
              t: 'texto',
              p: [
                'La frustración aparece cuando la realidad no coincide con lo que esperabas: un proyecto rechazado, un examen suspendido, un plan que se cae el día antes. Gran parte del golpe no viene del hecho en sí, sino de la distancia con la expectativa.',
                'Los estoicos trabajaban esa distancia desde dos lados: antes de que ocurra, anticipando lo que puede torcerse; y después, aceptando lo ocurrido como punto de partida, no como sentencia.',
              ],
            },
            {
              t: 'profundiza',
              titulo: 'La premeditatio malorum',
              p: [
                'Séneca escribe a su amigo Lucilio tras el incendio que arrasó la ciudad de Lyon: lo que más hiere es lo inesperado, así que conviene repasar de antemano lo que puede ocurrir. No para vivir con miedo, sino para que nada llegue como algo nunca pensado. Esta práctica se conoce como premeditatio malorum, anticipación de los males.',
                'En otra carta propone algo más físico: pasar unos días con comida escasa y ropa áspera, y preguntarse al final si eso era lo que tanto se temía. La idea es comprobar en carne propia que se puede vivir con menos de lo que uno cree.',
                'Marco Aurelio añade la otra mitad: lo que se interpone en el camino puede convertirse en el camino. El obstáculo para una acción se vuelve material para otra: si no puedes avanzar por un lado, el revés es la ocasión de ejercitar paciencia, ingenio o constancia.',
              ],
            },
            {
              t: 'comparar',
              titulo: 'Anticipar no es preocuparse',
              a: { titulo: 'Preocupación', puntos: ['Da vueltas sin terminar', 'Imagina lo peor sin plan', 'Aumenta la ansiedad', 'Se repite cada noche'] },
              b: { titulo: 'Premeditatio', puntos: ['Tiene principio y fin, unos minutos', 'Imagina lo probable y su respuesta', 'Termina en un plan si-entonces', 'Después se suelta y se actúa'] },
            },
            {
              t: 'pasos',
              titulo: 'Premeditatio en cinco minutos',
              items: [
                { titulo: 'Elige un plan', texto: 'Algo de mañana o de esta semana que te importe: una presentación, un viaje, una conversación.' },
                { titulo: 'Tres cosas probables', texto: 'Qué puede torcerse de forma realista. No catástrofes improbables.' },
                { titulo: 'Tu parte en cada una', texto: 'Qué podrías hacer tú si pasa. Aplica la dicotomía del control.' },
                { titulo: 'Escribe un si-entonces', texto: '«Si el proyector falla, entonces presento desde el portátil con las tres ideas clave».' },
                { titulo: 'Cierra y suelta', texto: 'Lo probable ya tiene respuesta. Volver a pensarlo no añade nada.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Los planes de implementación del tipo «si pasa X, entonces haré Y», estudiados por Peter Gollwitzer, tienen un respaldo sólido: un metaanálisis de 2006 con casi cien estudios encontró un efecto de tamaño medio a grande en el cumplimiento de objetivos. Es la versión científica más cercana a la premeditatio.',
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'La visualización negativa estoica como tal apenas se ha estudiado de forma directa. Hay indicios de que ensayar mentalmente un estrés controlado ayuda a afrontarlo (como en la inoculación de estrés de Meichenbaum), pero imaginar desgracias sin un plan se parece más a la preocupación, que sí se asocia con ansiedad.',
            },
            {
              t: 'ejemplo',
              titulo: 'El proyecto rechazado',
              escena: 'Samuel lleva dos meses preparando una propuesta para conseguir financiación para su asociación vecinal. Le llega un correo: rechazada. Llama a una amiga que ha pasado por lo mismo.',
              dialogo: [
                { quien: 'Samuel', dice: 'Dos meses tirados a la basura.' },
                { quien: 'Ana', dice: '¿Te han dicho por qué?' },
                { quien: 'Samuel', dice: 'Que el presupuesto no estaba bien justificado.' },
                { quien: 'Ana', dice: 'Entonces no son dos meses tirados. Tienes la propuesta hecha y sabes qué arreglar. La próxima convocatoria es en marzo, ¿no?' },
              ],
              comentario: 'El rechazo duele y Samuel tiene derecho a sentirlo. La aceptación activa no consiste en decir «no pasa nada», sino en tomar el hecho como dato: qué ha fallado, qué queda aprovechable y cuál es el siguiente paso. El obstáculo se convierte en material.',
            },
            {
              t: 'ordena',
              enunciado: 'Ordena los pasos de la aceptación activa ante un revés.',
              items: ['Reconocer el hecho tal como es', 'Nombrar lo que sientes sin juzgarte', 'Separar lo que depende de ti de lo que no', 'Elegir el siguiente paso concreto', 'Darlo, aunque sea pequeño'],
              explicacion: 'Primero ves el hecho y la emoción, sin negarlos. Después aplicas la dicotomía del control y terminas en una acción. Saltar directamente a la acción sin reconocer lo que sientes suele acabar en rabia mal digerida.',
            },
            {
              t: 'profundiza',
              titulo: 'La frustración como entrenamiento',
              p: [
                'Epicteto comparaba las dificultades con un entrenador de lucha que te empareja con un rival duro: no lo hace para castigarte, sino para que te hagas fuerte. Cada contratiempo pequeño, un atasco o una cola lenta, es un ejercicio gratuito de paciencia.',
                'Mirarlo así no elimina la frustración, pero le da una función. En lugar de «¿por qué a mí?», la pregunta pasa a ser «¿qué estoy entrenando ahora?». Y cuanto más se practica con lo pequeño, más reflejo queda para lo grande.',
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Premeditatio malorum', definicion: 'Ejercicio estoico de anticipar, durante un tiempo breve, lo que puede salir mal y preparar la respuesta, para que el revés no llegue por sorpresa.' },
                { termino: 'Plan si-entonces', definicion: 'Intención formulada como «si ocurre X, entonces haré Y». Automatiza la respuesta ante un obstáculo previsto y tiene buen respaldo experimental.' },
                { termino: 'Aceptación activa', definicion: 'Reconocer un hecho que no puedes cambiar y usarlo como punto de partida para actuar, en lugar de negarlo o resignarte.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'No eliges los obstáculos, pero sí en quién te convierten.',
              texto: 'El próximo contratiempo pequeño que tengas, nómbralo en voz baja como un ejercicio: «Esto es paciencia».',
            },
            {
              t: 'reto',
              titulo: 'Premeditatio antes de algo importante',
              texto: 'Antes de tu próximo plan relevante de esta semana, haz los cinco pasos por escrito y deja tres frases si-entonces. Después, compara lo que pasó con lo que habías previsto y anota qué te sirvió.',
            },
            {
              t: 'resumen',
              puntos: [
                'La frustración nace de la distancia entre expectativa y realidad.',
                'La premeditatio anticipa lo probable y termina en un plan, no en preocupación.',
                'Los planes si-entonces tienen buen respaldo; la visualización negativa en sí, poco estudiada.',
                'Aceptar activamente es tomar el revés como dato y dar el siguiente paso.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Qué diferencia la premeditatio malorum de la simple preocupación?',
              opciones: ['Que imagina las peores catástrofes posibles con más detalle', 'Que dura poco, se centra en lo probable y termina en un plan concreto', 'Que evita pensar en lo que puede salir mal'],
              ok: 1,
              explicacion: 'La premeditatio es un ejercicio acotado que acaba en respuestas preparadas. La preocupación da vueltas sin plan y alimenta la ansiedad.',
            },
          ],
        },
      ],
    },
  ],
};
