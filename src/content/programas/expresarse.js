export default {
  id: 'expresarse',
  area: 'comunicacion',
  titulo: 'Hablar con claridad y seguridad',
  descripcion: 'Técnicas concretas para que se entienda lo que dices, para hablar con aplomo aunque tengas nervios y para llevar bien las conversaciones que importan: escuchar, discrepar y abordar temas difíciles.',
  nivel: 1,
  modulos: [
    {
      titulo: 'Decir lo que quieres decir',
      lecciones: [
        // ─────────────────────────────────────────── 1
        {
          id: 'expresarse-1',
          titulo: 'Empieza por lo que importa',
          minutos: 8,
          visual: 'brujula',
          bloques: [
            {
              t: 'texto',
              p: [
                'Cuando explicamos algo, la tendencia natural es contarlo en el orden en que lo vivimos: primero pasó esto, luego aquello, después hablé con tal persona… y al final, si queda atención, llega la conclusión. Para quien habla tiene lógica. Para quien escucha es como seguir a alguien por un bosque sin saber adónde va.',
                'La alternativa es sencilla de decir y cuesta un poco de practicar: **la idea principal va primero**. En una o dos frases, lo que quieres que la otra persona sepa, decida o haga. Después, lo que lo sostiene. Al final, el siguiente paso.',
                'No se trata de ser seco ni de quitar contexto. El contexto sigue ahí; solo cambia de sitio. Llega cuando quien escucha ya sabe para qué lo necesita.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'El mismo mensaje, dos órdenes',
              escena: 'Lucía se cruza con su responsable en el pasillo. Él tiene dos minutos antes de una reunión y le pregunta por el pedido del cliente nuevo.',
              dialogo: [
                { quien: 'Antes', dice: '«Pues mira, el lunes llamé al proveedor y no lo cogían, el martes me contestó Jorge, que es el que lleva lo nuestro, y me dijo que tenían problemas con el transporte, que a lo mejor les llegaba el material el jueves, aunque no era seguro, y entonces yo pensé que igual podíamos…»' },
                { quien: 'Responsable', dice: '«Vale, pero ¿llegamos o no llegamos?»' },
                { quien: 'Después', dice: '«El pedido va a llegar con una semana de retraso. El proveedor tiene un problema de transporte y no lo resuelve antes del día 20. Propongo avisar hoy al cliente y ofrecerle una entrega parcial el viernes. ¿Te parece bien que le llame yo?»' },
              ],
              comentario: 'En la primera versión toda la información es correcta, pero el responsable tiene que adivinar qué importa y acaba interrumpiendo. En la segunda sabe en tres segundos qué pasa, por qué y qué se le pide. Fíjate también en que termina con una pregunta cerrada que facilita decidir.',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué funciona',
              p: [
                'Cuando lees, puedes volver atrás. Cuando escuchas, no: cada frase tiene que guardarse en la memoria mientras llega la siguiente. Si quien escucha no sabe cuál es el tema central, intenta retenerlo todo y se le escapa lo importante.',
                'La idea principal funciona como un gancho donde colgar el resto. Si sabes desde el principio que «el pedido llega tarde», cada detalle posterior se entiende como causa o como solución. Sin ese gancho, los detalles son ruido.',
                'Además, decir primero la conclusión te obliga a tenerla clara. Muchas explicaciones largas son, en realidad, alguien pensando en voz alta. Eso está bien en una charla tranquila; en un mensaje con poco tiempo, mejor pensar antes y hablar después.',
              ],
            },
            {
              t: 'pasos',
              titulo: 'Estructura en tres partes',
              items: [
                { titulo: 'Idea', texto: 'Una frase con lo esencial: qué pasa, qué opinas o qué necesitas. Si no cabe en una frase, aún no la tienes clara.' },
                { titulo: 'Apoyo', texto: 'Dos o tres razones, datos o ejemplos que la sostengan. No todos los que tienes: los que más pesan para esta persona.' },
                { titulo: 'Siguiente paso', texto: 'Qué propones, qué pides o qué va a pasar ahora. Si no hay nada que hacer, repite la idea con otras palabras para cerrar.' },
              ],
            },
            {
              t: 'texto',
              titulo: 'Frases cortas, una idea cada una',
              p: [
                'La segunda herramienta es el tamaño de la frase. Una frase larga con varios «que», «aunque» y «entonces» obliga a quien escucha a sostener muchas piezas a la vez. Al hablar, corta: **una idea, un punto**. Suena más firme y se sigue mejor.',
                'Tres ajustes que ayudan: usa verbos concretos («ha cancelado», «necesito», «propongo») en vez de giros vagos («se ha producido una situación»); da cifras redondas («una semana», «unos 300 euros»); y llama a las cosas por su nombre («el informe de ventas», no «lo de los números»).',
                'Frases que puedes usar para arrancar: «Lo importante es esto: …», «Te lo resumo en una frase: …», «Mi propuesta es … y te explico por qué», «Vengo a pedirte una cosa: …».',
              ],
            },
            {
              t: 'comparar',
              titulo: 'Frase larga frente a frases cortas',
              a: {
                titulo: 'Cuesta seguirla',
                puntos: [
                  '«Te quería comentar que, como al final no se pudo cerrar lo del presupuesto porque faltaba la firma de dirección, que estaba de viaje, pues el proyecto se ha quedado un poco parado hasta que vuelva.»',
                  'La idea clave («está parado») aparece casi al final.',
                  'Muchas subordinadas que hay que retener.',
                ],
              },
              b: {
                titulo: 'Se entiende a la primera',
                puntos: [
                  '«El proyecto está parado. Falta la firma de dirección para el presupuesto. Vuelven el lunes y ese día lo desbloqueamos.»',
                  'La idea clave abre el mensaje.',
                  'Tres frases, tres piezas de información.',
                ],
              },
            },
            {
              t: 'elige',
              enunciado: 'En una reunión de vecinos te preguntan qué opinas de cambiar la empresa de limpieza. Tienes una opinión clara: cambiarla, porque la actual falla mucho y hay otra más barata. ¿Cómo empiezas?',
              opciones: [
                { texto: '«Yo creo que deberíamos cambiarla. Llevan tres meses sin limpiar los cristales y la otra empresa cobra menos. Propongo pedir presupuesto formal esta semana.»', valor: 'buena', porque: 'Idea, apoyo y siguiente paso en tres frases. Todo el mundo sabe tu postura desde la primera palabra y tienes una propuesta concreta para votar.' },
                { texto: '«Bueno, a ver, yo he estado mirando cosas y hay varias empresas, y la verdad es que la nuestra tiene sus cosas buenas, aunque también…»', valor: 'mala', porque: 'Nadie sabe aún qué piensas. Si tu objetivo es convencer, has gastado la atención del grupo en el preámbulo.' },
                { texto: '«Antes de opinar, ¿alguien más ha notado problemas con la limpieza?»', valor: 'aceptable', porque: 'Puede ser una buena táctica si quieres sondear al grupo o no imponer tu visión. Pero te han preguntado directamente: si tienes opinión clara, esquivar la pregunta puede parecer falta de seguridad.' },
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Está bien establecido que la memoria de trabajo retiene pocos elementos a la vez y que la información se recuerda mejor cuando encaja en una estructura conocida de antemano. Poner la conclusión primero es una práctica habitual en comunicación profesional (en el ejército se llama BLUF, «lo esencial al principio», y en consultoría se enseña como «principio de la pirámide»), pero no hay un estudio que demuestre que siempre es mejor: en temas delicados a veces conviene preparar el terreno antes. El número tres es una convención útil, no una ley.',
            },
            {
              t: 'ordena',
              enunciado: 'Ordena este mensaje para que quien lo escucha entienda lo esencial cuanto antes.',
              items: [
                'Necesito cambiar mis vacaciones a la segunda semana de agosto.',
                'Mi hermana se casa el día 3 y tengo que estar allí.',
                'He hablado con Carlos y él puede cubrirme la primera semana.',
                '¿Puedes confirmármelo antes del viernes para reservar los billetes?',
              ],
              explicacion: 'Primero la petición (idea), luego el motivo y lo que facilita aceptarla (apoyo), y por último lo que necesitas que haga la otra persona y cuándo (siguiente paso).',
            },
            {
              t: 'reflexion',
              frase: 'Hablar claro es una forma de respeto: le ahorras a la otra persona el trabajo de adivinar.',
              texto: 'Antes de un mensaje importante, pregúntate: «Si solo escucha mi primera frase, ¿se lleva lo que necesita?».',
            },
            {
              t: 'reto',
              titulo: 'La primera frase',
              texto: 'Hoy, antes de tres mensajes (un audio, un correo o algo que digas en persona), escribe o piensa primero la frase con la idea principal y empieza por ella. Fíjate si la otra persona te hace menos preguntas de aclaración.',
            },
            {
              t: 'resumen',
              puntos: [
                'Quien escucha no puede volver atrás: necesita saber pronto de qué va el mensaje.',
                'Estructura en tres partes: idea, apoyo y siguiente paso.',
                'Frases cortas, una idea cada una, con verbos y nombres concretos.',
                'Si no puedes decir tu idea en una frase, piénsala antes de hablar.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Qué ventaja principal tiene poner la idea principal al comienzo cuando hablas?',
              opciones: [
                'Que el mensaje sea más corto, aunque se pierda contexto.',
                'Que quien escucha tenga un marco para entender y ordenar todo lo que viene después.',
                'Que suene más autoritario y nadie lo discuta.',
              ],
              ok: 1,
              explicacion: 'El contexto no desaparece, cambia de sitio. Lo que ganas es que cada detalle se entienda como apoyo de una idea que la otra persona ya conoce.',
            },
          ],
        },

        // ─────────────────────────────────────────── 2
        {
          id: 'expresarse-2',
          titulo: 'Muletillas, rellenos y el valor del silencio',
          minutos: 8,
          visual: 'voz',
          bloques: [
            {
              t: 'texto',
              p: [
                'Todo el mundo usa muletillas. «Eh», «em», «o sea», «en plan», «¿vale?», «¿sabes?», «básicamente», «tipo»… Y junto a ellas, expresiones imprecisas que diluyen lo que decimos: «un poco», «como que», «cosas», «más o menos», «igual», «de alguna manera».',
                'No son un defecto que haya que erradicar. En una conversación relajada pasan desapercibidas y a veces ayudan. El problema aparece cuando son tantas que tapan el mensaje, o cuando suavizan tanto lo que dices que parece que no lo tienes claro.',
                'En esta lección verás por qué salen, cómo sustituir las que te restan y cómo usar algo que casi nadie aprovecha: la pausa.',
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Por qué salen',
              p: [
                'Hablar es planificar en tiempo real. Mientras dices una frase, tu cerebro ya está buscando la siguiente palabra. Cuando esa búsqueda tarda un poco, el «eh» rellena el hueco y le dice al otro: «sigo aquí, no he terminado».',
                'Hay otras causas. El **miedo al silencio**: un segundo callado parece eterno y lo tapamos. El **hábito**: repetimos lo que oímos a nuestro alrededor. Y la **prudencia**: «como que», «un poco» o «igual» sirven para no sonar bruscos. A veces es lo adecuado; otras, quitan fuerza a algo que querías decir con claridad.',
                'Por eso es más útil preguntarte qué función cumple cada muletilla que intentar callarlas todas a la vez.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'En psicolingüística se ha estudiado que «eh» y «em» no aparecen al azar: suelen anticipar una pausa, una palabra poco frecuente o una idea compleja, y quien escucha los usa como señal (son conocidos los trabajos de Herbert Clark y Jean Fox Tree). Es decir, tienen función. Lo que parece razonable, por experiencia de quienes enseñan oratoria más que por un umbral demostrado, es que un exceso distrae y puede restar credibilidad en contextos formales. No hay una cifra «correcta» de muletillas.',
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Relleno sonoro', definicion: 'Sonido sin significado («eh», «em», «mmm») que ocupa el hueco mientras se planifica lo siguiente.' },
                { termino: 'Muletilla', definicion: 'Palabra o expresión que se repite por hábito sin aportar contenido: «o sea», «en plan», «¿vale?», «básicamente».' },
                { termino: 'Atenuante', definicion: 'Expresión que suaviza lo que dices («un poco», «como que», «igual»). Útil para la cortesía; excesiva, transmite duda.' },
                { termino: 'Pausa deliberada', definicion: 'Silencio breve que eliges hacer para pensar, dar peso a una idea o dejar que la otra persona la procese.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Dani presenta su propuesta',
              escena: 'Dani tiene cinco minutos para proponer a su equipo un cambio en el sistema de turnos.',
              dialogo: [
                { quien: 'Antes', dice: '«Vale, pues, eh, básicamente lo que yo propongo es como que, en plan, cambiar un poco los turnos, ¿vale? Porque, o sea, igual estaría bien que no siempre le tocara a los mismos, ¿sabes?»' },
                { quien: 'Después', dice: '«Propongo cambiar los turnos de fin de semana. [pausa] Ahora mismo, tres personas hacen el ochenta por ciento. [pausa] Mi idea es una rotación mensual. Os explico cómo funcionaría.»' },
              ],
              comentario: 'La propuesta es la misma. En la primera versión, entre «básicamente», «como que», «un poco» e «igual», parece que Dani no está seguro de lo que pide. En la segunda, las pausas sustituyen a los rellenos y la cifra concreta da peso a la razón. No hace falta hablar como un locutor: basta con quitar lo que sobra.',
            },
            {
              t: 'pasos',
              titulo: 'Cómo reducir las que te restan',
              items: [
                { titulo: 'Detecta', texto: 'Grábate dos minutos explicando algo de tu trabajo o de tu día. Escúchalo y apunta qué muletillas repites. Casi siempre son una o dos dominantes.' },
                { titulo: 'Elige una sola', texto: 'Trabaja solo la más frecuente durante una semana. Intentar vigilarlas todas a la vez te bloquea al hablar.' },
                { titulo: 'Sustitúyela por pausa', texto: 'Cuando notes que va a salir, cierra la boca un instante. El silencio ocupa exactamente el mismo hueco.' },
                { titulo: 'Concreta lo impreciso', texto: 'Cambia «un poco tarde» por «dos días tarde» y «cosas» por el nombre de lo que sea. La precisión elimina la necesidad de atenuar.' },
                { titulo: 'Practica sin riesgo', texto: 'Ensaya en conversaciones de poco riesgo (una llamada, un audio) antes de una presentación importante.' },
              ],
            },
            {
              t: 'comparar',
              titulo: 'Impreciso frente a concreto',
              a: {
                titulo: 'Resta fuerza',
                puntos: ['«Llegamos un poco tarde con el informe.»', '«Igual estaría bien revisar el precio.»', '«Es que como que no me encaja.»', '«No sé, ¿eh?, pero creo que…»', '«Hay que mirar varias cosas.»'],
              },
              b: {
                titulo: 'Se entiende y se recuerda',
                puntos: ['«Entregamos el informe tres días tarde.»', '«Propongo revisar el precio.»', '«No me encaja porque el plazo es muy corto.»', '«Creo que…»', '«Hay que revisar el plazo y el coste.»'],
              },
            },
            {
              t: 'texto',
              titulo: 'El valor del silencio',
              p: [
                'A quien habla, un silencio de un segundo o dos le parece largo. Quien escucha, en cambio, suele percibirlo como alguien que piensa o que da importancia a lo que dice. Por eso la pausa transmite más seguridad que el relleno.',
                'Tres momentos en los que conviene callar a propósito: **antes de la idea clave** (crea expectativa), **después de un dato importante** (da tiempo a procesarlo) y **al recibir una pregunta difícil** (pensar antes de responder no es debilidad).',
                'Frases que te dan unos segundos sin parecer que estás en blanco: «Buena pregunta; déjame pensarlo un momento», «Voy a ordenar la respuesta», «Te contesto en dos partes».',
              ],
            },
            {
              t: 'clasifica',
              enunciado: 'En cada caso, ¿la muletilla o expresión resta claridad o puede cumplir una función razonable?',
              grupos: ['Resta claridad o fuerza', 'Puede cumplir su función'],
              items: [
                { texto: 'Terminar casi todas las frases con «¿vale?» en una presentación.', grupo: 0, porque: 'Repetido, suena a pedir permiso constantemente y distrae del contenido.' },
                { texto: 'Decir «déjame pensarlo un segundo» ante una pregunta complicada.', grupo: 1, porque: 'Anuncia la pausa y la convierte en algo deliberado.' },
                { texto: '«Como que a lo mejor no sé si sería buena idea…» para expresar una objeción.', grupo: 0, porque: 'Tres atenuantes seguidos borran la objeción. Mejor: «Tengo una duda sobre esto».' },
                { texto: 'Un «mmm» mientras buscas un dato en una charla informal con amigos.', grupo: 1, porque: 'En contexto relajado es natural y señala que sigues con el turno.' },
                { texto: '«Es decir» antes de reformular algo técnico con palabras sencillas.', grupo: 1, porque: 'Aquí la expresión tiene contenido: anuncia una aclaración.' },
                { texto: '«Básicamente» cinco veces en una misma explicación.', grupo: 0, porque: 'Ha perdido su significado y se ha convertido en ruido.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'El silencio no es un hueco que haya que tapar: es parte de lo que dices.',
              texto: 'La próxima vez que notes un «eh» a punto de salir, prueba a callar un instante. Nadie lo vivirá tan largo como tú.',
            },
            {
              t: 'reto',
              titulo: 'Dos minutos grabados',
              texto: 'Grábate hoy dos minutos contando qué has hecho esta semana. Escúchalo, apunta tu muletilla más repetida y, durante los próximos siete días, sustitúyela por una pausa cada vez que la notes. Repite la grabación al final de la semana y compara.',
            },
            {
              t: 'resumen',
              puntos: [
                'Las muletillas tienen función: rellenan el tiempo de planificar. No hay que eliminarlas todas.',
                'Resta fuerza el exceso, sobre todo de atenuantes como «un poco», «como que» o «igual».',
                'Trabaja una sola muletilla cada vez y sustitúyela por una pausa.',
                'Lo concreto (cifras, nombres) reduce la necesidad de rellenar.',
                'Una pausa breve se percibe como seguridad, no como bloqueo.',
              ],
            },
            {
              t: 'consolida',
              pregunta: 'Quieres reducir tus muletillas antes de una presentación dentro de un mes. ¿Qué enfoque es más eficaz?',
              opciones: [
                'Vigilar todas las muletillas a la vez desde hoy, en cualquier conversación.',
                'Detectar la más frecuente grabándote y sustituirla por una pausa, practicando primero en situaciones de poco riesgo.',
                'Hablar más deprisa para que no haya huecos donde aparezcan.',
              ],
              ok: 1,
              explicacion: 'Centrarte en una sola muletilla es manejable y la pausa ocupa su hueco. Vigilarlo todo a la vez suele bloquear, y acelerar produce justo más rellenos.',
            },
          ],
        },

        // ─────────────────────────────────────────── 3
        {
          id: 'expresarse-3',
          titulo: 'Seguridad al hablar: voz, ritmo y nervios',
          minutos: 9,
          visual: 'escudo',
          bloques: [
            {
              t: 'texto',
              p: [
                'Hablar con seguridad no significa no tener nervios. Mucha gente que habla en público con soltura los sigue teniendo; lo que ha aprendido es a que el mensaje llegue a pesar de ellos.',
                'Lo que los demás perciben como seguridad se reduce a pocas cosas observables: una **voz** que se oye bien, un **ritmo** que deja respirar a quien escucha, un **cuerpo** quieto sin estar rígido y una **mirada** que se dirige a las personas. Todas se pueden practicar.',
                'Aquí no hay trucos milagro. Hay ajustes pequeños y una forma más realista de entender qué te pasa cuando sientes nervios.',
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Qué hace el cuerpo cuando tienes nervios',
              p: [
                'Ante una situación en la que te juegas algo, el cuerpo se activa: el corazón se acelera, la respiración sube al pecho, la boca se seca, los músculos se tensan. Es la misma respuesta que te prepara para actuar ante un reto. No indica peligro, indica que te importa.',
                'Esa activación tiene efectos en la voz: con la respiración alta y la garganta tensa, la voz sube de tono, se acelera y a veces tiembla. Y aparece un círculo: notas el temblor, piensas que se nota mucho, te pones más tenso.',
                'Romper ese círculo no pasa por eliminar la activación, sino por bajarla un poco (con la respiración) y por dejar de creer que todo el mundo la ve.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'Los psicólogos Thomas Gilovich y Kenneth Savitsky describieron la «ilusión de transparencia»: quienes hablan en público sobrestiman cuánto se les notan los nervios. En uno de sus experimentos, explicar este fenómeno a los oradores antes de hablar hizo que el público valorara mejor sus discursos. Es un efecto bien documentado, aunque no hace desaparecer los nervios: solo quita el miedo añadido a que se noten.',
            },
            {
              t: 'pasos',
              titulo: 'Voz y ritmo',
              items: [
                { titulo: 'Volumen al fondo', texto: 'Habla para la persona más lejana de la sala, no para la más cercana. En una videollamada, como si el otro estuviera a dos metros.' },
                { titulo: 'Final hacia abajo', texto: 'Termina las afirmaciones bajando el tono. Si subes al final, una afirmación suena a pregunta y a duda.' },
                { titulo: 'Pausa en los puntos', texto: 'Cada punto y aparte es una pausa real. Te da aire a ti y tiempo de procesar a quien escucha.' },
                { titulo: 'Más despacio al empezar', texto: 'Los nervios aceleran justo al principio. Di las dos primeras frases algo más despacio de lo que te parece natural.' },
                { titulo: 'Exhala largo', texto: 'Antes de empezar, suelta el aire lentamente por la boca, dos o tres veces. La espiración larga tiende a calmar la activación.' },
              ],
            },
            {
              t: 'comparar',
              titulo: 'El cuerpo: lo que resta y lo que suma',
              a: {
                titulo: 'Transmite inseguridad',
                puntos: ['Balancearte o cambiar el peso de pie continuamente.', 'Tocarte la cara, el pelo o jugar con un bolígrafo.', 'Mirar al suelo, a la pantalla o al techo.', 'Empezar pidiendo perdón: «Perdonad, no sé si esto os va a interesar…».'],
              },
              b: {
                titulo: 'Transmite aplomo',
                puntos: ['Pies apoyados a la anchura de las caderas.', 'Manos quietas o que acompañan lo que dices.', 'Mirar a una persona concreta durante una frase, luego a otra.', 'Empezar directamente con la idea: «Os traigo una propuesta para…».'],
              },
            },
            {
              t: 'linea',
              titulo: 'Antes y durante una intervención',
              items: [
                { marca: 'El día antes', titulo: 'Ensaya en voz alta', texto: 'Sobre todo la primera y la última frase. Saberlas de memoria te da un arranque y un final seguros.' },
                { marca: '10 minutos antes', titulo: 'Agua y tres ideas', texto: 'Bebe un poco de agua y repasa las tres ideas clave, no el texto completo.' },
                { marca: '1 minuto antes', titulo: 'Respira', texto: 'Dos o tres espiraciones largas. Apoya bien los pies.' },
                { marca: 'Primeros 30 segundos', titulo: 'Arranque lento', texto: 'Tu frase aprendida, despacio, mirando a una persona que te parezca receptiva.' },
                { marca: 'Si te quedas en blanco', titulo: 'Pausa y ancla', texto: 'Calla, mira tus notas, y vuelve a tu idea principal: «Lo importante es esto: …».' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Marta se queda en blanco',
              escena: 'Marta presenta un proyecto a otro departamento. A mitad de la exposición pierde el hilo.',
              dialogo: [
                { quien: 'Antes', dice: '«Y entonces… eh… perdón, perdón, es que estoy muy nerviosa… a ver, ¿por dónde iba? Uf, lo siento, es que…»' },
                { quien: 'Después', dice: '[Silencio de dos segundos. Mira sus notas.] «Lo importante de este proyecto es que reduce el tiempo de respuesta a la mitad. Veamos cómo.»' },
              ],
              comentario: 'Quedarse en blanco le pasa a cualquiera. En la primera versión, las disculpas convierten un tropiezo de dos segundos en el tema central. En la segunda, la pausa parece deliberada y volver a la idea principal le da un punto firme desde el que seguir. El público apenas recuerda el bache.',
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Las «posturas de poder» (ponerse en jarras dos minutos antes de hablar) se popularizaron por un estudio de 2010 que decía que cambiaban las hormonas. Ese efecto hormonal no se ha replicado y una de las autoras se desmarcó de él; queda un posible efecto pequeño en cómo te sientes. Otra idea con cierto apoyo, aunque con pocos estudios, es reinterpretar los nervios como entusiasmo («estoy activado porque me importa») en vez de intentar calmarse a la fuerza. Vale la pena probarlo, sin esperar milagros.',
            },
            {
              t: 'verdad',
              enunciado: '¿Verdadero o falso?',
              items: [
                { texto: 'El público nota tus nervios tanto como los notas tú.', ok: false, porque: 'Por la ilusión de transparencia, solemos sobrestimar cuánto se nos nota.' },
                { texto: 'Con suficiente preparación, los nervios desaparecen del todo.', ok: false, porque: 'La preparación los reduce y te da recursos, pero cierta activación es normal incluso en gente con mucha experiencia.' },
                { texto: 'Exhalar despacio unas cuantas veces puede bajar algo la activación.', ok: true, porque: 'La respiración lenta con espiración larga tiende a calmar el cuerpo. Ayuda, aunque no lo resuelve todo.' },
                { texto: 'Dos minutos de postura de poder cambian tus hormonas y garantizan una buena intervención.', ok: false, porque: 'El efecto hormonal no se ha replicado. Ninguna postura garantiza nada.' },
              ],
            },
            {
              t: 'elige',
              enunciado: 'Empiezas a hablar en una reunión importante y notas que te tiembla la voz. ¿Qué haces?',
              opciones: [
                { texto: 'Haces una pausa, exhalas despacio y sigues con la siguiente frase un poco más lenta.', valor: 'buena', porque: 'Actúas sobre la causa física (respiración y ritmo) sin llamar la atención sobre ello. Lo más probable es que casi nadie lo haya notado.' },
                { texto: 'Lo nombras brevemente con naturalidad: «Me importa mucho este tema, se me nota», y continúas.', valor: 'aceptable', porque: 'Puede funcionar bien y quitarte presión, sobre todo en grupos de confianza. El riesgo es convertirlo en tema si te extiendes o te disculpas.' },
                { texto: 'Aceleras para acabar cuanto antes.', valor: 'mala', porque: 'Hablar más deprisa suele empeorar el temblor y hace que se entienda peor el mensaje.' },
                { texto: 'Pides perdón varias veces por los nervios.', valor: 'mala', porque: 'Centra la atención en los nervios en lugar de en tu mensaje, y alarga el mal rato.' },
              ],
            },
            {
              t: 'reto',
              titulo: 'Primera frase, despacio y hacia abajo',
              texto: 'En tu próxima intervención (una reunión, una llamada, una presentación), prepara tu primera frase. Antes de decirla, exhala despacio. Dila más lenta de lo habitual y terminando en tono descendente. Después, apunta qué notaste.',
            },
            {
              t: 'resumen',
              puntos: [
                'La seguridad no es ausencia de nervios: es que el mensaje llegue a pesar de ellos.',
                'Los nervios se notan menos de lo que crees (ilusión de transparencia).',
                'Voz que llegue al fondo, finales hacia abajo, pausas y arranque lento.',
                'Cuerpo estable, manos tranquilas y mirada a personas concretas.',
                'Si te quedas en blanco: pausa, notas y vuelta a la idea principal.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Qué tiene más sentido hacer con los nervios antes de hablar en público?',
              opciones: [
                'Intentar eliminarlos por completo antes de empezar.',
                'Aceptar que habrá algo de activación, bajarla un poco con la respiración y preparar bien el arranque.',
                'Ignorarlos y confiar en una postura de poder.',
              ],
              ok: 1,
              explicacion: 'La activación es normal y no tiene por qué desaparecer. Lo útil es bajarla un poco, saber que se nota menos de lo que crees y tener una primera frase segura.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Conversaciones que importan',
      lecciones: [
        // ─────────────────────────────────────────── 4
        {
          id: 'expresarse-4',
          titulo: 'Escuchar de verdad',
          minutos: 8,
          visual: 'mirada',
          bloques: [
            {
              t: 'texto',
              p: [
                'Casi todo el mundo cree que escucha bien. Pero si te observas en la próxima conversación, es probable que notes algo: mientras la otra persona habla, una parte de ti ya está preparando lo que vas a decir. Una anécdota parecida, un consejo, una objeción.',
                'Eso no es escuchar, es esperar turno. Y la otra persona lo nota: cuando respondes con algo que encaja solo a medias con lo que dijo, o cuando la conversación gira hacia ti.',
                'La **escucha activa** es un conjunto de conductas concretas para entender de verdad lo que el otro dice y, además, demostrárselo: preguntar, parafrasear y dejar de preparar la réplica.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Íñigo se plantea dejar su trabajo',
              escena: 'Íñigo le cuenta a una amiga, mientras toman algo, que está pensando en dejar su trabajo aunque le pagan bien.',
              dialogo: [
                { quien: 'Íñigo', dice: '«No sé, últimamente no me apetece nada ir. Y eso que el sueldo está bien…»' },
                { quien: 'Antes', dice: '«Uf, te entiendo, a mí me pasó lo mismo en mi anterior empresa. Yo al final me fui y fue lo mejor. Tienes que irte, en serio.»' },
                { quien: 'Después', dice: '«¿Desde cuándo te pasa?» … «O sea, que no es el trabajo en sí, sino que desde que cambió tu jefe sientes que no cuentan contigo. ¿Es eso?»' },
              ],
              comentario: 'En la primera respuesta, la amiga habla de su propia experiencia y da un consejo sin saber qué le pasa a Íñigo. En la segunda, pregunta, y después resume lo que ha entendido, incluido lo que él sentía y no había dicho del todo. Íñigo ahora puede corregirla o profundizar. El consejo, si hace falta, llegará mejor después.',
            },
            {
              t: 'escala',
              titulo: 'Niveles de escucha',
              izq: 'Ausente',
              der: 'Plena',
              items: [
                { titulo: 'Fingida', texto: 'Asientes, pero estás en otra cosa (el móvil, tus pensamientos).', pos: 8 },
                { titulo: 'Esperando turno', texto: 'Oyes lo suficiente para encontrar un hueco y hablar de lo tuyo.', pos: 30 },
                { titulo: 'Al contenido', texto: 'Entiendes los hechos, pero no lo que la persona siente o necesita.', pos: 62 },
                { titulo: 'Activa', texto: 'Captas contenido y emoción, y lo compruebas con preguntas y resúmenes.', pos: 92 },
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Por qué preparamos la réplica',
              p: [
                'Pensamos más rápido de lo que la otra persona habla, así que sobra capacidad mental y la llenamos con nuestras propias ideas. Además, solemos sentir la necesidad de aportar algo: una solución, una experiencia parecida, un dato.',
                'El sociólogo Charles Derber describió dos tipos de respuesta. La **respuesta de cambio** lleva la conversación hacia ti («A mí me pasó…»). La **respuesta de apoyo** la mantiene en el otro («¿Y cómo te sentiste?»). Ninguna es mala por sí sola, pero si dominan las de cambio, la otra persona siente que compite por la atención.',
                'Por eso un ajuste muy útil es soltar conscientemente la réplica: notar que te viene una idea, aparcarla («luego») y volver a lo que dice el otro.',
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Parafrasear', definicion: 'Repetir con tus palabras lo que has entendido para comprobarlo: «Si te entiendo bien, lo que te preocupa es…».' },
                { termino: 'Pregunta abierta', definicion: 'La que no se responde con sí o no e invita a contar más: «¿Qué es lo que más te pesa de eso?».' },
                { termino: 'Respuesta de cambio', definicion: 'Reacción que desplaza la conversación hacia ti, por ejemplo con una anécdota propia.' },
                { termino: 'Respuesta de apoyo', definicion: 'Reacción que mantiene el foco en la otra persona y la anima a seguir.' },
              ],
            },
            {
              t: 'pasos',
              titulo: 'Escucha activa en cinco movimientos',
              items: [
                { titulo: 'Aparca tu réplica', texto: 'Cuando notes que preparas respuesta, déjala para luego y vuelve a escuchar.' },
                { titulo: 'Pregunta para entender', texto: 'Preguntas abiertas y de seguimiento sobre lo que acaba de decir, no sobre lo que te interesa a ti.' },
                { titulo: 'Parafrasea', texto: 'Resume con tus palabras lo que has entendido. Breve, sin interpretar de más.' },
                { titulo: 'Nombra la emoción con tacto', texto: 'Si la intuyes, proponla como pregunta: «Parece que te ha dolido, ¿no?».' },
                { titulo: 'Pregunta qué necesita', texto: '«¿Quieres ideas o prefieres contármelo y ya?» Evita dar consejos que no te han pedido.' },
              ],
            },
            {
              t: 'texto',
              titulo: 'Frases que puedes usar',
              p: [
                'Para invitar a seguir: «Cuéntame más», «¿Y qué pasó después?», «¿Qué es lo que más te preocupa de todo esto?».',
                'Para parafrasear: «Si te entiendo bien, …», «O sea, que lo que te molesta no es X sino Y, ¿es así?», «Déjame ver si lo he pillado: …».',
                'Para no saltar a la solución: «Antes de decirte nada, quiero entenderlo bien», «¿Te ayudo a pensar opciones o necesitas desahogarte?».',
                'Un aviso: parafrasear todo, cada vez, suena a técnica aprendida y cansa. Úsalo cuando el tema importa o cuando no tienes claro qué te están diciendo.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'ciencia',
              texto: 'La escucha activa procede de la terapia centrada en la persona de Carl Rogers. Hay estudios que indican que las personas se sienten más comprendidas cuando su interlocutor pregunta y parafrasea, aunque el efecto depende de que suene genuino. En un trabajo de 2017 con conversaciones entre desconocidos, investigadores de Harvard encontraron que quienes hacían más preguntas, sobre todo de seguimiento, caían mejor a sus interlocutores. Lo que no está demostrado es que una fórmula concreta funcione siempre.',
            },
            {
              t: 'elige',
              enunciado: 'Un compañero te dice, con cara de agobio: «Estoy hasta arriba, no sé cómo voy a llegar al viernes». ¿Qué respondes primero?',
              opciones: [
                { texto: '«¿Qué es lo que más te aprieta ahora mismo?»', valor: 'buena', porque: 'Pregunta abierta y concreta que le ayuda a ordenar el agobio y te da información para ayudar si hace falta.' },
                { texto: '«Pues tienes que priorizar. Haz una lista y empieza por lo urgente.»', valor: 'aceptable', porque: 'El consejo puede ser correcto, pero llega antes de saber qué pasa. Puede sentir que no le has escuchado, aunque si te pide ideas, es razonable.' },
                { texto: '«Uf, pues anda que yo, tengo tres entregas esta semana.»', valor: 'mala', porque: 'Respuesta de cambio: la conversación pasa a ser sobre ti y él se queda con su agobio.' },
                { texto: '«Suena a una semana muy pesada. ¿Quieres que lo miremos juntos o solo necesitabas soltarlo?»', valor: 'buena', porque: 'Reconoce lo que siente y le pregunta qué necesita. Es compatible con la primera opción: las dos son buenas formas de empezar.' },
              ],
            },
            {
              t: 'reflexion',
              frase: 'Escuchar bien es un regalo discreto: la otra persona se va sintiéndose entendida, aunque no sepa por qué.',
              texto: 'Elige hoy una conversación en la que tu único objetivo sea entender. Nada de consejos hasta el final.',
            },
            {
              t: 'reto',
              titulo: 'Tres preguntas antes de opinar',
              texto: 'En tu próxima conversación en la que alguien te cuente un problema, haz al menos tres preguntas de seguimiento y un resumen con tus palabras antes de dar tu opinión o contar tu experiencia. Observa cómo cambia la conversación.',
            },
            {
              t: 'resumen',
              puntos: [
                'Escuchar no es esperar turno: implica dejar de preparar tu réplica.',
                'Preguntas abiertas y de seguimiento sobre lo que el otro dice.',
                'Parafrasear sirve para comprobar que entiendes, no como fórmula constante.',
                'Mejor respuestas de apoyo que de cambio cuando el otro te cuenta algo importante.',
                'Pregunta qué necesita antes de dar consejos.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Cuál de estas respuestas es un ejemplo de parafrasear?',
              opciones: [
                '«A mí me pasó algo muy parecido el año pasado.»',
                '«O sea, que lo que te molesta no es el trabajo extra, sino que nadie te lo haya agradecido. ¿Es así?»',
                '«Lo que tienes que hacer es hablar con tu jefa.»',
              ],
              ok: 1,
              explicacion: 'Parafrasear es devolver con tus palabras lo que has entendido y comprobarlo. La primera es una respuesta de cambio y la tercera, un consejo.',
            },
          ],
        },

        // ─────────────────────────────────────────── 5
        {
          id: 'expresarse-5',
          titulo: 'Decir que no estás de acuerdo sin atacar',
          minutos: 9,
          visual: 'balanza',
          bloques: [
            {
              t: 'texto',
              p: [
                'Ante un desacuerdo o algo que te molesta, hay tres formas básicas de reaccionar. La **pasiva**: callas, cedes o lo dices tan suave que no se entiende, y el malestar se queda dentro. La **agresiva**: lo dices, pero atacando a la persona, con reproches, generalizaciones o tono de juicio. Y la **asertiva**: dices con claridad lo que piensas o necesitas, respetando a la otra persona.',
                'Hay una cuarta que mezcla ambas: la **pasivo-agresiva**. No lo dices de frente, pero se nota: indirectas, silencios cargados, notas en la nevera.',
                'La asertividad no es una personalidad, es una habilidad. Y tiene herramientas concretas: el mensaje en primera persona y formas de discrepar que separan la idea de la persona.',
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Sergio y la cocina',
              escena: 'Sergio comparte piso con Elena. Desde hace semanas, Elena deja los platos sin fregar varios días. Sergio está harto.',
              dialogo: [
                { quien: 'Pasivo', dice: '[No dice nada. Friega él y resopla. Al mes, explota por otra cosa.]' },
                { quien: 'Agresivo', dice: '«Eres una guarra. Siempre igual, nunca friegas nada. Estoy harto de vivir contigo.»' },
                { quien: 'Asertivo', dice: '«Elena, quiero hablar de los platos. Las últimas tres semanas se han quedado varios días en el fregadero y me agobia mucho llegar a casa y encontrar la cocina así. ¿Podemos acordar que cada uno friega lo suyo el mismo día?»' },
              ],
              comentario: 'La versión agresiva ataca a la persona («eres») y generaliza («siempre», «nunca»): Elena se defenderá discutiendo si es verdad que «nunca» friega, y el problema real se perderá. La pasiva no cambia nada y acumula resentimiento. La asertiva describe el hecho, dice cómo le afecta y propone algo concreto que se puede negociar.',
            },
            {
              t: 'profundiza',
              titulo: 'Por qué el «tú siempre» empeora las cosas',
              p: [
                'Cuando dices «eres un desastre» o «siempre haces lo mismo», conviertes un comportamiento en un rasgo de la persona. Eso se vive como un ataque a la identidad, y ante un ataque lo natural es defenderse, no escuchar.',
                'Las generalizaciones son, además, casi siempre falsas: basta con un contraejemplo («el martes sí fregué») para que la discusión se desvíe hacia los datos y no hacia la solución.',
                'El estilo pasivo tiene el problema contrario: el otro no se entera de que hay un problema, así que no puede cambiar nada. El malestar crece y, cuando sale, suele salir de forma agresiva.',
              ],
            },
            {
              t: 'pasos',
              titulo: 'El mensaje en primera persona',
              items: [
                { titulo: 'Hecho', texto: 'Lo que ha pasado, de forma observable y sin juicios: «Las tres últimas reuniones han empezado veinte minutos tarde».' },
                { titulo: 'Efecto', texto: 'Cómo te afecta: «Tengo que retrasar las llamadas de después».' },
                { titulo: 'Lo que sientes o necesitas', texto: '«Me genera bastante estrés» o «Necesito poder planificar la tarde».' },
                { titulo: 'Petición', texto: 'Algo concreto y negociable: «¿Podemos empezar a la hora o, si no es posible, cambiar la reunión a las diez?».' },
              ],
            },
            {
              t: 'texto',
              titulo: 'Discrepar sin atacar',
              p: [
                'En un debate o una reunión, la clave es separar la idea de la persona. No discutes con alguien: discutes una propuesta. Y empieza por lo que compartes, si lo hay, porque eso baja la guardia.',
                'Frases que funcionan: «Veo por dónde vas; yo lo veo distinto por esto: …», «Mi objeción es con el plazo, no con la idea», «¿Puedo plantear un riesgo que veo?», «Entiendo que para ti lo prioritario es el coste. Para mí pesa más la calidad, porque…».',
                'Ojo con el «pero» que borra lo anterior: «Es una buena idea, pero…» suele oírse como «no es buena idea». Si lo que reconoces es sincero, a veces basta con un punto: «Es una buena idea. Me preocupa una cosa: …».',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'El entrenamiento en asertividad surgió en la terapia de conducta de mediados del siglo XX y se sigue usando en clínica. Los «mensajes yo» los popularizó el psicólogo Thomas Gordon. Hay apoyo para estas herramientas, pero son sobre todo práctica habitual, no fórmulas probadas en todos los contextos: la cultura, la confianza y las diferencias de poder cambian mucho cómo se reciben. Y la forma no basta: «Yo siento que eres un egoísta» sigue siendo un ataque, aunque empiece por «yo».',
            },
            {
              t: 'clasifica',
              enunciado: '¿A qué estilo corresponde cada frase?',
              grupos: ['Pasivo o pasivo-agresivo', 'Agresivo', 'Asertivo'],
              items: [
                { texto: '«Nada, nada, da igual, lo que tú digas.» (Y no da igual.)', grupo: 0, porque: 'Cede para evitar el conflicto, aunque no está de acuerdo.' },
                { texto: '«Contigo es imposible, nunca escuchas.»', grupo: 1, porque: 'Generaliza («nunca») y juzga a la persona.' },
                { texto: '«No estoy de acuerdo con el plazo. Con dos semanas más podríamos hacerlo bien.»', grupo: 2, porque: 'Expresa la discrepancia con claridad y propone una alternativa.' },
                { texto: '«Bueno, ya veo que algunos tienen mucho tiempo libre…»', grupo: 0, porque: 'Indirecta: el mensaje está, pero sin asumirlo de frente.' },
                { texto: '«Me molestó que me interrumpieras en la reunión. Me gustaría poder terminar mis ideas.»', grupo: 2, porque: 'Hecho, sentimiento y petición, sin atacar.' },
                { texto: '«¿En serio vas a proponer eso? Qué ridículo.»', grupo: 1, porque: 'Descalifica la idea y a la persona en lugar de argumentar.' },
              ],
            },
            {
              t: 'elige',
              enunciado: 'En una reunión, tu jefa propone entregar un proyecto en una semana. Sabes que es imposible hacerlo bien en ese plazo. ¿Qué dices?',
              opciones: [
                { texto: '«Me parece un objetivo importante. Veo un riesgo: con una semana no llegamos a probarlo y podríamos entregar con errores. ¿Podemos ver qué partes son imprescindibles para esa fecha?»', valor: 'buena', porque: 'Reconoce el objetivo, explica el riesgo con datos y abre una alternativa. Discrepas sin cuestionar su autoridad.' },
                { texto: 'No dices nada en la reunión y después le escribes un correo explicando el problema.', valor: 'aceptable', porque: 'Puede ser prudente si el ambiente es tenso o hay mucha gente. El inconveniente es que el plan puede quedar cerrado en la reunión y luego costará más cambiarlo.' },
                { texto: '«Eso es imposible, no tiene sentido.»', valor: 'mala', porque: 'Puede ser verdad, pero suena a ataque y no da información útil para decidir.' },
                { texto: '«Vale, lo intentamos.» (Sabiendo que no se podrá.)', valor: 'mala', porque: 'Estilo pasivo: el problema se pospone y aparecerá peor más tarde.' },
              ],
            },
            {
              t: 'conceptos',
              items: [
                { termino: 'Asertividad', definicion: 'Capacidad de expresar con claridad lo que piensas, sientes o necesitas, respetando a la otra persona.' },
                { termino: 'Mensaje en primera persona', definicion: 'Forma de plantear un problema describiendo el hecho, su efecto en ti, lo que sientes o necesitas y una petición concreta.' },
                { termino: 'Pasivo-agresividad', definicion: 'Expresar el desacuerdo o el enfado de forma indirecta: indirectas, silencios, sarcasmo o boicot discreto.' },
              ],
            },
            {
              t: 'reto',
              titulo: 'Un mensaje en primera persona',
              texto: 'Piensa en algo pequeño que te molesta y no has dicho (una costumbre de alguien en casa, en el trabajo). Escribe el mensaje en cuatro partes: hecho, efecto, lo que sientes o necesitas, y petición. Léelo en voz alta y, si te parece justo, díselo esta semana.',
            },
            {
              t: 'resumen',
              puntos: [
                'Pasivo: callas y acumulas. Agresivo: atacas a la persona. Asertivo: dices lo que piensas con respeto.',
                'Evita el «tú siempre» y el «eres»: convierten un hecho en un ataque.',
                'Mensaje en primera persona: hecho, efecto, sentimiento o necesidad, petición.',
                'Para discrepar, separa la idea de la persona y empieza por lo que compartes.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Cuál de estas frases es asertiva?',
              opciones: [
                '«Siempre llegas tarde, eres un desastre.»',
                '«Cuando llegas tarde a la cena, me toca esperar sola y me siento poco tenida en cuenta. ¿Podemos avisarnos si vamos a retrasarnos?»',
                '«Nada, no pasa nada, ya estoy acostumbrada a esperar.»',
              ],
              ok: 1,
              explicacion: 'Describe un hecho concreto, cómo le afecta y una petición. La primera ataca y generaliza; la tercera es pasivo-agresiva.',
            },
          ],
        },

        // ─────────────────────────────────────────── 6
        {
          id: 'expresarse-6',
          titulo: 'Conversaciones difíciles, de principio a fin',
          minutos: 10,
          visual: 'escalera',
          bloques: [
            {
              t: 'texto',
              p: [
                'Una conversación se vuelve difícil cuando hay algo en juego, las opiniones son distintas y las emociones están presentes. Pedir un aumento, decirle a un amigo que algo te dolió, plantear a tu socio que el reparto de trabajo no es justo.',
                'Ante ellas solemos hacer una de dos cosas: evitarlas, esperando que el problema se resuelva solo, o soltarlas en mal momento, cuando el enfado ya ha subido. Ninguna funciona bien.',
                'Esta lección recorre la conversación entera: cómo prepararla, cómo abrirla, cómo mantener el rumbo cuando se tuerce y cómo cerrarla con algo concreto.',
              ],
            },
            {
              t: 'profundiza',
              titulo: 'Tres conversaciones en una',
              p: [
                'Douglas Stone, Bruce Patton y Sheila Heen, del Proyecto de Negociación de Harvard, proponen que toda conversación difícil esconde tres. La de **qué pasó**: cada parte tiene su versión de los hechos y cree que la suya es la correcta. La de las **emociones**: lo que cada uno siente, aunque no se diga. Y la de la **identidad**: lo que la conversación pone en juego sobre quién eres («¿Soy una persona justa?, ¿soy competente?»).',
                'Entender esto ayuda a no atascarse. Si discutís sobre quién tiene razón en los hechos, quizá lo que pesa es que alguien se ha sentido ignorado. Y si el otro reacciona con mucha fuerza, quizá siente que lo que dices cuestiona cómo se ve a sí mismo.',
              ],
            },
            {
              t: 'pasos',
              titulo: 'Preparación',
              items: [
                { titulo: 'Define el objetivo', texto: '¿Qué quieres que haya pasado al final? Realista: «Acordar un reparto», no «que reconozca que lleva un año aprovechándose».' },
                { titulo: 'Separa hechos e interpretación', texto: 'Hecho: «Este mes he cerrado seis de los ocho encargos». Interpretación: «No le importa el proyecto». Lleva los hechos; la interpretación, como hipótesis.' },
                { titulo: 'Imagina su versión', texto: '¿Cómo lo contaría la otra persona? ¿Qué podría saber que tú no sabes?' },
                { titulo: 'Escribe la primera frase', texto: 'El arranque es lo más difícil. Llevarlo pensado evita empezar con un reproche.' },
                { titulo: 'Elige momento y lugar', texto: 'En privado, con tiempo y sin que ninguno de los dos llegue con prisa o enfadado.' },
              ],
            },
            {
              t: 'ejemplo',
              titulo: 'Ana abre el tema con su socio',
              escena: 'Ana y Raúl tienen un pequeño estudio de diseño. Desde hace meses, Ana siente que ella se encarga de casi todo el trabajo con clientes.',
              dialogo: [
                { quien: 'Antes', dice: '«Tenemos que hablar. Estoy harta de hacerlo todo yo mientras tú te dedicas a lo que te apetece.»' },
                { quien: 'Después', dice: '«Raúl, quiero hablar de cómo nos repartimos el trabajo. Me está costando llevar el ritmo y quiero que el estudio funcione para los dos. Te cuento cómo lo veo yo y luego quiero oír tu versión, porque seguro que hay cosas que no estoy teniendo en cuenta.»' },
              ],
              comentario: 'El «tenemos que hablar» seguido de un reproche pone a Raúl a la defensiva antes de empezar. La segunda apertura nombra el tema, explica por qué le importa a Ana con un objetivo común («que funcione para los dos») e invita a Raúl a dar su versión. No esconde el problema, pero lo plantea como algo que resolver juntos.',
            },
            {
              t: 'texto',
              titulo: 'Abrir la conversación',
              p: [
                'Una apertura útil tiene tres piezas: **el tema** (de qué quieres hablar), **por qué te importa** (idealmente, algo que compartes con el otro) y **una invitación** a su punto de vista.',
                'Frases de arranque: «Quiero hablar de algo que me tiene dándole vueltas: …», «Hay un tema que me cuesta sacar, pero creo que es mejor hablarlo», «Me gustaría que entendiéramos los dos qué ha pasado con …».',
                'Evita empezar con la conclusión acusatoria («Has sido muy injusto») o con un «tenemos que hablar» suelto, que genera alarma sin dar información.',
              ],
            },
            {
              t: 'ciclo',
              titulo: 'Mantener el rumbo',
              items: [
                { titulo: 'Escuchar', texto: 'Deja que cuente su versión entera, aunque no estés de acuerdo.' },
                { titulo: 'Resumir', texto: '«Entiendo que tú lo ves así: … ¿Es correcto?» Así sabe que le has oído.' },
                { titulo: 'Reconducir', texto: 'Si la conversación se desvía, vuelve con suavidad al objetivo.' },
                { titulo: 'Proponer', texto: 'Plantea una opción concreta y pregunta qué le parece. Si no encaja, vuelves a escuchar.' },
              ],
            },
            {
              t: 'texto',
              titulo: 'Cuando se calienta',
              p: [
                'Es normal que en algún momento suba el tono. Lo útil es **nombrar lo que pasa** sin culpar: «Creo que nos estamos acelerando los dos». Y, si hace falta, proponer una pausa con fecha: «¿Lo dejamos aquí y lo retomamos mañana a las siete?».',
                'Si aparece otro tema (un reproche antiguo, otra queja), no lo ignores ni lo persigas: «Eso es importante y quiero hablarlo. Ahora me gustaría cerrar lo del reparto, ¿te parece si lo hablamos el jueves?».',
                'Y si te das cuenta de que tenías parte de culpa, dilo. Reconocer algo concreto («Tienes razón, no te avisé del cambio de cliente») no te debilita: suele bajar la tensión de los dos.',
              ],
            },
            {
              t: 'evidencia',
              tipo: 'debate',
              texto: 'Los marcos para conversaciones difíciles, como el de las tres conversaciones, nacen de la experiencia en negociación y mediación, no de experimentos controlados: son práctica habitual con buena aceptación, más que ciencia probada. Algo con más respaldo de laboratorio es que poner nombre a una emoción («siento frustración») tiende a reducir su intensidad, según estudios de neuroimagen como los de Matthew Lieberman; aun así, el efecto observado en laboratorio es moderado y no garantiza que una conversación salga bien.',
            },
            {
              t: 'elige',
              enunciado: 'A mitad de la conversación, Raúl responde: «¿Ahora resulta que yo no hago nada? Si no fuera por mí, no tendríamos la mitad de clientes». ¿Qué dice Ana?',
              opciones: [
                { texto: '«No he dicho que no hagas nada. Es verdad que tú conseguiste a muchos de los clientes. Lo que me cuesta es el trabajo diario con ellos. ¿Cómo lo ves tú?»', valor: 'buena', porque: 'Aclara el malentendido, reconoce lo que tiene de cierto la queja de Raúl y vuelve al punto concreto con una pregunta.' },
                { texto: '«Vale, veo que estás molesto. ¿Paramos un momento y lo retomamos en un rato?»', valor: 'aceptable', porque: 'Si la tensión es alta, una pausa puede ser sensata. Pero si se usa demasiado pronto puede parecer que Ana evita el tema.' },
                { texto: '«¿Clientes? Si todos los proyectos los saco adelante yo.»', valor: 'mala', porque: 'Entra en la competición por quién hace más. La conversación se convierte en una discusión sobre méritos.' },
              ],
            },
            {
              t: 'comparar',
              titulo: 'Cerrar con acuerdos',
              a: {
                titulo: 'Cierre vago',
                puntos: ['«Bueno, pues a ver si lo mejoramos.»', 'Nadie sabe qué cambia ni quién hace qué.', 'En dos semanas, todo sigue igual y la frustración es mayor.'],
              },
              b: {
                titulo: 'Cierre con acuerdo',
                puntos: ['«Entonces, tú llevas a los clientes A y B y yo a C y D desde el lunes.»', '«Lo revisamos el día 30 a ver cómo va.»', 'Quién, qué, desde cuándo y cuándo se revisa.'],
              },
            },
            {
              t: 'ordena',
              enunciado: 'Ordena las fases de una conversación difícil bien llevada.',
              items: [
                'Definir qué quieres conseguir y separar hechos de interpretaciones.',
                'Abrir el tema explicando por qué te importa e invitando a su versión.',
                'Escuchar su versión y resumirla para comprobar que la entiendes.',
                'Proponer opciones y negociar.',
                'Cerrar con un acuerdo concreto y una fecha de revisión.',
              ],
              explicacion: 'Preparar, abrir, escuchar, proponer y cerrar. Si en algún punto la conversación se tuerce, vuelves a escuchar y a resumir antes de seguir proponiendo.',
            },
            {
              t: 'reto',
              titulo: 'Prepara una conversación pendiente',
              texto: 'Elige una conversación que llevas tiempo aplazando. Escribe en una hoja: tu objetivo realista, los hechos (sin interpretación), cómo crees que lo ve la otra persona y tu frase de apertura. No hace falta tenerla esta semana: con prepararla ya darás el paso más difícil.',
            },
            {
              t: 'resumen',
              puntos: [
                'Toda conversación difícil tiene tres capas: qué pasó, emociones e identidad.',
                'Prepara un objetivo realista, los hechos y tu frase de apertura.',
                'Abre con el tema, por qué te importa y una invitación a su versión.',
                'Si se calienta, nombra lo que pasa y vuelve al objetivo.',
                'Cierra con un acuerdo concreto: quién, qué, cuándo y cuándo se revisa.',
              ],
            },
            {
              t: 'consolida',
              pregunta: '¿Cuál es la mejor forma de abrir una conversación difícil?',
              opciones: [
                '«Tenemos que hablar.» Y esperar a que el otro pregunte.',
                'Nombrar el tema, explicar por qué te importa e invitar a la otra persona a dar su versión.',
                'Empezar con todos los ejemplos de lo que ha hecho mal, para que vea que tienes razón.',
              ],
              ok: 1,
              explicacion: 'Una buena apertura da información, muestra un objetivo común y deja espacio al otro. La primera genera alarma sin contenido y la tercera provoca una defensa inmediata.',
            },
          ],
        },
      ],
    },
  ],
};
