export default [
  // 1 · Burla en la reunión
  {
    id: 'sim-burla-reunion', area: 'emocional', titulo: 'La broma delante del equipo', nivel: 1,
    resumen: 'Presentas los datos del mes y un compañero te deja en evidencia con una broma que hace reír a todos.',
    lecciones: ['calma-3', 'calma-5', 'estoicismo-4'],
    personajes: {
      dani: { nombre: 'Dani', rol: 'compañero de equipo', color: 'a' },
      lucia: { nombre: 'Lucía', rol: 'responsable del equipo', color: 'b' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Reunión de los lunes. Estás presentando las cifras del mes delante de ocho personas. Dani se echa hacia atrás en la silla.',
        dialogo: [
          { quien: 'dani', dice: 'Bueno, viniendo de quien confundió las columnas el mes pasado, yo lo revisaría dos veces.', gesto: 'sonríe de lado' },
          { quien: 'lucia', dice: '…', gesto: 'se le escapa media sonrisa mientras varios se ríen' },
        ],
        opciones: [
          { texto: '«¿Y tú qué? Que tu último informe lo tuvo que rehacer Lucía.»', va: 'n_ataque', marca: 'impulso' },
          { texto: 'Respiras. «Lo del mes pasado está corregido. Sigo con los datos de este.»', va: 'n_sigue', marca: 'calma' },
          { texto: '«Dani, eso sobra. Si tienes dudas sobre los datos, dilas.»', va: 'n_frena', marca: 'firmeza' },
          { texto: 'Te ríes con los demás y sigues como si nada.', va: 'n_rie', marca: 'evasion' },
        ],
      },
      n_ataque: {
        escena: 'Las risas se cortan en seco. Alguien mira la mesa. Dani se pone rojo.',
        dialogo: [
          { quien: 'dani', dice: 'Vaya, alguien se ha levantado con el pie izquierdo.', gesto: 'levanta las manos' },
          { quien: 'lucia', dice: 'Vamos a calmarnos los dos, por favor.', gesto: 'mira el reloj' },
        ],
        opciones: [
          { texto: '«No, ya está bien de tus gracietas a mi costa.»', va: 'f_escalada', marca: 'impulso' },
          { texto: '«Tienes razón, Lucía. Me he pasado. Sigo con los datos.»', va: 'n_despues', marca: 'calma' },
        ],
      },
      n_sigue: {
        escena: 'Pasas a la siguiente diapositiva. La sala vuelve a atender, pero Dani no suelta el tema.',
        dialogo: [
          { quien: 'dani', dice: 'Vale, vale. Pero yo por si acaso tengo la calculadora a mano.', gesto: 'agita el móvil' },
          { quien: 'lucia', dice: '…', gesto: 'te mira, esperando a ver qué haces' },
        ],
        opciones: [
          { texto: '«Revisados están. Si ves algo concreto, dímelo y lo miramos.»', va: 'f_solido', marca: 'firmeza' },
          { texto: 'No respondes y continúas con el mismo tono.', va: 'n_despues', marca: 'calma' },
          { texto: '«Mira, si quieres presentar tú, adelante.»', va: 'f_tension', marca: 'impulso' },
        ],
      },
      n_frena: {
        escena: 'Silencio corto. Nadie esperaba que contestaras. Dani se encoge de hombros.',
        dialogo: [
          { quien: 'dani', dice: 'Era broma, hombre. Qué sensible.', gesto: 'busca complicidad con la mirada' },
        ],
        opciones: [
          { texto: '«Puede ser broma, pero en una reunión resta. Sigo.»', va: 'f_solido', marca: 'firmeza' },
          { texto: '«Sensible no. Me cansa que siempre sea a mi costa.»', va: 'f_tension', marca: 'impulso' },
          { texto: 'Lo dejas ahí y continúas. Ya hablarás con él después.', va: 'n_despues', marca: 'calma' },
        ],
      },
      n_rie: {
        escena: 'Te ríes y sigues. Funciona: la presentación avanza. Pero diez minutos después, cuando das otra cifra, Dani repite la jugada.',
        dialogo: [
          { quien: 'dani', dice: '¿Seguro? Que ya sabemos cómo va esto.', gesto: 'guiña un ojo al de al lado' },
        ],
        opciones: [
          { texto: 'Lo aguantas ahora y decides hablar con él al salir.', va: 'n_despues', marca: 'calma' },
          { texto: 'Vuelves a sonreír. Total, es su forma de ser.', va: 'f_evasion', marca: 'evasion' },
        ],
      },
      n_despues: {
        escena: 'Al acabar, coincides con Dani en la máquina de café. Está algo incómodo.',
        dialogo: [
          { quien: 'dani', dice: 'Oye, lo de antes era de broma, ¿eh? No te lo tomes a mal.', gesto: 'remueve el café sin mirarte' },
        ],
        opciones: [
          { texto: '«Lo sé, pero delante del equipo me deja mal. Si ves un fallo, dímelo a mí.»', va: 'f_privado', marca: 'firmeza' },
          { texto: '«Ya, tranquilo, no pasa nada.»', va: 'f_evasion', marca: 'evasion' },
          { texto: '«Pues no tiene ninguna gracia, que lo sepas.»', va: 'f_tension', marca: 'impulso' },
        ],
      },
      f_escalada: {
        final: {
          titulo: 'La reunión se convierte en pelea',
          valoracion: 'arriesgada',
          consecuencias: 'Lucía corta la reunión y os pide hablar a los dos por separado. Lo que el equipo recuerda no es la broma de Dani, sino tu reacción. Él ha pasado de provocador a víctima.',
          bien: ['Detectaste que la broma era un ataque y no quisiste dejarlo pasar.'],
          mejorar: ['Contraatacar con otra humillación iguala el terreno: ya no hay una persona fuera de tono, sino dos.', 'Cuando la mediadora te ofrece una salida, aprovecharla no es perder.'],
          alternativa: 'Un límite breve y sin ataque («Eso sobra; si hay dudas, dilas») marca la línea sin darle a Dani un motivo para quejarse.',
          conceptos: ['Escalada emocional', 'Secuestro emocional'],
        },
      },
      f_tension: {
        final: {
          titulo: 'Se nota que te ha tocado',
          valoracion: 'arriesgada',
          consecuencias: 'No hay bronca, pero la frase sale con un filo que todo el mundo percibe. Dani se queda con la sensación de que te afecta, y eso hace más probable que repita. El ambiente con él queda tenso unos días.',
          bien: ['Expresaste que no te parecía bien, en lugar de tragártelo.'],
          mejorar: ['El contenido era razonable; el tono, no. Cuando el tono delata enfado, el mensaje que llega es «me has herido», no «esto no se hace».', 'Una pausa de dos segundos antes de hablar baja mucho la temperatura de la frase.'],
          alternativa: 'La misma idea con voz neutra y una petición concreta: «Si ves un error, dímelo y lo miramos».',
          conceptos: ['Pausa antes de responder'],
        },
      },
      f_solido: {
        final: {
          titulo: 'Límite claro y la reunión sigue',
          valoracion: 'solida',
          consecuencias: 'Contestas una vez, sin subir el tono, y vuelves al trabajo. Dani se queda sin público: o pone una objeción real o se calla. Lucía toma nota de que mantienes el control cuando te presionan.',
          bien: ['Separaste la crítica válida (revisar datos) de la burla, y respondiste solo a lo útil.', 'No le diste más tiempo del necesario.'],
          mejorar: ['Si es un patrón, una frase en público no basta: conviene hablarlo luego en privado.'],
          alternativa: 'Esta es una de las mejores respuestas posibles. Completarla con una conversación a solas evita que se repita.',
          conceptos: ['Responder al contenido, no al ataque', 'Dicotomía del control'],
        },
      },
      f_privado: {
        final: {
          titulo: 'Lo hablas donde toca',
          valoracion: 'solida',
          consecuencias: 'Sin público, Dani no necesita quedar bien. Se disculpa a medias, pero las bromas se reducen. Has puesto el límite sin convertirlo en un espectáculo.',
          bien: ['Elegiste el momento y el sitio para el límite.', 'Le diste una alternativa concreta: decírtelo a ti.'],
          mejorar: ['En la reunión, el equipo vio que no respondías. Si vuelve a pasar delante de todos, una frase breve también allí refuerza el mensaje.'],
          alternativa: 'Combinar una frase corta en la reunión («Eso sobra, sigo») con esta conversación privada es lo más completo.',
          conceptos: ['Elegir el momento', 'Asertividad'],
        },
      },
      f_evasion: {
        final: {
          titulo: 'Paz por fuera, peso por dentro',
          valoracion: 'razonable',
          consecuencias: 'La reunión acaba sin incidentes y no hay ningún conflicto abierto. Pero Dani ha aprendido que hacer bromas a tu costa sale gratis, y tú te vas a casa dándole vueltas.',
          bien: ['No te dejaste arrastrar por la provocación y mantuviste la reunión en marcha.'],
          mejorar: ['Dejar pasar una broma aislada es sensato; dejar pasar un patrón lo refuerza.', 'Si sigues pensando en ello por la noche, es que no estaba resuelto.'],
          alternativa: 'Mantener la calma está bien; añadir un límite, aunque sea en privado, evita que se repita.',
          conceptos: ['Evitación', 'Refuerzo de conductas'],
        },
      },
    },
  },

  // 2 · La pulla en el grupo de amigos
  {
    id: 'sim-pulla-amigos', area: 'emocional', titulo: 'El comentario que duele en la cena', nivel: 2,
    resumen: 'Una discusión entre amistades sobre el viaje sube de tono y alguien te lanza un comentario personal.',
    lecciones: ['calma-5', 'calma-6', 'estoicismo-4'],
    personajes: {
      sergio: { nombre: 'Sergio', rol: 'amigo de hace años', color: 'a' },
      irene: { nombre: 'Irene', rol: 'amiga del grupo', color: 'b' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Cena en casa de Irene. Lleváis media hora discutiendo cómo repartir los gastos del viaje. Propones bajar el presupuesto y Sergio pierde la paciencia.',
        dialogo: [
          { quien: 'sergio', dice: 'Tú de dinero mejor no opines, que con tus curros de tres meses…', gesto: 'deja el tenedor de golpe' },
          { quien: 'irene', dice: 'Sergio…', gesto: 'abre mucho los ojos' },
        ],
        opciones: [
          { texto: '«¿Y tú qué sabrás, que sigues viviendo de tus padres?»', va: 'n_guerra', marca: 'impulso' },
          { texto: 'Esperas unos segundos. «Eso ha sido personal. Volvamos al viaje.»', va: 'n_marca', marca: 'firmeza' },
          { texto: '«Voy a tomar el aire un momento.»', va: 'n_aire', marca: 'retirada' },
          { texto: '«¿Qué te pasa? Llevas toda la noche tenso.»', va: 'n_pregunta', marca: 'empatia' },
        ],
      },
      n_guerra: {
        escena: 'La mesa se queda helada. Sergio sube la voz y los demás miran sus platos.',
        dialogo: [
          { quien: 'sergio', dice: '¡Por lo menos yo no voy de listo dando lecciones!', gesto: 'se inclina hacia ti' },
          { quien: 'irene', dice: 'Parad ya, por favor. Los dos.', gesto: 'pone la mano en la mesa' },
        ],
        opciones: [
          { texto: '«Venga, di lo que piensas de mí de verdad.»', va: 'f_ruptura', marca: 'impulso' },
          { texto: '«Vale, paro. Esta noche esto no va a ningún sitio.»', va: 'n_dia', marca: 'calma' },
        ],
      },
      n_marca: {
        escena: 'Tu voz suena tranquila, y eso descoloca a Sergio más que un grito.',
        dialogo: [
          { quien: 'sergio', dice: 'Ah, claro, ahora no se puede decir nada.', gesto: 'resopla' },
          { quien: 'irene', dice: 'Se puede, pero eso ha sido feo, Sergio.', gesto: 'le mira seria' },
        ],
        opciones: [
          { texto: '«Se puede decir todo, pero no así. Lo del viaje, mejor con números.»', va: 'f_limite', marca: 'firmeza' },
          { texto: '«Da igual. Haced lo que queráis con el viaje.»', va: 'f_enquistado', marca: 'evasion' },
        ],
      },
      n_aire: {
        escena: 'En el balcón el corazón te va a mil. Al minuto sale Irene.',
        dialogo: [
          { quien: 'irene', dice: '¿Estás bien? Se ha pasado mucho.', gesto: 'cierra la puerta detrás' },
        ],
        opciones: [
          { texto: '«Me ha dolido. Dame un minuto y entro a decírselo con calma.»', va: 'n_vuelta', marca: 'calma' },
          { texto: '«Me voy a casa. Dile que no me encontraba bien.»', va: 'f_retirada', marca: 'retirada' },
          { texto: '«Es que siempre es igual. Es un imbécil.»', va: 'f_enquistado', marca: 'impulso' },
        ],
      },
      n_vuelta: {
        escena: 'Vuelves a la mesa. Sergio te mira de reojo; parece que también ha tenido tiempo de pensar.',
        dialogo: [
          { quien: 'sergio', dice: 'Oye… me he pasado, ¿no?', gesto: 'se rasca la nuca' },
        ],
        opciones: [
          { texto: '«Sí. Me ha tocado. Pero vamos a cerrar lo del viaje.»', va: 'f_limite', marca: 'firmeza' },
          { texto: '«Bastante. Pero bueno, yo también estaba en tensión.»', va: 'f_reparacion', marca: 'empatia' },
        ],
      },
      n_pregunta: {
        escena: 'Sergio se queda sin saber qué decir. No esperaba una pregunta.',
        dialogo: [
          { quien: 'sergio', dice: 'Nada… Bueno, que me han bajado el sueldo y este viaje me está agobiando.', gesto: 'baja la mirada' },
          { quien: 'irene', dice: 'Haberlo dicho, hombre.', gesto: 'suaviza el gesto' },
        ],
        opciones: [
          { texto: '«Pues dilo así, sin pagarla conmigo. Busquemos algo más barato.»', va: 'f_reparacion', marca: 'empatia' },
          { texto: '«Lo entiendo, pero lo que me has dicho ha sido muy feo.»', va: 'f_limite', marca: 'firmeza' },
        ],
      },
      n_dia: {
        escena: 'La cena termina rara. Al día siguiente te llega un mensaje de Sergio.',
        dialogo: [
          { quien: 'sergio', dice: 'Lo de ayer se nos fue de las manos.', gesto: 'mensaje de texto' },
        ],
        opciones: [
          { texto: '«Por las dos partes. A mí me dolió lo del trabajo, y yo tampoco estuve bien.»', va: 'f_reparacion', marca: 'empatia' },
          { texto: 'No contestas. Ya se le pasará.', va: 'f_enquistado', marca: 'evasion' },
        ],
      },
      f_ruptura: {
        final: {
          titulo: 'La cena se rompe',
          valoracion: 'arriesgada',
          consecuencias: 'Sergio suelta cosas que llevaba tiempo guardando y tú respondes igual. Irene acaba pidiendo que os vayáis. El viaje queda en el aire y el grupo se divide sobre quién tenía razón.',
          bien: ['Te diste cuenta de que había algo de fondo entre vosotros.'],
          mejorar: ['Pedir «la verdad» en plena ira solo saca la versión más dura de cada uno.', 'Responder a lo personal con lo personal duplicó el daño.'],
          alternativa: 'Nombrar el golpe sin devolverlo («eso ha sido personal») o hacer una pausa habría dejado la conversación de fondo para otro momento.',
          conceptos: ['Escalada emocional', 'Ventana de tolerancia'],
        },
      },
      f_limite: {
        final: {
          titulo: 'Límite marcado, la amistad sigue',
          valoracion: 'solida',
          consecuencias: 'Dejas claro que el comentario no estaba bien sin convertirlo en un juicio contra Sergio. El grupo vuelve al tema y el viaje se cierra con un presupuesto que os sirve a todos.',
          bien: ['Nombraste el ataque sin devolverlo.', 'Volviste al problema real: el dinero del viaje.'],
          mejorar: ['Si notas que Sergio arrastra algo, preguntarle más tarde a solas puede evitar que se repita.'],
          alternativa: 'Muy buena salida. A veces, además, conviene preguntar qué hay detrás del enfado del otro.',
          conceptos: ['Asertividad', 'Separar persona y problema'],
        },
      },
      f_reparacion: {
        final: {
          titulo: 'Lo que había debajo',
          valoracion: 'solida',
          consecuencias: 'Al entender qué le pasaba a Sergio, el conflicto deja de ser entre vosotros y pasa a ser un problema compartido. El comentario no queda olvidado, pero sí entendido, y la relación sale reforzada.',
          bien: ['Buscaste la causa del enfado en lugar de quedarte con la forma.', 'Reconociste tu parte sin quitarle a él la suya.'],
          mejorar: ['Entender no es justificar: si algo te dolió, merece la pena decirlo con claridad, aunque sea más tarde.'],
          alternativa: 'Comprender y nombrar el daño a la vez es el equilibrio más difícil y más útil.',
          conceptos: ['Empatía', 'Lo que hay detrás del ataque'],
        },
      },
      f_retirada: {
        final: {
          titulo: 'Te retiras a tiempo',
          valoracion: 'razonable',
          consecuencias: 'Te vas antes de decir algo de lo que arrepentirte. Esa noche no pasa nada más, pero el tema queda pendiente y el grupo se queda con una versión a medias.',
          bien: ['Reconociste tu nivel de activación y te apartaste antes de estallar.'],
          mejorar: ['Retirarse funciona como pausa, no como solución. Con amistades cercanas, si no vuelves al tema, se convierte en distancia.', 'La excusa de «no me encontraba bien» oculta lo importante.'],
          alternativa: 'Irte estaba bien; escribir al día siguiente («ayer me dolió lo que dijiste») habría cerrado el círculo.',
          conceptos: ['Tiempo muerto', 'Evitación'],
        },
      },
      f_enquistado: {
        final: {
          titulo: 'Queda enquistado',
          valoracion: 'arriesgada',
          consecuencias: 'No hay bronca, pero tampoco cierre. Sergio no sabe si estás bien o no, y tú te quedas con el comentario dentro. En las siguientes quedadas hay una incomodidad que nadie nombra.',
          bien: ['Evitaste una escalada en caliente.'],
          mejorar: ['Desentenderte o desahogarte contra él a sus espaldas no resuelve nada: solo lo aplaza.', 'Lo que no se dice suele salir después, y peor.'],
          alternativa: 'Una frase corta y honesta, en el momento o al día siguiente, habría bastado para cerrarlo.',
          conceptos: ['Resentimiento', 'Evitación'],
        },
      },
    },
  },

  // 3 · Insulto en la cola
  {
    id: 'sim-insulto-cola', area: 'emocional', titulo: 'El insulto en la cola del súper', nivel: 1,
    resumen: 'Un desconocido cree que te has colado y te insulta delante de todo el mundo.',
    lecciones: ['calma-4', 'calma-6', 'estoicismo-2'],
    personajes: {
      senor: { nombre: 'Señor de la cola', rol: 'cliente con prisa', color: 'a' },
      cajera: { nombre: 'Cajera', rol: 'trabajadora del súper', color: 'b' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Habías dejado el carro en la cola para ir a por pan. Al volver, un hombre de unos cincuenta años te corta el paso.',
        dialogo: [
          { quien: 'senor', dice: 'Muy bonito, colándose. Gilipollas, que aquí hay cola.', gesto: 'te señala con el dedo' },
        ],
        opciones: [
          { texto: '«Gilipollas tú. Yo estaba aquí antes.»', va: 'n_choque', marca: 'impulso' },
          { texto: '«Creo que hay un malentendido: estaba aquí, fui a por pan.»', va: 'n_explica', marca: 'calma' },
          { texto: 'No dices nada y te pones detrás de él.', va: 'n_cedes', marca: 'retirada' },
          { texto: 'Miras el móvil como si no fuera contigo.', va: 'n_ignora', marca: 'evasion' },
        ],
      },
      n_choque: {
        escena: 'El hombre se gira del todo hacia ti. La gente de la cola se aparta un poco.',
        dialogo: [
          { quien: 'senor', dice: '¿Qué has dicho? Repítelo.', gesto: 'da un paso hacia ti' },
          { quien: 'cajera', dice: 'Por favor, señores, aquí no.', gesto: 'levanta la vista del datáfono' },
        ],
        opciones: [
          { texto: 'Das un paso al frente. «Lo que has oído.»', va: 'f_pelea', marca: 'impulso' },
          { texto: 'Retrocedes un paso. «Mira, no merece la pena. Pasa tú.»', va: 'f_ceder', marca: 'retirada' },
        ],
      },
      n_explica: {
        escena: 'El hombre no parece convencido, pero baja un poco la mano.',
        dialogo: [
          { quien: 'senor', dice: 'Ya. Todos vais «a por pan».', gesto: 'tuerce la boca' },
          { quien: 'cajera', dice: 'Es verdad, estaba aquí. Lo he visto.', gesto: 'asiente hacia ti' },
        ],
        opciones: [
          { texto: '«Gracias. Si tiene prisa, pase usted, no pasa nada.»', va: 'f_desactivar', marca: 'calma' },
          { texto: '«Y el insulto se lo podía haber ahorrado.»', va: 'n_remate', marca: 'firmeza' },
        ],
      },
      n_remate: {
        escena: 'El hombre se da la vuelta hacia la caja, murmurando.',
        dialogo: [
          { quien: 'senor', dice: 'Encima…', gesto: 'niega con la cabeza' },
        ],
        opciones: [
          { texto: 'Lo dejas ahí. Ya has dicho lo que querías.', va: 'f_limite', marca: 'calma' },
          { texto: '«¿Encima qué? Dilo en voz alta.»', va: 'f_pelea', marca: 'impulso' },
        ],
      },
      n_cedes: {
        escena: 'Te colocas detrás. Él sigue murmurando sobre «la gente de hoy». Notas el calor subiendo por el cuello.',
        dialogo: [
          { quien: 'senor', dice: 'Es que no tienen vergüenza…', gesto: 'habla para los de alrededor' },
        ],
        opciones: [
          { texto: 'Respiras despacio. Dentro de cinco minutos esto no importará.', va: 'f_ceder', marca: 'calma' },
          { texto: '«Oiga, ya está bien, ¿eh? Maleducado.»', va: 'n_choque', marca: 'impulso' },
        ],
      },
      n_ignora: {
        escena: 'Tu silencio le enciende más. Ahora toda la cola mira.',
        dialogo: [
          { quien: 'senor', dice: '¡Encima pasa de mí! ¡Que te estoy hablando!', gesto: 'alza la voz' },
        ],
        opciones: [
          { texto: 'Le miras. «Estaba aquí antes. Fui a por pan.»', va: 'n_explica', marca: 'calma' },
          { texto: 'Sigues sin mirarle.', va: 'f_ignorar', marca: 'evasion' },
        ],
      },
      f_pelea: {
        final: {
          titulo: 'Al borde de las manos',
          valoracion: 'arriesgada',
          consecuencias: 'Os gritáis a un palmo. Llega el vigilante y os separa. Sales del súper con el pulso disparado, sin compra y con la escena grabada en el móvil de alguien.',
          bien: ['Sabías que tenías razón sobre el turno.'],
          mejorar: ['Con un desconocido no hay relación que proteger ni nada que ganar: solo riesgo.', 'Responder al insulto con otro insulto le dio a él el combate que buscaba.'],
          alternativa: 'Una explicación breve y neutra, o directamente cederle el sitio, habría cortado la escalada en segundos.',
          conceptos: ['Escalada emocional', 'Lo que depende de ti'],
        },
      },
      f_desactivar: {
        final: {
          titulo: 'Desactivado sin perder nada',
          valoracion: 'solida',
          consecuencias: 'El hombre se queda sin argumentos y pasa delante algo cortado. Tú pierdes dos minutos y ganas toda la tarde sin rumiar.',
          bien: ['Explicaste los hechos sin entrar al insulto.', 'Cederle el turno le quitó el motivo del enfado.'],
          mejorar: ['Ceder no es obligatorio: si tuvieras prisa, mantener tu sitio con la misma calma también sería válido.'],
          alternativa: 'Es una de las mejores salidas. El insulto dice más de su día que de ti.',
          conceptos: ['Dicotomía del control', 'No tomárselo como algo personal'],
        },
      },
      f_limite: {
        final: {
          titulo: 'Dices lo justo y paras',
          valoracion: 'solida',
          consecuencias: 'Señalaste que el insulto sobraba y no entraste al último murmullo. Él paga y se va. Tú te quedas con la sensación de haberte respetado sin montar una escena.',
          bien: ['Pusiste un límite con una sola frase.', 'Supiste cuándo dejarlo.'],
          mejorar: ['Con desconocidos alterados, a veces ni siquiera ese límite compensa: valora si te deja mejor o solo alarga el roce.'],
          alternativa: 'Igual de válido habría sido no mencionar el insulto. Ambas opciones son razonables; la clave es no ir más allá.',
          conceptos: ['Asertividad', 'Saber parar'],
        },
      },
      f_ceder: {
        final: {
          titulo: 'Le dejas el sitio',
          valoracion: 'razonable',
          consecuencias: 'El conflicto termina ahí. Pagas un poco más tarde y él se va con su enfado a otra parte. Si al salir notas calma por dentro, ha sido una buena elección; si lo rumias toda la tarde, quizá no tanto.',
          bien: ['Elegiste no invertir energía en alguien que no volverás a ver.', 'Rebajaste la tensión física.'],
          mejorar: ['Ceder es sólido cuando es una decisión; es evasivo cuando nace del miedo y luego te pesa.'],
          alternativa: 'Una frase neutra antes de ceder («estaba aquí, pero pase») te deja con la verdad dicha y sin pelea.',
          conceptos: ['Retirada estratégica', 'Lo que depende de ti'],
        },
      },
      f_ignorar: {
        final: {
          titulo: 'El silencio que no calma',
          valoracion: 'razonable',
          consecuencias: 'Él sigue protestando un rato hasta que la cajera le atiende. No pasa nada grave, pero la escena se alarga y toda la cola lo vive contigo.',
          bien: ['No entraste al insulto ni subiste la tensión.'],
          mejorar: ['Ignorar funciona con provocaciones sueltas; con alguien que cree que le has faltado al respeto, suele encenderlo más.', 'Una frase de hechos le quita gasolina más rápido que el silencio.'],
          alternativa: 'Mirarle un segundo y explicar el malentendido habría cortado la escena antes.',
          conceptos: ['Leer la situación'],
        },
      },
    },
  },

  // 4 · El suspenso y el comentario sin tacto
  {
    id: 'sim-suspenso-casa', area: 'fortaleza', titulo: 'Suspendes y te lo dicen mal', nivel: 2,
    resumen: 'Tras meses de estudio suspendes un examen importante y, en la cena, alguien de tu familia opina sin ningún tacto.',
    lecciones: ['disciplina-3', 'disciplina-4'],
    personajes: {
      madre: { nombre: 'Tu madre', rol: 'familia', color: 'a' },
      alex: { nombre: 'Álex', rol: 'tu hermano', color: 'b' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Hoy han salido las notas del examen al que llevas ocho meses dedicando las tardes. No has aprobado. En la cena, tu madre saca el tema.',
        dialogo: [
          { quien: 'madre', dice: 'Ya te dije que estudiar por las noches no servía. Tu prima lo sacó a la primera.', gesto: 'sirve la sopa sin mirarte' },
          { quien: 'alex', dice: '…', gesto: 'te mira de reojo' },
        ],
        opciones: [
          { texto: '«¡Pues que venga mi prima a estudiar por mí! Siempre igual.»', va: 'n_bronca', marca: 'impulso' },
          { texto: '«Hoy no quiero hablar de cómo lo hice. Necesito digerirlo.»', va: 'n_pausa', marca: 'firmeza' },
          { texto: 'Te levantas sin decir nada y te encierras en tu cuarto.', va: 'n_cuarto', marca: 'retirada' },
          { texto: '«Igual tienes razón. Igual no valgo para esto.»', va: 'n_hundirse', marca: 'evasion' },
        ],
      },
      n_bronca: {
        escena: 'Tu madre deja el cazo en la mesa. Se le nota dolida.',
        dialogo: [
          { quien: 'madre', dice: 'Encima que me preocupo por ti…', gesto: 'se le quiebra la voz' },
          { quien: 'alex', dice: 'Mamá, hoy déjalo, ¿vale?', gesto: 'le toca el brazo' },
        ],
        opciones: [
          { texto: '«Perdona. Es que hoy estoy muy mal.»', va: 'n_semana', marca: 'calma' },
          { texto: 'Te levantas y te vas dando un portazo.', va: 'f_portazo', marca: 'impulso' },
        ],
      },
      n_pausa: {
        escena: 'Tu madre se queda un momento sin saber qué hacer.',
        dialogo: [
          { quien: 'madre', dice: 'Vale, vale… Solo quería ayudar.', gesto: 'baja la vista' },
          { quien: 'alex', dice: '¿Me pasas el pan?', gesto: 'intenta cambiar de ambiente' },
        ],
        opciones: [
          { texto: '«Lo sé. Mañana te cuento con calma, ¿vale?»', va: 'n_semana', marca: 'empatia' },
          { texto: 'Le pasas el pan y cambias de tema.', va: 'n_semana', marca: 'calma' },
        ],
      },
      n_cuarto: {
        escena: 'En la cama, el pensamiento se repite: «ocho meses tirados». Vibra el móvil.',
        dialogo: [
          { quien: 'alex', dice: '¿Puedo pasar?', gesto: 'mensaje desde el pasillo' },
        ],
        opciones: [
          { texto: '«Pasa.»', va: 'n_alex', marca: 'empatia' },
          { texto: '«Hoy no. Necesito estar a solas.»', va: 'n_semana', marca: 'retirada' },
        ],
      },
      n_alex: {
        escena: 'Álex se sienta en el borde de la cama.',
        dialogo: [
          { quien: 'alex', dice: 'Mamá es así, no lo dice por mal. ¿Qué vas a hacer?', gesto: 'juega con el cordón de la sudadera' },
        ],
        opciones: [
          { texto: '«Aún no lo sé. Esta semana descanso y luego miro qué falló.»', va: 'n_semana', marca: 'analisis' },
          { texto: '«Nada. Lo dejo.»', va: 'f_abandono', marca: 'impulso' },
        ],
      },
      n_hundirse: {
        escena: 'Tu madre no esperaba esa respuesta. Álex deja la cuchara.',
        dialogo: [
          { quien: 'madre', dice: 'No, hombre, yo no he dicho eso…', gesto: 'se le borra la seguridad de la cara' },
          { quien: 'alex', dice: 'A ver, ¿cuánto has sacado en cada parte?', gesto: 'saca el móvil' },
        ],
        opciones: [
          { texto: 'Miras las notas con Álex, parte por parte.', va: 'n_semana', marca: 'analisis' },
          { texto: '«Da igual la nota. Lo dejo.»', va: 'f_abandono', marca: 'impulso' },
        ],
      },
      n_semana: {
        escena: 'Ha pasado una semana. Ya con la cabeza más fría, has revisado las notas: dos partes aprobadas y la tercera suspendida por cuatro décimas. Tu madre pregunta en el desayuno.',
        dialogo: [
          { quien: 'madre', dice: '¿Y ahora qué vas a hacer?', gesto: 'esta vez te mira de frente' },
        ],
        opciones: [
          { texto: '«Me presento a la próxima. Voy a cambiar cómo preparo la tercera parte.»', va: 'f_ajuste', marca: 'analisis' },
          { texto: '«Me presento, pero a mi manera. Los consejos, cuando los pida.»', va: 'f_limite', marca: 'firmeza' },
          { texto: '«Me tomo un par de meses de descanso y luego decido.»', va: 'f_pausa', marca: 'retirada' },
        ],
      },
      f_portazo: {
        final: {
          titulo: 'Dos heridas en vez de una',
          valoracion: 'arriesgada',
          consecuencias: 'Al dolor del suspenso se suma la pelea en casa. Pasas la noche entre la rabia y la culpa, y al día siguiente toca arreglar lo de tu madre antes de poder pensar en el examen.',
          bien: ['Tu enfado tenía motivo: el comentario fue injusto en un mal momento.'],
          mejorar: ['El portazo descarga en el momento, pero alarga el malestar.', 'Cuando estás en carne viva, decir «hoy no puedo hablar de esto» protege más que atacar.'],
          alternativa: 'Pedir espacio de forma explícita te habría ahorrado la segunda pelea.',
          conceptos: ['Secuestro emocional', 'Frustración'],
        },
      },
      f_abandono: {
        final: {
          titulo: 'Decidir en caliente',
          valoracion: 'arriesgada',
          consecuencias: 'Lo dejas esa misma noche. Días después ves que te faltaban cuatro décimas en una parte, y la decisión empieza a pesarte. Quizá dejarlo era una opción válida, pero no tomada así.',
          bien: ['Te permitiste reconocer lo mucho que te había afectado.'],
          mejorar: ['Las decisiones grandes tomadas en el pico del dolor suelen confundir «me duele» con «no puedo».', 'Mirar los datos antes de decidir cambia la foto.'],
          alternativa: 'Darte unos días y luego decidir con las notas delante, sea cual sea la decisión.',
          conceptos: ['Indefensión aprendida', 'Fracaso como información'],
        },
      },
      f_ajuste: {
        final: {
          titulo: 'El fallo como información',
          valoracion: 'solida',
          consecuencias: 'Conviertes el suspenso en un diagnóstico: sabes qué parte falla y qué vas a cambiar. Tu madre, al ver un plan, se relaja y deja de opinar sobre cómo estudias.',
          bien: ['Separaste el resultado de tu valía y te quedaste con lo útil.', 'Un cambio concreto vale más que «esforzarme más».'],
          mejorar: ['Ojo con volver a la carga sin descanso: el cansancio acumulado también pesa.'],
          alternativa: 'Esta es una de las salidas más sólidas. Añadir una semana real de descanso la hace sostenible.',
          conceptos: ['Fracaso como información', 'Mentalidad de crecimiento'],
        },
      },
      f_limite: {
        final: {
          titulo: 'Sigues, y pones límites',
          valoracion: 'razonable',
          consecuencias: 'Tu madre entiende el mensaje, aunque le cuesta. Sigues adelante con más espacio, pero todavía sin tener claro qué cambiar en la parte que falló.',
          bien: ['Protegiste tu proceso de comentarios que no te ayudan.', 'No dejaste que la opinión de otra persona decidiera por ti.'],
          mejorar: ['Poner límites está bien, pero no sustituye al análisis de qué falló.', 'A veces, entre los consejos sin tacto, hay alguna idea aprovechable.'],
          alternativa: 'Combinar el límite con un plan concreto para la tercera parte.',
          conceptos: ['Asertividad', 'Locus de control'],
        },
      },
      f_pausa: {
        final: {
          titulo: 'Parar para decidir bien',
          valoracion: 'razonable',
          consecuencias: 'Te das un respiro. Duermes mejor y recuperas tiempo para otras cosas. Si dentro de dos meses vuelves con un plan, habrá sido una pausa sabia; si no vuelves a mirarlo, habrá sido una huida lenta.',
          bien: ['Reconociste el desgaste en lugar de forzar.', 'Pusiste fecha a la decisión, en vez de dejarla en el aire.'],
          mejorar: ['Fíjate en si el descanso te acerca a decidir o te sirve para no pensar.'],
          alternativa: 'Una pausa con un recordatorio concreto (un día del calendario para decidir) es la versión más sólida de esta opción.',
          conceptos: ['Descanso estratégico', 'Fracaso como información'],
        },
      },
    },
  },

  // 5 · El dinero que no vuelve
  {
    id: 'sim-deuda-amigo', area: 'comunicacion', titulo: 'Los 300 euros de Hugo', nivel: 2,
    resumen: 'Un amigo te debe dinero desde hace meses y acaba de volver de un concierto caro.',
    lecciones: ['expresarse-5', 'expresarse-6'],
    personajes: {
      hugo: { nombre: 'Hugo', rol: 'amigo', color: 'a' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Hace cuatro meses le dejaste 300 € a Hugo para el alquiler. No ha vuelto a mencionarlo. Hoy tomáis algo y te enseña fotos del festival del fin de semana.',
        dialogo: [
          { quien: 'hugo', dice: '¡Fue brutal! Las entradas carísimas, pero mereció la pena.', gesto: 'pasa fotos en el móvil' },
        ],
        opciones: [
          { texto: '«Ya, para festivales sí hay, pero para devolverme lo mío no.»', va: 'n_pulla', marca: 'impulso' },
          { texto: '«Oye, quería hablarte de los 300 €. Me vendrían bien este mes.»', va: 'n_directo', marca: 'firmeza' },
          { texto: '«¿Y qué tal vas de dinero últimamente?»', va: 'n_indirecta', marca: 'analisis' },
          { texto: 'No dices nada. Ya lo sacarás otro día.', va: 'n_callas', marca: 'evasion' },
        ],
      },
      n_pulla: {
        escena: 'Hugo deja de sonreír y bloquea el móvil.',
        dialogo: [
          { quien: 'hugo', dice: 'Vaya. Si tanta prisa tenías, haberlo dicho.', gesto: 'se echa hacia atrás' },
        ],
        opciones: [
          { texto: '«Tienes razón, debí decírtelo claro. Necesito que me los devuelvas. ¿Cuándo puedes?»', va: 'n_plazo', marca: 'calma' },
          { texto: '«No debería hacer falta decirlo.»', va: 'f_resentido', marca: 'impulso' },
        ],
      },
      n_directo: {
        escena: 'Hugo se pone algo rojo.',
        dialogo: [
          { quien: 'hugo', dice: 'Ostras, ya… Lo tengo en la cabeza, de verdad. Es que este mes voy justo.', gesto: 'se rasca la ceja' },
        ],
        opciones: [
          { texto: '«Lo entiendo. ¿Te va bien 100 al mes durante tres meses?»', va: 'n_plazo', marca: 'empatia' },
          { texto: '«Pues para el festival no ibas tan justo.»', va: 'f_resentido', marca: 'impulso' },
          { texto: '«Vale, vale, cuando puedas.»', va: 'f_aplazado', marca: 'evasion' },
        ],
      },
      n_indirecta: {
        escena: 'Hugo no pilla la indirecta.',
        dialogo: [
          { quien: 'hugo', dice: 'Bien, bien. Con el curro nuevo, mucho mejor.', gesto: 'sonríe y sigue con las fotos' },
        ],
        opciones: [
          { texto: '«Me alegro. Entonces, ¿me puedes devolver los 300?»', va: 'n_plazo', marca: 'firmeza' },
          { texto: 'Lo dejas estar. Ya caerá.', va: 'f_aplazado', marca: 'evasion' },
        ],
      },
      n_callas: {
        escena: 'Tres semanas después, Hugo te escribe.',
        dialogo: [
          { quien: 'hugo', dice: 'Oye, ¿me dejas 50 hasta el viernes? Porfa.', gesto: 'mensaje con un emoji de manos juntas' },
        ],
        opciones: [
          { texto: '«Antes tendríamos que cerrar lo de los 300, ¿no?»', va: 'n_plazo', marca: 'firmeza' },
          { texto: 'Se los dejas.', va: 'f_aplazado', marca: 'evasion' },
          { texto: '«¿En serio? ¿Con lo que ya me debes?»', va: 'f_resentido', marca: 'impulso' },
        ],
      },
      n_plazo: {
        escena: 'Hugo suspira. Se le ve incómodo, pero no a la defensiva.',
        dialogo: [
          { quien: 'hugo', dice: 'Tienes razón, lo he ido dejando. Te hago 100 ahora y el resto a final de mes.', gesto: 'abre la app del banco' },
        ],
        opciones: [
          { texto: '«Perfecto. Gracias por tomártelo bien.»', va: 'f_acuerdo', marca: 'calma' },
          { texto: '«Genial. Y si a final de mes no llegas, avísame antes, ¿vale?»', va: 'f_claro', marca: 'firmeza' },
        ],
      },
      f_resentido: {
        final: {
          titulo: 'El reproche se come la conversación',
          valoracion: 'arriesgada',
          consecuencias: 'Hugo se siente atacado y responde a la defensiva. Acaba devolviéndote el dinero semanas después, de golpe y en frío. La deuda se salda, pero la amistad queda tocada.',
          bien: ['El enfado tenía base: llevabas meses esperando.'],
          mejorar: ['El reproche habla del pasado; la petición, de lo que necesitas. Solo la petición mueve a la otra persona.', 'Comparar con sus gastos le pone a defenderse en lugar de a pagar.'],
          alternativa: 'Decirlo claro y pronto, con una propuesta de plazos, evita que el enfado se acumule.',
          conceptos: ['Petición frente a reproche', 'Comunicación no violenta'],
        },
      },
      f_aplazado: {
        final: {
          titulo: 'El tema sigue sin cerrarse',
          valoracion: 'arriesgada',
          consecuencias: 'Evitas la incomodidad de hoy, pero el dinero no vuelve y cada vez que ves a Hugo lo tienes en la cabeza. Él probablemente ni sabe que te molesta.',
          bien: ['Cuidaste el buen rollo del momento.'],
          mejorar: ['Esperar a que la otra persona «se dé cuenta» suele no funcionar: hay que decirlo.', 'Lo no dicho acaba saliendo como resentimiento.'],
          alternativa: 'Una frase directa y amable («quería hablarte de los 300 €») es incómoda diez segundos y te ahorra meses de rumiar.',
          conceptos: ['Evitación', 'Asertividad'],
        },
      },
      f_acuerdo: {
        final: {
          titulo: 'Asunto resuelto',
          valoracion: 'solida',
          consecuencias: 'Recibes la primera parte en el momento y el ambiente vuelve a ser normal enseguida. Has demostrado que se puede hablar de dinero sin romper nada.',
          bien: ['Hiciste una petición concreta.', 'Agradecer la respuesta refuerza la relación.'],
          mejorar: ['Sin acordar qué pasa si falla el segundo pago, podrías verte otra vez en la misma situación.'],
          alternativa: 'Muy buena salida. Dejar claro qué hacer si algo cambia la redondea.',
          conceptos: ['Petición concreta'],
        },
      },
      f_claro: {
        final: {
          titulo: 'Acuerdo con las reglas claras',
          valoracion: 'solida',
          consecuencias: 'Hugo paga la primera parte y, a final de mes, te escribe antes de que tengas que recordárselo. La conversación incómoda ha servido para que la próxima no haga falta.',
          bien: ['Pediste algo concreto y acordaste qué hacer si falla.', 'Lo hiciste sin reproche, mirando hacia delante.'],
          mejorar: ['Si notas que vuelve a retrasarse, no esperes otros cuatro meses para decirlo.'],
          alternativa: 'Esta es probablemente la salida más completa.',
          conceptos: ['Petición concreta', 'Acuerdos explícitos'],
        },
      },
    },
  },

  // 6 · Crítica justa e injusta a la vez
  {
    id: 'sim-critica-mixta', area: 'comunicacion', titulo: 'La crítica que es mitad verdad', nivel: 3,
    resumen: 'Tu jefa critica tu informe: tiene razón en el contenido, pero te culpa de un retraso que provocó ella.',
    lecciones: ['expresarse-4', 'estoicismo-3'],
    personajes: {
      carmen: { nombre: 'Carmen', rol: 'tu jefa', color: 'a' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Despacho de Carmen. El martes cambió el encargo del informe y tú lo entregaste el viernes, dos días más tarde de lo previsto. Ella tiene el documento impreso y lleno de rayas rojas.',
        dialogo: [
          { quien: 'carmen', dice: 'Las conclusiones no se sostienen y, encima, llegó tarde. Esperaba bastante más.', gesto: 'deja caer el informe en la mesa' },
        ],
        opciones: [
          { texto: '«¿Tarde? Si cambiaste el encargo hace nada.»', va: 'n_defensa', marca: 'impulso' },
          { texto: '«Vale. ¿Qué conclusiones ves más flojas?»', va: 'n_concreta', marca: 'analisis' },
          { texto: '«Lo siento. Lo rehago.»', va: 'n_traga', marca: 'evasion' },
          { texto: '«Entiendo. Antes de entrar en eso, lo del plazo quiero matizarlo.»', va: 'n_matiz', marca: 'firmeza' },
        ],
      },
      n_defensa: {
        escena: 'Carmen se endereza en la silla. El tono le ha sentado mal.',
        dialogo: [
          { quien: 'carmen', dice: 'No me vengas con excusas. Los demás entregaron a tiempo.', gesto: 'cruza los brazos' },
        ],
        opciones: [
          { texto: '«Así suena a excusa, perdona. Empecemos por las conclusiones y luego vemos el plazo.»', va: 'n_concreta', marca: 'calma' },
          { texto: '«No es una excusa, es lo que pasó.»', va: 'f_choque', marca: 'impulso' },
        ],
      },
      n_concreta: {
        escena: 'Carmen pasa páginas hasta una marcada en rojo.',
        dialogo: [
          { quien: 'carmen', dice: 'La tercera. Dices que las ventas bajan por el precio y no lo demuestras en ningún sitio.', gesto: 'señala el párrafo' },
        ],
        opciones: [
          { texto: '«Es verdad, ahí me faltan datos. Lo refuerzo para el jueves.»', va: 'n_plazo', marca: 'calma' },
          { texto: '«Bueno, es lo que pensamos todos en el equipo…»', va: 'f_debil', marca: 'evasion' },
        ],
      },
      n_matiz: {
        escena: 'Carmen arquea las cejas, pero te deja hablar.',
        dialogo: [
          { quien: 'carmen', dice: '¿Qué hay que matizar? Llegó tarde.', gesto: 'golpea la mesa con el bolígrafo' },
        ],
        opciones: [
          { texto: '«El encargo cambió el martes; con dos días no daba para contrastarlo todo. Dicho eso, ¿qué viste flojo?»', va: 'n_reconoce', marca: 'firmeza' },
          { texto: '«Que la culpa del retraso no es mía, sinceramente.»', va: 'f_choque', marca: 'impulso' },
        ],
      },
      n_reconoce: {
        escena: 'Carmen se queda un segundo callada. Revisa algo en su correo.',
        dialogo: [
          { quien: 'carmen', dice: 'Vale, lo del martes es verdad. Lo tendré en cuenta. ¿Y el contenido?', gesto: 'relaja los hombros' },
        ],
        opciones: [
          { texto: '«La tercera conclusión, lo sé: está floja. La refuerzo con datos.»', va: 'f_completo', marca: 'analisis' },
          { texto: '«El contenido creo que está bien.»', va: 'f_choque', marca: 'impulso' },
        ],
      },
      n_traga: {
        escena: 'Carmen asiente y vuelve a su pantalla. Sales del despacho con un nudo en el estómago.',
        dialogo: [
          { quien: 'carmen', dice: 'Bien. Y que no vuelva a pasar con los plazos.', gesto: 'ni levanta la vista' },
        ],
        opciones: [
          { texto: 'Al día siguiente vuelves: «¿Tienes cinco minutos? Quiero hablar de lo de ayer».', va: 'n_vuelta', marca: 'firmeza' },
          { texto: 'Lo dejas estar y rehaces todo el informe.', va: 'f_tragar', marca: 'evasion' },
        ],
      },
      n_vuelta: {
        escena: 'Carmen te mira con curiosidad. No esperaba verte de vuelta.',
        dialogo: [
          { quien: 'carmen', dice: 'Dime.', gesto: 'aparta el portátil' },
        ],
        opciones: [
          { texto: '«En la tercera conclusión tenías razón. Lo del plazo, en cambio, vino del cambio del martes. ¿Cómo lo hacemos la próxima vez?»', va: 'f_completo', marca: 'firmeza' },
          { texto: '«Nada, déjalo. Ya está.»', va: 'f_tragar', marca: 'evasion' },
        ],
      },
      n_plazo: {
        escena: 'Carmen parece satisfecha con la respuesta. Está a punto de dar la reunión por terminada.',
        dialogo: [
          { quien: 'carmen', dice: 'Bien. Pues para el jueves.', gesto: 'cierra la carpeta' },
        ],
        opciones: [
          { texto: '«Una cosa del plazo: el encargo cambió el martes. ¿Podemos avisar antes la próxima vez?»', va: 'f_completo', marca: 'firmeza' },
          { texto: 'No dices nada del plazo. Ya ha pasado.', va: 'f_mitad', marca: 'evasion' },
        ],
      },
      f_choque: {
        final: {
          titulo: 'Pierdes la razón que tenías',
          valoracion: 'arriesgada',
          consecuencias: 'Tenías razón en lo del plazo, pero la forma la ha tapado. Carmen sale con la idea de que no aceptas críticas, y la parte justa de su crítica (las conclusiones) queda sin hablar.',
          bien: ['Detectaste correctamente qué parte de la crítica era injusta.'],
          mejorar: ['Defender lo injusto antes de reconocer lo justo suena a no querer escuchar.', 'Cuando la otra persona se pone a la defensiva, insistir solo la atrinchera.'],
          alternativa: 'Primero reconoce lo que es cierto; después, con datos y sin acusar, matiza lo que no lo es.',
          conceptos: ['Separar crítica justa e injusta', 'Escucha antes de defenderse'],
        },
      },
      f_debil: {
        final: {
          titulo: 'Escudarte en el grupo',
          valoracion: 'arriesgada',
          consecuencias: 'Carmen frunce el ceño: «lo que pensáis» no es un dato. La conversación termina con la sensación de que no asumes tu trabajo, y lo del plazo ni siquiera llega a salir.',
          bien: ['Mantuviste el tono tranquilo.'],
          mejorar: ['Ante una crítica justa, repartir la responsabilidad resta credibilidad.', 'Reconocer un fallo concreto da fuerza para luego discutir lo que no es justo.'],
          alternativa: '«Es verdad, ahí me faltan datos» habría abierto la puerta a hablar también del plazo.',
          conceptos: ['Responsabilidad', 'Crítica justa'],
        },
      },
      f_completo: {
        final: {
          titulo: 'Aceptas lo justo, matizas lo injusto',
          valoracion: 'solida',
          consecuencias: 'Carmen ve que escuchas y que no te dejas cargar con lo que no es tuyo. Reconoce lo del martes y la próxima vez avisa antes de cambiar un encargo. Tu credibilidad sube.',
          bien: ['Separaste las dos partes de la crítica y diste a cada una la respuesta que merecía.', 'Propusiste una mejora para el futuro, en lugar de buscar culpables.'],
          mejorar: ['Fíjate en cómo te sentó: si el enfado aparece igualmente, es normal; lo importante es que no decidió por ti.'],
          alternativa: 'Esta es una de las mejores salidas posibles, en el orden que la hayas hecho.',
          conceptos: ['Separar crítica justa e injusta', 'Asertividad'],
        },
      },
      f_mitad: {
        final: {
          titulo: 'Medio camino',
          valoracion: 'razonable',
          consecuencias: 'La reunión acaba bien y el informe mejorará. Pero Carmen sigue pensando que el retraso fue cosa tuya, y nada impide que vuelva a cambiar un encargo a última hora.',
          bien: ['Aceptaste la crítica justa sin ponerte a la defensiva.'],
          mejorar: ['Callar lo injusto para no incomodar deja una idea equivocada sobre tu trabajo.', 'El mejor momento para matizar es justo después de reconocer lo que sí es cierto.'],
          alternativa: 'Una frase neutra sobre el cambio del martes, con propuesta de mejora, habría completado la respuesta.',
          conceptos: ['Separar crítica justa e injusta'],
        },
      },
      f_tragar: {
        final: {
          titulo: 'Asumes todo, también lo que no era tuyo',
          valoracion: 'arriesgada',
          consecuencias: 'Rehaces el informe y Carmen queda contenta, pero en su cabeza el retraso fue culpa tuya. Tú te quedas con la sensación de injusticia y la próxima crítica te encontrará con menos paciencia.',
          bien: ['Evitaste el choque en caliente.'],
          mejorar: ['Aceptar todo para no discutir parece cómodo, pero deja una versión falsa de los hechos.', 'Que alguien tenga autoridad no hace verdadero todo lo que dice.'],
          alternativa: 'Volver al día siguiente con calma, reconocer lo justo y matizar lo injusto.',
          conceptos: ['Evitación', 'Dicotomía del control'],
        },
      },
    },
  },
];
