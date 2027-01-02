/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a10, es. The fields are explained at fill() in js/i18n.js.
export default {
 "a-manners": {
  "title": "Lo que el examen entiende por buenos modales",
  "body": "El capítulo *Clientes difíciles* de la Parte 1 te ha enseñado las conversaciones. Aquí está lo mismo en forma de lista, porque el examen lo pregunta como una lista. En cada pregunta hay una respuesta que pone al cliente primero sin mentirle. Es esa.\n\n- **Vestimenta**: vístete como lo hacen allí adonde vas. **Formal** en el banco, **informal de negocios** en la mayoría de las oficinas, ropa de trabajo en el almacén.\n- **Lenguaje**: sin jerga técnica, sin siglas, sin argot. «Su ordenador ha perdido su dirección» en vez de «la concesión DHCP ha caducado».\n- **Actitud**: positiva y **segura**. «Eso no lo había visto antes, y lo voy a averiguar».\n- **Escucha**, toma notas, y **no interrumpas**, aunque sepas la respuesta a las tres palabras.\n- **Cultura**: usa los títulos y los nombres como la gente quiere. La doctora Nguyen es la doctora Nguyen hasta que ella te ofrezca otra cosa. Pregunta cómo se pronuncia un nombre. Es señal de respeto, y no de debilidad.\n- **Sé puntual.** Si llegas tarde, llama *antes* de la cita, no después.\n- **Sin distracciones**: nada de llamadas privadas, mensajes, redes sociales ni charlas con el compañero mientras alguien espera.\n\n## Cuando se pone difícil\n\n**No discutas** y **no te defiendas**. **No quites importancia** a un problema («No es para tanto»). **No juzgues** («¿Quién instala algo así?»). **Aclara**: haz **preguntas abiertas** («¿Qué pasó antes de que apareciera el mensaje?»), y repite con tus palabras lo que has entendido. Y lo que hayas vivido con un cliente no va a internet, ni siquiera sin nombre.\n\n## Expectativas\n\nDi qué vas a hacer, para cuándo, y cuánto costará. Si hay varios caminos, ofrece **reparación o sustitución**, con los dos precios. Informa **antes** de que se acabe el plazo, también si no hay novedades. Deja algo **por escrito**: lo que se ha hecho. Y **vuelve a preguntar** a los pocos días: «¿Sigue funcionando todo?» Dos minutos, y casi nadie lo hace.\n\n## Lo que ves no es tuyo\n\nEn la mesa, en la pantalla y en la impresora hay cosas que son **confidenciales**. Pide al cliente que las guarde o las cierre. Si algo tiene que estar abierto, mira solo lo que necesitas."
 },
 "a-scripts": {
  "title": "¿Qué idioma habla este archivo?",
  "body": "En la Parte 1 has escrito scripts tú mismo. En el examen tienes que reconocerlos por su terminación, decir para qué sirven, y qué puede salir mal.\n\n- `.bat`: lotes (batch), para el símbolo del sistema. Viejo, sencillo, en todas partes\n- `.ps1`: PowerShell. La herramienta de hoy para Windows\n- `.vbs`: VBScript. Una reliquia. Microsoft lo está quitando de Windows paso a paso: desde 2024 es solo una característica opcional, y a partir de 2027 estará desactivado de forma predeterminada\n- `.sh`: un script de shell para Linux y macOS\n- `.js`: JavaScript. En el navegador, y también fuera de él\n- `.py`: Python. Funciona en todas partes, pero antes hay que instalarlo\n\n## Para qué\n\nPara todo lo que es aburrido y vuelve. **Reiniciar máquinas** por la noche. **Volver a asignar unidades de red** después de mudar un servidor. **Instalar aplicaciones** en sesenta ordenadores. **Copias de seguridad automáticas.** **Reunir información**: ¿qué ordenador tiene qué versión? **Iniciar actualizaciones.** La regla práctica: lo que haces por tercera vez, lo escribes. Lo que haces por décima vez, lo hace un script.\n\n## Qué puede salir mal\n\n- **Malware.** Un script de internet hace exactamente lo que pone, y tú no lo has leído. Lee cada línea, o no lo ejecutes.\n- **Ajustes cambiados.** Un script hecho para el ordenador de pruebas se ejecuta en el servidor. No le pregunta a nadie.\n- **Mal uso de los recursos.** Un bucle infinito, una variable que crece hasta llenar la memoria, o sesenta ventanas del navegador a la vez. El sistema se cae, y era tu propio script.\n\nAsí que: primero en un ordenador, con `-WhatIf` si existe ese modificador. Con un registro. Sin contraseñas en el texto. Y nunca un viernes por la tarde."
 },
 "a-scripts-match": {
  "title": "¿Quién lee esto?",
  "body": "Seis archivos de la bandeja de entrada del servicio de asistencia. ¿Qué programa los ejecutaría?",
  "key": "La terminación es una promesa, no una prueba. Mira dentro del archivo antes de ejecutarlo.",
  "ask": "Lenguaje",
  "rows": [
   [
    "`map-drives.bat`, que empieza por `@echo off`",
    "Símbolo del sistema (batch)"
   ],
   [
    "`report.ps1` con la línea `Get-Service",
    "Export-Csv`",
    "PowerShell"
   ],
   [
    "`backup.sh`, que empieza por `#!/bin/bash`",
    "Shell en Linux o macOS"
   ],
   [
    "`import.py` con la línea `import csv`",
    "Python"
   ],
   [
    "`menu.js` de un sitio web",
    "JavaScript"
   ],
   [
    "`login.vbs` del año 2006",
    "VBScript"
   ]
  ]
 },
 "a-remote": {
  "title": "Ocho caminos hacia un ordenador lejano",
  "body": "La Parte 2 de este laboratorio no trata de otra cosa. Aquí está el resumen, con la pregunta que el examen hace de verdad: ¿cuál encaja, y qué tiene de peligroso?\n\n- **RDP**, Escritorio remoto, puerto 3389: el escritorio entero de Windows. Nunca directamente en internet, solo a través de una VPN o una puerta de enlace, con MFA.\n- **SSH**, puerto 22: una línea de comandos, cifrada. Linux, switches, y también Windows. Claves en vez de contraseñas.\n- **WinRM**, puertos 5985 y 5986: comunicación remota de PowerShell. Comandos en muchas máquinas a la vez. Solo dentro de la red.\n- **VNC**, puerto 5900: la imagen de cualquier sistema, también Mac y Linux. En su forma antigua apenas cifrado, así que solo a través de un túnel.\n- **SPICE**: la pantalla de una máquina virtual, casi siempre en Linux con KVM. Una pregunta para expertos, y ahora ya conoces la palabra.\n- **VPN**: no es un control remoto, sino el camino. Pone tu ordenador dentro de la red lejana. Un portátil robado con una VPN guardada es una llave de la empresa.\n- **RMM**, supervisión y administración remotas: un programa en todos los dispositivos de todos los clientes, para actualizaciones, alarmas y ayuda. Muy poderoso, y por eso un blanco favorito. Aquí MFA no es opcional.\n\n## Herramientas de terceros\n\n- **Compartir pantalla**: el usuario ve lo que haces y puede interrumpirte. Ideal para el servicio de asistencia, y también ideal para los estafadores. Enseña a tus usuarios: nunca llamamos sin que nos lo pidan.\n- **Videoconferencia**: muestra una pantalla, buena para explicar.\n- **Transferencia de archivos**: SFTP en vez de FTP, porque FTP envía la contraseña en texto claro.\n- **Administración de escritorios**: software y ajustes para muchos ordenadores.\n\n## Las preguntas detrás de cada herramienta\n\n¿Está **cifrada** la conexión? ¿Quién puede conectarse, y con qué **segundo factor**? ¿Queda **registrado**? ¿Tiene que **aceptar** el usuario? ¿Y se vuelve a cerrar el acceso cuando ya no lo necesita nadie? Si quieres practicarlo: cada una de las lecciones de la Parte 2 es una conexión remota."
 },
 "a-ai": {
  "title": "El compañero que lo sabe todo y a veces se inventa cosas",
  "body": "La inteligencia artificial, IA, ha llegado al servicio de asistencia. Escribe scripts, resume registros, y redacta correos amables a las cuatro y diez. Este objetivo es nuevo en el examen, y no pregunta cómo funciona la IA. Pregunta si la usas como una persona adulta.\n\n## Incorporada\n\nLa **integración en aplicaciones** significa: la IA ya no es un sitio web, sino que está en el programa de correo, en los programas de oficina, en el sistema de tickets. Es cómodo. Y significa que puede ver lo que ves tú. Así que sus derechos tienen que estar tan bien pensados como los de una persona.\n\n## Tres debilidades\n\n- **Alucinaciones**: se inventa algo, y suena muy segura. Un cmdlet que no existe, una clave del Registro que encaja de maravilla, una sentencia judicial que nunca dictó nadie.\n- **Sesgo**: ha aprendido de textos de personas, con todos sus prejuicios. Peligroso cuando tiene que clasificar solicitudes de empleo.\n- **Exactitud**: puede estar simplemente anticuada o equivocada. Es un borrador, nunca una autoridad. Quien ejecuta el comando es responsable de él, y ese eres tú.\n\n## Directiva\n\n**Uso apropiado**: la empresa dice para qué se puede usar la IA, y para qué no. **Plagio**: presentar un texto de la IA como trabajo propio, o usar el texto de otra persona que la IA te ha devuelto, puede infringir reglas, contratos o derechos de autor. Si te preguntan, dilo.\n\n## Pública o privada\n\nCon un servicio **público** de IA, tu texto sale de la empresa. Quizá se guarde, quizá alguien entrene con él el próximo modelo. Así que nada de datos de clientes, ni contraseñas, ni planes internos, ni registros con nombres. Uno **privado** funciona bajo el control de la empresa, o con un contrato que dice qué pasa con los datos. Haz tres preguntas: **seguridad de los datos** (¿quién puede llegar a ellos?), **origen de los datos** (¿de qué ha aprendido, y es correcto?), y **privacidad de los datos** (¿hay personas en esos datos?).\n\nUna buena regla para cada día: describe el *problema* y no al *cliente*. «Un ordenador con Windows 11 muestra el evento 4625 cada minuto» es suficiente. El nombre de la mujer que está sentada delante no es asunto de nadie."
 },
 "a-t-ai": {
  "title": "Un momentito al chatbot",
  "body": "Jordan, de ventas, está de pie junto a tu mesa, radiante. Ha descubierto algo que le ahorra una hora al día.",
  "key": "Describe el problema y no al cliente. Y ofrece un camino mejor, no solo una prohibición.",
  "who": "Jordan Hale",
  "talk": [
   [
    "¡Mira esto! Copio la lista entera de clientes en esta IA gratuita de internet, con nombres, ventas y teléfonos, ¡y me escribe una carta para cada uno!",
    [
     [
      "¡Para ahora mismo! ¿Sabes lo que has hecho? ¡Eso es una filtración de datos, y nos puede costar una fortuna!",
      "¡Bueno, perdona! Yo solo quería trabajar más deprisa.",
      "Puede que hasta tengas razón. Pero la próxima vez lo hará sin enseñártelo, y los demás también."
     ],
     [
      "La idea es buena. Pero con un servicio público, esa lista sale de nuestra empresa. ¿Qué servicio era, y cuándo?",
      "Ah. Esto. Esta mañana. Y ayer. ¿Es grave?",
      "Alabas la idea, nombras el problema, y pides los hechos que necesitas. Te cuenta más de lo que has preguntado."
     ],
     [
      "Mola. Pero ten un poco de cuidado con eso, ¿vale?",
      "¡Claro, yo siempre tengo cuidado!",
      "Simpático, y él no tiene ni idea de lo que significa «cuidado»."
     ]
    ]
   ],
   [
    "¿Y ahora qué pasa? ¿Me he metido en un lío?",
    [
     [
      "Nada en absoluto. Sencillamente no se lo decimos a nadie, y la semana que viene estará olvidado.",
      "Uf. ¡Gracias!",
      "Han salido datos de clientes de la empresa. Si hay que informar a los clientes no lo decides tú, ni él. Y hay plazos."
     ],
     [
      "Se lo comunico a nuestro delegado de protección de datos, y le digo que has venido tú mismo. Escribe, por favor, lo que llevaba la lista.",
      "De acuerdo. Es justo.",
      "Está comunicado y documentado, y los chats se borran después, cuando lo diga el delegado. Y él ha vivido que la sinceridad vale la pena."
     ],
     [
      "Borra los chats, y seguramente ya está bien.",
      "Lo hago ahora mismo.",
      "Bien, y no basta. «Borrado» en la ventana no significa que allí haya desaparecido."
     ]
    ]
   ],
   [
    "¿Y las cartas? ¿Tengo que volver a escribirlas a mano? ¡Era tan práctico!",
    [
     [
      "Sí. Aquí la IA está prohibida.",
      "Claro. Todo lo divertido está prohibido.",
      "Quizá sea esa la regla. Pero una prohibición sin alternativa crea usuarios secretos."
     ],
     [
      "Usa nuestro propio asistente, el del contrato. Los nombres vienen de la combinación de correspondencia, y tú lees cada carta.",
      "¿Tenemos uno propio? ¡Nadie me lo había dicho!",
      "Un camino seguro al mismo objetivo. Y el recordatorio de que la responsabilidad sigue siendo suya."
     ],
     [
      "Cambia los nombres por números, y así puedes seguir usando el gratuito.",
      "¡Genial!",
      "Las ventas, las ciudades y los teléfonos siguen ahí. A alguien se le puede reconocer sin su nombre."
     ]
    ]
   ]
  ],
  "after": "La mayoría de las filtraciones de datos con IA no vienen de malas intenciones. Vienen de gente que quiere hacer más deprisa un buen trabajo. Si los tratas como enemigos, se esconden. Si los tratas como compañeros, te preguntan antes."
 },
 "a10-check": {
  "title": "Prueba de conocimientos: Personas, scripts, acceso remoto, IA",
  "q": [
   [
    "Tienes una cita a las 10:00 y a las 9:40 estás en un atasco. ¿Qué haces?",
    [
     "Llamar ahora al cliente, y darle una hora nueva",
     "Disculparte cuando llegues",
     "Escribir un correo por la noche",
     "Nada, diez minutos no importan"
    ],
    "Antes de la cita, no después."
   ],
   [
    "¿Cuál es una pregunta abierta?",
    [
     "¿Qué pasó justo antes de que apareciera el mensaje?",
     "¿Está encendido el ordenador en este momento?",
     "¿Es un ordenador con Windows 11?",
     "¿Ya ha reiniciado el ordenador?"
    ],
    "No se puede contestar con sí o no, y por eso trae novedades."
   ],
   [
    "Estás trabajando en la mesa de un cliente, y hay encima listas de sueldos. ¿Qué es lo correcto?",
    [
     "Pedir al cliente que las guarde",
     "Leerlas para saber qué llevan",
     "Darles la vuelta y no decir nada",
     "Hacer una foto como prueba"
    ],
    "Proteger el material confidencial es cosa del cliente."
   ],
   [
    "La reparación costaría 300 dólares, y un aparato nuevo 380. ¿Qué haces?",
    [
     "Explicar los dos caminos, y dejar que decida el cliente",
     "Repararlo, porque ese era el encargo",
     "Pedir el aparato nuevo",
     "No recomendar nada"
    ],
    "Ofrece las opciones de reparación y de sustitución, con precios."
   ],
   [
    "Un cliente explica largamente su problema, y tú sabes la solución a los diez segundos. ¿Qué haces?",
    [
     "Dejarle terminar, y luego repetir brevemente lo que has entendido",
     "Interrumpirle con educación, porque ya sabes la respuesta",
     "Empezar a repararlo mientras habla, para ahorrar tiempo",
     "Mirar tus mensajes hasta que llegue al grano"
    ],
    "La última frase contiene a menudo el detalle decisivo."
   ],
   [
    "¿Qué archivo es un script de PowerShell?",
    [
     "cleanup.ps1",
     "cleanup.sh",
     "cleanup.py",
     "cleanup.vbs"
    ],
    ".ps1 es PowerShell."
   ],
   [
    "Encuentras en internet un script que resuelve exactamente tu problema. ¿Qué haces antes de usarlo?",
    [
     "Leerlo entero, y probarlo en un solo ordenador de pruebas",
     "Ejecutarlo como administrador, para que funcionen todas sus partes",
     "Ejecutarlo a la vez en todos los ordenadores, porque es bueno",
     "Apagar el antivirus, para que no lo bloquee"
    ],
    "Hace lo que pone, y no lo que tú esperas."
   ],
   [
    "Un script inicia un programa nuevo en un bucle infinito hasta que el ordenador se congela. ¿Qué riesgo era este?",
    [
     "Mal uso de los recursos",
     "Plagio",
     "Spoofing",
     "Un ataque de día cero"
    ],
    "Tus propios scripts también pueden tumbar un sistema."
   ],
   [
    "¿Para qué NO sirven los scripts?",
    [
     "Cambiar un ventilador roto",
     "Reunir información de sesenta ordenadores",
     "Volver a asignar unidades de red",
     "Copias de seguridad nocturnas"
    ],
    "Algunas cosas todavía necesitan un destornillador."
   ],
   [
    "Quieres ayudar a una usuaria, y ella debe ver todo lo que haces. ¿Qué encaja mejor?",
    [
     "Compartir pantalla",
     "SSH",
     "WinRM",
     "SFTP"
    ],
    "Y puede interrumpirte en cualquier momento."
   ],
   [
    "¿Qué acceso NO debe estar directamente en internet?",
    [
     "RDP en el puerto 3389",
     "HTTPS en el puerto 443 del servidor web",
     "La puerta de enlace VPN",
     "La puerta de enlace de correo"
    ],
    "Los atacantes buscan RDP abiertos día y noche. Ponle una VPN delante."
   ],
   [
    "Una empresa de servicios atiende a 80 clientes, con actualizaciones y alarmas para todos los dispositivos. ¿Qué herramienta usa?",
    [
     "RMM",
     "SPICE",
     "VNC",
     "FTP"
    ],
    "Remote monitoring and management. Como es tan poderosa, hay que protegerla especialmente bien."
   ],
   [
    "¿Por qué SFTP en vez de FTP?",
    [
     "FTP envía la contraseña y los archivos sin cifrar",
     "FTP no es capaz de transferir archivos de más de 4 GB",
     "FTP solo funciona entre dos ordenadores con Linux",
     "FTP necesita una cuenta, y SFTP funciona sin ella"
    ],
    "SFTP va por dentro de SSH."
   ],
   [
    "Una IA nombra un comando que no existe, y suena convencida. ¿Cómo se llama esto?",
    [
     "Alucinación",
     "Sesgo",
     "Plagio",
     "Cifrado"
    ],
    "Así que búscalo antes de ejecutarlo."
   ],
   [
    "¿Qué puedes escribir en un servicio público de IA?",
    [
     "Una pregunta general sobre un mensaje de error",
     "Un registro con nombres de clientes",
     "El plano de la red con contraseñas",
     "Una lista de empleados con sus sueldos"
    ],
    "Describe el problema y no al cliente."
   ],
   [
    "¿Quién es responsable si un comando de una IA destruye datos en un servidor?",
    [
     "La persona que lo ejecutó",
     "La IA",
     "El fabricante del servidor",
     "Nadie"
    ],
    "La IA hace una sugerencia. Intro lo pulsas tú."
   ]
  ]
 }
};
