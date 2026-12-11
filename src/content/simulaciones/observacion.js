export default [
  // 1 · Social · La amiga callada en la cena
  {
    id: 'sim-cena-callada', area: 'social', titulo: 'La amiga que no habla en la cena', nivel: 1,
    resumen: 'Lucía, que siempre lleva la conversación, lleva toda la cena callada, mirando el móvil y respondiendo con monosílabos.',
    lecciones: ['observar-2', 'observar-4'],
    personajes: {
      lucia: { nombre: 'Lucía', rol: 'amiga de hace años', color: 'a' },
      dani: { nombre: 'Dani', rol: 'amigo del grupo', color: 'b' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Cena de cuatro en vuestro sitio de siempre. Lucía suele ser quien cuenta anécdotas y hace reír a todos. Hoy lleva media hora casi sin hablar: mira el móvil cada poco, contesta «ya», «sí», «qué bien». Dani se te acerca.',
        dialogo: [
          { quien: 'lucia', dice: 'Ya, ya.', gesto: 'no levanta la vista de la pantalla' },
          { quien: 'dani', dice: '¿A esta qué le pasa? ¿Se ha enfadado con alguien?', gesto: 'habla en voz baja, tapándose la boca' },
        ],
        opciones: [
          { texto: 'Le preguntas en voz alta: «Lucía, ¿estás enfadada conmigo?»', va: 'directo', marca: 'impulso' },
          { texto: 'A Dani: «Ni idea, puede ser cualquier cosa. No saquemos conclusiones». Y te fijas un poco más en ella.', va: 'observa', marca: 'analisis' },
          { texto: 'Haces una broma: «Lucía, ¿el móvil te paga más que nosotros?»', va: 'broma', marca: 'evasion' },
        ],
      },
      directo: {
        escena: 'La mesa se queda en silencio. Todos miran a Lucía.',
        dialogo: [
          { quien: 'lucia', dice: '¿Qué? No, no, no es eso. No pasa nada.', gesto: 'se le tensa la mandíbula y guarda el móvil' },
          { quien: 'dani', dice: 'Bueno… ¿pedimos postre?', gesto: 'mira la carta sin leerla' },
        ],
        opciones: [
          { texto: 'Insistes: «Es que estás rarísima toda la noche, algo te pasa».', va: 'f_expuesta', marca: 'impulso' },
          { texto: '«Perdona, lo he soltado fatal. Si luego te apetece hablar, aquí estoy». Y sigues con el postre.', va: 'f_reparar', marca: 'empatia' },
        ],
      },
      observa: {
        escena: 'Te fijas sin agobiarla. Apenas ha tocado el plato. Cada vez que vibra el móvil lo mira enseguida y lo bloquea rápido. Cuando Dani cuenta algo gracioso sonríe, pero un segundo y vuelve a quedarse seria. No parece molesta con nadie en concreto: parece estar en otra parte. Al rato se levanta a pedir otra bebida a la barra.',
        dialogo: [
          { quien: 'lucia', dice: 'Voy a por algo, ¿alguien quiere?', gesto: 'se levanta sin esperar respuesta' },
        ],
        opciones: [
          { texto: 'Vas con ella a la barra: «Te noto más callada que otras veces. ¿Va todo bien o prefieres desconectar un rato?»', va: 'barra', marca: 'empatia' },
          { texto: 'Lo dejas estar esta noche y mañana le escribes para preguntarle qué tal.', va: 'f_mensaje', marca: 'retirada' },
        ],
      },
      broma: {
        escena: 'Un par de personas se ríen. Dani se apunta enseguida.',
        dialogo: [
          { quien: 'lucia', dice: 'Ja, sí. Muy bueno.', gesto: 'sonríe con la boca, pero no con los ojos' },
          { quien: 'dani', dice: 'Seguro que está ligando con alguien. ¡Enséñanos el chat!', gesto: 'alarga la mano hacia el móvil' },
        ],
        opciones: [
          { texto: 'Cortas: «Venga, dejémosla tranquila». Y cuando ella va a la barra, la acompañas para preguntarle con calma.', va: 'barra', marca: 'calma' },
          { texto: 'Sigues la broma: «¡Eso, eso! ¿Quién es?»', va: 'f_expuesta', marca: 'impulso' },
        ],
      },
      barra: {
        escena: 'En la barra, lejos de la mesa, Lucía suelta el aire despacio.',
        dialogo: [
          { quien: 'lucia', dice: 'Han ingresado a mi madre esta mañana para hacerle unas pruebas. Mi hermano me va escribiendo. No quería amargaros la cena, por eso no he dicho nada.', gesto: 'se encoge de hombros, con los ojos húmedos' },
        ],
        opciones: [
          { texto: '«Lo siento mucho. ¿Qué te vendría mejor: irte, contármelo o quedarte y distraerte? Lo que sea está bien».', va: 'f_pregunta', marca: 'empatia' },
          { texto: '«Seguro que no es nada, ya verás. Venga, vuelve a la mesa y olvídate un rato».', va: 'f_minimiza', marca: 'evasion' },
        ],
      },
      f_expuesta: {
        final: {
          titulo: 'Lucía se cierra delante de todos', valoracion: 'arriesgada',
          consecuencias: 'Lucía se pone a la defensiva y acaba diciendo que está cansada y se marcha pronto. Al día siguiente te enteras por otra persona de que tenía a su madre en el hospital. Nadie lo hizo con mala intención, pero la presión en público le quitó la opción de contarlo a su ritmo.',
          bien: ['Te diste cuenta de que algo era distinto en ella: eso ya es observar.'],
          mejorar: ['Interpretaste su silencio como algo contra ti o como un cotilleo, cuando había muchas explicaciones posibles.', 'Preguntar o bromear delante del grupo convierte una preocupación en un foco incómodo.'],
          alternativa: 'Comparar con su forma habitual de estar (está mucho más callada de lo normal) y preguntarle a solas, con una pregunta abierta que le deje salida: «¿Va todo bien o prefieres desconectar?».',
          conceptos: ['Línea base', 'Preguntar en vez de concluir'],
        },
      },
      f_reparar: {
        final: {
          titulo: 'Un mal arranque bien reparado', valoracion: 'razonable',
          consecuencias: 'El momento es incómodo, pero tu disculpa rápida baja la tensión. Al final de la noche, Lucía te escribe: «Gracias por no insistir. Te cuento mañana, es por mi madre». La relación no sufre, aunque la cena tuvo un instante de foco innecesario.',
          bien: ['Reconociste enseguida que la pregunta no era buena y la corregiste sin dramatizar.', 'Le dejaste la puerta abierta sin obligarla a entrar.'],
          mejorar: ['El «¿estás enfadada conmigo?» parte de una conclusión (que va contigo) que no tenías. Un silencio rara vez dice el motivo.'],
          alternativa: 'Observar un poco más antes de hablar y, si preguntas, hacerlo en privado.',
          conceptos: ['Preguntar en vez de concluir', 'Reparar a tiempo'],
        },
      },
      f_mensaje: {
        final: {
          titulo: 'Respeto con algo de distancia', valoracion: 'razonable',
          consecuencias: 'Al día siguiente le escribes y te cuenta lo de su madre. Agradece el mensaje. También te dice, sin reproche, que en la cena le habría venido bien que alguien le preguntara. No hay daño, pero quizá se perdió una ocasión de acompañarla en el momento.',
          bien: ['No sacaste conclusiones y paraste a Dani antes de que la cosa se convirtiera en rumor.', 'Observaste bien: cambio respecto a su forma habitual, móvil, poco apetito, sin enfado hacia nadie.'],
          mejorar: ['Observar sirve para saber qué preguntar, no para sustituir la pregunta. Había una ocasión fácil y discreta: la barra.'],
          alternativa: 'Acercarte a ella a solas y preguntarle de forma abierta. Dejarle espacio también es válido si la conoces y sabes que prefiere eso.',
          conceptos: ['Línea base', 'Observar y luego preguntar'],
        },
      },
      f_pregunta: {
        final: {
          titulo: 'Le das lo que necesita, no lo que supones', valoracion: 'solida',
          consecuencias: 'Lucía decide quedarse un rato más y luego irse pronto. Te pide que no lo comentes en la mesa y le pones una excusa al grupo. Esa noche te escribe: «Me ha venido muy bien». Has sabido acompañarla sin invadirla.',
          bien: ['No diste por hecho qué significaba su silencio: tenías varias hipótesis y lo comprobaste preguntando.', 'Preguntaste a solas y ofreciste opciones en vez de imponer una solución.'],
          mejorar: ['Ojo con convertirte en quien siempre lee a los demás: a veces la persona solo quiere estar callada y no hace falta preguntar.'],
          alternativa: 'Esta es una muy buena salida. También habría sido razonable no hacer nada si sabes que Lucía prefiere que no le pregunten.',
          conceptos: ['Línea base', 'Preguntar en vez de concluir', 'Pregunta abierta'],
        },
      },
      f_minimiza: {
        final: {
          titulo: 'Un consuelo que cierra la conversación', valoracion: 'arriesgada',
          consecuencias: 'Lucía asiente y vuelve a la mesa, pero no vuelve a sacar el tema. Tu intención era animarla; el efecto fue que sintió que no había sitio para su preocupación. Al día siguiente prefiere hablarlo con otra persona.',
          bien: ['Observaste y preguntaste a solas: la parte difícil la hiciste bien.'],
          mejorar: ['«Seguro que no es nada» quita importancia a lo que la otra persona siente y no se basa en ningún dato.', 'Decidiste por ella que lo mejor era olvidarse.'],
          alternativa: 'Validar («qué mal trago») y preguntar qué necesita: irse, hablar o distraerse.',
          conceptos: ['Validar antes de animar'],
        },
      },
    },
  },

  // 2 · Social · Brazos cruzados tras la cifra
  {
    id: 'sim-cifra-brazos', area: 'social', titulo: 'Brazos cruzados tras la cifra', nivel: 1,
    resumen: 'En la última entrevista dices cuánto quieres cobrar y la responsable de selección cruza los brazos y se echa hacia atrás.',
    lecciones: ['observar-1', 'observar-6'],
    personajes: {
      elena: { nombre: 'Elena', rol: 'responsable de selección', color: 'c' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Última entrevista para un puesto que te interesa de verdad. Durante la primera media hora Elena ha estado cordial, aunque casi siempre recostada en la silla. La sala tiene el aire acondicionado muy fuerte. Te pregunta qué salario buscas y respondes: «Unos 38.000 brutos al año». Ella cruza los brazos, se echa hacia atrás y tarda un par de segundos en hablar.',
        dialogo: [
          { quien: 'elena', dice: 'Ya.', gesto: 'cruza los brazos y se reclina' },
        ],
        opciones: [
          { texto: 'Te apresuras: «Bueno, también podría ser 34.000, no hay problema».', va: 'f_rebaja', marca: 'retirada' },
          { texto: 'Te quedas en silencio, con calma, y esperas a que ella siga.', va: 'espera', marca: 'calma' },
          { texto: 'Preguntas: «¿Cómo lo ves respecto a la banda que teníais pensada para el puesto?»', va: 'pregunta', marca: 'analisis' },
        ],
      },
      espera: {
        escena: 'Aguantas el silencio. Elena se frota los brazos.',
        dialogo: [
          { quien: 'elena', dice: 'Perdona, este aire siempre está a tope. Es algo más de lo que teníamos previsto, la verdad.', gesto: 'se frota los antebrazos y sonríe' },
        ],
        opciones: [
          { texto: '«Entiendo. ¿Qué margen tenéis y qué parte de la retribución es flexible?»', va: 'margen', marca: 'analisis' },
          { texto: '«Pues es lo que pido. Si no llegáis, no me interesa».', va: 'f_ultimatum', marca: 'impulso' },
        ],
      },
      pregunta: {
        escena: 'Elena descruza los brazos y se inclina hacia sus papeles.',
        dialogo: [
          { quien: 'elena', dice: 'Te soy sincera: la banda va de 32 a 36. Por tu experiencia estarías arriba, pero 38 se nos sale.', gesto: 'pasa una hoja y la señala con el boli' },
        ],
        opciones: [
          { texto: '«Vale. ¿Y qué hay además del fijo? Quiero ver el paquete completo».', va: 'margen', marca: 'analisis' },
          { texto: '«Me interesa mucho el puesto. Si llegáis a 36, por mi parte lo cerramos».', va: 'f_acepta', marca: 'firmeza' },
        ],
      },
      margen: {
        escena: 'Elena repasa la oferta en voz alta.',
        dialogo: [
          { quien: 'elena', dice: 'En fijo, como mucho 36. Hay dos días de teletrabajo, formación pagada y revisión anual. Lo de la revisión podría adelantarse, eso habría que hablarlo.', gesto: 'se apoya en la mesa, más cerca' },
        ],
        opciones: [
          { texto: '«Podría aceptar 36 si dejamos por escrito una revisión a los seis meses ligada a objetivos concretos».', va: 'f_acuerdo', marca: 'firmeza' },
          { texto: '«Me parece bien, acepto los 36».', va: 'f_acepta', marca: 'calma' },
          { texto: '«Gracias. ¿Me das hasta mañana para pensarlo con calma?»', va: 'f_pausa', marca: 'calma' },
        ],
      },
      f_rebaja: {
        final: {
          titulo: 'Te negocias en contra tú solo', valoracion: 'arriesgada',
          consecuencias: 'Elena apunta 34.000 y sigue. Más tarde te enteras de que la banda llegaba a 36. Interpretaste sus brazos cruzados como un «no» rotundo y bajaste 4.000 euros sin que nadie te lo pidiera. Ella tenía frío y estaba calculando.',
          bien: ['Diste una cifra concreta al principio, eso sí ancla la conversación.'],
          mejorar: ['Un gesto aislado no es una respuesta. Elena llevaba toda la entrevista recostada (su línea base) y la sala estaba fría (contexto).', 'Rebajar ante el silencio es una concesión gratuita.'],
          alternativa: 'Aguantar el silencio o preguntar por su banda salarial antes de mover tu cifra.',
          conceptos: ['Línea base', 'Contexto del gesto', 'Concesión gratuita'],
        },
      },
      f_ultimatum: {
        final: {
          titulo: 'Firmeza sin información', valoracion: 'arriesgada',
          consecuencias: 'Elena se pone seria y dice que lo consultará. Una semana después recibes un correo amable: han seguido con otra candidatura. Puede que no hubiera acuerdo posible, pero cerraste la puerta antes de saber qué había detrás.',
          bien: ['Esperar en silencio te dio información: «algo más de lo previsto» no es un «no».', 'Tener un mínimo claro es sano.'],
          mejorar: ['Un ultimátum en la primera objeción convierte una negociación en un pulso.', 'No preguntaste por el margen ni por el resto de la retribución.'],
          alternativa: 'Explorar primero (banda, flexibilidad, revisión) y plantear tu límite solo cuando sepas si hay espacio.',
          conceptos: ['Explorar antes de cerrar'],
        },
      },
      f_acepta: {
        final: {
          titulo: 'Un acuerdo justo y rápido', valoracion: 'razonable',
          consecuencias: 'Te ofrecen 36.000 y lo firmas. Es la parte alta de su banda, así que es un buen resultado. Quizá quedaba algo por ganar (una revisión antes de tiempo, más formación), pero empezar con buen ambiente también tiene valor.',
          bien: ['No tomaste los brazos cruzados como un rechazo y seguiste la conversación.', 'Obtuviste el máximo de su banda en fijo.'],
          mejorar: ['Cuando el fijo tiene techo, suele haber margen en otras cosas: revisión, días de teletrabajo, formación.'],
          alternativa: 'Aceptar el fijo y pedir a cambio algo que a ellos les cueste poco y a ti te importe, como adelantar la revisión.',
          conceptos: ['Paquete completo'],
        },
      },
      f_acuerdo: {
        final: {
          titulo: 'Cierras con algo más que el sueldo', valoracion: 'solida',
          consecuencias: 'Elena lo consulta y acepta: 36.000 con revisión por escrito a los seis meses. Se va con la sensación de haber negociado con alguien serio y tú con un camino claro para llegar a tu cifra.',
          bien: ['Leíste el gesto en su contexto (frío, postura habitual) y pediste información en vez de suponer.', 'Cuando el fijo tenía techo, cambiaste de variable.'],
          mejorar: ['Concreta los objetivos de la revisión: si quedan vagos, la revisión puede quedarse en nada.'],
          alternativa: 'Pedir un día para pensarlo también habría sido razonable, sobre todo si tenías otras ofertas.',
          conceptos: ['Línea base', 'Contexto del gesto', 'Paquete completo'],
        },
      },
      f_pausa: {
        final: {
          titulo: 'Tiempo para pensar', valoracion: 'razonable',
          consecuencias: 'Elena te da hasta el día siguiente. Lo piensas, aceptas los 36 y aprovechas la llamada para pedir la revisión a seis meses; te dicen que sí. Todo bien, aunque podrías haberlo cerrado en la propia reunión.',
          bien: ['No tomaste decisiones con prisa ni por un gesto.', 'Pedir tiempo es legítimo y suele generar respeto.'],
          mejorar: ['Si ya tenías claro lo que querías, plantearlo en el momento ahorra una vuelta.'],
          alternativa: 'Proponer en la reunión el fijo más una revisión por escrito.',
          conceptos: ['Explorar antes de cerrar'],
        },
      },
    },
  },

  // 3 · Crítico · El bulo en el grupo familiar
  {
    id: 'sim-bulo-familia', area: 'critico', titulo: 'El mensaje alarmante del grupo familiar', nivel: 2,
    resumen: 'Tu tío comparte en el grupo de WhatsApp familiar un mensaje alarmante sobre el agua del grifo con una cifra sin fuente.',
    lecciones: ['razonar-6', 'razonar-4'],
    personajes: {
      paco: { nombre: 'Tío Paco', rol: 'tío, muy activo en el grupo', color: 'a' },
      madre: { nombre: 'Tu madre', rol: 'madre', color: 'b' },
      marta: { nombre: 'Marta', rol: 'prima', color: 'c' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Domingo por la tarde. Suena el grupo «Familia».',
        dialogo: [
          { quien: 'paco', dice: '¡¡OJO!! El agua del grifo de la ciudad tiene un 300 % más de plomo de lo permitido. Lo dice un ingeniero de la empresa de aguas. NO BEBÁIS Y REENVIAD.' },
          { quien: 'madre', dice: 'Madre mía. ¿Compro agua embotellada? Lo he usado para la sopa…' },
        ],
        opciones: [
          { texto: 'Respondes rápido: «Esto es un bulo, Paco. Deja de mandar tonterías».', va: 'choque', marca: 'impulso' },
          { texto: 'Antes de escribir nada, buscas: quién lo dice, de dónde sale el dato y si hay análisis públicos.', va: 'busca', marca: 'analisis' },
          { texto: 'No contestas. No te apetece discutir un domingo.', va: 'ignora', marca: 'retirada' },
        ],
      },
      choque: {
        escena: 'El grupo se calienta en un minuto.',
        dialogo: [
          { quien: 'paco', dice: 'Claro, ya habló quien todo lo sabe. Tú fíate de lo que diga la tele.' },
          { quien: 'marta', dice: 'Ya empezamos…' },
        ],
        opciones: [
          { texto: 'Subes el tono: «No es la tele, es sentido común. Siempre igual contigo».', va: 'f_bando', marca: 'impulso' },
          { texto: '«Perdona el tono. Lo que me chirría es la cifra: ¿300 % respecto a qué, medido por quién? ¿Sabes de dónde sale?»', va: 'pregunta', marca: 'calma' },
        ],
      },
      busca: {
        escena: 'En diez minutos encuentras que el mismo texto circula desde hace años cambiando el nombre de la ciudad. El ingeniero no tiene nombre. El ayuntamiento publica cada mes los análisis del agua y los de este mes están dentro de los límites. Una web de verificación lo desmintió el año pasado.',
        opciones: [
          { texto: 'Contestas en el grupo con el enlace a los análisis y una pregunta amable a Paco sobre el origen.', va: 'pregunta', marca: 'empatia' },
          { texto: 'Escribes a Paco por privado y a tu madre por otro lado, para que nadie quede en evidencia.', va: 'f_privado', marca: 'calma' },
          { texto: 'Pegas el enlace del desmentido en el grupo con un seco «Es falso».', va: 'f_enlace', marca: 'firmeza' },
        ],
      },
      ignora: {
        escena: 'Dos horas después vuelves a mirar el grupo.',
        dialogo: [
          { quien: 'madre', dice: 'He comprado tres garrafas. Se lo he dicho también a la vecina.' },
          { quien: 'paco', dice: 'Ya me lo agradeceréis.' },
        ],
        opciones: [
          { texto: 'Ahora sí: buscas los análisis del ayuntamiento y entras con datos y una pregunta a Paco.', va: 'pregunta', marca: 'analisis' },
          { texto: 'Lo sigues dejando. Ya se les pasará.', va: 'f_silencio', marca: 'evasion' },
        ],
      },
      pregunta: {
        escena: 'Paco tarda en contestar. Cuando lo hace, el tono es menos combativo.',
        dialogo: [
          { quien: 'paco', dice: 'Pues no sé de dónde sale, me lo pasó un compañero del bar. Pero más vale prevenir, ¿no?' },
          { quien: 'madre', dice: 'Entonces, ¿bebo o no bebo?' },
        ],
        opciones: [
          { texto: 'A tu madre: «Puedes beberla. Aquí están los análisis de este mes. Si alguna vez hay un problema real, el ayuntamiento avisa». Y a Paco: «Prevenir está bien, pero con datos».', va: 'f_dialogo', marca: 'empatia' },
          { texto: '«¿Ves? Ni sabes de dónde sale. Así se extienden los bulos».', va: 'f_bando', marca: 'impulso' },
        ],
      },
      f_bando: {
        final: {
          titulo: 'Ganas la discusión, pierdes al público', valoracion: 'arriesgada',
          consecuencias: 'El grupo se divide: unos te dan la razón y otros defienden a Paco porque «solo quería ayudar». Paco se enroca y reenvía dos mensajes más del mismo estilo. Tu madre, entre dos fuegos, compra agua igualmente «por si acaso».',
          bien: ['Detectaste enseguida que el mensaje tenía señales de bulo: urgencia, mayúsculas, cifra redonda sin fuente, autoridad anónima.'],
          mejorar: ['Atacar a la persona hace que defienda su identidad, no el dato. Es más difícil cambiar de opinión cuando te han humillado en público.', 'Tu madre necesitaba una respuesta práctica, no una pelea.'],
          alternativa: 'Preguntar por la fuente, aportar el dato verificable y responder primero a quien estaba preocupada.',
          conceptos: ['Señales de bulo', 'Efecto contraproducente'],
        },
      },
      f_privado: {
        final: {
          titulo: 'Sin público, sin orgullo herido', valoracion: 'solida',
          consecuencias: 'Por privado, Paco reconoce que no lo había comprobado y escribe en el grupo: «Parece que esto es antiguo, no hagáis caso». Tu madre se tranquiliza. Como matiz, el resto del grupo no ve los datos y alguien ya lo había reenviado fuera.',
          bien: ['Verificaste antes de hablar: fuente, origen del texto y datos oficiales.', 'Elegiste un canal que le permitía rectificar sin quedar mal.'],
          mejorar: ['Cuando un bulo puede tener efectos prácticos, conviene dejar también el dato en el grupo, aunque sea de forma neutra.'],
          alternativa: 'Combinar las dos cosas: un mensaje neutro con los análisis en el grupo y la conversación con Paco por privado.',
          conceptos: ['Verificar la fuente', 'Rectificar sin humillar'],
        },
      },
      f_enlace: {
        final: {
          titulo: 'Correcto, pero frío', valoracion: 'razonable',
          consecuencias: 'La información queda en el grupo y tu madre deja de preocuparse. Paco no contesta y la semana siguiente vuelve a compartir otro mensaje parecido. Corregiste el dato, pero no la costumbre.',
          bien: ['Comprobaste antes de hablar y aportaste una fuente verificable.'],
          mejorar: ['Un «es falso» seco suele leerse como un ataque. Una pregunta («¿de dónde lo has sacado?») ayuda a que la otra persona revise su propio criterio.'],
          alternativa: 'Mismo enlace, con un tono que invite a pensar: «He mirado los análisis y salen bien. ¿Sabes de dónde viene el mensaje?».',
          conceptos: ['Verificar la fuente'],
        },
      },
      f_silencio: {
        final: {
          titulo: 'El bulo se queda sin respuesta', valoracion: 'arriesgada',
          consecuencias: 'Tu madre gasta dinero en agua durante semanas y el mensaje llega a sus amigas. Nadie lo corrige porque cada cual supone que otra persona lo hará. Evitar discusiones tiene sentido muchas veces, pero aquí había un efecto práctico.',
          bien: ['No respondiste en caliente.'],
          mejorar: ['El silencio también comunica: en un grupo, que nadie conteste se interpreta como que el mensaje es fiable.', 'Había una persona preocupada a la que una respuesta sencilla habría ayudado.'],
          alternativa: 'No hace falta discutir: basta con un mensaje breve con los análisis oficiales dirigido a tu madre.',
          conceptos: ['Prueba social', 'Difusión de la responsabilidad'],
        },
      },
      f_dialogo: {
        final: {
          titulo: 'Dato claro y nadie humillado', valoracion: 'solida',
          consecuencias: 'Tu madre se queda tranquila. Paco contesta: «Vale, la próxima vez pregunto antes». Marta te manda un pulgar por privado. No has convertido a nadie en un experto en verificación, pero el grupo ha visto cómo se comprueba un dato.',
          bien: ['Preguntaste por la fuente en vez de atacar a la persona.', 'Respondiste a la necesidad real (¿bebo o no?) con un dato comprobable.', 'Reconociste la parte razonable de Paco (querer prevenir) sin darle la razón en lo falso.'],
          mejorar: ['Si hubieras buscado los datos antes de escribir, te habrías ahorrado el primer roce.'],
          alternativa: 'Hablarlo con Paco por privado también funciona; depende de cómo sea él y de cuánto se haya difundido.',
          conceptos: ['Verificar la fuente', 'Rectificar sin humillar'],
        },
      },
    },
  },

  // 4 · Crítico · Hombre de paja y ad hominem
  {
    id: 'sim-debate-paja', area: 'critico', titulo: 'Te deforman lo que dices', nivel: 3,
    resumen: 'En la reunión de vecinos propones cortar el tráfico un rato en la calle del colegio y te responden deformando tu idea y atacándote.',
    lecciones: ['razonar-3', 'razonar-2'],
    personajes: {
      ramon: { nombre: 'Ramón', rol: 'vecino del tercero', color: 'a' },
      carmen: { nombre: 'Carmen', rol: 'presidenta de la comunidad', color: 'b' },
      ines: { nombre: 'Inés', rol: 'vecina, aún sin opinión', color: 'c' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Reunión de la asociación de vecinos. Propones pedir al ayuntamiento que la calle del colegio se cierre al tráfico de 8:30 a 9:15, cuando entran los niños, porque ha habido dos sustos. Ramón levanta la mano.',
        dialogo: [
          { quien: 'ramon', dice: 'O sea, que quieres prohibir los coches y que todo el mundo vaya andando al trabajo. Claro, tú como trabajas en una oficina y entras a las diez, qué fácil.', gesto: 'se cruza de brazos y mira al resto buscando apoyo' },
          { quien: 'ines', dice: 'Hombre, prohibir los coches…', gesto: 'arruga la frente' },
        ],
        opciones: [
          { texto: '«Eso no es lo que he propuesto. Y a qué hora entre yo no cambia si la idea es buena o mala».', va: 'corrige', marca: 'firmeza' },
          { texto: 'Contraatacas: «Tú lo que quieres es seguir aparcando en doble fila en la puerta».', va: 'escalada', marca: 'impulso' },
          { texto: 'Te callas. No quieres montar un numerito.', va: 'calla', marca: 'retirada' },
        ],
      },
      corrige: {
        escena: 'Ramón se encoge de hombros. Inés te mira esperando.',
        dialogo: [
          { quien: 'ramon', dice: 'Bueno, pues explícalo mejor, porque sonaba a eso.', gesto: 'se recuesta en la silla' },
          { quien: 'ines', dice: 'Yo tampoco lo he entendido bien, la verdad.' },
        ],
        opciones: [
          { texto: 'Reformulas con precisión y recoges su preocupación: «Solo 45 minutos, con paso para residentes y carga. Lo de quien madruga es real: ¿qué horario te funcionaría a ti?»', va: 'f_acuerdo', marca: 'empatia' },
          { texto: 'Pones nombre a lo que ha hecho: «Eso es un hombre de paja y un ad hominem de manual».', va: 'etiqueta', marca: 'analisis' },
        ],
      },
      etiqueta: {
        escena: 'Se oye alguna risita. Ramón se pone rojo.',
        dialogo: [
          { quien: 'ramon', dice: 'Ya salió quien se lee los libros. Aquí hablamos de cosas reales, no de palabritas.', gesto: 'golpea la mesa con el dedo' },
          { quien: 'carmen', dice: 'Vamos a centrarnos, por favor.', gesto: 'levanta las manos' },
        ],
        opciones: [
          { texto: 'Lo dejas ahí y vuelves al contenido: horario exacto, excepciones y los dos sustos de este curso.', va: 'f_tecnico', marca: 'calma' },
          { texto: 'Insistes: «No, que lo reconozca. Ha deformado lo que he dicho».', va: 'f_escalada', marca: 'impulso' },
        ],
      },
      escalada: {
        escena: 'La sala se tensa. Ramón se incorpora en la silla.',
        dialogo: [
          { quien: 'ramon', dice: '¡Encima! Yo aparco donde puedo, que algunos trabajamos.', gesto: 'se inclina hacia delante, señalándote' },
          { quien: 'carmen', dice: 'Así no vamos a ningún sitio.', gesto: 'suspira y deja el boli' },
        ],
        opciones: [
          { texto: '«Tienes razón, Carmen. Ramón, perdona, me he pasado. Déjame explicar bien lo que propongo».', va: 'corrige', marca: 'calma' },
          { texto: '«Pues lo he dicho y lo mantengo».', va: 'f_escalada', marca: 'impulso' },
        ],
      },
      calla: {
        escena: 'La conversación sigue sin ti. Varias personas repiten «prohibir los coches» como si fuera tu propuesta. Carmen propone aplazar el tema.',
        dialogo: [
          { quien: 'ines', dice: 'Si hasta quien lo propone se ha callado, será que no está muy claro…', gesto: 'mira el reloj' },
        ],
        opciones: [
          { texto: 'Pides la palabra antes de cerrar: «Quiero aclarar lo que propuse, porque se ha entendido otra cosa».', va: 'f_tarde', marca: 'firmeza' },
          { texto: 'Lo dejas para otra reunión.', va: 'f_perdido', marca: 'retirada' },
        ],
      },
      f_acuerdo: {
        final: {
          titulo: 'Devuelves la conversación a lo que importa', valoracion: 'solida',
          consecuencias: 'Ramón propone que empiece a las 8:40 para poder sacar el coche antes. Se acepta. Inés vota a favor. Ramón no reconoce nada, pero ya no discute tu idea deformada, sino la real.',
          bien: ['Corregiste la versión deformada sin perder los nervios.', 'Separaste tu persona del argumento y no entraste al ataque.', 'Recogiste la preocupación legítima que había bajo la falacia: hay vecinos que madrugan.'],
          mejorar: ['Nadie ha señalado la falacia de forma explícita; el público puede no haberla visto. No siempre importa, pero a veces conviene nombrarla con suavidad.'],
          alternativa: 'Nombrar la falacia sin etiquetas técnicas («no propongo prohibir los coches, solo 45 minutos») también funciona.',
          conceptos: ['Hombre de paja', 'Ad hominem', 'Principio de caridad'],
        },
      },
      f_tecnico: {
        final: {
          titulo: 'Tenías razón, y se notó demasiado', valoracion: 'razonable',
          consecuencias: 'La propuesta sale adelante por poco. Ramón vota en contra y en el portal te saluda con frialdad. Señalar las falacias era técnicamente correcto, pero sonó a dejarlo en ridículo delante de todos.',
          bien: ['Identificaste con precisión las dos falacias.', 'Supiste volver al contenido en lugar de alargar la pelea.'],
          mejorar: ['Etiquetar con jerga suele vivirse como un ataque, aunque no lo sea. Es más eficaz mostrar la diferencia que poner el nombre.'],
          alternativa: 'Corregir sin etiquetas: «Mi propuesta no es prohibir los coches, es esto. Y mi horario no cambia los datos de los sustos».',
          conceptos: ['Hombre de paja', 'Ad hominem'],
        },
      },
      f_escalada: {
        final: {
          titulo: 'La discusión se come la propuesta', valoracion: 'arriesgada',
          consecuencias: 'La reunión termina entre reproches. Carmen aplaza el tema «hasta que haya mejor ambiente». Para la mitad de los vecinos tu idea ya es «lo de la pelea con Ramón».',
          bien: ['Tenías motivos para molestarte: el ataque personal no era justo.'],
          mejorar: ['Responder con otro ataque personal es caer en el mismo error que criticas.', 'Exigir que el otro reconozca su falacia en público rara vez ocurre: hace que defienda su orgullo.'],
          alternativa: 'Volver a tu propuesta real con calma, que es la mejor respuesta a un hombre de paja.',
          conceptos: ['Ad hominem', 'Escalada'],
        },
      },
      f_tarde: {
        final: {
          titulo: 'Aclaración tardía, pero aclaración', valoracion: 'razonable',
          consecuencias: 'Explicas que son 45 minutos con excepciones. Algunos asienten, pero se vota aplazarlo. En la siguiente reunión partes con desventaja: la etiqueta de «prohibir los coches» ya ha circulado.',
          bien: ['Rectificaste antes de que se cerrara el tema.', 'No respondiste con otro ataque.'],
          mejorar: ['Cuanto más tiempo se deja sin corregir un hombre de paja, más se asienta como si fuera tu postura.'],
          alternativa: 'Corregir en el momento, con una frase breve y sin enfado: «No propongo eso; propongo esto».',
          conceptos: ['Hombre de paja'],
        },
      },
      f_perdido: {
        final: {
          titulo: 'Gana la versión deformada', valoracion: 'arriesgada',
          consecuencias: 'Tu propuesta queda en el acta como «cerrar la calle al tráfico». Cuando vuelves a sacarla meses después, hay que deshacer primero el malentendido.',
          bien: ['Evitaste el enfrentamiento, que a veces es lo más prudente.'],
          mejorar: ['Callar ante una deformación de lo que dices deja que esa versión quede como la oficial.'],
          alternativa: 'Una corrección breve y tranquila basta. No hace falta ganar a Ramón; hace falta que el resto sepa qué propones.',
          conceptos: ['Hombre de paja'],
        },
      },
    },
  },

  // 5 · Psicología · La tarde libre
  {
    id: 'sim-tarde-libre', area: 'psicologia', titulo: 'Por fin, la tarde libre', nivel: 2,
    resumen: 'Llevas semanas posponiendo la solicitud para un puesto que te interesa. Hoy tienes la tarde libre y el plazo acaba en diez días.',
    lecciones: ['mente-2', 'mente-4'],
    personajes: {
      alex: { nombre: 'Álex', rol: 'compañero de piso', color: 'd' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Son las cuatro. Estás en el sofá con el móvil en la mano y el portátil cerrado encima de la mesa. Llevas tres semanas diciéndote «este finde actualizo el currículum y escribo la carta». Pensar en ello te da una mezcla de pereza y nudo en el estómago.',
        opciones: [
          { texto: '«Diez minutos de móvil para despejarme y empiezo».', va: 'movil', marca: 'evasion' },
          { texto: 'Dejas el móvil en silencio en otra habitación y te sientas en la mesa con el portátil.', va: 'mesa', marca: 'firmeza' },
          { texto: '«Primero ordeno el cuarto, que así no hay quien se concentre».', va: 'ordenar', marca: 'evasion' },
        ],
      },
      movil: {
        escena: 'Son las cinco y diez. Has visto vídeos, contestado mensajes y mirado ofertas de vuelos que no vas a comprar. Notas la culpa de siempre.',
        opciones: [
          { texto: '«Ya he perdido la tarde. Mañana empiezo en serio».', va: 'f_manana', marca: 'retirada' },
          { texto: 'Te dices «vale, ha pasado, no pasa nada», dejas el móvil lejos y pones un temporizador de 25 minutos.', va: 'mesa', marca: 'calma' },
        ],
      },
      ordenar: {
        escena: 'Son las cinco y media. El cuarto está impecable. Tú, con algo de cansancio y la sensación de haber hecho mucho sin haber hecho lo importante.',
        opciones: [
          { texto: '«Bueno, al menos hoy he hecho cosas. Lo otro, mañana».', va: 'f_manana', marca: 'evasion' },
          { texto: '«Veinte minutos con lo más pequeño y paro si quiero».', va: 'mesa', marca: 'firmeza' },
        ],
      },
      mesa: {
        escena: 'Portátil abierto. El documento de la carta en blanco te mira. El currículum antiguo está en una carpeta. Te agobia todo a la vez.',
        opciones: [
          { texto: 'Te pones un primer paso ridículamente pequeño: abrir el currículum antiguo y cambiar solo el último puesto.', va: 'avance', marca: 'analisis' },
          { texto: 'Empiezas por la carta de presentación, que tiene que quedar perfecta desde la primera frase.', va: 'atasco', marca: 'impulso' },
        ],
      },
      avance: {
        escena: 'Cuarenta minutos después has actualizado el currículum casi entero. Al ponerte, el agobio ha bajado bastante. Álex asoma la cabeza.',
        dialogo: [
          { quien: 'alex', dice: '¡Oye! Ha salido el capítulo nuevo. ¿Lo vemos ya?', gesto: 'se apoya en el marco de la puerta con el mando en la mano' },
        ],
        opciones: [
          { texto: '«Dame media hora y escribo el primer párrafo de la carta. Luego lo vemos».', va: 'f_avance', marca: 'firmeza' },
          { texto: '«¡Venga, vamos!». Cierras el portátil.', va: 'f_parcial', marca: 'retirada' },
        ],
      },
      atasco: {
        escena: 'Una hora después tienes tres versiones de la primera frase y ninguna te convence. Te sientes peor que al empezar. Álex asoma la cabeza.',
        dialogo: [
          { quien: 'alex', dice: '¿Sigues con eso? Vente a ver el capítulo, anda.', gesto: 'levanta el mando y sonríe' },
        ],
        opciones: [
          { texto: 'Cierras sin guardar: «Esto no es lo mío».', va: 'f_perfeccion', marca: 'evasion' },
          { texto: '«Cinco minutos». Cambias de tarea: actualizas el último puesto del currículum y te apuntas dónde lo dejas.', va: 'f_parcial', marca: 'calma' },
        ],
      },
      f_manana: {
        final: {
          titulo: 'Mañana, otra vez', valoracion: 'arriesgada',
          consecuencias: 'Al día siguiente la tarea parece aún más grande, porque ahora también pesa la culpa de ayer. Quedan ocho días. Posponer alivia el malestar un momento y por eso se repite: el alivio refuerza la evitación.',
          bien: ['Te diste cuenta de lo que estaba pasando: ese malestar es la señal que hay que aprender a reconocer.'],
          mejorar: ['Ni el móvil ni ordenar son el problema: lo son como forma de escapar de una tarea que da ansiedad.', 'El «ya he perdido la tarde» es pensamiento de todo o nada: 25 minutos siguen contando.'],
          alternativa: 'Cortar la evitación con un paso mínimo y un entorno sin tentaciones (móvil fuera de la habitación).',
          conceptos: ['Procrastinación como regulación emocional', 'Pensamiento de todo o nada'],
        },
      },
      f_avance: {
        final: {
          titulo: 'El primer paso arrastra al segundo', valoracion: 'solida',
          consecuencias: 'Escribes el primer párrafo, ves el capítulo con Álex y te vas a dormir con el currículum hecho y la carta empezada. Lo envías dos días después. No fue una tarde heroica: fue una tarde en la que bajaste la barrera de entrada.',
          bien: ['Cambiaste el entorno (móvil fuera) en lugar de confiar solo en la fuerza de voluntad.', 'Empezaste por un paso tan pequeño que no daba miedo.', 'Pusiste un límite claro a la interrupción sin rechazar el plan.'],
          mejorar: ['Funciona porque te diste un descanso a la vista. Sin pausas, este ritmo cuesta mantenerlo.'],
          alternativa: 'Irte con Álex tras el currículum también habría sido razonable: lo importante era romper la inercia.',
          conceptos: ['Diseño del entorno', 'Primer paso mínimo'],
        },
      },
      f_parcial: {
        final: {
          titulo: 'Avance a medias, con descanso merecido', valoracion: 'razonable',
          consecuencias: 'Paras a ver el capítulo. No has terminado, pero hay algo hecho y sabes por dónde seguir. Al día siguiente retomarlo te cuesta mucho menos.',
          bien: ['Rompiste la inercia, que era lo más difícil.', 'Dejar apuntado dónde lo dejas facilita volver.'],
          mejorar: ['Fija ya cuándo sigues (día y hora). Si no, el «ya lo retomo» puede volver a estirarse.'],
          alternativa: 'Un bloque corto más antes de parar, o decidir en ese momento el siguiente hueco concreto.',
          conceptos: ['Primer paso mínimo', 'Intención de implementación'],
        },
      },
      f_perfeccion: {
        final: {
          titulo: 'El perfeccionismo te para en seco', valoracion: 'arriesgada',
          consecuencias: 'Cierras con la sensación de no valer para esto. Esa idea hace que la próxima vez cueste todavía más empezar. El problema no era la falta de capacidad, sino exigirte la versión final en el primer intento.',
          bien: ['Te sentaste y lo intentaste de verdad: superaste la parte de empezar.'],
          mejorar: ['Empezar por lo más difícil y exigir que quede perfecto es una receta para el bloqueo.', 'Concluir «no es lo mío» tras una hora atascada es generalizar demasiado.'],
          alternativa: 'Escribir un borrador malo a propósito o empezar por la parte fácil (el currículum) para coger impulso.',
          conceptos: ['Perfeccionismo', 'Primer paso mínimo'],
        },
      },
    },
  },

  // 6 · Psicología · Todos de acuerdo menos tú
  {
    id: 'sim-grupo-unanime', area: 'psicologia', titulo: 'Todos de acuerdo menos tú', nivel: 3,
    resumen: 'Tu grupo de montaña lo tiene claro con la ruta del sábado, pero tú has visto un aviso de tormentas para la hora de la cumbre.',
    lecciones: ['mente-6'],
    personajes: {
      nerea: { nombre: 'Nerea', rol: 'organiza las salidas', color: 'a' },
      jon: { nombre: 'Jon', rol: 'amigo del grupo', color: 'b' },
      sara: { nombre: 'Sara', rol: 'amiga del grupo', color: 'c' },
    },
    inicio: 'n1',
    nodos: {
      n1: {
        escena: 'Jueves en el bar, cerrando la salida del sábado. Esa mañana has visto que la previsión oficial da tormentas a partir de las dos de la tarde en la zona. Nadie lo ha mencionado.',
        dialogo: [
          { quien: 'nerea', dice: 'Pues salimos a las diez y hacemos cumbre sobre las tres. ¿Todos de acuerdo?', gesto: 'levanta el vaso' },
          { quien: 'jon', dice: '¡Perfecto!', gesto: 'asiente enseguida' },
          { quien: 'sara', dice: 'Vale.', gesto: 'asiente, pero mira la mesa' },
        ],
        opciones: [
          { texto: 'Te callas: «Si todos lo ven bien, igual estoy exagerando».', va: 'calla', marca: 'retirada' },
          { texto: '«Antes de cerrar: he visto aviso de tormentas a partir de las dos en esa zona. ¿Lo habéis mirado?»', va: 'dato', marca: 'analisis' },
          { texto: '«¿Estáis locos? Con esa previsión nos va a caer un rayo».', va: 'alarma', marca: 'impulso' },
        ],
      },
      dato: {
        escena: 'Hay un pequeño silencio. Nerea responde la primera.',
        dialogo: [
          { quien: 'nerea', dice: 'Las previsiones siempre exageran. Si nos guiamos por eso no salimos nunca.', gesto: 'agita la mano quitándole importancia' },
          { quien: 'jon', dice: 'Bueno, el año pasado también ponía lluvia y nada.', gesto: 'mira a Nerea antes de hablar' },
          { quien: 'sara', dice: '…', gesto: 'gira el vaso entre los dedos, sin levantar la vista' },
        ],
        opciones: [
          { texto: 'Propones algo concreto: salir a las siete, estar en la cumbre antes de las doce y media y fijar un punto de vuelta.', va: 'propuesta', marca: 'firmeza' },
          { texto: 'Te diriges a Sara: «Sara, ¿tú qué ves?»', va: 'sara', marca: 'empatia' },
        ],
      },
      sara: {
        escena: 'Sara levanta la vista, algo sorprendida.',
        dialogo: [
          { quien: 'sara', dice: 'Pues a mí también me daba cosa, la verdad. Pero no quería ser la aguafiestas.', gesto: 'suelta el vaso' },
          { quien: 'nerea', dice: 'Vaya… Vale. ¿Qué proponéis?', gesto: 'se echa hacia atrás y cruza los brazos' },
        ],
        opciones: [
          { texto: 'Plan concreto: salir a las siete, cumbre antes de las doce y media, y si a las doce no estáis arriba, os dais la vuelta sin discutir.', va: 'f_plan', marca: 'firmeza' },
          { texto: '«Yo lo cancelaría y lo dejaría para otro finde».', va: 'f_cancela', marca: 'retirada' },
        ],
      },
      propuesta: {
        escena: 'Nerea resopla, pero Jon se lo piensa.',
        dialogo: [
          { quien: 'nerea', dice: 'Madrugar a las seis un sábado… En fin.', gesto: 'pone los ojos en blanco, medio en broma' },
          { quien: 'jon', dice: 'Si hay que dar la vuelta, que sea a una hora fija. Discutirlo en el monte es peor.', gesto: 'se inclina hacia la mesa' },
        ],
        opciones: [
          { texto: 'Concretáis hora límite y quién la recuerda, y propones que cualquiera pueda pedir la vuelta sin dar explicaciones.', va: 'f_plan', marca: 'analisis' },
          { texto: '«Bah, da igual. Salimos a las diez y ya vemos allí».', va: 'f_monte', marca: 'retirada' },
        ],
      },
      alarma: {
        escena: 'El ambiente se enfría de golpe.',
        dialogo: [
          { quien: 'nerea', dice: 'Vaya forma de decirlo. Llevo años organizando salidas, ¿eh?', gesto: 'se pone seria y aparta el vaso' },
          { quien: 'jon', dice: 'Hombre, tampoco es para tanto.', gesto: 'se coloca al lado de Nerea' },
        ],
        opciones: [
          { texto: '«Perdona, lo he dicho fatal. No dudo de ti; es que he visto un aviso a partir de las dos. ¿Lo miramos juntos?»', va: 'dato', marca: 'calma' },
          { texto: '«Pues yo no voy. Haced lo que queráis».', va: 'f_solo', marca: 'impulso' },
        ],
      },
      calla: {
        escena: 'Ya en casa, la aplicación del tiempo te manda una alerta amarilla por tormentas para el sábado por la tarde. Sigues dándole vueltas.',
        opciones: [
          { texto: 'Escribes al grupo con el enlace de la previsión: «Igual me preocupo de más, pero ¿lo habéis visto?».', va: 'dato', marca: 'firmeza' },
          { texto: 'No dices nada. Si fuera grave, alguien lo habría visto.', va: 'f_monte', marca: 'retirada' },
        ],
      },
      f_plan: {
        final: {
          titulo: 'El grupo decide mejor gracias a una voz discrepante', valoracion: 'solida',
          consecuencias: 'Salís a las siete y hacéis cumbre a las doce. A las dos y media, ya en el coche, empieza a tronar. Nerea dice: «Vale, esta te la debo». No siempre saldrá así: a veces la previsión falla y el madrugón parecerá inútil, pero la decisión era buena con la información que había.',
          bien: ['Rompiste la unanimidad aparente con un dato concreto, no con una opinión.', 'Diste espacio a quien parecía estar en desacuerdo en silencio.', 'Propusiste una alternativa práctica en lugar de solo un «no».'],
          mejorar: ['Nerea sintió que se cuestionaba su papel. Un reconocimiento explícito a su experiencia habría suavizado el momento.'],
          alternativa: 'Cancelar también era defendible. Lo importante es decidirlo con la información sobre la mesa.',
          conceptos: ['Conformidad', 'Ignorancia pluralista', 'Abogado del diablo'],
        },
      },
      f_cancela: {
        final: {
          titulo: 'Prudente, aunque cuesta algo', valoracion: 'razonable',
          consecuencias: 'Tras un rato de tira y afloja, aplazáis la salida. El sábado hay tormenta a las tres. Nerea queda algo dolida por haber perdido el plan y la siguiente salida cuesta un poco más organizarla.',
          bien: ['Rompiste el silencio del grupo y diste voz a Sara.', 'Pusiste la seguridad por delante.'],
          mejorar: ['Había una opción intermedia (salir antes con hora límite) que mantenía el plan y reducía el riesgo. Ante un grupo entusiasmado, las alternativas suelen convencer más que las negativas.'],
          alternativa: 'Proponer un plan ajustado y dejar la cancelación como opción si la previsión empeora.',
          conceptos: ['Conformidad', 'Ignorancia pluralista'],
        },
      },
      f_monte: {
        final: {
          titulo: 'Todos callan, nadie decide', valoracion: 'arriesgada',
          consecuencias: 'A las dos y media estáis en la arista cuando empiezan los truenos. Bajáis con prisa y con miedo; Sara resbala y se hace daño en el tobillo, nada grave. En el coche, Jon reconoce: «Yo lo vi, pero como nadie decía nada…». Resulta que varias personas tenían la misma duda.',
          bien: ['Detectaste el problema a tiempo: tu lectura de la situación era correcta.'],
          mejorar: ['El silencio de los demás no era acuerdo: cada cual creía que el resto lo veía claro. Eso es ignorancia pluralista.', 'Dudar de tu propio criterio solo porque eres minoría es la presión de grupo en acción.'],
          alternativa: 'Decirlo como un dato y una pregunta («¿lo habéis mirado?») no te convierte en aguafiestas y da permiso a otras personas para hablar.',
          conceptos: ['Conformidad', 'Ignorancia pluralista', 'Pensamiento de grupo'],
        },
      },
      f_solo: {
        final: {
          titulo: 'Tienes razón, pero te quedas fuera', valoracion: 'arriesgada',
          consecuencias: 'El grupo sale a las diez sin ti. Por suerte, la tormenta les pilla bajando y solo se empapan. Nadie cambió de idea por tu aviso: el tono lo convirtió en un enfrentamiento y defendieron a Nerea en vez de mirar la previsión.',
          bien: ['No te dejaste arrastrar por la mayoría en algo que considerabas peligroso.'],
          mejorar: ['Plantear la discrepancia como un ataque hace que el grupo se cierre en torno a quien se siente atacado.', 'Retirarte te protegió a ti, pero no ayudó al resto.'],
          alternativa: 'Disculpar el tono, presentar el dato y proponer una alternativa. Si aun así el grupo sigue, no ir es una decisión legítima.',
          conceptos: ['Conformidad', 'Reactancia'],
        },
      },
    },
  },
];
