/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter td, es. The fields are explained at fill() in js/i18n.js.
export default {
 "td-anatomy": {
  "title": "¿Qué es en realidad un ticket?",
  "body": "El primer día, alguien te enseñará una lista. Tiene cuarenta líneas, cada línea es una persona que espera, y la lista tiene un nombre: ServiceNow, Jira Service Management, Freshservice, o algo que un antiguo compañero construyó en 2011 y que nadie se atreve a tocar. Tienen aspecto distinto y todas hacen las mismas preguntas. Aprende las preguntas, y podrás trabajar con cualquiera de ellas antes de la hora de comer.\n\n**¿Quién** necesita algo, y cómo se contacta con esa persona? **¿Qué** va mal, en una línea que entienda un extraño? «Impresora» no es una línea así. «BR2-WS03 no puede imprimir etiquetas desde las 7:30» sí lo es. **¿Qué urgencia** tiene, y quién lo dice? **¿Quién** está trabajando en ello? Y al final: **¿qué era**, y qué hiciste?\n\nHay dos clases, y confundirlas cuesta tiempo. Una **incidencia** es algo que ayer funcionaba. El objetivo es que vuelva a funcionar, y el motivo puede esperar hasta mañana. Una **petición de servicio** es algo nuevo: una cuenta, un monitor, un permiso. Nadie está parado, pero alguien tiene que aprobarlo. Si la misma incidencia vuelve por cuarta vez, merece una tercera clase: un **problema**, y eso es la búsqueda de la causa.\n\nUn ticket no es un formulario para el jefe. Es un mensaje para alguien que todavía no sabe nada: la compañera que te releva si caes enfermo, o tú, dentro de seis meses, a las dos de la madrugada, con el mismo error en la pantalla y la vaga sensación de haber estado aquí antes."
 },
 "td-priority": {
  "title": "Ruidoso no es lo mismo que urgente",
  "body": "Para cada persona, su problema es el más importante. No es descortés, es humano. Así que el orden no puede venir del volumen. Viene de dos preguntas, y puedes responder a las dos sin conocer a la persona.\n\n**Impacto:** ¿cuánta gente no puede trabajar? ¿Una persona, un equipo, o todo el mundo? **Urgencia:** ¿cuánto puede esperar antes de que pase algo realmente malo? ¿Hasta la semana que viene, hasta esta tarde, o nada?\n\n- **Prioridad 1**: mucha gente, y ahora mismo. El almacén no puede enviar. Todo lo demás se deja.\n- **Prioridad 2**: un equipo ahora, o todo el mundo pronto. O una persona, si los sueldos tienen que pagarse a las cuatro.\n- **Prioridad 3**: una persona que no puede trabajar bien, o que tiene un rodeo.\n- **Prioridad 4**: nadie está parado. Una pregunta, un deseo, un monitor.\n\nDos correcciones a esta tabla solo se aprenden con la práctica. **La seguridad va primero, aunque nadie esté parado.** Una sola persona que «ha hecho clic en algo» es una prioridad 1, aunque esa persona pueda trabajar de maravilla. Y **el cargo de quien llama no es una prioridad**. La directora de finanzas con el ratón lento es un 4. Pero dilo con amabilidad y da una hora, porque un 4 con hora se lleva mejor que un 3 sin ella.\n\nY después cuéntale a la gente lo que has decidido. «Su ticket es el número 3 de mi lista. Le llamo antes de las once» nunca ha sido el principio de una queja."
 },
 "td-sort": {
  "title": "La cola del lunes, 8:05",
  "body": "Desde el viernes por la tarde han llegado cinco tickets. Mara ha escrito en la pizarra: «**1** todo se detiene por él, **2** hoy, pronto, **3** hoy, **4** esta semana». Decide, y no dejes que nadie te grite.",
  "q": [
   [
    "Ticket A: «En el almacén nadie puede escanear. El camión a Salem sale a las 8:30».",
    [
     "Prioridad 1",
     "Prioridad 2",
     "Prioridad 3",
     "Prioridad 4"
    ],
    "Un equipo entero, y el reloj corre. Todo lo demás espera."
   ],
   [
    "Ticket B, de la directora de finanzas: «Mi segunda pantalla parpadea de vez en cuando. Por favor, envíen a alguien INMEDIATAMENTE».",
    [
     "Prioridad 4",
     "Prioridad 1",
     "Prioridad 2",
     "No necesita ticket"
    ],
    "Nadie está parado. El cargo y las mayúsculas no cambian nada de eso. Dale una hora, y quedará satisfecha."
   ],
   [
    "Ticket C: «Abrí el adjunto, y salió una ventana negra durante un segundo. Pero todo funciona».",
    [
     "Prioridad 1",
     "Prioridad 3",
     "Prioridad 4",
     "Cerrarlo, ya que todo funciona"
    ],
    "La seguridad va primero. Esta persona puede trabajar, y eso es justamente lo que lo hace peligroso."
   ],
   [
    "Ticket D: «Los sueldos tienen que llegar al banco antes de las 16:00, y Sofia no puede abrir el programa». Son las 8:05.",
    [
     "Prioridad 2",
     "Prioridad 4",
     "Prioridad 3",
     "Prioridad 1, antes que el almacén"
    ],
    "Una persona, pero doscientas esperan el resultado. Hay tiempo hasta la tarde, así que el almacén y el adjunto van primero."
   ],
   [
    "Ticket E: «¿Podría tener un segundo monitor en algún momento?» ¿Qué clase de ticket es?",
    [
     "Una petición de servicio con prioridad 4",
     "Una incidencia con prioridad 3",
     "Un problema",
     "Una incidencia con prioridad 1"
    ],
    "No hay nada roto. Alguien quisiera algo nuevo, y otra persona tiene que aprobarlo."
   ],
   [
    "Solo puedes empezar un ticket. ¿En qué orden tomas de la A a la E?",
    [
     "A y C enseguida (uno de ellos va a una compañera), después D, B, E",
     "B, por la directora de finanzas, después A, C, D, E",
     "En el orden en que llegaron",
     "E primero, porque es rápido, después los demás"
    ],
    "Hay dos cosas ardiendo. Nadie dice que tengas que apagar las dos sin ayuda."
   ]
  ]
 },
 "td-note": {
  "title": "La nota que te ahorra una hora",
  "body": "Aquí tienes una nota de un mundo real que pronto reconocerás: «*Arreglado.*» La escribió un buen técnico en un mal día. En marzo vuelve el mismo error. Nadie recuerda qué se arregló, ni cómo, ni si era otro ordenador. La búsqueda empieza de cero.\n\nUna buena nota responde a cuatro preguntas y cabe en cuatro líneas:\n\n- **Síntoma:** ¿qué vio la persona? Con el texto exacto del mensaje.\n- **Causa:** ¿qué era en realidad? Si no lo sabes, escribe «no encontrada». Es honesto, y es útil.\n- **Arreglo:** ¿qué cambiaste, y en qué máquina? Con el comando.\n- **Prueba:** ¿cómo sabes que funciona? ¿Quién lo ha confirmado?\n\nHay dos cosas que nunca van en un ticket: las **contraseñas**, ni siquiera las temporales, porque los tickets los lee mucha gente y se guardan durante años. Y **tu opinión sobre quien llama**. Escribe como si la persona pudiera leerlo. En muchos sistemas puede.\n\nAdemás hay dos textos, y tienen lectores distintos. La **nota interna** es para los compañeros y puede decir `Restart-Service Spooler`. La **respuesta al cliente** dice: «Ya puede imprimir otra vez. El servicio de impresión se había detenido. Si vuelve a pasar, llámenos por favor el mismo día». ¿Qué era, ya pasó, y ahora qué? Nadie se ha quejado nunca de que eso fuera demasiado corto."
 },
 "td-write": {
  "title": "¿Qué nota te gustaría encontrar?",
  "q": [
   [
    "La impresora de etiquetas de la sucursal 2 se había detenido. ¿Cuál es la mejor nota interna?",
    [
     "Síntoma: BR2-Labels sin conexión desde las 7:30. Causa: servicio Spooler detenido en PRN01. Arreglo: Restart-Service Spooler. Prueba: Lucia imprimió una etiqueta a las 8:12.",
     "Problema de impresora resuelto. Usuario contento.",
     "Reinicié unos servicios en el servidor de impresión y volvió a funcionar. Será cosa de Windows.",
     "La impresora estaba rota otra vez porque en la sucursal 2 nadie la cuida."
    ],
    "Síntoma, causa, arreglo, prueba. Con el nombre de la máquina, el comando y la hora."
   ],
   [
    "No pudiste encontrar la causa. El ordenador vuelve a funcionar tras un reinicio. ¿Qué escribes?",
    [
     "Causa no encontrada. Funciona desde el reinicio de las 9:40. Si vuelve, guardar primero el registro de eventos.",
     "Causa: actualización de Windows.",
     "Causa: error del usuario.",
     "Nada. Un ticket sin causa queda mal."
    ],
    "Una causa inventada manda a la siguiente persona en la dirección equivocada. «No encontrada», con una idea para la próxima vez, ayuda."
   ],
   [
    "Le has dado a Priya una contraseña temporal. ¿Qué va en el ticket?",
    [
     "Contraseña restablecida a las 8:20, identidad comprobada devolviendo la llamada, cambio obligatorio en el próximo inicio de sesión.",
     "Contraseña nueva: Tidal-Crane-4417!",
     "Contraseña restablecida. Había vuelto a escribirla en un papelito.",
     "Hecho."
    ],
    "Cómo comprobaste quién era importa más adelante. La contraseña en sí, nunca."
   ],
   [
    "¿Qué respuesta envías al cliente?",
    [
     "Ya puede imprimir otra vez. El servicio de impresión se había detenido, y lo hemos iniciado. Si vuelve a ocurrir, llámenos por favor el mismo día.",
     "Spooler en PRN01 estaba en estado Stopped, reiniciado mediante SCM, evento 7031.",
     "Ticket cerrado.",
     "No era nada grave. La próxima vez, compruebe primero el cable, por favor."
    ],
    "Qué era, si ya pasó, y ahora qué. Con palabras que la persona conoce."
   ],
   [
    "«Mi Excel va lento». ¿Qué pregunta haces primero?",
    [
     "¿Desde cuándo, y es con todos los archivos o solo con uno?",
     "¿Ha probado a reiniciarlo?",
     "¿Qué versión de Excel es?",
     "¿Podría enviarme su ordenador?"
    ],
    "«Desde cuándo» encuentra el cambio, y «todos los archivos o uno» corta el problema por la mitad."
   ]
  ]
 },
 "td-handover": {
  "title": "Pasar un ticket sin tirarlo",
  "body": "No resolverás todos los tickets, y no se espera que lo hagas. Otra persona tiene los permisos, otra persona tiene la experiencia, o son las seis y diez. **Escalar** no es fracasar. Quedarte un ticket dos días porque no quieres preguntar: eso es fracasar.\n\nUna regla sencilla: pon un límite antes de empezar. Treinta minutos para una prioridad 3, diez para una prioridad 1. Si se acaba el tiempo y no tienes ninguna idea nueva, preguntas. No porque te falte inteligencia, sino porque alguien espera.\n\nLo que decide es cómo lo entregas. «No funciona, échale un vistazo» hace que la siguiente persona empiece desde el principio. Escribe lo que **sabes**, lo que has **probado** y qué resultado dio, y lo que **sospechas**. Tres líneas, y la siguiente persona empieza donde tú paraste. Y después **dile al cliente** quién lo tiene ahora. No hay nada peor que llamar tres veces y contar la historia desde el principio tres veces.\n\nUna cosa más que los manuales omiten. Cuando el ticket esté resuelto, ve y pregunta qué era. Tarda un minuto, y después de un año de minutos así, serán los demás quienes te escalen tickets a ti."
 },
 "td-escalate": {
  "title": "¿Quedártelo o pasarlo?",
  "q": [
   [
    "Una prioridad 1, y llevas diez minutos buscando sin una idea nueva. ¿Y ahora?",
    [
     "Llamas a alguien, y sigues buscando mientras esperas",
     "Te tomas otra hora, porque estás cerca",
     "Lo bajas a prioridad 3, para tener más tiempo",
     "Escribes un correo y esperas respuesta"
    ],
    "En una prioridad 1, el tiempo es de la gente que no puede trabajar, y no de tu orgullo."
   ],
   [
    "¿Qué traspaso ayuda más a tu compañera?",
    [
     "WEB01 responde 503 desde las 9:10. Grupo de aplicaciones reiniciado dos veces, se vuelve a parar a los pocos segundos. Registro de eventos: no puede iniciar sesión como svc-portal. Sospecho de la contraseña de esa cuenta.",
     "El portal está caído. Lo he probado todo. Encárgate tú, por favor.",
     "Portal roto, ver captura.",
     "Hola, ¿puedes mirar WEB01 cuando tengas tiempo?"
    ],
    "Sabido, probado, sospechado. Puede empezar por la cuenta, y no por el cable."
   ],
   [
    "Has pasado el ticket al equipo de red. ¿Qué falta todavía?",
    [
     "El cliente se entera de quién lo tiene ahora, y de cuándo esperar noticias",
     "Nada, ya no es tu ticket",
     "Borras tus notas, para no confundir a nadie",
     "Le dices al cliente que llame directamente al equipo de red"
    ],
    "Para el cliente solo hay un departamento de informática, y acaba de cambiar de sala."
   ],
   [
    "La misma impresora se detiene por quinta vez este mes. Cada vez ayuda un reinicio. ¿Qué haces?",
    [
     "Reiniciarla, y abrir un ticket de problema para buscar la causa",
     "Reiniciarla, como siempre",
     "Encargar una impresora nueva",
     "Explicar a los usuarios cómo reiniciar el servicio"
    ],
    "La incidencia termina en un minuto. Las cinco incidencias juntas son un problema, y tiene una causa."
   ],
   [
    "Alguien llama y quiere acceso a la carpeta de los sueldos, «para un informe, es urgente». ¿Cuál es el paso correcto?",
    [
     "Pides la aprobación a la persona propietaria de la carpeta, y dices a quien llama quién es",
     "Lo concedes por hoy, ya que es urgente",
     "Te niegas, y cierras el ticket",
     "Copias el archivo que necesita"
    ],
    "Es una petición de servicio, y no te toca a ti decidirla. Nombra a la persona que decide, y el camino queda abierto."
   ]
  ]
 },
 "td-closing": {
  "title": "A partir de ahora: ciérralo bien",
  "body": "En este curso ya has trabajado en muchos casos. En la tercera parte, los **Escenarios de práctica**, esperan cien más. Después de cada ticket que superes allí, puedes **cerrarlo como un profesional**: asignar la prioridad, y escribir la nota con síntoma, causa, arreglo y prueba.\n\nNadie califica tu redacción. El laboratorio mira unas pocas cosas que se pueden mirar: si hay una causa, si se nombra una máquina o una cuenta, si hay una prueba, y si se ha colado una contraseña. Y te muestra qué prioridad habríamos dado nosotros, y por qué.\n\nTus notas aparecen en tu **historial de trabajo**. Quien te quiera contratar puede ver allí no solo que resolviste el caso, sino cómo piensas y cómo escribes. Mucha gente sabe reiniciar un servicio. Quienes saben explicar después qué pasó son más escasos, y suelen ser los contratados."
 }
};
