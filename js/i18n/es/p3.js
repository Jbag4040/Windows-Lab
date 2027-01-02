/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter p3, es. The fields are explained at fill() in js/i18n.js.
export default {
 "p-expired": {
  "from": [
   "Todo el mundo",
   "Desde las 08:00"
  ],
  "title": "Válido hasta ayer",
  "body": "Los clientes, el almacén y el jefe cuentan todos lo mismo: el portal muestra una página roja, «la conexión no es privada». Algunos la cierran de un clic. Algunos escriben su contraseña en la página roja. Nadie ha cambiado nada, y ese es exactamente el problema.\n\nEl portal se ejecuta en `WEB01`. La empresa tiene su propia autoridad de certificación, y la plantilla para servidores web se llama `WebServer`.",
  "key": "Renovado no significa en uso. Y la fecha debe estar en la supervisión.",
  "expect": [
   [
    "El portal se abre en los equipos de los usuarios sin advertencia.",
    "Los navegadores siguen rechazando la conexión con el portal."
   ],
   [
    "El certificado en uso pertenece al portal y es válido durante meses.",
    "El sitio no usa un certificado para `portal.harborpine.example` que sea válido algunos meses más."
   ],
   [
    "Procede de la autoridad en la que confían los equipos.",
    "El certificado lo firmó el propio servidor. Para los navegadores de los clientes, eso es una advertencia más."
   ]
  ],
  "direction": "Son dos pasos: conseguir un certificado nuevo y decirle al sitio web que lo use.",
  "debrief": "Un certificado avisa con un año de antelación, al segundo, y aun así sorprende a todo el mundo. Los administradores se cuentan estas historias por docenas, y el argumento es siempre el mismo: la renovación no era tarea de nadie.\n\nLa reparación son dos líneas. El trabajo de verdad es la tercera: una comprobación cada mañana que avise de todo lo que tenga menos de 30 días."
 },
 "p-twoaddresses": {
  "from": [
   "Daniel Okafor, Finanzas",
   "Teléfono, 10:05"
  ],
  "title": "Una vez sí, una vez no",
  "body": "«La unidad compartida funciona, y luego no, y luego sí. A Sofia también le pasa, pero nunca al mismo tiempo que a mí. Si espero lo suficiente, vuelve.»\n\nEl servidor `FS01` está sano y lleva tres días en marcha. En primavera se trasladó a hardware nuevo. Desde entonces su única dirección es `10.20.0.20`. Daniel está en `WS-021` y ahora mismo no llega a él.",
  "key": "«A veces» es una lista con una entrada equivocada.",
  "expect": [
   [
    "El nombre `FS01` lleva solo a la máquina que existe.",
    "El DNS sigue dando una respuesta equivocada para `FS01`, o ninguna."
   ],
   [
    "El equipo de Daniel llega al servidor **ahora**.",
    "`WS-021` todavía recuerda la dirección equivocada."
   ],
   [
    "Los demás nombres del servidor siguen funcionando.",
    "El alias `files` ya no lleva al servidor."
   ]
  ],
  "direction": "Un problema que va y viene suele tener dos respuestas para una pregunta. Pregunta al DNS.",
  "debrief": "Dos registros para un nombre no son un error. El DNS los reparte por turnos, a propósito, y eso es útil cuando las dos direcciones funcionan. Aquí una pertenecía a una tarjeta de red que está en el reciclaje desde mayo. La mitad de las preguntas recibía una respuesta equivocada, y cada equipo recordaba la suya veinte minutos. Así se fabrica un «a veces»."
 },
 "p-forwarder": {
  "from": [
   "Todos en la sede central y en la sucursal",
   "Desde las 07:30"
  ],
  "title": "El mundo ha desaparecido",
  "body": "«Internet está caído.» El portal funciona, las unidades funcionan, se puede imprimir. No se abre ninguna página web de fuera de la empresa. El proveedor dice que la línea está perfecta. Algo más tarde menciona también que «anoche retiramos unos sistemas antiguos, hubo un correo sobre eso en agosto».\n\nUn compañero propone poner `8.8.8.8` en todos los equipos. Esa frase ya la has oído.",
  "key": "Los números funcionan y los nombres no: pregunta al reenviador.",
  "expect": [
   [
    "Los equipos de las dos oficinas pueden resolver nombres de internet.",
    "Los nombres de internet siguen sin resolverse."
   ],
   [
    "La reparación está en un solo sitio. Los equipos no se cambiaron.",
    "Al menos un equipo pregunta ahora a un servidor DNS ajeno."
   ],
   [
    "Si falla uno de los servidores de fuera, hay un segundo.",
    "Solo hay un reenviador que funcione. Estás a un correo de agosto de la próxima caída."
   ],
   [
    "Los nombres internos siguen funcionando.",
    "Los nombres internos ya no funcionan."
   ]
  ],
  "direction": "¿Es la línea o son los nombres? Llega a algo de fuera por su número y lo sabrás. Luego pregunta quién responde por los nombres que nuestros propios servidores no conocen.",
  "debrief": "Los servidores DNS internos conocen la empresa y pasan todo lo demás a un **reenviador**. El proveedor había apagado justo esa máquina. Para los usuarios, eso es lo mismo que «internet está caído».\n\nPoner un servidor público en cada equipo habría devuelto las páginas web y roto el dominio. El sitio correcto era una línea en el servidor DNS."
 },
 "p-rogue": {
  "from": [
   "Tomas Weber, Sucursal 2",
   "Teléfono, 07:40"
  ],
  "title": "Alguien trajo un regalo",
  "body": "«Aquí no funciona nada. Ni portal, ni etiquetas, ni unidades. Dos de nosotros pueden abrir páginas web, y eso es todo.» Le pides que te lea `ipconfig /all`: dirección `192.168.1.127`, puerta de enlace `192.168.1.1`, servidor DHCP `192.168.1.1`. Vuestra red en la sucursal es `10.22.10.0`.\n\nPreguntas si alguien ha enchufado algo. Una pausa. «El hijo de Lucia nos regaló un router wifi viejo. Para los teléfonos. Está **en algún sitio** debajo de las mesas.» El conmutador de la sucursal es `SW-BR2`, y ahí inicias sesión como `netadmin`.",
  "key": "Intervalo de direcciones equivocado: pregunta quién la dio, y luego pregunta al conmutador dónde vive.",
  "expect": [
   [
    "El router ajeno está separado de la red.",
    "El router ajeno sigue conectado a la red de los equipos."
   ],
   [
    "Los dos equipos de la sucursal vuelven a tener una dirección de la empresa.",
    "Al menos un equipo sigue teniendo una dirección del servidor equivocado."
   ],
   [
    "Todo lo demás del conmutador sigue conectado.",
    "También apagaste un puerto que la sucursal necesita."
   ],
   [
    "El cambio sobrevive a un corte de corriente.",
    "No se guardó la configuración del conmutador."
   ]
  ],
  "direction": "Tú no puedes ver debajo de las mesas, pero el conmutador sí. ¿Qué puerto está en uso y no tiene nombre?",
  "debrief": "Un router doméstico hace aquello para lo que se fabricó: reparte direcciones a todo el que pregunta, y responde más rápido que vuestro servidor, que está a dos horas. Los administradores cuentan esta historia desde que hay routers baratos.\n\nLa dirección del servidor equivocado lo delata, y el conmutador conoce el puerto. Los mejores conmutadores pueden impedirlo: con **DHCP snooping** solo puede responder el puerto del servidor verdadero."
 },
 "p-iislogs": {
  "from": [
   "Supervisión",
   "Alarma, 06:45"
  ],
  "title": "Dos años de visitantes",
  "body": "«`WEB01`: a la unidad C: le quedan 1,1 GB de 126 GB.» El portal todavía responde. Al ritmo actual lo hará más o menos un día más.\n\nEncuentras la carpeta enseguida: `C:\\inetpub\\logs\\LogFiles`, donde el servidor web anota a cada visitante y donde nadie ha ordenado nunca. El delegado de protección de datos tiene una regla para eso: los registros de visitantes se conservan **30 días**, ni menos ni más.",
  "key": "Limpiar una vez es una reparación. Que se limpie solo es una solución.",
  "expect": [
   [
    "Vuelve a haber sitio: en `WEB01` hay al menos 40 GB libres.",
    "La unidad C: de `WEB01` sigue casi llena."
   ],
   [
    "Los registros de los últimos 30 días están completos.",
    "Faltan registros de los últimos 30 días. La regla dice que hay que conservarlos."
   ],
   [
    "Los registros más antiguos ya no están.",
    "Todavía hay registros de más de 30 días."
   ],
   [
    "No volverá a pasar: a partir de ahora lo hace una tarea programada en el servidor.",
    "En `WEB01` ninguna tarea programada se ocupa de los registros. Dentro de dos años alguien volverá a hacer esto."
   ],
   [
    "El portal no se interrumpió.",
    "El portal no responde, o se reinició el servidor."
   ]
  ],
  "direction": "Filtra por fecha y mira con `-WhatIf` antes de borrar. Esa misma línea es luego el contenido de la tarea programada.",
  "debrief": "IIS escribe un archivo al día y nunca borra ninguno. La propia página de Microsoft sobre esto advierte de que los registros pueden llenar una unidad entera, y propone justo lo que has hecho: un script iniciado por una tarea programada.\n\nDos cosas lo hicieron profesional. La regla de los 30 días fue lo primero, y `-WhatIf` fue antes del borrado."
 },
 "p-svcpass": {
  "from": [
   "Almacén",
   "Teléfono, 08:15"
  ],
  "title": "Contraseña nueva, servicio antiguo",
  "body": "«El portal muestra los envíos de ayer. Desde medianoche no ha entrado nada nuevo.» Los datos los transporta el servicio `ShipSync` en `FS01`. Se ejecutaba hasta que esta noche se reinició el servidor por las actualizaciones.\n\nEn el calendario de cambios encuentras una línea de anoche: «21:10, contraseña de `svc-shipsync` rotada según lo previsto. Nueva: `Mooring-Static-7192!` (en la caja fuerte).» No hay ninguna línea que diga quién se lo dice al servicio.",
  "key": "Error 1069: el servicio recuerda una contraseña antigua.",
  "expect": [
   [
    "`ShipSync` se ejecuta.",
    "El servicio no se ejecuta."
   ],
   [
    "Sigue ejecutándose con su propia cuenta.",
    "El servicio se ejecuta ahora con otra cuenta, y con permisos que nadie aprobó."
   ],
   [
    "La contraseña de Active Directory es la de la caja fuerte.",
    "Restableciste la contraseña de la cuenta. Ahora la caja fuerte también está mal."
   ],
   [
    "Arranca solo tras el próximo reinicio.",
    "El servicio no arrancará solo."
   ]
  ],
  "direction": "El registro de eventos dice qué le faltaba al servicio. Un servicio guarda su propia copia de la contraseña.",
  "debrief": "Un servicio almacena la contraseña de su cuenta. Cuando la contraseña cambia en Active Directory, el servicio en marcha no se entera, porque ya ha iniciado sesión. Luego llega un reinicio inofensivo, a veces semanas después, y todos culpan a la actualización.\n\nLa reparación tentadora es `LocalSystem`. Funciona al instante, y le da a un programa pequeño todo el poder sobre el servidor. La respuesta duradera es una **cuenta de servicio administrada de grupo**, cuya contraseña cambia Windows por sí mismo, en todas partes a la vez."
 },
 "p-backup": {
  "from": [
   "Tú mismo",
   "Lunes tranquilo, 09:30"
  ],
  "title": "Veintitrés noches",
  "body": "Nadie se ha quejado. Es una mañana tranquila, así que miras la copia de seguridad de `FS01`, porque te has prometido hacerlo una vez al mes. Una tarea programada guarda la unidad `D:` en `E:` cada noche a las 22:00.\n\nLa copia más reciente tiene más de tres semanas. Lees la fecha dos veces. La empresa conserva **al menos las cinco versiones más recientes** y puede borrar las más antiguas.",
  "key": "Una copia de seguridad es tan buena como la última vez que alguien la comprobó.",
  "expect": [
   [
    "Hay una copia de la unidad `D:` de hoy.",
    "No hay ninguna copia nueva de la unidad `D:`."
   ],
   [
    "Siguen ahí al menos cinco versiones anteriores.",
    "Borraste más versiones de las que permite la regla."
   ],
   [
    "Hay sitio para las próximas noches.",
    "En `E:` no hay sitio ni para dos noches más."
   ],
   [
    "Los datos en sí no se tocaron.",
    "Les pasó algo a los archivos de `D:`, o se reinició el servidor."
   ]
  ],
  "direction": "¿Por qué falló? La tarea programada tiene un último resultado, el registro de eventos tiene un motivo, y el destino tiene un tamaño.",
  "debrief": "La tarea se ejecutó cada noche, puntual, durante 23 noches. También falló cada noche, y lo anotó donde nadie mira. Si el servidor hubiera muerto el domingo, la empresa se habría enterado el lunes.\n\nUna copia de seguridad necesita a alguien que la compruebe, o mejor: un mensaje cuando **no** ha salido bien. Y de vez en cuando una restauración, porque una copia que nunca se ha restaurado es una esperanza."
 },
 "p-public": {
  "from": [
   "Supervisión",
   "Alarma, 02:10"
  ],
  "title": "Un extraño en su propia casa",
  "body": "«`DC02` no responde.» Se reinició a las dos por las actualizaciones. Y sin embargo está vivo: el dominio funciona, y los equipos obtienen nombres de él. No responde a un ping, no se llega al recurso compartido `SYSVOL`, y la comunicación remota de PowerShell acaba en tiempo de espera agotado.\n\n`DC02` es una máquina virtual en `HV01`. PowerShell puede entrar desde el host directamente en una máquina, sin ninguna red: `Invoke-Command -VMName`.",
  "key": "Medio vivo tras un reinicio: mira la categoría de red. Entra por el host.",
  "expect": [
   [
    "`DC02` vuelve a saber que está en el dominio.",
    "La red de `DC02` sigue teniendo la categoría equivocada."
   ],
   [
    "Se puede llegar a él desde la red: comunicación remota y recursos compartidos.",
    "Sigue sin poderse llegar del todo a `DC02`."
   ],
   [
    "Su cortafuegos está activo, en los tres perfiles.",
    "El cortafuegos de un controlador de dominio está apagado."
   ],
   [
    "No se abrió ninguna regla para redes públicas.",
    "Una regla del cortafuegos se abrió más que antes. El problema era la categoría equivocada, y no la regla."
   ]
  ],
  "direction": "Algunos puertos responden y otros callan. Un cortafuegos tiene tres juegos de reglas, y cuál se aplica depende de lo que la máquina piense de su red.",
  "debrief": "Al arrancar, Windows pregunta qué red es esta. Si el dominio no responde a tiempo, se decide por `Public`, el perfil para aeropuertos, y cierra casi todo. Los controladores de dominio se lo hacen a sí mismos, porque esperan un dominio que primero tienen que ofrecer ellos. Los administradores llevan años contándolo, con justo esta reparación: reiniciar el adaptador de red, y Windows vuelve a mirar.\n\nLo interesante fue la forma de entrar. Cuando la red es el problema, necesitas una puerta que no la use: la consola, la tarjeta de administración o PowerShell Direct desde el host."
 },
 "p-diskoffline": {
  "from": [
   "Finanzas, Ventas y el almacén",
   "Desde las 07:00"
  ],
  "title": "La unidad D: no existe",
  "body": "«Han desaparecido todas nuestras carpetas.» Durante la noche se trasladó el almacenamiento a un armario nuevo, y después se reinició `FS01`. El compañero del equipo de almacenamiento dice que por su parte todo está en verde. En el servidor no hay ninguna unidad `D:`.\n\nEn ese disco hay diez años de trabajo. Un aprendiz ha abierto una guía titulada «Cómo inicializar y formatear un disco nuevo». Le pides amablemente que la cierre.",
  "key": "Falta una unidad: mira primero el disco. Sin conexión no es vacío.",
  "expect": [
   [
    "La unidad `D:` ha vuelto, con todo lo que tenía.",
    "La unidad `D:` falta, o está vacía."
   ],
   [
    "Los usuarios pueden volver a abrir sus carpetas.",
    "Desde los equipos no se llega a los recursos compartidos."
   ]
  ],
  "direction": "Mira los discos, y no solo las unidades. Una columna dice qué pasa. Cambia eso y nada más.",
  "debrief": "Tras el traslado, Windows vio un disco compartido que no reconocía y lo dejó **sin conexión**, a propósito, para que dos servidores no escriban en el mismo disco. Los datos nunca estuvieron en peligro. Lo habrían estado con el siguiente clic en *Inicializar*.\n\n`Get-Disk` muestra lo que hay, y `Get-Volume` solo lo que tiene letra. Cuando falte una unidad, empieza un piso más abajo."
 },
 "p-checkpoints": {
  "from": [
   "Supervisión",
   "Alarma, 08:05"
  ],
  "title": "Marcapáginas de la primavera pasada",
  "body": "«`HV01`: a la unidad D: le quedan 35 GB de 4 TB.» En esa unidad viven todas las máquinas virtuales. Si se llena, Hyper-V las pausa, todas. Los discos virtuales en sí apenas han crecido.\n\nMara llama desde el tren: «Por favor, no toques el punto de control de anoche. Quizá tengamos que volver al portal 5.1. ¿El resto? No sé nada de ningún resto.»",
  "key": "Quitar combina, restaurar olvida. Y a un punto de control se le pone fecha en el calendario.",
  "expect": [
   [
    "Vuelve a haber sitio: al menos 1 TB.",
    "La unidad D: de `HV01` sigue casi llena."
   ],
   [
    "El punto de control de anoche sigue existiendo.",
    "Ha desaparecido el camino de vuelta al portal 5.1."
   ],
   [
    "No se envió ninguna máquina atrás en el tiempo.",
    "Se restauró un punto de control. La máquina ha olvidado meses de trabajo."
   ],
   [
    "Todas las máquinas de producción están en marcha.",
    "Al menos una máquina virtual está apagada."
   ]
  ],
  "direction": "Haz una lista de los puntos de control de todas las máquinas con sus fechas. Quitar y restaurar son aquí dos palabras muy distintas.",
  "debrief": "Un punto de control congela el disco de una máquina, y desde entonces cada cambio va a un segundo archivo. Tras ocho meses, ese archivo es más grande que el original. **Quitar** un punto de control no pierde nada: Hyper-V combina los cambios en el disco. **Restaurarlo** tira todo lo que ha pasado desde entonces. Los dos comandos están uno junto al otro en todos los menús.\n\nNo borres nunca a mano los archivos `.avhdx`. No son restos, son la máquina."
 },
 "p-gpo": {
  "from": [
   "Toda la empresa",
   "Desde las 08:30, más cada minuto"
  ],
  "title": "Un nivel demasiado arriba",
  "body": "«Mi escritorio ha desaparecido. Solo veo el portal, y no puedo cerrarlo.» Primero dos llamadas, luego diez. Se extiende por el edificio como un resfriado.\n\nA las 08:20 tu compañero puso en marcha una directiva nueva llamada *Kiosk Mode*. Es para los dos terminales del vestíbulo, cuyos equipos estarán en la unidad `OU=Kiosks,OU=Workstations,DC=harborpine,DC=example`. Dice: «La he vinculado. ¡Funciona de maravilla!»",
  "key": "Quita el vínculo, no la directiva. Luego fuerza la actualización.",
  "expect": [
   [
    "La directiva ya no se aplica a toda la empresa.",
    "La directiva sigue vinculada a un lugar donde hay equipos corrientes."
   ],
   [
    "Está vinculada donde debe, y sigue existiendo.",
    "Los terminales del vestíbulo no reciben su directiva, o se eliminó."
   ],
   [
    "Las demás directivas están como estaban.",
    "También cambiaste una directiva que no tiene nada que ver."
   ],
   [
    "`WS-021`, `WS-033` y `WS-047` recuperan sus escritorios **ahora**, y no dentro de dos horas.",
    "Al menos en un equipo de la sede central sigue activo el estado antiguo."
   ]
  ],
  "direction": "La directiva es correcta y su lugar está mal. Después no esperes a que los equipos se den cuenta.",
  "debrief": "La había vinculado en la raíz del dominio, un nivel por encima de todo. Una directiva fluye hacia abajo como el agua. El vínculo es un objeto aparte, así que puedes quitarlo sin perder la directiva.\n\nLa segunda mitad fue la rapidez: los equipos preguntan por cambios más o menos cada 90 minutos. Para un error que cubre todas las pantallas de la empresa, eso es demasiado. Y la próxima vez: primero un equipo de prueba, luego el resto."
 },
 "p-taskpath": {
  "from": [
   "El responsable de TI",
   "Correo, 08:20"
  ],
  "title": "El informe que dejó de llegar",
  "body": "«Antes recibía cada mañana una tabla con el espacio libre de nuestros servidores. Desde el jueves no llega nada. ¿Está todo bien, o se ha roto lo que me dice si todo está bien?»\n\nEl trabajo se ejecuta en `ADM01` como tarea programada `Daily Server Report` y escribe `C:\\Reports\\server-report.csv`. El jueves, Mara ordenó la carpeta de los scripts.",
  "key": "Prueba la tarea, no el script. Cero es el único número bueno.",
  "expect": [
   [
    "La tarea inicia el script donde está ahora.",
    "La tarea programada sigue apuntando a un archivo que no existe."
   ],
   [
    "El informe de hoy está ahí, con los tres servidores.",
    "No hay informe de hoy, o falta un servidor en él."
   ],
   [
    "La propia tarea se ejecutó una vez con éxito, no solo el script.",
    "No has visto ejecutarse la tarea. Mañana a las seis no habrá nadie para mirar."
   ],
   [
    "Sigue siendo diaria, a las seis.",
    "Ha cambiado el horario de la tarea."
   ]
  ],
  "direction": "Pregunta a la tarea por su último resultado y por lo que inicia. Luego compáralo con la carpeta.",
  "debrief": "El script estaba sano, la tarea estaba sana, y la ruta entre los dos no. Las tareas programadas no se quejan. Escriben un número en un campo llamado `LastTaskResult`, y todo lo que no sea 0 es una llamada de auxilio en voz muy baja.\n\nNo basta con ejecutar el script a mano. Tú has iniciado sesión como tú, y la tarea se ejecuta como otra persona, sin ventana, desde otra carpeta. Inicia la **tarea** y mira el resultado."
 },
 "p-doublelock": {
  "from": [
   "La dirección de Ventas",
   "Solicitud aprobada, 11:00"
  ],
  "title": "La estantería nueva",
  "body": "«Necesitamos una carpeta compartida, como la que tiene Finanzas. Todos nosotros deberíamos poder cambiar archivos ahí. Finanzas puede **leer** nuestra lista de precios, pero no cambiarla. Nadie más debe verla. Y Emil Voss ha empezado hoy, es de los nuestros.»\n\nLa carpeta `D:\\Shares\\Sales` ya existe en `FS01`, con los primeros archivos dentro. El recurso compartido debe llamarse `Sales`. En Harborpine los permisos se dan a grupos y nunca a personas sueltas.",
  "key": "Dos cerraduras, solo grupos, y una prueba con alguien que no debe entrar.",
  "expect": [
   [
    "Todos en Ventas pueden cambiar archivos, Emil también.",
    "Priya o Emil no pueden cambiar archivos en `\\\\FS01\\Sales`."
   ],
   [
    "Finanzas puede leer, y solo leer.",
    "Finanzas puede hacer demasiado o demasiado poco en el nuevo recurso compartido."
   ],
   [
    "Nadie más entra.",
    "Personas de otros departamentos pueden leer la lista de precios."
   ],
   [
    "Los permisos pertenecen a grupos.",
    "Se añadió a una persona suelta. Cuando se vaya, nadie se acordará."
   ]
  ],
  "direction": "Cada recurso compartido tiene dos cerraduras, una en el recurso y otra en la carpeta. Gana la más estricta. Y Emil todavía no está en ningún grupo.",
  "debrief": "Quien viene por la red tiene que pasar las dos cerraduras: los permisos del recurso compartido y los de la carpeta. Si una de las dos dice no, la respuesta es no. Lo habitual es ser generoso en el recurso y preciso en la carpeta. También puedes ser preciso en los dos, como aquí, pero entonces cada cambio hay que hacerlo dos veces.\n\nEl grupo hizo el resto. Cuando empiece el próximo vendedor, nadie tendrá que tocar el servidor."
 },
 "p-scopefull": {
  "from": [
   "Sofia Brandt, directora de Finanzas",
   "Desde su teléfono, 08:10"
  ],
  "title": "Sesenta teléfonos nuevos",
  "body": "«Mi equipo dice *sin internet*. El de mi compañera funciona. Estamos sentadas una al lado de la otra, con el mismo cable.» Por teléfono te lee su dirección: `169.254.71.20`. El equipo es `WS-047`.\n\nEl viernes se conectaron en la sede central sesenta teléfonos de mesa nuevos. Allí las direcciones vienen del servidor DHCP `DC01`. El plan de la red está en `C:\\Reports\\ip-plan.txt`.",
  "key": "169.254: mira el servidor y sus existencias, y no el cable.",
  "expect": [
   [
    "Sofia tiene una dirección de la empresa y puede trabajar.",
    "`WS-047` sigue sin tener una dirección del servidor DHCP."
   ],
   [
    "También hay sitio para las próximas semanas: al menos 50 direcciones libres.",
    "El intervalo sigue siendo tan pequeño que el próximo dispositivo no recibirá dirección."
   ],
   [
    "Las direcciones fijas no se reparten.",
    "El intervalo llega ahora a las direcciones fijas. En unos días, una puerta y un equipo tendrán la misma."
   ]
  ],
  "direction": "Una dirección que empieza por 169.254 significa: he preguntado, y nadie me ha dado nada. Pregunta al servidor cuántas le quedan.",
  "debrief": "`169.254` es la dirección que Windows se da a sí mismo cuando nadie más lo hace. La compañera de al lado todavía tenía una antigua, y por eso parecía el problema de un solo equipo.\n\nEl plan permitía direcciones hasta la .200, y alguien había configurado solo una parte, hace mucho. Usaste lo que estaba previsto, y no sin más todo lo que estaba libre."
 },
 "p-twosites": {
  "from": [
   "Supervisión",
   "Alarma, 07:05"
  ],
  "title": "¿Quién está en la puerta?",
  "body": "«`https://portal.harborpine.example` no muestra el portal.» A las tres de la madrugada se reinició `WEB01` tras las actualizaciones. Desde entonces los visitantes ven una página azul con la palabra *IIS*.\n\nEn el mismo servidor, el `Default Web Site` se ejecuta en el puerto 80. El muelle de carga lo usa como página de estado, así que tiene que quedarse. La semana pasada un compañero probó en él «algo con HTTPS».",
  "key": "Dos sitios, un puerto: quita la reclamación, no solo el sitio.",
  "expect": [
   [
    "Los clientes vuelven a ver el portal.",
    "El sitio `Portal` no se ejecuta, o no responde."
   ],
   [
    "La página de estado del muelle de carga sigue funcionando.",
    "La página del puerto 80 ya no responde."
   ],
   [
    "Tras el próximo reinicio no habrá una carrera por la puerta.",
    "El `Default Web Site` sigue reclamando el puerto 443. Tras el próximo reinicio ganará el más rápido."
   ]
  ],
  "direction": "Intenta iniciar el sitio y lee la respuesta. Luego mira qué sitio tiene qué puerta.",
  "debrief": "La prueba era de la semana pasada, y no hizo daño, porque el portal ya estaba en la puerta. Solo el reinicio les dio a los dos la misma oportunidad, y el equivocado fue más rápido.\n\nMuchos fallos llevan días ahí cuando se notan. Tras un reinicio no preguntes solo qué cambió la actualización, sino también qué había cambiado alguien **antes**."
 },
 "p-biggerdisk": {
  "from": [
   "Mara Lindqvist, TI",
   "Chat, 09:30"
  ],
  "title": "El disco creció, la unidad no",
  "body": "«La unidad D: de `FS01` está llena otra vez. El equipo de virtualización duplicó anoche el disco virtual y cerró el ticket. Pero Windows sigue mostrando 1 TB, y la gente no puede guardar. ¿Puedes terminarlo? **Por favor, no interrumpas a nadie**, están todos trabajando en ella.»",
  "key": "Tres capas: disco, partición, volumen. Mira cuál no ha crecido.",
  "expect": [
   [
    "La unidad D: tiene el tamaño nuevo, unos 2 TB.",
    "La unidad D: sigue tan pequeña como antes."
   ],
   [
    "Es una sola unidad, y no una segunda al lado.",
    "Ahora hay una segunda unidad. Los usuarios siguen guardando en la llena."
   ],
   [
    "No se interrumpió a nadie, y no falta nada.",
    "Se reinició el servidor, o faltan datos."
   ]
  ],
  "direction": "Disco, partición, volumen: tres capas. La primera ya ha crecido.",
  "debrief": "El disco es el terreno, la partición es la valla, y el volumen es el jardín de dentro. El otro equipo había comprado más terreno. Nadie había movido la valla.\n\nAmpliar funciona mientras la gente trabaja. Reducir es otra historia, y requiere una copia de seguridad y una tarde. Y «ticket cerrado» solo es verdad si quien preguntó puede ver el resultado."
 },
 "p-nightfall": {
  "from": [
   "Turno de noche, Sucursal 2",
   "Correo, 06:10"
  ],
  "title": "Se cae todas las noches",
  "body": "«Vuelven a faltar los pedidos de la noche. Desde el jueves es lo mismo cada noche: hacia las dos y media se para, y a las seis alguien tiene que llamar a TI.»\n\nEl servicio `HarborGate` se ejecuta en `WEB01`. El proveedor conoce el error: en enero llegará una corrección. Hasta entonces nadie quiere levantarse a las dos y media. Windows puede ayudar con eso.",
  "key": "Reinícialo automáticamente y sigue buscando la causa.",
  "expect": [
   [
    "El servicio se ejecuta ahora.",
    "`HarborGate` no se ejecuta en `WEB01`."
   ],
   [
    "Cuando se cae, Windows lo vuelve a iniciar por sí mismo.",
    "Esta noche volverá a quedarse caído. Un servicio puede tener acciones de recuperación."
   ],
   [
    "El tipo de inicio es correcto, y no se reinició el servidor.",
    "El servicio no arranca solo, o reiniciaste el servidor entero."
   ]
  ],
  "direction": "Mira primero las horas en el registro. Luego pregunta qué hace hoy el servicio cuando falla.",
  "debrief": "Esto es una venda y no una cura, y tú conoces la diferencia: el proveedor tiene el ticket, la corrección tiene fecha, y hasta entonces falta un minuto en lugar de cuatro horas.\n\nSin el ticket en el proveedor, esto sería una trampa. Los servicios que se reinician en silencio cada noche se olvidan, hasta que un día el reinicio ya no ayuda. Por eso la entrada del registro se queda, y alguien la lee."
 },
 "p-sameaddress": {
  "from": [
   "Priya Nair, Ventas",
   "Chat, 10:40"
  ],
  "title": "La puerta y el equipo",
  "body": "«Se me corta la conexión y luego vuelve. Cada pocos minutos. Y el portero dice que a veces el portón del almacén no se abre. Una cosa no tiene que ver con la otra, ¿verdad?»\n\nSu equipo es `WS-033`. La lista de dispositivos con direcciones fijas es `C:\\Reports\\fixed-devices.txt`. El servidor DHCP es `DC01`.",
  "key": "Conflicto de direcciones: primero excluir, después renovar, y anotar los dispositivos fijos en el plan.",
  "expect": [
   [
    "El equipo de Priya tiene otra dirección, una del intervalo de la empresa.",
    "`WS-033` sigue teniendo la dirección de la puerta."
   ],
   [
    "El servidor DHCP ya no repartirá la dirección de la puerta.",
    "El próximo equipo podría recibir otra vez `10.20.10.33`."
   ],
   [
    "Sigue recibiendo su dirección automáticamente.",
    "Le diste una dirección fija. Así empezó este problema."
   ]
  ],
  "direction": "Su equipo ha anotado quién es el otro. Primero cierra el hueco en el servidor y luego renueva la dirección.",
  "debrief": "La pregunta de si dos cosas raras van juntas es la mejor que puede hacer un usuario. Dos dispositivos con la misma dirección se turnan. A veces gana el equipo, a veces el portón.\n\nEl orden era importante. Si renuevas primero, el servidor puede volver a dar la misma dirección. Y el verdadero error lo cometió un cerrajero amable que tomó una dirección que parecía libre."
 },
 "p-rdpworld": {
  "from": [
   "El auditor",
   "Hallazgo 7, medio"
  ],
  "title": "Escritorio remoto para todos",
  "body": "«Los servidores `FS01`, `WEB01` y `PRN01` aceptan Escritorio remoto (puerto 3389) desde cualquier equipo de la empresa. Una sola contraseña robada en el almacén basta para plantarse ante ellos.»\n\nEscritorio remoto debe quedarse, pero solo para la red de administración `10.20.0.0/24`. Tú trabajas en ella.",
  "key": "Permitir no basta. ¿Permitir a quién? Prueba desde dentro y desde fuera.",
  "expect": [
   [
    "Los administradores todavía pueden conectarse a los tres.",
    "También has dejado fuera a los administradores: desde `ADM01`, el puerto 3389 ya no responde en al menos un servidor."
   ],
   [
    "Los equipos de los usuarios no pueden, ni aquí ni en la sucursal.",
    "Al menos un servidor sigue aceptando Escritorio remoto desde los equipos de los usuarios."
   ],
   [
    "Los archivos, la impresión y el portal no se vieron afectados.",
    "Algo que los usuarios necesitan está ahora bloqueado, o hay un cortafuegos apagado."
   ]
  ],
  "direction": "La regla ya existe. Solo que no dice quién puede venir.",
  "debrief": "No necesitabas una regla nueva ni una regla de bloqueo. La que había solo recibió una segunda condición: desde dónde. Ese es el campo más infravalorado del cortafuegos de Windows.\n\nProbaste en las dos direcciones: que tú todavía puedes entrar y que los demás no. Una prueba que mira solo una de las dos no demuestra nada."
 },
 "p-logforgets": {
  "from": [
   "El informe del incidente del mes pasado",
   "Recomendación 3 de 9"
  ],
  "title": "El registro que solo conoce el ayer",
  "body": "«Cuando preguntamos a los servidores quién había iniciado sesión el martes, solo recordaban el jueves. El registro `Security` está limitado a 20 MB, y las entradas más antiguas se sobrescriben. Debería ser de **1 GB** en cada servidor.»\n\nSe trata de `DC01`, `DC02`, `FS01`, `WEB01` y `PRN01`. Lo que hay ahora en los registros todavía hace falta para la investigación.",
  "key": "Los registros son para el día en que los necesitas. Dales tamaño antes de ese día.",
  "expect": [
   [
    "En los cinco servidores, el registro `Security` puede crecer hasta al menos 1 GB.",
    "Al menos en un servidor, el registro `Security` sigue siendo pequeño."
   ],
   [
    "El límite es sensato. Un registro no debe llenar el disco.",
    "Le permitiste al registro más de 8 GB. Un día los ocupará."
   ],
   [
    "Las entradas que hay no se han borrado.",
    "Se vació un registro. La investigación lo necesitaba."
   ]
  ],
  "direction": "Hay una herramienta antigua para registros que sabe leer un ajuste y ponerlo. Cuenta en bytes.",
  "debrief": "Veinte megabytes desaparecen en cuestión de horas en un controlador de dominio con mucho trabajo. El ataque fue el martes, alguien lo notó el viernes, y la memoria del servidor empezaba el jueves.\n\nUn gigabyte por servidor cuesta menos que un minuto del consultor que lo pide después. En las empresas grandes, los registros se envían además a un lugar central, porque un intruso con permisos suficientes puede borrarlos en el propio equipo."
 },
 "p-autostart": {
  "from": [
   "Lucia Santos, Sucursal 2",
   "Teléfono, 07:15"
  ],
  "title": "Uno no se despertó",
  "body": "«No funciona ninguna impresora, en toda la sucursal. En la planta de mi prima, en la sede central, tampoco.» Durante la noche hubo un breve corte de corriente. El host `HV01` volvió solo, y con él la mayoría de las máquinas virtuales.\n\n`TEST01` debe estar apagada.",
  "key": "Repara dos veces: una para hoy y otra para la próxima vez.",
  "expect": [
   [
    "El servidor de impresión está en marcha y se llega a él.",
    "No se llega a `PRN01`."
   ],
   [
    "Tras el próximo corte de corriente volverá solo.",
    "Tras el próximo corte de corriente, `PRN01` volverá a quedarse apagado."
   ],
   [
    "Las demás máquinas se dejaron en paz.",
    "Reiniciaste o cambiaste una máquina que no tenía nada que ver, o ahora `TEST01` está en marcha."
   ]
  ],
  "direction": "Un servidor que no responde a un ping tiene un host, y el host sabe más.",
  "debrief": "Iniciarlo fue una línea. La más valiosa fue la otra. Alguien había puesto una vez `Nothing`, seguramente durante un traslado, y nunca había importado, porque el host nunca se había quedado sin corriente.\n\nEste es el patrón de todas las buenas reparaciones: primero la gente puede volver a trabajar, y luego preguntas por qué pudo pasar, y cierras eso también."
 },
 "p-certlist": {
  "from": [
   "Mara Lindqvist, TI",
   "Después de un domingo desagradable"
  ],
  "title": "Nunca más en domingo",
  "body": "«Nunca nos ha sorprendido un certificado que teníamos en una lista. Así que hagamos la lista. ¿Qué certificados de nuestros servidores caducan **en los próximos 60 días**?»\n\nLos servidores son `DC01`, `DC02`, `FS01`, `WEB01` y `PRN01`. Los certificados de un equipo están en la unidad `Cert:\\LocalMachine\\My`. Escribe por favor `C:\\Reports\\certificates.csv` con las columnas `Server`, `Subject` y `NotAfter`, el más urgente primero.",
  "key": "Las fechas van en una lista, y la lista va en una programación.",
  "expect": [
   [
    "La lista contiene exactamente los tres certificados que caducan en los próximos 60 días.",
    "`C:\\Reports\\certificates.csv` no contiene exactamente los certificados que caducan en los próximos 60 días."
   ],
   [
    "Cada línea dice en qué servidor está el certificado.",
    "La columna `Server` falta o está mal."
   ],
   [
    "El más urgente está arriba.",
    "La lista no está ordenada por fecha."
   ]
  ],
  "direction": "Los certificados parecen archivos de una unidad, y tienen una propiedad con la fecha. El nombre del servidor viene con la respuesta.",
  "debrief": "Nadie olvida un certificado por pereza. Simplemente, una fecha dentro de doce meses no llama a nadie. Una lista sí, si llega sola cada lunes.\n\nDos de los tres se habrían olvidado: todos piensan en el portal, pero no en el servidor de impresión."
 },
 "p-newname": {
  "from": [
   "Recursos Humanos",
   "Solicitud, aprobada por TI"
  ],
  "title": "Una dirección nueva en la web",
  "body": "«El nuevo manual del empleado debería estar disponible en `http://handbook.harborpine.example` a partir de mañana, para todos dentro de la empresa.»\n\nLos archivos ya están en `WEB01`, en `C:\\inetpub\\handbook`. La página puede usar el puerto 80, como la página de estado, que tiene que quedarse. Lo mejor es crear un nombre de la empresa como alias (CNAME) que apunte a `WEB01`, como los demás.",
  "key": "El DNS lleva a la casa, y el nombre de host lleva a la puerta correcta.",
  "expect": [
   [
    "Todos pueden abrir el manual por su nombre, también desde la sucursal.",
    "`http://handbook.harborpine.example` no muestra el manual."
   ],
   [
    "El nombre es un alias, así que sobrevive a un cambio de dirección.",
    "En el DNS, `handbook` no es un alias de `WEB01`."
   ],
   [
    "El portal y la página de estado siguen funcionando.",
    "Una de las páginas existentes ya no funciona."
   ]
  ],
  "direction": "Dos cosas: el nombre tiene que llevar al servidor, y el servidor tiene que saber qué mostrar con ese nombre.",
  "debrief": "Dos sitios en el mismo puerto no son un conflicto, mientras se puedan distinguir por el nombre. El navegador dice cuál quiere, en la línea `Host` de su petición. Así un solo servidor lleva cientos de sitios web.\n\nY un alias en vez de una dirección: cuando `WEB01` se mude un día, cambias un registro, y todos los nombres van detrás."
 },
 "p-patchlist": {
  "from": [
   "El servicio nacional de alertas",
   "Rojo, 12:00"
  ],
  "title": "¿A cuáles les falta?",
  "body": "«Se está explotando activamente una vulnerabilidad de Windows. La actualización `KB5070011` la cierra.» Todas las páginas de noticias hablan de ello, y la dirección pregunta: ¿estamos a salvo?\n\nLa respuesta honrada necesita una lista. Comprueba `DC01`, `DC02`, `FS01`, `WEB01`, `PRN01` y `HV01`, y escribe los nombres de los servidores a los que les **falta** la actualización en `C:\\Reports\\missing.txt`. Un nombre por línea, nada más. Los servidores se actualizarán esta noche, no ahora.",
  "key": "Responde a la alarma con una lista: cuáles, cuántos, para cuándo.",
  "expect": [
   [
    "La lista nombra exactamente los servidores a los que les falta la actualización.",
    "`C:\\Reports\\missing.txt` no contiene exactamente los servidores sin `KB5070011`."
   ],
   [
    "Preguntaste a los seis, y no adivinaste.",
    "Tus comandos no muestran que preguntaras a los servidores por sus actualizaciones."
   ],
   [
    "Ningún servidor se reinició en mitad del día.",
    "Un servidor se reinició en horario de trabajo."
   ]
  ],
  "direction": "Si la actualización no está, el comando responde con un error o con nada. Convierte eso en un filtro.",
  "debrief": "«¿Estamos a salvo?» es una pregunta de sí o no, y la única buena respuesta es una lista con una hora. *A dos de seis les falta, la recibirán esta noche a las diez.* Con esa frase, una dirección puede vivir.\n\nCuidado con la tercera posibilidad: un servidor que no responde. No está ni a salvo ni en peligro, es desconocido, y también va en la lista."
 },
 "p-ghostjobs": {
  "from": [
   "Mara Lindqvist, TI",
   "Viernes, su último día"
  ],
  "title": "El hombre que aún trabaja de noche",
  "body": "«Jordan Hale se va hoy, y tengo que cerrar su cuenta `j.hale`. La última vez que se fue alguien, las listas de precios dejaron de llegar una semana, porque un trabajo se ejecutaba a su nombre.»\n\nMira primero en `FS01`, `WEB01` y `PRN01`: **tareas programadas** y **servicios**. Lo que se ejecute a su nombre debe ejecutarse a partir de ahora como `SYSTEM` (servicios: `LocalSystem`). Después cierra la cuenta.",
  "key": "Antes de que se vaya una cuenta, pregunta qué se sigue ejecutando a su nombre.",
  "expect": [
   [
    "Ya no se ejecuta ninguna tarea programada a su nombre, y no falta ninguna.",
    "Una tarea sigue ejecutándose como `j.hale`, o ya no existe."
   ],
   [
    "Ya no se ejecuta ningún servicio a su nombre, y el servicio funciona.",
    "En `PRN01`, un servicio sigue ejecutándose como `j.hale`, o se ha detenido."
   ],
   [
    "Su cuenta está cerrada.",
    "La cuenta `j.hale` sigue abierta."
   ],
   [
    "Miraste primero y cerraste la cuenta después.",
    "Cerraste la cuenta mientras los trabajos aún se ejecutaban a su nombre."
   ]
  ],
  "direction": "Las tareas y los servicios saben a nombre de quién se ejecutan. Pregunta a los tres servidores por ambas cosas.",
  "debrief": "Jordan no hizo nada malo. Construyó algo útil, deprisa, con la cuenta que tenía. En todas las empresas hay trabajos que se paran cuando alguien se va, y normalmente nadie lo nota antes de fin de mes.\n\n`SYSTEM` es la respuesta sencilla. La mejor es una cuenta propia para cada trabajo, solo con los permisos que necesita, o una **cuenta de servicio administrada de grupo**, cuya contraseña no conoce nadie, porque Windows la cambia por sí mismo."
 }
};
