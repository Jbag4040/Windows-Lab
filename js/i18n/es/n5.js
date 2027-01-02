/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n5, es. The fields are explained at fill() in js/i18n.js.
export default {
 "n-paper": {
  "title": "El mapa que salva la noche",
  "body": "A las tres de la madrugada, una red existe dos veces: una en el armario, y otra en papel. Si las dos coinciden, a las cuatro estás durmiendo otra vez. Aquí está el papel que te van a pedir el examen, y la noche.\n\n- **Diagrama físico**: dónde están las cosas, y qué cable va adónde. La vista de la persona con la escalera.\n- **Diagrama lógico**: redes, VLAN, direcciones, caminos. La vista del paquete.\n- Por capas: la **capa 1** muestra cables, la **capa 2** switches y VLAN, la **capa 3** redes y routers.\n- **Diagrama de rack**: qué hay en qué unidad de qué rack.\n- **Mapa de cables**: el puerto 14 de la sala 212 termina en el panel B, posición 37.\n- **Inventario de activos**: cada aparato, cada programa, cada **licencia**, y hasta cuándo dura la **garantía**.\n- **IPAM**, administración de direcciones IP: quién tiene qué dirección. El peor IPAM es una hoja de cálculo con dos versiones.\n- **SLA**: qué se prometió, y qué pasa si se rompe la promesa.\n- **Estudio inalámbrico** con un **mapa de calor**: un plano de la planta en colores, que enseña adónde llega el wifi y adónde no. Se hace antes de atornillar los puntos de acceso, y otra vez después.\n\n## La vida de un aparato\n\nUn aparato nace, envejece, y tiene dos fechas en la lápida. **Fin de vida** (EOL): ya no se vende. **Fin de soporte** (EOS): no hay más parches, ni ayuda. Entre las dos tienes tiempo de planear. Después de la segunda, cada agujero nuevo se queda abierto. Hasta entonces necesita cuidados: **parches** para el sistema operativo, y **firmware** nuevo para el aparato mismo. Y al final llega la **retirada del servicio**: quítalo de la supervisión, del DNS y de la lista de direcciones, borra su configuración con todas las contraseñas que lleva, y solo entonces véndelo.\n\n## Nada cambia sin dejar rastro\n\nLa **gestión de cambios** empieza por una **solicitud de servicio** que alguien escribe, que otra persona aprueba, y que se puede encontrar después. La conoces del curso sobre práctica profesional.\n\nLa **gestión de la configuración** mantiene separadas tres versiones. La **configuración de producción** es lo que funciona ahora. La **configuración de respaldo** es lo que vuelves a poner cuando muere el aparato. La **línea base** o **configuración dorada** es cómo *debería* estar. Si la primera y la tercera son distintas, tienes una pregunta que hacer."
 },
 "n-map": {
  "title": "Pregunta a los aparatos quién tienen al lado",
  "body": "No hay ningún diagrama de la parte nueva de la red. Pero los aparatos saben quién está al otro extremo de sus cables. Se lo dicen cada minuto, con **LLDP**, el estándar abierto, o con **CDP**, el de Cisco.\n\n`show cdp neighbors` (o `show lldp neighbors`) enumera para cada vecino: su nombre, **mi** puerto, y **su** puerto. Con eso puedes dibujar el mapa sin abrir un armario. Ve al primer aparato, pregunta, ve al siguiente, pregunta otra vez.\n\nUn atacante también puede leer esto. Así que apágalo en los puertos que llevan a personas, y déjalo encendido entre tus propios aparatos.",
  "task": "Pregunta a `SW-CORE` y a `RTR-HQ` por sus vecinos. Escribe dos líneas en `C:\\Reports\\map.txt`, cada una con la forma `DEVICE PORT - DEVICE PORT`: la línea entre `SW-CORE` y `RTR-HQ`, y la línea entre `RTR-HQ` y `RTR-BR2`.",
  "key": "El cable tiene dos extremos, y los dos se conocen.",
  "linux": "`lldpcli show neighbors`",
  "anatomy": [
   "el nombre del vecino",
   "mi puerto",
   "su puerto"
  ]
 },
 "n-save": {
  "title": "El aparato muere un domingo",
  "body": "Un switch es un trozo de metal que puedes volver a comprar. Su configuración son tres años de decisiones, y eso no lo puedes comprar. Así que tiene que existir también en otro sitio.\n\nPara empezar no necesitas un programa caro. `ssh netadmin@SW-CORE \"show running-config\"` ejecuta un comando y vuelve, y su salida es texto. Y lo que PowerShell hace con el texto, ya lo sabes.\n\nCon una lista de nombres y un bucle, dos aparatos son el mismo trabajo que doscientos. Mételo en una tarea programada, guarda los últimos treinta archivos, y tienes algo que muchas empresas no tienen. Una cosa a tener en cuenta: el archivo contiene secretos. Guárdalo donde solo pueda leer el equipo de redes.",
  "task": "Guarda la configuración en ejecución de `SW-CORE`, `RTR-HQ` y `SW-BR2` en `C:\\Reports`, como `SW-CORE.cfg`, `RTR-HQ.cfg` y `SW-BR2.cfg`.",
  "key": "El switch lo puedes volver a comprar. Su memoria, no.",
  "linux": "Lo mismo con un bucle `for`. RANCID y Oxidized son las herramientas para más.",
  "anatomy": [
   "para cada aparato",
   "trae su configuración",
   "y guárdala"
  ]
 },
 "n-watch": {
  "title": "Antes de que suene el teléfono",
  "body": "Hay dos maneras de enterarse de un fallo. Suena el teléfono, o ya lo sabes. La supervisión es la diferencia, y en el segundo curso construiste una pequeña. Aquí están sus herramientas para la red.\n\n## SNMP, el cuestionario\n\nCasi todos los aparatos contestan preguntas **SNMP**: ¿cuántos errores en el puerto 7, a qué temperatura está? La lista de todas las preguntas posibles es la **MIB**. El gestor pregunta cada pocos minutos. Y para las cosas urgentes, el aparato grita por su cuenta: eso es una **trap**.\n\nLa versión **v2c** protege esto con una **cadena de comunidad** (community string), que es una contraseña que viaja sin cifrar, y en demasiados aparatos sigue siendo `public`. **v3** tiene usuarios de verdad, **autenticación** y cifrado. La respuesta en el examen, y en la empresa, es v3.\n\n## Syslog, el diario\n\nCada aparato escribe mensajes, y un **recopilador de syslog** los reúne todos. Cada uno tiene una gravedad de 0 a 7, y **un número pequeño es malo**: 0 es una emergencia, 7 es la cháchara de los programadores. Un **SIEM** va más allá: pone los diarios de todos los aparatos uno al lado del otro, y se da cuenta de que los inicios de sesión fallidos en el firewall y la noche rara en el servidor van juntos.\n\n## Datos de flujo, la factura del teléfono\n\nQuién habló con quién, cuánto tiempo, cuánto. No lo que dijeron. Ideal para la pregunta «¿quién está llenando nuestra línea?»\n\n## Captura de paquetes, la grabadora\n\nCada palabra. La necesitas pocas veces, y entonces no ayuda nada más. Para oír el tráfico de otros en un switch necesitas **duplicación de puertos** (port mirroring): el switch copia todo de un puerto a otro, donde escucha tu ordenador. Es la herramienta más afilada, y toca cosas privadas, así que pregunta antes.\n\n## ¿Y qué hacemos con ello?\n\n- **Métricas de línea base**: ¿qué es normal un martes? Sin esto, ningún número significa nada.\n- **Alertas de anomalías**: avísame cuando se aparte de lo normal.\n- **Descubrimiento de red**: ¿quién hay, en realidad? **Programado** cada noche, o **ad hoc** cuando buscas algo.\n- **Análisis de tráfico**: ¿qué llena la línea?\n- **Supervisión del rendimiento**: ¿cómo de rápido? **Supervisión de la disponibilidad**: ¿está vivo? **Supervisión de la configuración**: ¿ha cambiado alguien algo?\n- Una **API** conecta todo esto con tu sistema de tickets, para que una alarma se convierta en ticket, y nadie tenga que copiarla.\n\nUna alarma que llega cien veces al día no es una alarma. Es papel pintado. Bórrala, o repara su causa."
 },
 "n-syslog-order": {
  "title": "¿Cómo de grave es?",
  "body": "Syslog tiene ocho niveles, y el número más pequeño es el peor. El número 1 de esta lista es el peor, el último es el más inofensivo.",
  "key": "Every Awesome Cisco Engineer Will Need Ice cream Daily.",
  "ask": "Nivel",
  "rows": [
   "Emergency (emergencia) | 1",
   "Alert (alerta) | 2",
   "Critical (crítico) | 3",
   "Error (error) | 4",
   "Warning (advertencia) | 5",
   "Notice (aviso) | 6",
   "Informational (informativo) | 7",
   "Debug (depuración) | 8"
  ],
  "after": "En el propio syslog la cuenta empieza en 0, así que una emergencia es 0 y debug es 7. Si pones un aparato en el nivel 4, envía los niveles 0 a 4, y se guarda el resto."
 },
 "n-watch-match": {
  "title": "¿Qué herramienta da la respuesta?",
  "body": "Cada una de estas preguntas tiene una herramienta que encaja mejor.",
  "key": "El flujo es la factura, la captura es la cinta.",
  "ask": "Herramienta",
  "rows": [
   [
    "«¿Quién llenó anoche nuestra línea de internet?»",
    "Datos de flujo"
   ],
   [
    "«¿Qué se dijeron exactamente los dos programas?»",
    "Captura de paquetes"
   ],
   [
    "«¿Cuántos errores tiene el puerto 7, cada cinco minutos?»",
    "Consulta SNMP"
   ],
   [
    "«¡El ventilador ha muerto!» El aparato avisa por su cuenta.",
    "Trap SNMP"
   ],
   [
    "«Enséñame los mensajes de todos los aparatos en un solo sitio.»",
    "Recopilador de syslog"
   ],
   [
    "«¿Estas cinco cosas raras son de un mismo ataque?»",
    "SIEM"
   ],
   [
    "«¿Es normal tanto tráfico para un lunes?»",
    "Línea base"
   ],
   [
    "«Copia todo lo del puerto 3 a mi ordenador.»",
    "Duplicación de puertos"
   ]
  ]
 },
 "n-drift": {
  "title": "Alguien ha estado aquí",
  "body": "Tu compañera ha guardado cómo **debería** estar `SW-CORE`: la configuración dorada, en `C:\\Reports\\SW-CORE-golden.cfg`. ¿Sigue así el aparato? Esta pregunta tiene un nombre, supervisión de la configuración, y su respuesta es una línea de PowerShell.\n\n`Compare-Object` pone dos listas una al lado de la otra y enseña solo las diferencias. `=>` significa: solo en la segunda lista, así que alguien lo **añadió**. `<=` significa: solo en la primera, así que ahora **falta**.\n\nCuando encuentres algo, no te enfades. Alguien tenía un motivo, normalmente a mala hora. Pero un servidor web en un switch y un puerto desconocido en la red de servidores no son cosas que se queden porque nadie preguntó.",
  "task": "Compara la configuración dorada con la que está en ejecución. Hay dos cambios: un servicio de más, y un puerto que no pertenece a la VLAN 20. Deshaz los dos en `SW-CORE`: quita el servicio, quítale la descripción al puerto, y devuélvelo a la VLAN 10. Guarda. Al final, la comparación tiene que estar vacía.",
  "key": "La flecha señala el lado que lo tiene.",
  "linux": "`diff golden.cfg <(ssh ...)`",
  "anatomy": [
   "¿qué es distinto?",
   "cómo debería estar",
   "cómo está"
  ]
 },
 "n-disaster": {
  "title": "Cuando el edificio ya no está",
  "body": "En algún lugar, ahora mismo, hay una sala de servidores bajo el agua. La gente que lo había planeado está teniendo un mal día. Los demás están teniendo un mal año. Planear empieza por dos preguntas, y tienes que hacerlas **antes**.\n\n- **RPO**, objetivo de *punto* de recuperación: ¿cuánto trabajo podemos perder? Si la respuesta es una hora, una copia cada noche no basta.\n- **RTO**, objetivo de *tiempo* de recuperación: ¿cuánto podemos estar parados?\n- **MTTR**, tiempo medio de reparación: ¿cuánto tarda una reparación de media?\n- **MTBF**, tiempo medio entre fallos: ¿cuánto funciona un aparato de media antes de fallar?\n\nLos dos primeros son deseos de la empresa. Los otros dos se miden. Si la reparación tarda más de lo que la empresa puede estar parada, alguien tiene que gastar dinero. Tu trabajo es decirlo, con estas cuatro palabras, antes de la inundación.\n\n## El segundo sitio\n\n- **Sitio frío** (cold site): un cuarto con luz y aire. Todo lo demás lo traes tú. Barato, y tarda días o semanas.\n- **Sitio templado** (warm site): los aparatos están, los datos más nuevos no. De horas a unos pocos días.\n- **Sitio caliente** (hot site): todo funciona, con datos actuales. Minutos. Cuesta casi tanto como el primer sitio.\n\n## Dos en vez de uno\n\n**Activo-activo**: los dos trabajan todo el tiempo y comparten la carga. Si muere uno, el otro lo lleva todo, así que ninguno puede estar a más de la mitad. **Activo-pasivo**: uno trabaja, el otro espera. Más sencillo, y pagas a alguien que está ahí sentado.\n\n## Practica, o no cuenta\n\nEn un **ejercicio de mesa** (tabletop exercise), todos se sientan alrededor de una mesa con café. Alguien dice: «Es lunes, las 8 de la mañana, y el centro de datos está ardiendo. ¿Qué hacéis?» A los diez minutos descubrís que la lista de teléfonos está en el servidor que arde. Es el mejor resultado que se puede conseguir por el precio de un café. Una **prueba de validación** va más allá: cambiáis de verdad al otro sitio, y veis si funciona."
 },
 "n-disaster-match": {
  "title": "Cuatro letras que deciden",
  "body": "La gente lo dice con palabras normales. Tú lo escribes en el plan.",
  "key": "Punto son los datos, tiempo es el reloj.",
  "ask": "Término",
  "rows": [
   [
    "«Podemos permitirnos perder una hora de pedidos, no más»",
    "RPO"
   ],
   [
    "«A las cuatro horas tenemos que poder vender otra vez»",
    "RTO"
   ],
   [
    "«De media, una reparación así nos lleva 90 minutos»",
    "MTTR"
   ],
   [
    "«Este modelo funciona once años de media»",
    "MTBF"
   ],
   [
    "«Un cuarto vacío con electricidad»",
    "Sitio frío"
   ],
   [
    "«Los aparatos están, solo tenemos que traer los datos»",
    "Sitio templado"
   ],
   [
    "«Los dos trabajan, y cada uno podría llevarlo todo»",
    "Activo-activo"
   ],
   [
    "«Nos sentamos a una mesa y lo ensayamos»",
    "Ejercicio de mesa"
   ]
  ]
 },
 "n-table": {
  "title": "El precio de una hora",
  "body": "Sofia Brandt, la jefa de finanzas, tiene diez minutos. Quieres saber de ella con cuánto tiempo de parada y con cuántos datos perdidos puede vivir la empresa. Ella quiere irse a comer.",
  "key": "Pregunta por horas y camiones, no por siglas.",
  "who": "Sofia Brandt",
  "talk": [
   [
    "He leído su correo. Por supuesto, no se puede perder nunca nada, y nunca se puede parar nada. ¿Es todo?",
    [
     [
      "Es posible, y tiene un precio. ¿Podemos mirar lo que le cuesta una hora de parada, y decidir después?",
      "Hum. ¿En el almacén? Cuarenta camiones al día. Una hora duele, medio día es un desastre.",
      "Conviertes un deseo en un número, sin decir que no."
     ],
     [
      "El cero no existe en la técnica. Todo sistema falla en algún momento, y tendrá que aceptarlo.",
      "No me gusta oír eso, pero siga.",
      "Cierto, pero ahora se defiende en vez de pensar."
     ],
     [
      "De acuerdo, apunto cero horas y cero datos, y pido lo que haga falta para eso.",
      "Bien. Espere, ¿cuánto cuesta eso? ¿Cuántos ceros tiene ese número?",
      "Has planeado la solución más cara que hay, sin preguntar."
     ]
    ]
   ],
   [
    "Digamos que el sistema está caído. ¿Qué necesita saber de mí?",
    [
     [
      "Dos cosas: ¿a las cuántas horas se pone realmente feo, y cuántas horas de pedidos se podrían volver a teclear a mano?",
      "Cuatro horas como mucho. Y una hora de pedidos, eso lo sacamos con las hojas de papel.",
      "RTO y RPO, y ella no ha oído ni una sola sigla."
     ],
     [
      "Necesito su RTO y su RPO, y así puedo compararlos con nuestro MTTR y el MTBF de los aparatos.",
      "Yo necesito un intérprete. ¿Puede decirlo en español?",
      "Las preguntas correctas, en un idioma que solo hablas tú."
     ],
     [
      "En realidad, nada. Tenemos una copia cada noche, así que en el peor caso solo se pierde un día de pedidos.",
      "¿Un DÍA? ¡Son seiscientos pedidos!",
      "Ahora sabe que has decidido algo que le tocaba decidir a ella."
     ]
    ]
   ],
   [
    "Cuatro horas, y una hora de datos. ¿Podemos hacerlo hoy?",
    [
     [
      "Hoy no. La copia se hace una vez por noche, y nunca lo hemos practicado. El viernes le traigo dos soluciones con precios.",
      "Eso es sincero. Viernes, a las diez. Y organice ese ejercicio, yo también quiero estar.",
      "Un no sincero, una fecha, y ella se vuelve una aliada."
     ],
     [
      "Probablemente sí. Los aparatos son bastante nuevos, y mi compañero conoce el sistema muy bien, así que no me preocuparía.",
      "Probablemente. Entonces a los clientes les diré probablemente.",
      "La esperanza no es un plan, y ella se acordará de esa palabra."
     ],
     [
      "No. Llevo dos años diciendo que necesitamos más dinero, y nadie me ha hecho caso.",
      "Entonces ya va siendo hora. Escríbamelo, sin la última mitad de la frase.",
      "Tienes razón, y tener razón aquí no ayuda."
     ]
    ]
   ]
  ],
  "after": "Los dos números son de la empresa, no tuyos. Tú traes el precio de cada respuesta, y la empresa elige."
 },
 "n5-check": {
  "title": "Prueba de conocimientos: que siga funcionando",
  "q": [
   [
    "Alguien necesita saber qué redes y routers existen, no dónde están los cables. ¿Qué diagrama?",
    [
     "El lógico",
     "El físico",
     "El diagrama de rack",
     "El mapa de cables"
    ],
    "Lógico es la vista del paquete."
   ],
   [
    "¿Qué significa fin de soporte para un switch?",
    [
     "No más parches, ni para agujeros graves",
     "No más ventas, pero siguen saliendo parches",
     "El aparato se apaga solo ese día",
     "La garantía se alarga un año"
    ],
    "El fin de vida llega antes: ya no se vende."
   ],
   [
    "¿Qué muestra un mapa de calor inalámbrico?",
    [
     "Lo bien que cubre la planta la señal",
     "Lo que se calientan los puntos de acceso",
     "Cuánta gente hay sentada en cada sala",
     "Lo viejos que son los puntos de acceso"
    ],
    "Un plano de la planta en colores."
   ],
   [
    "La configuración en ejecución es distinta de la dorada. ¿Cuál es el MEJOR paso siguiente?",
    [
     "Averiguar quién la cambió, y por qué",
     "Sobrescribirla enseguida, sin preguntar",
     "Convertir la que está en ejecución en la dorada",
     "Reiniciar el aparato por si acaso"
    ],
    "Quizá había un buen motivo. Entonces hay que actualizar la dorada."
   ],
   [
    "Se vende un switch. ¿Qué tiene que pasar antes de que salga del edificio?",
    [
     "Se borra su configuración",
     "Se baja la versión de su firmware",
     "Se alarga su garantía",
     "Sus puertos reciben nombres nuevos"
    ],
    "Lleva contraseñas, nombres y el plano de tu red."
   ],
   [
    "¿Dónde miras qué dirección está todavía libre?",
    [
     "En el IPAM",
     "En el SLA",
     "En la MIB",
     "En el MDF"
    ],
    "Administración de direcciones IP."
   ],
   [
    "No hay documentación. ¿Cómo averiguas qué aparatos están conectados a un switch?",
    [
     "show lldp neighbors",
     "show running-config",
     "show power inline",
     "show logging"
    ],
    "Los vecinos se presentan ellos mismos."
   ],
   [
    "¿Por qué deberías usar SNMPv3 en vez de v2c?",
    [
     "Autentica y cifra",
     "Puede leer más valores a la vez",
     "Funciona sin ningún gestor",
     "Ya no necesita una MIB"
    ],
    "En v2c, la cadena de comunidad viaja en texto claro."
   ],
   [
    "Un aparato avisa por su cuenta de que ha fallado una fuente de alimentación. ¿Qué es esto?",
    [
     "Una trap",
     "Una consulta",
     "Una línea base",
     "Un flujo"
    ],
    "Puerto 162."
   ],
   [
    "¿Quién llenó anoche la línea de internet? ¿Qué fuente lo contesta con el MENOR esfuerzo?",
    [
     "Los datos de flujo",
     "Una captura de paquetes",
     "La MIB",
     "Un diagrama de rack"
    ],
    "Quieres la factura del teléfono, no la grabación."
   ],
   [
    "Quieres capturar el tráfico entre otros dos aparatos en un switch. ¿Qué necesitas?",
    [
     "Duplicación de puertos",
     "Una VLAN de voz",
     "Una segunda puerta de enlace",
     "Tramas jumbo"
    ],
    "Si no, el switch no te envía nada que no sea para ti."
   ],
   [
    "¿Qué mensaje de syslog es el más grave?",
    [
     "Gravedad 1",
     "Gravedad 3",
     "Gravedad 5",
     "Gravedad 7"
    ],
    "Un número pequeño es malo."
   ],
   [
    "La línea está al 70 por ciento. ¿Es mucho?",
    [
     "Solo te lo puede decir una línea base",
     "Sí, por encima de 50 es una emergencia",
     "No, por debajo de 90 siempre es normal",
     "Solo te lo puede decir el SLA"
    ],
    "Sin lo normal, ningún número significa nada."
   ],
   [
    "La empresa puede perder como mucho una hora de datos. ¿Cómo se llama este valor?",
    [
     "RPO",
     "RTO",
     "MTTR",
     "MTBF"
    ],
    "El punto en el tiempo al que puedes volver."
   ],
   [
    "En un segundo edificio hay aparatos preparados, pero antes hay que llevar allí los datos más nuevos. ¿Qué es?",
    [
     "Un sitio templado",
     "Un sitio frío",
     "Un sitio caliente",
     "Un sitio en la nube"
    ],
    "Horas, ni minutos ni semanas."
   ],
   [
    "Dos firewalls trabajan en activo-activo. ¿Qué tienes que vigilar?",
    [
     "Ninguno puede estar a más de la mitad",
     "Los dos tienen que tener la misma dirección MAC",
     "Hay que apagar uno de ellos por la noche",
     "Solo uno puede tener la configuración"
    ],
    "Si muere uno, el otro tiene que llevarlo todo."
   ],
   [
    "El equipo repasa un desastre alrededor de una mesa, sin tocar ningún aparato. ¿Qué es esto?",
    [
     "Un ejercicio de mesa",
     "Una prueba de validación",
     "Un estudio inalámbrico",
     "Una solicitud de cambio"
    ],
    "Una prueba de validación cambia de verdad al otro sitio."
   ],
   [
    "¿Cómo copias cada noche la configuración de 50 switches?",
    [
     "Con un script en una tarea programada",
     "Con una foto de cada pantalla",
     "Con una memoria USB por switch",
     "Con la página web de cada switch"
    ],
    "Lo que un ordenador puede hacer de noche, no debería hacerlo ninguna persona de día."
   ]
  ]
 }
};
