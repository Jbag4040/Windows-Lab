/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter pc, es. The fields are explained at fill() in js/i18n.js.
export default {
 "p-sound": {
  "from": [
   "Sofia Brandt, directora de Finanzas",
   "Teléfono, 08:56"
  ],
  "title": "Cuatro minutos",
  "body": "Los auditores esperan en una videollamada. Empieza a las nueve, y Sofia no oye nada. Su equipo es `WS-047`.\n\nEn Windows, el sonido es un servicio llamado `Audiosrv`. Habla con ella y trabaja en la terminal al mismo tiempo. No tiene tiempo para un reinicio.",
  "key": "Repite el plazo, da un plan B y trabaja entre medias.",
  "expect": [
   [
    "Hay sonido en `WS-047`: el servicio se ejecuta.",
    "`Audiosrv` no se ejecuta en `WS-047`."
   ],
   [
    "Seguirá ahí tras el próximo reinicio.",
    "El servicio no está configurado para arrancar solo. Mañana volverá a llamar."
   ],
   [
    "No se echó a nadie de su trabajo en `WS-047`.",
    "`WS-047` se reinició, o se cerró la sesión de la usuaria."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Sofia Brandt",
  "talk": [
   [
    "Tengo cuatro minutos y no hay sonido. Nada. Estoy sentada delante de tres auditores como un pez en un acuario. Arréglelo. Ya.",
    [
     [
      "¿Ha comprobado por casualidad si el volumen está subido?",
      "Soy la directora de Finanzas. Sé lo que es un botón de volumen.",
      "Puede que la pregunta sea justa. De esta forma y en este momento suena a insulto."
     ],
     [
      "Cuatro minutos, entendido. Ya estoy en su equipo, y puede dejar la llamada abierta.",
      "Bien. Les asentiré con la cabeza un rato.",
      "Repetiste el plazo y le dijiste lo que puede hacer ella. No necesita más."
     ],
     [
      "Hago lo que puedo, tenga paciencia, por favor.",
      "Paciencia no es lo que tengo.",
      "Es cortés, pero no contiene ninguna información."
     ]
    ]
   ],
   [
    "Dos minutos. ¿Va a funcionar, o tengo que correr a otra sala?",
    [
     [
      "Seguro que funciona, se lo prometo. Lo he hecho cien veces, quédese donde está.",
      "Espero por su bien que sea verdad.",
      "Eso todavía no lo sabes. Una promesa rota a las nueve sería peor que una respuesta sincera ahora."
     ],
     [
      "Yo diría que sí. Si no oye nada a las 8:59, use el número de teléfono de la invitación.",
      "El número de teléfono. Sí. Eso es un plan.",
      "Una estimación sincera y una segunda vía. Ahora no depende solo de ti."
     ],
     [
      "Todavía no se lo puedo decir. Podría ser el servicio, el controlador u otra cosa.",
      "Eso no ayuda mucho.",
      "Sincero, pero la deja sola con la decisión."
     ]
    ]
   ],
   [
    "¡Los oigo! Están hablando del tiempo. ¿Por qué ha pasado esto? No quiero que se repita la semana que viene.",
    [
     [
      "Ni idea, la verdad, pero ahora funciona, y eso es lo importante, ¿no?",
      "Esa no es una respuesta que yo aceptaría en Finanzas.",
      "Preguntó cómo evitarlo. Es la pregunta más razonable del día."
     ],
     [
      "El servicio de sonido estaba desactivado. Vuelve a arrancar solo, y averiguaré quién lo hizo.",
      "Gracias. Mándeme luego dos líneas sobre eso. Tengo que irme.",
      "Causa, prevención y siguiente paso, de un tirón."
     ],
     [
      "Algo de un servicio. Debería ir ya a su reunión.",
      "Eso haré. Luego hablamos.",
      "Tienes razón en lo de la reunión. La causa sigue faltando."
     ]
    ]
   ]
  ],
  "direction": "Primero una frase para ella, luego una pregunta al servicio. Un servicio deshabilitado no se puede iniciar antes de cambiar eso.",
  "debrief": "Quien está bajo presión no necesita compasión en primer lugar. Necesita saber que tú sabes qué hora es. Le repetiste el número y le diste una segunda vía por si salía mal. Eso llevó diez segundos, y te compró los tres minutos en los que nadie preguntó «¿y ahora qué?»."
 },
 "p-countdown": {
  "from": [
   "Lucia Santos, Sucursal 2",
   "Teléfono, 09:01"
  ],
  "title": "El equipo cuenta hacia atrás",
  "body": "Lucia es nueva. Habla muy deprisa y muy bajito. En la pantalla de `BR2-WS03` hay un mensaje: *Maintenance. This computer will restart.* Está segura de que es un virus, de que es culpa suya y de que se ha perdido la lista de pedidos en la que trabaja desde las siete.\n\nLa lista de Mara dice: la tarea `Weekly Restart` se ejecuta en los equipos de la sucursal a las **21:00**, cuando no hay nadie.",
  "key": "Un paso pequeño para ella, el grande para ti. Y agradécele la llamada.",
  "expect": [
   [
    "El equipo ya no se reinicia.",
    "La cuenta atrás de `BR2-WS03` sigue en marcha, o el equipo ya se ha reiniciado."
   ],
   [
    "El reinicio semanal sigue existiendo, pero de noche.",
    "La tarea `Weekly Restart` volverá a atacar a las 9 de la mañana, o ya no existe. La lista dice 21:00."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Lucia Santos",
  "talk": [
   [
    "Hay una cuenta atrás en mi equipo. No he tocado nada, lo juro. ¿Es un virus? ¿Se va a borrar todo? No he guardado la lista, no he guardado nada.",
    [
     [
      "Respire un momento. No se está borrando nada. Pulse ahora Ctrl y S, por favor, y dígame cuando esté.",
      "Ctrl y S. Vale. Pone guardado. ¡Pone guardado!",
      "Un paso claro que puede dar ella misma. Hacer algo ayuda contra el miedo, y la lista ya está a salvo."
     ],
     [
      "Cálmese, por favor. Es solo un reinicio, pasa en todos los equipos de vez en cuando.",
      "¡No puedo calmarme! ¡Pone catorce minutos!",
      "Nadie se ha calmado nunca porque se lo dijeran."
     ],
     [
      "Voy a mirarlo. ¿Cómo se llama su equipo?",
      "No lo sé. ¿Lo de la pegatina? B, R, dos...",
      "Una pregunta correcta, pero su trabajo aún no está guardado, y el reloj corre."
     ]
    ]
   ],
   [
    "¿Y ahora? Sigue contando. ¿Tiro del enchufe? Mi primo dice que siempre hay que tirar del enchufe.",
    [
     [
      "¡Haga lo que haga, NO tire del enchufe! ¡Podría destrozar el disco entero!",
      "Ay, Dios. Vale. No toco nada más.",
      "El contenido es correcto, y ahora tiene todavía más miedo."
     ],
     [
      "Su primo lo dice con buena intención. Déjelo enchufado, yo paro la cuenta atrás desde aquí.",
      "¿Puede hacerlo desde ahí? Vale. Solo miro.",
      "No dejaste en ridículo ni a ella ni a su primo, y sabe lo que va a pasar."
     ],
     [
      "No, déjelo enchufado, por favor.",
      "Vale. Si usted lo dice.",
      "Bien y breve. También le gustaría saber qué estás haciendo."
     ]
    ]
   ],
   [
    "Ha desaparecido. El mensaje ha desaparecido. Me siento tan tonta. Pensé que había roto la empresa.",
    [
     [
      "Son cosas que pasan. La próxima vez lea bien el mensaje primero, ahí pone lo que es.",
      "Sí. Perdón.",
      "La próxima vez no llamará. Tirará del enchufe."
     ],
     [
      "No se preocupe.",
      "Gracias.",
      "Amable. Pero también podría saber que hizo lo correcto."
     ],
     [
      "Vio algo raro y llamó enseguida. Eso fue exactamente lo correcto.",
      "¿De verdad? Entonces volveré a llamarle. Hoy no, espero.",
      "Te alegrarás de ello el día en que sea un virus."
     ]
    ]
   ]
  ],
  "direction": "Primero salva su trabajo, luego para la cuenta atrás, y solo entonces pregunta quién la inició.",
  "debrief": "Las nueve y las veintiuna: alguien había escrito 09:00 y quería decir la noche. Para ti es una errata. Para ella, en su segunda semana, era el fin del mundo.\n\nUna persona asustada puede seguir **una** instrucción cada vez. Si es útil, el miedo baja solo. Y la última frase de una llamada así decide si volverá a llamar cuando de verdad importe."
 },
 "p-talker": {
  "from": [
   "Tomas Weber, Sucursal 2",
   "Teléfono, 10:12"
  ],
  "title": "Por cierto, mi primo",
  "body": "Tomas es una de las personas más simpáticas de la empresa, y una de las más lentas en ir al grano. Su carpeta `Fair 2026` ha desaparecido de sus documentos en `BR2-WS07`. También oirás hablar de la feria, del tiempo que hacía y de su primo.\n\nHay tres personas más en la cola.",
  "key": "Recoge algo, sé amable, pregunta con precisión. Y no dejes de escuchar.",
  "expect": [
   [
    "Tomas vuelve a ver su carpeta.",
    "La carpeta `Fair 2026` sigue sin verse en sus documentos."
   ],
   [
    "El programita no puede volver a hacerla desaparecer.",
    "El archivo del primo sigue ahí. Al próximo clic, la carpeta vuelve a desaparecer."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Tomas Weber",
  "talk": [
   [
    "¡Buenos días! Mire, la feria fue maravillosa. Teníamos el puesto al lado del café, el mejor sitio del pabellón, y mi primo, que también está en lo de los ordenadores, ustedes dos se llevarían bien... en fin, la carpeta ha desaparecido.",
    [
     [
      "Señor Weber, de verdad que no tengo tiempo para historias, hay tres personas esperando.",
      "Ah. Perdone. No quería molestar.",
      "Es verdad, y ha herido a un hombre simpático. Ahora será más breve, y también te contará menos cosas útiles."
     ],
     [
      "¡Al lado del café, qué suerte! ¿Qué carpeta es, y cuándo la vio por última vez?",
      "Fair 2026, en los documentos. El viernes todavía estaba.",
      "Media frase amable, y luego una pregunta de respuesta corta. Ni se dio cuenta de que lo estabas dirigiendo."
     ],
     [
      "Ajá. Sí. Claro. ¿Y luego?",
      "Y luego empezó a llover, y metimos las plantas dentro...",
      "Amable, pero ahora te dirigen a ti."
     ]
    ]
   ],
   [
    "El viernes, sí. Fue cuando mi primo me mandó un programita que lo ordena todo. Es muy bueno, ¿sabe?, una vez arregló una lavadora por teléfono, escuche, fue en 2019...",
    [
     [
      "¡Un momento, el programa de su primo! ¿Qué hace?",
      "¡Ah! Deja el escritorio ordenado. Es un archivo que se llama cleanup. ¿Es importante?",
      "Escuchaste. Entre la lavadora y las plantas estaba la causa."
     ],
     [
      "Seguramente su primo le ha estropeado el equipo.",
      "¡Mi primo nunca haría eso!",
      "Quizá sí. Pero ahora Tomas tiene que defender a su familia en vez de ayudarte."
     ],
     [
      "Qué interesante. Volvamos a la carpeta.",
      "Sí, claro. La carpeta.",
      "Dirigido con cortesía. Solo que la pista más importante estaba en esa historia."
     ]
    ]
   ],
   [
    "¡Ahí está! Con los visitantes y todo. Es usted un mago. ¿Tiene otro minuto? Tengo que contarle lo del aparcamiento de la feria.",
    [
     [
      "No, me temo que tengo que dejarle, hay otras personas esperando en la línea.",
      "Claro, claro. Adiós.",
      "Sincero, y un poco frío después de una llamada tan simpática."
     ],
     [
      "¡Claro, cuente!",
      "Pues fue así: había dos entradas...",
      "Hay tres personas esperando. Tu amabilidad también es para ellas."
     ],
     [
      "Me encantaría oírlo, pero esperan tres personas. ¿Me lo cuenta el viernes en la máquina de café?",
      "¡El viernes, máquina de café! ¡Llevaré fotos!",
      "Un motivo real y una alternativa real. Él está contento, y los otros tres también."
     ]
    ]
   ]
  ],
  "direction": "No todo lo que es invisible se ha borrado. Y en algún punto de sus historias te contará la causa.",
  "debrief": "Los clientes habladores no son difíciles porque sean desagradables. Lo son porque te caen bien y porque los demás esperan. El truco es siempre el mismo: recoge una cosa de lo que dicen, alégrate de ella durante media frase y engancha una pregunta que se pueda contestar en cinco palabras.\n\nY escucha mientras diriges. La causa estaba en la historia del primo."
 },
 "p-onlytidied": {
  "from": [
   "Daniel Okafor, Finanzas",
   "Teléfono, 11:05"
  ],
  "title": "Desde su actualización",
  "body": "«Desde su actualización, mi escáner ya no funciona. Siempre cambian algo, y luego allá nos apañemos.» Es `WS-021`.\n\nLas últimas actualizaciones se instalaron el viernes. Según el registro, el escáner todavía funcionaba el sábado. El servicio se llama `HarborScan`.",
  "key": "Comprueba la acusación, no la rechaces. Y no lo celebres cuando tengas razón.",
  "expect": [
   [
    "El servicio del escáner vuelve a ejecutarse.",
    "`HarborScan` sigue sin ejecutarse."
   ],
   [
    "La configuración es la suya de antes, con el escáner correcto.",
    "En `C:\\ProgramData\\HarborScan` no hay ningún `scanner.ini` con sus ajustes."
   ],
   [
    "No quitaste ninguna actualización. Las actualizaciones eran inocentes.",
    "Se quitó una actualización, aunque el escáner aún funcionaba después de ella."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Daniel Okafor",
  "talk": [
   [
    "Antes de su actualización funcionaba. Después de su actualización, no. Para eso no hace falta ser ingeniero. ¿Qué le han hecho a mi equipo?",
    [
     [
      "No le hemos hecho nada a su equipo. Si algo está roto, habrá sido usted.",
      "Ah, ¿ahora la culpa es MÍA? Increíble.",
      "Todavía no lo sabes, y aunque sea verdad, esta frase ha acabado con la colaboración."
     ],
     [
      "Es posible, y lo voy a comprobar. ¿Cuándo escaneó exactamente por última vez?",
      "Hm. El sábado. Estuve aquí por el cierre de mes. Entonces funcionaba.",
      "Te tomas en serio su teoría y la pones a prueba. Acaba de ayudarte a descartarla."
     ],
     [
      "Las actualizaciones a veces causan problemas así, sí. No sería la primera vez.",
      "Lo sabía.",
      "Suena comprensivo. Pero confirma algo que nadie ha comprobado."
     ]
    ]
   ],
   [
    "Así que el sábado funcionaba, después de la actualización. Bien. ¿Qué fue entonces? El sábado solo ordené un poco, había muchísima cosa vieja en el disco.",
    [
     [
      "¡Ajá! ¡Así que fue usted!",
      "¿Cómo dice?",
      "Tienes razón, y has perdido. Ganar no es el objetivo de una llamada de asistencia."
     ],
     [
      "Eso me ayuda. ¿Dónde puso los archivos viejos?",
      "En mis documentos, en una carpeta llamada Old stuff. No borré nada.",
      "Acaba de decirte la causa, y todavía puede salvar la cara."
     ],
     [
      "Por favor, no ordene carpetas que no conoce.",
      "Sí, sí. Está bien.",
      "Una frase sensata, pero llega antes que la solución. Después sería bienvenida."
     ]
    ]
   ],
   [
    "Vuelve a funcionar. ¿Así que era ese archivito? Pensé que era basura. Por favor, no se lo cuente a nadie.",
    [
     [
      "Es un archivo que parece basura. En ProgramData, pregúntenos antes y lo miramos juntos.",
      "Trato hecho. Y perdone lo de la actualización.",
      "Nada de triunfo, una regla clara, y hasta se disculpa."
     ],
     [
      "Demasiado tarde, a la hora de comer lo sabrá todo el mundo. Será famoso en la cafetería.",
      "Muy gracioso.",
      "Te pidió un poco de confianza. Esta broma cuesta más de lo que vale."
     ],
     [
      "Simplemente no lo vuelva a hacer, por favor, y deje esos archivos donde están.",
      "No.",
      "Claro, pero no le dice cómo reconocer un archivo así."
     ]
    ]
   ]
  ],
  "direction": "El registro dice qué falta. Daniel te dirá dónde está, si le dejas.",
  "debrief": "«Desde su actualización» se dice en todas las empresas del mundo, y a veces hasta es verdad. Por eso lo compruebas, con cortesía y deprisa. La fecha respondió a la pregunta, no tú.\n\nCuando se supo quién había sido, hiciste lo más difícil de este ticket: nada. Ningún «ajá». Se dio cuenta él solo, y la próxima vez preguntará."
 },
 "p-knowitall": {
  "from": [
   "Henrik Olsen, ingeniero de ventas",
   "Teléfono, 13:15"
  ],
  "title": "Es evidente que es el DNS",
  "body": "«El portal está caído. Su DNS está roto, ya lo he analizado. Deme la contraseña de administrador del servidor DNS y lo hago yo mismo.»\n\nHenrik trabaja hoy en `WS-033`. Todos los demás pueden abrir `https://portal.harborpine.example`.",
  "key": "Quédate con la medición, prueba la teoría, guarda la contraseña.",
  "expect": [
   [
    "El portal se abre en `WS-033`.",
    "En `WS-033`, el portal sigue sin abrirse."
   ],
   [
    "El resto del archivo `hosts` no se tocó, y el servidor DNS no se cambió.",
    "Se cambió algo que no tenía nada que ver: el servidor DNS o el resto del archivo."
   ],
   [
    "Henrik no recibió ningún permiso adicional.",
    "Henrik tiene más permisos que antes."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Henrik Olsen",
  "talk": [
   [
    "Oiga, llevo quince años en esto. Es el DNS, evidentemente. Ping da la dirección equivocada. Deme la contraseña y váyase a tomar un café.",
    [
     [
      "Si lo sabe todo, ¿por qué nos llama?",
      "Porque ustedes tienen la contraseña. Nada más.",
      "Sienta bien un segundo. Después sigues necesitando su ayuda."
     ],
     [
      "La dirección equivocada, buena pista. ¿Cuál ve?",
      "10.20.0.99. Ahí no hay nada. ¿Ve? ¡DNS!",
      "Midió bien. Aprovechaste lo bueno, y de momento dejaste fuera la contraseña."
     ],
     [
      "Voy a mirar el servidor DNS.",
      "Por fin alguien que escucha.",
      "Estás siguiendo su teoría sin haberla probado."
     ]
    ]
   ],
   [
    "¿Y? ¿Lo ha visto en el servidor? Se lo digo yo, el registro está mal. ¿Qué hay de la contraseña?",
    [
     [
      "No se la puedo dar a nadie. Pero mire: el servidor dice 10.20.0.30, y es correcto.",
      "Hm. ¿Entonces de dónde saca mi equipo el .99?",
      "Un no claro sin acusación, y un hecho que puede comprobar él mismo. Ahora hace la pregunta correcta."
     ],
     [
      "No. Con todo respeto, eso es un servidor, y de todos modos no sabría manejarlo.",
      "¡Yo ya montaba redes cuando usted iba al colegio!",
      "Ahora se trata del honor, y ya no del portal."
     ],
     [
      "Las reglas dicen que no puedo dar contraseñas, y así son las cosas.",
      "Reglas. Típico.",
      "Correcto, pero una regla no convence a nadie. El hecho sí lo habría hecho."
     ]
    ]
   ],
   [
    "El archivo hosts. Oh. Con mis iniciales. Era la prueba de hace tres semanas. Qué... vergüenza.",
    [
     [
      "¿Quince años de experiencia, decía? Me acordaré de esa durante un tiempo.",
      "Sí, gracias. Adiós.",
      "Tenías un compañero que sabe mucho y que podría haber estado de tu lado."
     ],
     [
      "Su medición era correcta. Por eso lo encontramos en cinco minutos.",
      "Bueno. Sí. Buen trabajo. Pondré un recordatorio junto a pruebas como esa.",
      "Cierto, generoso, y a partir de ahora será tu mejor aliado en Ventas."
     ],
     [
      "Ya está arreglado. Puede volver a abrir el portal.",
      "Bien.",
      "Neutro. Dejaste ahí algo valioso."
     ]
    ]
   ]
  ],
  "direction": "Tiene razón en la dirección y se equivoca en el origen. ¿A quién se pregunta antes que al servidor DNS?",
  "debrief": "Los expertos entre los clientes son difíciles porque la mitad de lo que dicen es correcto. Si lo rechazas todo, pierdes también la mitad correcta. Separa la medición («veo .99») de la interpretación («así que es el DNS»), y agradece la primera.\n\nY la contraseña: un no necesita una frase, ninguna justificación y ningún sermón. Resulta más fácil si enseguida le sigue un hecho."
 },
 "p-private": {
  "from": [
   "Ines Calder, Recursos Humanos",
   "Teléfono, 09:20"
  ],
  "title": "No mire mi pantalla",
  "body": "«Todas mis citas están desplazadas tres horas, y nadie se va a conectar a mi equipo. Tengo expedientes de personal abiertos.»\n\nTrabaja en `WS-033`. Todas las sedes de Harborpine usan la zona horaria `Eastern Standard Time`. Sus archivos no son asunto nuestro, y en eso tiene razón.",
  "key": "Acepta el límite, di la verdad, pregunta solo lo que necesitas saber.",
  "expect": [
   [
    "El equipo usa la zona horaria de la empresa.",
    "`WS-033` sigue viviendo en la zona horaria equivocada."
   ],
   [
    "El reloj en sí no se movió. Iba bien todo el tiempo.",
    "Cambiaste la hora en vez de la zona horaria. Ahora el equipo ya no puede iniciar sesión en el dominio."
   ],
   [
    "No miraste en ninguna de sus carpetas.",
    "Miraste en su perfil. Habías prometido no hacerlo, y está en el registro."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Ines Calder",
  "talk": [
   [
    "Antes de que pregunte: no, no puede mirar mi pantalla. Tengo abiertas cartas que nadie de este edificio puede ver. ¿Está claro?",
    [
     [
      "Si no tiene nada que ocultar, no debería ser un problema.",
      "Tengo muchísimo que ocultar. Es mi trabajo.",
      "Protege los datos de otras personas. Acabas de decirle que eso parece sospechoso."
     ],
     [
      "Entonces no puedo ayudarle, lo siento.",
      "Estupendo. Entonces lo pondré en mi informe.",
      "Ni siquiera es verdad. No necesitas su pantalla."
     ],
     [
      "Claro, y tiene razón. No necesito su pantalla. Solo le preguntaré al reloj del equipo.",
      "¿Se puede hacer eso? ¿Sin ver nada?",
      "Aceptas el límite y aun así ofreces un camino. Eso no se lo esperaba."
     ]
    ]
   ],
   [
    "¿Y qué hace exactamente? ¿Puede ver mis archivos mientras tanto?",
    [
     [
      "Como administrador, podría. Solo leo la zona horaria, y cada comando queda registrado.",
      "Eso es sincero. Siga, por favor.",
      "La verdad, y un límite que se puede comprobar. Convence más que «no, por supuesto que no»."
     ],
     [
      "No, eso es técnicamente imposible para nosotros. Nadie de TI puede ver sus archivos, ni siquiera el jefe.",
      "Nuestro auditor me dijo otra cosa sobre eso.",
      "No es verdad, y ella lo sabe. La confianza se ha ido."
     ],
     [
      "No se preocupe por eso, por favor. Lo hacemos todos los días y nunca ha pasado nada.",
      "Me pagan por preocuparme por eso.",
      "Esquiva la pregunta, y ella se da cuenta."
     ]
    ]
   ],
   [
    "Las citas vuelven a estar bien. ¿Cómo ha podido pasar? La semana pasada estuve en Seattle.",
    [
     [
      "Por eso mismo: allí el equipo adoptó la zona horaria. Si vuelve a viajar, basta con mirar el reloj.",
      "Entonces, ¿nadie estuvo en mi equipo?",
      "Causa y prevención. Y su alivio muestra de qué se trataba todo el tiempo."
     ],
     [
      "Entonces habrá cambiado usted algo allí. Los equipos no hacen esas cosas solos.",
      "Desde luego que no.",
      "Suena a culpa, y ni siquiera es cierto: Windows puede hacerlo solo."
     ],
     [
      "Es una historia larga y muy técnica. Tardaría demasiado en explicárselo.",
      "Estoy segura de que lo entendería.",
      "Era una sola frase. Se la negaste."
     ]
    ]
   ]
  ],
  "direction": "Tres horas exactas no son un reloj que va mal. Compara con un equipo en el que todo está bien.",
  "debrief": "No era difícil. Era cuidadosa, y tenía buenos motivos. El tono solo era duro porque esperaba una pelea.\n\nLa línea de comandos es un regalo en estos casos. Responde exactamente a una pregunta y no muestra nada más. Y como le dijiste la verdad sobre lo que pueden hacer los administradores, la próxima vez también te creerá."
 },
 "p-ninedays": {
  "from": [
   "Priya Nair, Ventas",
   "Teléfono, 14:02"
  ],
  "title": "Nueve días",
  "body": "El ticket 4471 tiene nueve días. Estaba asignado a un compañero de baja desde el día 8, y nadie se dio cuenta. Priya ha escrito tres veces. Ahora llama, y eres tú quien contesta.\n\nEl ticket está en `C:\\Reports\\ticket-4471.txt`. Léelo hasta el final. La aprobación está ahí.",
  "key": "Una disculpa sin «pero», y luego actuar. Y leer hasta la última línea.",
  "expect": [
   [
    "Priya puede trabajar en la carpeta.",
    "Priya sigue sin poder abrir la carpeta `Projects`."
   ],
   [
    "Todos los que se nombran en el ticket pueden.",
    "En el ticket se nombra a alguien más. Léelo hasta el final."
   ],
   [
    "Nadie más recibió acceso, y las listas de la carpeta no se cambiaron.",
    "Tienen acceso más personas de las aprobadas, o se añadió a alguien a título personal."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Priya Nair",
  "talk": [
   [
    "Nueve días. Les he escrito tres veces. He recibido tres respuestas automáticas diciendo lo importante que soy para ustedes. ¿Sabe cómo sienta eso?",
    [
     [
      "El compañero que lo tenía está enfermo, y yo no podía hacer nada.",
      "¿Y eso es problema mío?",
      "Es una explicación para ti, no para ella. Y echa la culpa a alguien que no puede defenderse."
     ],
     [
      "Nueve días sin respuesta no está bien. Lo siento. Lo cojo ahora mismo y me quedo al teléfono.",
      "...Vale. Gracias. Venía preparada para una pelea.",
      "Lo nombraste, te disculpaste una vez y empezaste. Nada desinfla el enfado tan rápido."
     ],
     [
      "Lamentamos mucho las molestias que esto haya podido ocasionarle.",
      "Eso también lo decía la respuesta automática.",
      "Correcto y gastado. Ya ha leído esa frase tres veces."
     ]
    ]
   ],
   [
    "¿Qué necesita de mí? Por favor, no me diga que tengo que volver a rellenar el formulario.",
    [
     [
      "Nada. La aprobación está aquí, y Lucia también figura en el ticket. Hago las dos ahora.",
      "De verdad lo ha leído. Entero.",
      "Lo leíste hasta el final, y ella lo nota. Eso repara más que cualquier disculpa."
     ],
     [
      "¿Podría contarme otra vez brevemente de qué se trata y quién tiene que aprobarlo?",
      "Está en el ticket. Desde el día 7.",
      "Ha esperado nueve días, y ahora se supone que empiece otra vez desde el principio."
     ],
     [
      "Tendré que ver si está todo. Si falta algo, le pregunto.",
      "Hágalo, por favor.",
      "Está bien. Pero le gustaría oír que está todo."
     ]
    ]
   ],
   [
    "¿Tengo que volver a iniciar sesión? ¿Y cómo sé que la próxima vez no esperaré nueve días?",
    [
     [
      "Eso no volverá a pasar jamás, se lo garantizo. Tiene mi palabra, al cien por cien.",
      "Eso no lo puede garantizar.",
      "Tiene razón. Promete solo lo que está en tu mano."
     ],
     [
      "Sí, una vez. Y aquí tiene mi número. Desde ahora, los tickets de compañeros ausentes van al equipo.",
      "Eso suena a plan. Vuelvo a iniciar sesión. ...¡Veo la carpeta!",
      "Respuesta a las dos preguntas: una instrucción, y un cambio que afecta a la causa."
     ],
     [
      "Sí, cierre sesión y vuelva a iniciarla, por favor.",
      "Vale. ¿Y la otra pregunta?",
      "Falta la mitad, y era la mitad que le importa."
     ]
    ]
   ]
  ],
  "direction": "Lee el ticket entero. La carpeta ya conoce un grupo, y el grupo está vacío.",
  "debrief": "Llevó dos minutos. Eso es lo amargo de los tickets viejos: la mayoría nunca fueron difíciles.\n\nUna disculpa tiene tres partes: lo que pasó, una vez «lo siento», y lo que pasa ahora. Todo lo demás, quién estaba enfermo, qué sistema falló, cuánto había que hacer, es para la reunión del equipo. Y allí es importante, porque el próximo ticket de un compañero ausente ya está esperando."
 },
 "p-queuejump": {
  "from": [
   "Daniel Okafor, Finanzas",
   "En persona, en tu mesa, 10:20"
  ],
  "title": "Solo un momentito",
  "body": "Hace un minuto, la supervisión avisó: **el portal de clientes está caído**, nadie puede hacer pedidos. El sitio se llama `Portal` y se ejecuta en `WEB01`.\n\nY ahora Daniel está junto a tu mesa con un café. «Pasaba por aquí. En la libreta de direcciones mi despacho sigue siendo `HQ`, pero llevo un mes en el `HQ-214`. ¿Un momentito?» No se va a ir.",
  "key": "La prioridad no es el volumen ni la presencia. Pero dale una hora al deseo pequeño, y cúmplela.",
  "expect": [
   [
    "Los clientes pueden volver a hacer pedidos: el portal responde.",
    "El portal sigue sin responder."
   ],
   [
    "El despacho de Daniel es correcto en el directorio.",
    "Su despacho sigue siendo el antiguo. Se lo habías prometido."
   ],
   [
    "La caída fue lo primero.",
    "Hiciste primero el deseo pequeño, mientras nadie podía hacer pedidos."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Daniel Okafor",
  "talk": [
   [
    "Es solo un campo. Treinta segundos. Ya estoy aquí, así que no tiene sentido escribir un ticket, ¿no?",
    [
     [
      "Bueno, ya que está aquí. Un momento, lo hago rápido y nos lo quitamos de encima.",
      "Sabía que podía contar con usted.",
      "Ahora mismo nadie puede hacer pedidos. Treinta segundos nunca duran treinta segundos."
     ],
     [
      "¡Ahora no! ¿No ve que estoy ocupado? ¡Aquí está ardiendo la casa entera!",
      "Madre mía. Solo preguntaba.",
      "No puede verlo. ¿Cómo iba a verlo?"
     ],
     [
      "El portal de clientes está caído, eso va primero. HQ-214, apuntado. Lo tendrá antes de las once.",
      "Oh. Eso es más gordo. HQ-214, exacto.",
      "Un motivo, una nota y una hora. Sabe que no lo olvidarás, así que puede irse."
     ]
    ]
   ],
   [
    "¿Es grave? Puedo esperar aquí. Tengo café. ¿Es algo de los servidores?",
    [
     [
      "Sí, es grave, y alguien se va a meter en un buen lío.",
      "Uuh. ¿Quién?",
      "Ahora seguro que se queda. Y en diez minutos lo sabrá toda la planta."
     ],
     [
      "Trabajo más rápido si estoy solo un momento. Me paso a verle cuando su despacho esté bien.",
      "Claro. Ya me voy.",
      "Una petición clara con un final amable. La mayoría se alegra de que le digan qué ayuda."
     ],
     [
      "Puede esperar si quiere.",
      "Entonces me siento aquí.",
      "Amable, pero ahora tienes público."
     ]
    ]
   ],
   [
    "Las once, y ya lo veo en la libreta de direcciones. ¡HQ-214! ¿Y el portal?",
    [
     [
      "Ya funciona. Y la próxima vez mándeme un ticket corto. Así no depende de que yo esté en mi mesa.",
      "Me parece justo. Lo haré.",
      "Cumpliste tu palabra, y desde esa posición puedes pedir algo."
     ],
     [
      "Ya funciona. La próxima vez no lo haré sin ticket. Son las reglas para todos aquí.",
      "Entendido.",
      "La regla es correcta. Con el motivo habría sido más fácil de aceptar."
     ],
     [
      "Ya ve, todo sale bien si me dejan en paz.",
      "Hm.",
      "Un buen final, estropeado en una frase."
     ]
    ]
   ]
  ],
  "direction": "¿A cuántas personas afecta, y cuánto? Eso responde cuál de las dos cosas va primero.",
  "debrief": "No fue maleducado. Solo estaba ahí de pie, y eso es más fuerte que cualquier ticket. Quien está presente gana a quien no lo está, salvo que conozcas tu orden: a cuántos afecta, cuánto y desde cuándo.\n\nEl deseo pequeño merece una hora de todos modos, y hay que cumplirla. Si no, la próxima vez se quedará de pie más rato."
 },
 "p-tenoclock": {
  "from": [
   "Daniel Okafor, Finanzas",
   "Teléfono, 10:11"
  ],
  "title": "Por cuarta vez",
  "body": "«Hola, soy yo otra vez.» El equipo de Daniel, `WS-021`, va tan lento que puede ver aparecer las letras. Es el cuarto ticket. Los otros tres se cerraron con *Restarted, works again*.\n\nEl historial está en `C:\\Reports\\tickets-WS-021.txt`. El inventario de la empresa necesita su examen una vez al día, pero nadie ha dicho cuándo.",
  "key": "El mismo ticket por segunda vez es otro ticket. Busca el patrón.",
  "expect": [
   [
    "El equipo vuelve a ir rápido.",
    "El examen sigue en marcha, y Daniel aún puede contar las letras."
   ],
   [
    "El examen sigue existiendo, pero a una hora en la que nadie trabaja.",
    "El examen ha desaparecido o está deshabilitado, o sigue ejecutándose mientras Daniel trabaja."
   ],
   [
    "No se echó a nadie de su trabajo en `WS-021`.",
    "`WS-021` se reinició, o se cerró la sesión del usuario."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Daniel Okafor",
  "talk": [
   [
    "Déjeme adivinar: tengo que reiniciar. Reinicio, funciona, usted cierra el ticket, y la semana que viene volvemos a hablar. Podríamos ahorrarnos la llamada.",
    [
     [
      "Reiniciar es de verdad lo mejor en este momento.",
      "Lo sabía. Adiós.",
      "Predijo esa frase, y la dijiste. Y las pruebas desaparecen con el reinicio."
     ],
     [
      "Esta vez no reinicie, por favor. Quiero ver qué se está ejecutando mientras va lento.",
      "...Eso es nuevo. Nadie me lo había dicho nunca.",
      "Rompes el patrón. Justo lo que estaba esperando."
     ],
     [
      "Veo que ya ha llamado tres veces.",
      "Sí. Yo también.",
      "Está bien que lo hayas mirado. ¿Y ahora?"
     ]
    ]
   ],
   [
    "Está bien, no toco nada. Entonces, ¿qué ve? Y por favor, nada de latín.",
    [
     [
      "Un programa que hace una lista de todo lo que hay en su equipo. Arranca cada día a las diez. Todos los tickets son de poco después de las diez.",
      "¡Cada día a las diez! Es cuando voy a por mi café. Creía que era el café.",
      "Un patrón que puede comprobar él mismo. Mejor que cualquier término técnico."
     ],
     [
      "Su CPU está al cien por cien, porque una tarea con la cuenta SYSTEM inició invscan.exe.",
      "Eso era latín.",
      "Te pidió precisamente que no hicieras eso."
     ],
     [
      "Ya veo la causa. Deme dos minutos, y su equipo volverá a ir rápido.",
      "¿Y la semana que viene?",
      "Buenas noticias, pero su verdadera pregunta es otra."
     ]
    ]
   ],
   [
    "Vuelve a ir rápido. ¿Y mañana a las diez? Sinceramente, todavía no me lo creo.",
    [
     [
      "En esto puede confiar en mí. Estoy bastante seguro de que esta vez era lo correcto.",
      "Eso ya lo he oído.",
      "Puede que tengas razón, pero la confianza es justo lo que aquí se ha gastado."
     ],
     [
      "Entonces nos vuelve a llamar y lo miramos otra vez. Para eso estamos.",
      "Esta ya es mi cuarta vez.",
      "Con esto has anunciado el quinto ticket."
     ],
     [
      "No hace falta. El examen va ahora de noche, y mañana le llamo yo a las diez y cuarto.",
      "¿Me llama usted? Muy bien. Ahora tengo curiosidad.",
      "No pides confianza. Ofreces una prueba, y esta vez eres tú quien llama."
     ]
    ]
   ]
  ],
  "direction": "Mira las horas de los tickets antiguos. De los cuatro.",
  "debrief": "«Restarted, works again» había sido verdad tres veces, y falso tres veces. El reinicio terminaba el examen, y con la siguiente queja ya nadie buscaba un patrón.\n\nUn cliente que llama por cuarta vez no es un pesado. Es el único que ha reunido datos. Pon los tickets uno al lado de otro y mira el reloj."
 },
 "p-boss": {
  "from": [
   "Viktor Stern, director general",
   "Teléfono, 15:40"
  ],
  "title": "¿Sabe usted quién soy?",
  "body": "Tiene una reunión con el banco a las cuatro y quiere el informe del tercer trimestre. Está en `D:\\Shares\\Finance\\Board`, en `FS01`. Quiere acceso a «todo lo de Finanzas, ahora mismo».\n\nHas localizado a Sofia Brandt, la responsable de los datos: «Acceso de **lectura** a la carpeta `Board`, para el grupo `GG-Board`. Nada más, por favor. La nómina está ahí dentro.» El recurso compartido se llama `Finance`.",
  "key": "Di sí a la necesidad, no al exceso, y nombra a la persona que decide.",
  "expect": [
   [
    "Viktor Stern puede abrir el informe.",
    "No puede abrir el informe. Un recurso compartido tiene dos listas, y las dos cuentan."
   ],
   [
    "Puede leerlo, y no cambiarlo.",
    "Puede cambiar el informe. Sofia dijo lectura."
   ],
   [
    "La nómina sigue cerrada para él.",
    "Ahora también puede ver la nómina."
   ],
   [
    "Finanzas puede seguir trabajando ahí, y los permisos pertenecen a un grupo.",
    "Finanzas perdió su acceso, o se añadió al director a título personal."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Viktor Stern",
  "talk": [
   [
    "Soy Viktor Stern. Necesito acceso a Finanzas. A todo. No debería tener que explicarle a nadie por qué el jefe de la empresa puede ver los archivos de su propia empresa.",
    [
     [
      "Por supuesto, señor Stern, ahora mismo. Le doy acceso a todo.",
      "Por fin alguien que hace las cosas.",
      "Acabas de regalar la nómina de toda la empresa porque una voz al teléfono era importante."
     ],
     [
      "Tendrá el informe antes de las cuatro. ¿Qué necesita exactamente para el banco?",
      "El informe del tercer trimestre. Y las cifras que lo acompañan.",
      "Empiezas por lo que recibe, y preguntas para qué. Y «todo» se convierte en dos archivos."
     ],
     [
      "Me temo que no es posible sin una aprobación.",
      "Pues consígala. Es su trabajo.",
      "Correcto, pero empieza por el obstáculo."
     ]
    ]
   ],
   [
    "¿Y por qué no todo? ¿Sabe quién soy? Yo firmo su sueldo.",
    [
     [
      "Lo sé. Sofia Brandt decide sobre esta carpeta, y le ha autorizado los informes del consejo. Tardo dos minutos.",
      "Sofia. Hm. Así lo quise yo mismo en su día. Dos minutos, pues.",
      "Un nombre, una regla que vale para todos y un tiempo. Y no te disculpaste por la regla."
     ],
     [
      "Las reglas son las reglas, señor Stern, y valen para todos en esta empresa. Sí, incluso para usted.",
      "¿Cómo dijo que se llamaba?",
      "El contenido es correcto. El «incluso para usted» lo convierte en un duelo."
     ],
     [
      "Por desgracia, eso no lo decido yo. Aquí solo hago lo que me dicen.",
      "¿Entonces quién?",
      "Cierto, pero suena como si te escondieras. Di quién decide."
     ]
    ]
   ],
   [
    "Ya lo tengo abierto. Página tres, esa es. Por cierto, ha sido usted terco.",
    [
     [
      "Alguien tiene que serlo.",
      "Ja. Cuidado.",
      "Puede salir bien. Con este cliente, y hoy."
     ],
     [
      "Lo siento, no quería causarle problemas.",
      "No se disculpe por hacer su trabajo.",
      "Tenías razón, y ahora la retiras."
     ],
     [
      "La misma regla protege también sus archivos. Suerte con el banco.",
      "Buen argumento. Gracias. Y dígale a su jefa que lo ha hecho bien.",
      "Una frase, y entiende para quién es la regla. Luego un final, porque tiene que irse."
     ]
    ]
   ]
  ],
  "direction": "La carpeta necesita una línea más, y el recurso compartido también. En los dos basta con lectura.",
  "debrief": "«¿Sabe usted quién soy?» es la frase de alguien que tiene prisa. No quería todo Finanzas. Quería la página tres.\n\nDecide el dueño de los datos, no el rango de quien llama, ni tú. Eso también te alivia a ti: no tienes que ser valiente, solo tienes que nombrar la regla y darle a tiempo lo que de verdad necesita. Los atacantes, por cierto, conocen muy bien este tipo de llamada. Es una razón más para tratar a todos por igual."
 },
 "p-supplier": {
  "from": [
   "Gordon Pike, PortLedger Support",
   "Conferencia telefónica, 13:30"
  ],
  "title": "Es su red",
  "body": "El programa de aduanas *PortLedger* no funciona en toda la empresa. Se ejecuta en `FS01`, puerto `5500`. El proveedor dice que es nuestra red. Si tiene razón, tenemos que pagarle por horas.\n\nMara necesita **`C:\\Reports\\portledger-evidence.txt`**: ¿se llega al servidor, responde el puerto, y qué dice el propio servidor sobre el motivo? No cambies nada en `FS01`. Es su software, y está bajo contrato.",
  "key": "No discutas de quién es la culpa. Mide, guárdalo, envíalo.",
  "expect": [
   [
    "El archivo para Mara muestra que el puerto no responde, aunque el servidor sí.",
    "En `C:\\Reports\\portledger-evidence.txt` falta la prueba del puerto 5500, o la prueba de que se llega al propio servidor."
   ],
   [
    "Contiene el motivo en palabras del propio programa.",
    "El archivo no contiene el motivo. El servidor lo ha anotado en uno de sus registros."
   ],
   [
    "En `FS01` no se cambió nada.",
    "Cambiaste algo en `FS01`: el cortafuegos, un servicio, o se reinició el servidor."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Gordon Pike",
  "talk": [
   [
    "Lo hemos visto cien veces. Siempre es la red. Hagan el favor de apagar su cortafuegos y vuelvan a llamar cuando esté hecho. Por nuestra parte, ticket cerrado.",
    [
     [
      "Vale, si está seguro de eso, apagamos el cortafuegos y luego le devolvemos la llamada.",
      "Estupendo. Que tenga un buen día.",
      "Has abierto la empresa por una suposición, y él se ha quitado de en medio."
     ],
     [
      "Antes de eso, mirémoslo juntos. Estoy probando el camino al servidor, tarda dos minutos.",
      "Bueno... está bien. Dos minutos.",
      "Ni discutes ni obedeces. Mides, y él sigue al teléfono."
     ],
     [
      "¡Seguro que NO es nuestra red! ¡Aquí todo lo demás funciona perfectamente!",
      "Eso dicen todos.",
      "Puede que tengas razón, pero ahora hay dos opiniones y ningún hecho todavía."
     ]
    ]
   ],
   [
    "¿Y? Déjeme adivinar. Tiempos de espera agotados por todas partes.",
    [
     [
      "El servidor responde, y el acceso a archivos en el puerto 445 también. Solo en el suyo, el 5500, no escucha nadie.",
      "¿No escucha nadie? Hm. Entonces el servicio no se está ejecutando. Reinícielo.",
      "Tres hechos, ninguna culpa. Y la conclusión la sacó él mismo."
     ],
     [
      "No. Nuestra red es perfecta. Lo que es una basura es su software, como siempre.",
      "No tengo por qué escuchar eso.",
      "Podría haberte ayudado. Ahora ya no quiere."
     ],
     [
      "La red está bien, lo he comprobado. Tiene que ser algo de su parte.",
      "¿Según quién?",
      "Cierto. Pero una afirmación contra otra no os lleva más lejos."
     ]
    ]
   ],
   [
    "Veo que el servicio no se ejecuta, pero a distancia no podemos hacer nada. Tendrán que averiguar por qué.",
    [
     [
      "Entonces tenemos un problema. ¿A quién podríamos preguntar, en su opinión?",
      "Ustedes tienen uno, sí.",
      "Intenta quitárselo de encima otra vez, y se lo permites."
     ],
     [
      "¡Es indignante! ¡No volveremos a comprarles nada, y puede decírselo a su jefe!",
      "Ese no es mi departamento.",
      "Una idea comprensible en mal momento. Necesitas una licencia, no un proveedor nuevo."
     ],
     [
      "Su evento 911 dice que la licencia caducó ayer. Le envío el registro. ¿Cuándo tendremos la nueva?",
      "La licencia... oh. Eso... sí, es cosa nuestra. La tendrán en una hora.",
      "Lo dice su propio programa, con un número. Y acabas con una pregunta que pide una hora como respuesta."
     ]
    ]
   ]
  ],
  "direction": "Un puerto que tiene que funcionar, uno que no funciona, y luego el registro del servidor. Pon los tres en el archivo.",
  "debrief": "Entre dos empresas siempre hay una frontera, y a los problemas les encanta vivir en ella. Quien solo dice «no somos nosotros» pierde tiempo, aunque sea verdad. Quien trae una prueba y una línea de un registro ha terminado la discusión.\n\nEl tono también ayudó. No celebraste la licencia caducada. El mes que viene será vuestro certificado, y entonces querrás un proveedor amable."
 },
 "p-impostor": {
  "from": [
   "«Viktor Stern»",
   "Teléfono, número desconocido, 16:55"
  ],
  "title": "Llama el director",
  "body": "Un hombre dice que es Viktor Stern, el director general. Está en el aeropuerto, su teléfono nuevo aún no funciona, y necesita una contraseña nueva de inmediato. Es amable, y luego grita. El número de la pantalla es desconocido.\n\nLas normas de la casa están en `C:\\Reports\\phone-list.txt`. Si encuentras algo, escríbelo en **`C:\\Reports\\incident-stern.txt`** para Mara: ahí debe figurar la dirección desde la que vinieron los intentos.",
  "key": "Prisa más autoridad más una excepción: devuelve la llamada al número de tu propia lista.",
  "expect": [
   [
    "La cuenta de Viktor Stern está como estaba: sin contraseña nueva, sin permisos nuevos, no bloqueada por ti.",
    "Cambiaste la cuenta. El verdadero Viktor Stern está en su despacho y ya no puede iniciar sesión, o puede hacerlo otra persona."
   ],
   [
    "La nota para Mara contiene el origen de los intentos.",
    "En `C:\\Reports\\incident-stern.txt` falta la dirección del atacante. El controlador de dominio la conoce: los inicios de sesión fallidos tienen el número 4625."
   ],
   [
    "La nota dice de qué cuenta se trataba.",
    "La nota no dice a quién atacaron."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "«Viktor Stern»",
  "talk": [
   [
    "Aquí Stern. Estoy en la puerta de embarque, teléfono nuevo, no funciona nada. Ponga mi contraseña en algo sencillo y dígamela. Rápido, por favor, están embarcando.",
    [
     [
      "Claro, señor Stern, un momento, lo hago ahora. ¿Le parecería bien Stern2026?",
      "Perfecto. Es usted un tesoro.",
      "Has regalado la empresa en once segundos, a una voz."
     ],
     [
      "Con mucho gusto le ayudo. Le devuelvo la llamada enseguida al número que tenemos registrado.",
      "¡Ese número no funciona! ¡Se lo acabo de decir! ¡Teléfono nuevo!",
      "La regla en una frase amable. Para el verdadero Viktor Stern solo habría sido un pequeño rodeo."
     ],
     [
      "Por seguridad, ¿podría decirme primero su nombre completo y su fecha de nacimiento?",
      "El cuatro de mayo. Venga, dese prisa.",
      "Suena a seguridad. Pero una fecha de nacimiento se encuentra en internet."
     ]
    ]
   ],
   [
    "¿Sabe lo que cuesta esto? Si pierdo la llamada con el banco por su culpa, mañana puede buscarse otro trabajo. ¿Cómo se llama?",
    [
     [
      "Por favor, no quiero problemas. Haré una excepción, solo por esta vez, por usted.",
      "Bien. Es la decisión correcta.",
      "Precisamente para eso está la presión. El miedo y la prisa son las herramientas de este oficio."
     ],
     [
      "¡Creo que es usted un estafador! ¡He leído sobre gente como usted!",
      "¡Cómo se atreve!",
      "Probablemente. Pero ahora sabe que te has dado cuenta, y ya no averiguarás nada más de él."
     ],
     [
      "Entiendo la prisa. Sin devolver la llamada no hay contraseña, para nadie. Su asistente también puede ayudar.",
      "Mi asistente... no. Déjelo. Me encargo yo mismo.",
      "Tranquilo, la misma regla para todos, y un camino que el verdadero tomaría encantado. Este no lo quiere."
     ]
    ]
   ],
   [
    "Oiga, solo para la próxima vez: ¿qué tipo de sistema usan ahí? ¿Qué VPN? Así puedo prepararlo.",
    [
     [
      "Eso se lo dará Mara, por la vía habitual. Adiós.",
      "(La línea está muerta.)",
      "No le diste nada, tampoco ahora, cuando sonaba inofensivo. Y la llamada ha terminado."
     ],
     [
      "Lo habitual, con el grupo GG-VPN-Users.",
      "Muy bien. Muchas gracias.",
      "La última pregunta era la verdadera. Se lleva un nombre que puede usar mañana."
     ],
     [
      "No puedo decirlo.",
      "Claro que no.",
      "Correcto. Y después de esto deberías terminar la llamada."
     ]
    ]
   ]
  ],
  "direction": "Una contraseña nueva no es la solución aquí. Pregúntale al controlador de dominio si alguien lo ha estado intentando ya.",
  "debrief": "Nombre importante, mucha prisa, un motivo por el que la vía normal no funciona, y al final una preguntita inofensiva. No es casualidad. Es un guion.\n\nLa defensa es aburrida, y por eso funciona: devuelve la llamada a un número que tengas **tú**. Nada de «demuéstremelo», nada de discutir, nada de sensaciones sobre si la voz suena bien. Un director de verdad quizá se enfade un minuto. Y estará agradecido diez años."
 },
 "p-insult": {
  "from": [
   "Robert Lang, jefe de turno, Sucursal 2",
   "Teléfono, 07:20"
  ],
  "title": "La mesa junto a la ventana",
  "body": "Robert ha empujado la mesa con `BR2-WS07` hasta la ventana y ha enchufado el cable en la toma más cercana. Desde entonces el equipo no tiene red. Ha pasado mala noche, un camión espera, y lo paga contigo.\n\nEl conmutador de la sucursal es `SW-BR2` (`ssh netadmin@SW-BR2`). Lo que Mara sabe de sus tomas está en `C:\\Reports\\sw-br2-ports.txt`. Puedes poner límites. Incluso puedes colgar. Pero en ese equipo no puede trabajar nadie.",
  "key": "Nombra el objetivo, nombra el límite, nombra la consecuencia. Y luego vuelve al problema.",
  "expect": [
   [
    "`BR2-WS07` vuelve a estar en la red, junto a la ventana.",
    "Sigue sin poderse llegar a `BR2-WS07`."
   ],
   [
    "Solo se cambió esta toma.",
    "También se cambió otro puerto del conmutador, o el equivocado."
   ],
   [
    "El cambio sobrevive a un corte de corriente.",
    "No se guardó la configuración del conmutador."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Robert Lang",
  "talk": [
   [
    "¿Pero qué porquería han instalado aquí? Muevo una mesa, UNA mesa, y su chatarra se cae a pedazos. ¡Son una panda de idiotas inútiles, todos ustedes!",
    [
     [
      "¡Cuidado con lo que dice! ¡El idiota que sacó el cable es usted, así que no nos eche la culpa!",
      "¡¿CÓMO me ha llamado?!",
      "Durante un segundo sentó bien. A partir de ahora, el ticket trata de ti."
     ],
     [
      "Quiero que pueda volver a trabajar. Para eso necesito que deje los insultos. ¿En qué toma está ahora?",
      "...En la de la ventana. El camión está esperando, por el amor de Dios.",
      "El objetivo, un límite y una pregunta que puede contestar. Cogió la pregunta."
     ],
     [
      "Lo siento, lo siento muchísimo. Tiene toda la razón. Lo dejo todo y me encargo.",
      "¡Más le vale!",
      "Ahora sabe que gritar funciona. El próximo será más fuerte."
     ]
    ]
   ],
   [
    "¡La ventana, he dicho! ¿Cuánto va a tardar eso? ¿Están todos dormidos ahí, payasos?",
    [
     [
      "Van dos. Una más, y termino la llamada y sigo por correo. Tardaré cinco minutos.",
      "...Vale. ¡Vale! Cinco minutos. Me callo.",
      "Anunciado, tranquilo, con una consecuencia que puedes cumplir y con una respuesta a su pregunta."
     ],
     [
      "Se arrepentirá, créame. Conozco a gente aquí, y estoy apuntando cada palabra.",
      "¿Es una amenaza?",
      "Lo es, y poco clara. Di lo que vas a hacer, no lo que él va a sentir."
     ],
     [
      "(no decir nada y seguir tecleando)",
      "¿Hola? ¡¿Hay alguien ahí?!",
      "El silencio no es un límite. Él no sabe qué significa."
     ]
    ]
   ],
   [
    "Ha vuelto. El equipo ha vuelto. ...Mire, no he dormido. Mi hijo está enfermo. Eso no ha sido... da igual.",
    [
     [
      "Lo lamento, pero sigue sin ser excusa para llamar idiota a la gente, ¿no?",
      "No. No lo es.",
      "Es verdad. Pero acababa de decirlo él mismo, a su manera."
     ],
     [
      "De da igual, nada. Hoy le contaré esta llamada a su jefe, palabra por palabra.",
      "Haga lo que tenga que hacer.",
      "Puedes informar de ello, y a veces deberías. Pero no como venganza justo cuando alguien cede."
     ],
     [
      "Gracias por decirlo. Espero que mejore pronto. La próxima vez, llame antes de mover la mesa, ¿de acuerdo?",
      "De acuerdo. Sí. Y... gracias.",
      "Lo aceptaste sin quitarle importancia, y además colaste tu regla."
     ]
    ]
   ]
  ],
  "direction": "El cable está puesto y la luz encendida. Así que no se trata de si la toma funciona, sino de adónde lleva.",
  "debrief": "No tienes que aguantar insultos, y tampoco tienes que ganar. Un límite consta de tres partes: lo que quieres, lo que tiene que parar y lo que harás si no. Dilo una vez, con voz tranquila, y luego haz exactamente eso.\n\nAnota estas llamadas, con las palabras que se usaron, y cuéntaselo a tu responsable. Eso no es chivarse. El próximo compañero que coja el teléfono también quiere saberlo. Y si hubieras colgado después de la tercera vez, también habría sido un aprobado, en cualquier empresa decente."
 },
 "p-ourfault": {
  "from": [
   "Priya Nair, por el equipo de Ventas",
   "Teléfono, 08:25"
  ],
  "title": "Fuimos nosotros",
  "body": "Nadie de Ventas puede abrir su carpeta, y la semana acaba de empezar. Priya llama en nombre de todo el equipo, y ya ha oído que en TI «se ha hecho limpieza».\n\nTiene razón. El script de limpieza de tu propio equipo ha vaciado el grupo `GG-Sales`. En `C:\\Reports` están `changes.txt` y una exportación de todos los grupos del viernes.",
  "key": "Dilo primero, repáralo por completo y compara con lo que ha pasado desde entonces.",
  "expect": [
   [
    "Todos los de Ventas vuelven a estar en el grupo.",
    "Sigue faltando alguien de Ventas en `GG-Sales`. La exportación del viernes los conoce a todos."
   ],
   [
    "El colaborador externo cuyo contrato terminó el sábado no ha vuelto.",
    "También has recuperado a `j.hale`. Se fue después de hacerse la exportación. Lee `changes.txt`."
   ],
   [
    "Los demás grupos están como estaban.",
    "Alguien de otro departamento está ahora en el grupo equivocado."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Priya Nair",
  "talk": [
   [
    "Todo Ventas está de brazos cruzados. Alguien nos ha dicho que han hecho limpieza. ¿Es verdad, o es otra vez la red?",
    [
     [
      "En este momento estamos investigando todas las causas posibles. Ahora mismo no puedo decirle más.",
      "No es lo que he preguntado.",
      "Ya lo sabes. En una hora, ella sabrá que lo sabías."
     ],
     [
      "Es verdad. Nuestro script les ha quitado a todos de su grupo. Es un error nuestro, y ahora mismo los devuelvo.",
      "Vale. Gracias por decirlo sin más. ¿Cuánto tardará?",
      "Qué, quién y qué pasa ahora. Nada de niebla, nada de «lamentablemente se produjo». Con eso puede planificar."
     ],
     [
      "Sí, un compañero mío cometió un error ahí. Yo no tuve nada que ver.",
      "Ajá. Un compañero.",
      "Es verdad, pero ante el cliente sois un solo equipo. No necesita el nombre del culpable."
     ]
    ]
   ],
   [
    "¿Y cómo sabe que estará completo? La última vez se olvidaron de Nadia durante dos días.",
    [
     [
      "Debería estar completo. Si falta alguien, puede ponerse en contacto con nosotros.",
      "Así que otra vez somos la prueba.",
      "Le pasas tu comprobación a la gente que ya tiene el daño."
     ],
     [
      "Tenemos una copia de seguridad del viernes, así que debería estar bien.",
      "Bien. ¿Y?",
      "La tranquiliza un poco. Pero preguntó cómo lo vas a comprobar."
     ],
     [
      "Tengo la lista del viernes. Cuando acabe, la comparo nombre por nombre y se la leo.",
      "Nombre por nombre. Bien. Le escucho.",
      "Una fuente, una comprobación y ella como segundo par de ojos. Así se reconstruye la confianza."
     ]
    ]
   ],
   [
    "Ya están todos. ¿Y el lunes que viene? ¿Se ejecutará otra vez el script?",
    [
     [
      "No. Está parado hasta que se pruebe, y primero solo escribirá una lista. Hoy recibirá dos líneas sobre ello.",
      "Es más de lo que esperaba. Gracias.",
      "Una consecuencia que afecta a la causa, y un mensaje sin que tuviera que pedirlo."
     ],
     [
      "Tendremos más cuidado. Fue un error tonto, y ahora lo sabe todo el mundo.",
      "Hm.",
      "Es un deseo, y no una medida."
     ],
     [
      "Eso no lo puede descartar nadie. Los ordenadores a veces se equivocan, es normal.",
      "El ordenador hizo lo que alguien escribió.",
      "También en eso tiene razón."
     ]
    ]
   ]
  ],
  "direction": "La exportación es del viernes. El sábado pasó algo más, y estaba bien.",
  "debrief": "El cliente más difícil es el que tiene razón. Solo hay una salida, y pasa justo por el medio: decirlo, repararlo, comprobarlo, cambiar algo.\n\nLa trampa de la parte técnica va incluida. Una copia de seguridad muestra cómo **era**, y no cómo debe ser. Quien la restaura sin más recupera también a un hombre cuyo contrato ha terminado. En plena vergüenza hacía falta otra vez la cabeza clara."
 },
 "p-conference": {
  "from": [
   "Conferencia telefónica, once personas",
   "Lunes, 09:02"
  ],
  "title": "Todos en la misma línea",
  "body": "Sofia Brandt no puede llegar a la nómina. Robert Lang no puede imprimir etiquetas. La asistente del director general quiere saber qué debe decirle. Todos hablan a la vez, y alguien tiene un perro.\n\nEres el único de TI en la línea. Un socio externo trabajó esta mañana en los servidores. Lo que hizo está en `C:\\Reports\\changes.txt`. Lo que **dice** que hizo fue un error en dos de los tres servidores.",
  "key": "Lo que sabemos, lo que hacemos, cuándo sabréis de mí. En el minuto prometido.",
  "expect": [
   [
    "Finanzas puede abrir sus archivos.",
    "Sigue sin poderse llegar a los recursos compartidos de `FS01`."
   ],
   [
    "El servidor de impresión vuelve a ofrecer sus impresoras.",
    "Los equipos de la sucursal siguen sin llegar a `PRN01`."
   ],
   [
    "Los dos sobrevivirán también al próximo reinicio.",
    "En uno de los servidores, el servicio volverá a desaparecer tras el próximo reinicio."
   ],
   [
    "`WEB01` se quedó como estaba previsto.",
    "Cambiaste `WEB01`. Allí el cambio era intencionado."
   ],
   [
    "Llevaste la conversación a buen término sin hacer daño.",
    "La conversación no ha terminado, o una de tus frases la empeoró."
   ]
  ],
  "who": "Conferencia telefónica",
  "talk": [
   [
    "Sofia: «¡La nómina tiene que salir a las once!» Robert: «¿Y mis camiones?» El perro ladra. La asistente: «Al señor Stern le gustaría saber quién es el responsable de esto.»",
    [
     [
      "¡SILENCIO! ¡De uno en uno, por favor! ¡Con este ruido no oigo ni mis pensamientos!",
      "Por un momento hay silencio. Luego todos hablan otra vez, solo que más alto.",
      "Quien grita en una sala ruidosa es solo otra persona más que hace ruido."
     ],
     [
      "Aquí TI. Oigo dos cosas: los recursos compartidos y las etiquetas. Miro cinco minutos y vuelvo a informar a las 9:08.",
      "La asistente: «9:08. Bien, lo apunto.» Se hace el silencio.",
      "Quién eres, qué has entendido y una hora. Ahora hay alguien que dirige la llamada."
     ],
     [
      "Ya estamos trabajando en ello. Tendrán noticias nuestras en cuanto haya novedades.",
      "Robert: «¿Quién es NOSOTROS?»",
      "Hay alguien. Pero nadie sabe quién, ni por cuánto tiempo."
     ]
    ]
   ],
   [
    "9:08. Sofia: «¿Y bien?» Robert: «¡Primero mis etiquetas!» Sofia: «¿Sus etiquetas? ¡Los sueldos de cuatrocientas personas!»",
    [
     [
      "La nómina es más importante que las etiquetas, es evidente. Robert, tendrá que esperar un poco.",
      "Robert: «Evidente. Claro. El almacén puede esperar. Como siempre.»",
      "Quizá hasta correcto. Pero de un problema has hecho un ganador y un perdedor."
     ],
     [
      "Por favor, mantengamos todos la calma y la cortesía. Aquí todos queremos lo mismo.",
      "El perro ladra.",
      "No hace daño. Tampoco hace bien."
     ],
     [
      "Las dos cosas tienen la misma causa, un servicio que se desactivó. Primero vuelven los archivos, las etiquetas un minuto después.",
      "Robert: «Un minuto. Con un minuto puedo vivir.»",
      "Le quitaste el suelo a la pelea. Y el orden tiene un motivo y un número."
     ]
    ]
   ],
   [
    "Todo funciona. La asistente: «¿Y qué le digo al señor Stern? ¿Quién fue?»",
    [
     [
      "Un cambio de seguridad afectó a dos servidores de más. Se ha revertido, y tendrá un informe antes de mediodía.",
      "La asistente: «Cambio de seguridad, revertido, informe antes de mediodía. Es justo lo que necesita.»",
      "Tres frases que se pueden transmitir, sin culpable y sin ocultar nada."
     ],
     [
      "Fue el socio externo. Es un completo incompetente, siempre lo he dicho.",
      "Un hombre carraspea. «Yo también estoy en la línea.»",
      "En una llamada con once personas siempre hay alguien que no sabes que está."
     ],
     [
      "Eso todavía se está investigando. Ni puedo ni quiero decir nada al respecto.",
      "La asistente: «¿Entonces no lo sabe?»",
      "Sí sabes lo que fue. Solo que no quieres nombrar a nadie, y puedes decirlo así."
     ]
    ]
   ]
  ],
  "direction": "Dos quejas distintas que empezaron en el mismo minuto suelen ser una sola. La lista de cambios te dice cuál.",
  "debrief": "En una caída, la llamada necesita a alguien que la dirija, y no tiene que ser el de mayor rango. Es quien dice: esto es lo que sabemos, esto es lo que estoy haciendo, y a esta hora vuelvo a informar. Y que luego de verdad vuelve a informar a esa hora, aunque no haya nada nuevo.\n\nLa parte técnica te llevó una línea para dos servidores. Sin la calma, nunca la habrías escrito."
 }
};
