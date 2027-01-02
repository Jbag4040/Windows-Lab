/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter p4, es. The fields are explained at fill() in js/i18n.js.
export default {
 "p-ransom": {
  "from": [
   "Sofia Brandt, directora de Finanzas",
   "Teléfono, 08:12"
  ],
  "title": "Archivos con una terminación nueva",
  "body": "«Nuestros archivos tienen una terminación rara, `.locked`, y no se abre ninguno. Y en la carpeta hay un archivo de texto que dice *read me now*. Mientras hablo con usted, ya hay otro más.»\n\nLos archivos están en `FS01`, en `D:\\Shares\\Finance`. En la unidad `E:` están las copias de las últimas noches. En algún lugar de la empresa, un equipo está trabajando muchísimo en este momento, y va cada vez más deprisa mientras lees.",
  "key": "Aislar, bloquear la cuenta, guardar las pruebas, restaurar. En este orden.",
  "expect": [
   [
    "El equipo que lo hace ya no llega al servidor de archivos.",
    "El equipo infectado (`WS-021`) sigue conectado y puede continuar."
   ],
   [
    "La cuenta utilizada no puede hacer nada de momento.",
    "La cuenta de Daniel Okafor sigue activa con la misma contraseña."
   ],
   [
    "Los archivos de Finanzas han vuelto y se pueden leer.",
    "Al menos un archivo de Finanzas sigue faltando o cifrado."
   ],
   [
    "Las pruebas siguen ahí: el mensaje de los chantajistas y el programa del equipo.",
    "El mensaje ha desaparecido, o se vació un registro de eventos. La policía y la aseguradora los pedirán."
   ],
   [
    "`C:\\Reports\\incident.txt` dice lo que sabes: `Source:`, `Account:`, `Contained:` y `Restored:`.",
    "El informe `C:\\Reports\\incident.txt` falta, está incompleto o no nombra el equipo."
   ]
  ],
  "direction": "El servidor de archivos sabe quién tiene los archivos abiertos. Primero páralo, después restaura. En el otro orden, lo alimentas.",
  "debrief": "El orden lo decidió todo. La lista oficial de CISA empieza por el mismo paso: averiguar qué sistemas están afectados y **aislarlos** enseguida. Desconecta el equipo de la red y déjalo encendido, porque su memoria puede contener la clave y la prueba.\n\nLuego la cuenta, luego el camino de vuelta, y solo entonces las preguntas. Quien restaura primero ve cómo se cifran también los archivos recién recuperados.\n\nEsta empresa pudo sonreír ante el mensaje por una sola razón: la copia era buena, y estaba fuera del alcance de la cuenta de un contable."
 },
 "p-nonames": {
  "from": [
   "Todo el mundo",
   "07:25, todos los teléfonos a la vez"
  ],
  "title": "Nada tiene nombre",
  "body": "«No funciona nada.» Esta vez es verdad. Ni portal, ni unidades, ni inicio de sesión, ni internet, ni impresión. Intentas conectarte a un servidor y lees: no se puede resolver el nombre. Ningún nombre, en ninguna máquina.\n\nEn la pared junto a tu mesa cuelga una hoja que alguien imprimió hace años: `DC01 10.20.0.10`, `DC02 10.20.0.11`, `FS01 10.20.0.20`, `WEB01 10.20.0.30`, `HV01 10.20.0.40`, `PRN01 10.20.0.50`. `DC01` es una máquina virtual en `HV01`, y `DC02` es una máquina aparte.\n\nA la comunicación remota de PowerShell no le gustan las direcciones sin nombre. Quiere la dirección en la lista de hosts de confianza (`Set-Item WSMan:\\localhost\\Client\\TrustedHosts`), y quiere tus credenciales.",
  "key": "Era el DNS. Trabaja con direcciones, y comprueba el repuesto antes de necesitarlo.",
  "expect": [
   [
    "Los nombres vuelven a funcionar, en la sede central y en la sucursal.",
    "Los equipos siguen sin poder resolver nombres."
   ],
   [
    "`DC01` vuelve a estar en marcha.",
    "La máquina virtual `DC01` sigue apagada."
   ],
   [
    "**Los dos** controladores de dominio responden preguntas de DNS, y lo harán también tras un reinicio.",
    "Uno de los dos servidores DNS no se ejecuta, o no arrancará solo. Entonces el próximo fallo aislado volverá a tumbarlo todo."
   ],
   [
    "La lista de hosts de confianza no se queda abierta de par en par.",
    "TrustedHosts en `ADM01` contiene `*`. Para una emergencia es comprensible. Para mañana no."
   ]
  ],
  "direction": "Si los nombres no funcionan, trabaja con números. ¿Cuál de los dos controladores está vivo, y por qué no responde?",
  "debrief": "`DC01` se cayó a las 07:20. Debería haber sido un suceso pequeño, porque hay un segundo. Pero en `DC02` alguien había deshabilitado el servicio DNS 19 días antes, y nadie lo había notado, porque `DC01` respondía a todo. Dos redes de seguridad, y una de ellas llevaba semanas en el suelo.\n\nLas mayores caídas rara vez son un gran fallo. Son uno pequeño que se encuentra con otro más antiguo y silencioso. Prueba la rueda de repuesto. Y deja la hoja en la pared, en papel."
 },
 "p-timeroot": {
  "from": [
   "Planificación de producción, luego todos",
   "08:00"
  ],
  "title": "El reloj de todos",
  "body": "Todos los relojes de la empresa van once minutos adelantados, y los clientes lo notaron antes que vosotros: los tokens caducan antes de ser válidos, y el banco rechaza las transferencias de Finanzas porque «vienen del futuro». Los equipos que corriges a mano vuelven a ir mal al cabo de un rato.\n\nEn un dominio, los equipos preguntan a un controlador, y los controladores preguntan a `DC01`. `DC01` debería preguntar a una fuente fiable de internet, `0.pool.ntp.org`. Es una máquina virtual en `HV01`. El viernes, `HV01` recibió una placa base nueva.",
  "key": "La hora tiene una raíz. Repárala ahí, y corta el hilo que la une al host.",
  "expect": [
   [
    "El reloj de `DC01` va bien.",
    "El reloj de `DC01` sigue mal."
   ],
   [
    "`DC01` toma la hora de una fuente de verdad, no de su host.",
    "`DC01` sigue sin preguntar a una fuente de hora externa."
   ],
   [
    "El host ya no corrige el reloj de `DC01`.",
    "Hyper-V sigue sincronizando el reloj de `DC01` con el suyo. El error volverá en un minuto."
   ],
   [
    "El servicio de hora se ejecuta en los dos controladores.",
    "El servicio de hora no se ejecuta en un controlador de dominio."
   ]
  ],
  "direction": "Sigue la hora hacia arriba: ¿quién pregunta a quién? Arriba del todo, dos fuentes se disputan el mismo reloj.",
  "debrief": "La hora baja desde una sola máquina: el controlador con la función de emulador de PDC. Si ese va mal, van mal todos, juntos y en perfecto acuerdo. Por eso el inicio de sesión seguía funcionando: Kerberos compara los relojes entre sí, y no con el sol.\n\nHyper-V da a sus máquinas su propia hora, un servicio amable para las corrientes. Para la raíz del dominio crea un círculo. Microsoft aconseja desactivarlo ahí e indicar una fuente de hora de verdad."
 },
 "p-replication": {
  "from": [
   "El servicio de asistencia",
   "10:15"
  ],
  "title": "Dos verdades",
  "body": "«Esto va a sonar raro. He restablecido la contraseña de un usuario. En algunos equipos funciona la nueva, en otros solo la antigua. El empleado nuevo de ayer existe en la sede central y no existe en la sucursal. Y Priya está en el grupo *y* no está en el grupo, depende de a quién pregunte.»\n\nDurante el fin de semana, un consultor «reforzó» los servidores. Su informe tiene 40 páginas. El cortafuegos tiene que seguir activo, los auditores insisten, y tienen razón.",
  "key": "Dos respuestas a una pregunta: comprueba la replicación.",
  "expect": [
   [
    "Los dos controladores pueden volver a hablar entre sí.",
    "La replicación entre `DC01` y `DC02` sigue fallando."
   ],
   [
    "Han llegado los cambios de los dos últimos días.",
    "La conexión está ahí, pero desde entonces no se ha copiado nada. No dejes al azar cuándo ocurre."
   ],
   [
    "El cortafuegos de `DC02` está activo.",
    "Apagaste el cortafuegos de un controlador de dominio. El problema era la regla, y no el cortafuegos."
   ],
   [
    "Los dos controladores pasan su examen.",
    "Nadie ha examinado `DC02` tras la reparación (`dcdiag`), o uno de sus servicios está detenido."
   ]
  ],
  "direction": "Dos respuestas a la misma pregunta, según a quién preguntes. ¿Cuándo hablaron los dos por última vez, y qué hay entre ellos?",
  "debrief": "El informe lo llamaba «RPC heredado». Es el puerto por el que los controladores de dominio llevan 25 años copiándose los cambios, y siguen haciéndolo. La regla no era mala. Nadie había preguntado qué depende de ella.\n\nSi los controladores no se hablan durante más de unos 180 días, ya no deben volver a hablarse nunca. Por eso la replicación debe estar en la comprobación semanal. Reforzar es correcto y necesario, y es un cambio como cualquier otro: probado en una máquina, con una lista de lo que después debe seguir funcionando."
 },
 "p-massdisable": {
  "from": [
   "Todos los que no son de TI",
   "08:10"
  ],
  "title": "Han despedido a todo el mundo",
  "body": "«Su cuenta se ha deshabilitado. Consulte al administrador del sistema.» La recepción, el almacén, Finanzas, Ventas. La directora de Finanzas está en tu puerta y quiere saber si hay algo que deberían contarle.\n\nA las 07:48 pasó algo. Tu aprendiz propone: `Get-ADUser -Filter * | Enable-ADAccount`. Sería rápido. También recuperaría a todos los que alguna vez dejaron la empresa.",
  "key": "Deshaz según el registro, no según la intuición. Y dale a cada script un punto en el que se pare.",
  "expect": [
   [
    "Los cinco empleados pueden volver a trabajar: Priya, Daniel, Sofia, Tomas y Lucia.",
    "Al menos una de las cinco cuentas sigue deshabilitada. Si ya la habías habilitado: algo la ha vuelto a deshabilitar."
   ],
   [
    "Jordan Hale, que se fue en octubre, sigue fuera.",
    "La cuenta de Jordan Hale está activa. Dejó la empresa en octubre."
   ],
   [
    "Lo que lo hizo no puede volver a hacerlo dentro de una hora.",
    "El trabajo que causó esto sigue activo, y se ejecuta cada hora."
   ],
   [
    "`C:\\Reports\\hr-sync.txt` lo explica a quienes no estaban: `Cause:`, `Effect:`, `Fix:`, `Prevention:`.",
    "El informe `C:\\Reports\\hr-sync.txt` falta o está incompleto."
   ]
  ],
  "direction": "El registro de seguridad de `DC01` conoce cada cuenta deshabilitada, la hora y **quién lo hizo**. Primero para la causa, luego deshaz exactamente esa lista.",
  "debrief": "La lista de Recursos Humanos había llegado vacía. El script preguntó «¿quién no está en la lista?» y recibió la respuesta: todos. Hizo exactamente lo que le dijeron, deprisa y sin dudar. Eso es lo que hace la automatización.\n\nLa reparación usó el registro y no la memoria. Nombra las cinco cuentas y las separa de la que se deshabilitó en octubre por un buen motivo. La prevención es una línea: si la lista está vacía, o si fueran a cambiar más de un puñado de cuentas, para y pregunta a una persona."
 },
 "p-nightadmin": {
  "from": [
   "Mara Lindqvist, TI",
   "De camino al trabajo, 08:12"
  ],
  "title": "03:12",
  "body": "«Nuestro sistema me ha avisado de que creé una cuenta anoche a las 03:12. A las 03:12 estaba durmiendo. Todavía no he tocado nada, voy en el autobús. Llevo el portátil conmigo. ¿Puedes empezar tú?»\n\nEl mensaje menciona la cuenta `helpdesk01`. Los registros están en `DC01`, y Mara dice: «Si yo fuera ellos, habría ido primero al servidor web. Se puede llegar a él desde fuera.» Da por hecho que todo lo que tocaron sigue abierto.",
  "key": "Cuentas, sesiones, llamadas de vuelta: cierra las tres, y conserva los registros.",
  "expect": [
   [
    "La cuenta ajena ya no puede hacer nada.",
    "`helpdesk01` sigue activa, o sigue siendo miembro de `Domain Admins`."
   ],
   [
    "La cuenta robada tiene una contraseña nueva.",
    "La cuenta que los intrusos usaron primero sigue teniendo la contraseña que ellos conocen."
   ],
   [
    "No hay nadie ajeno con la sesión iniciada en `WEB01`.",
    "En `WEB01` sigue en marcha una sesión o un programa de los intrusos."
   ],
   [
    "No tienen forma de volver por sí mismos.",
    "En `WEB01`, algo los vuelve a llamar cada hora."
   ],
   [
    "Las huellas están intactas.",
    "Los registros que demuestran el ataque han desaparecido."
   ],
   [
    "`C:\\Reports\\intrusion.txt` tiene una `Timeline:`, las `Accounts:`, los `Systems:` y lo que queda `Open:`.",
    "El informe `C:\\Reports\\intrusion.txt` falta, o no nombra la cuenta y el servidor."
   ]
  ],
  "direction": "Recorre su camino: ¿quién creó la cuenta, desde dónde inició sesión esa persona, y qué dejó allí? Tres cosas los mantienen dentro: cuentas, sesiones y algo que los vuelve a llamar.",
  "debrief": "Una vez dentro, los intrusos ya no tienen prisa. Se instalan: una cuenta con un nombre aburrido, una tarea que suena a Windows, una sesión que se queda abierta. Si solo deshabilitas la cuenta, quedan dos de las tres.\n\nSacar a Mara de `Domain Admins` para el trabajo diario sería la siguiente decisión. Una cuenta corriente que además es administradora convierte una contraseña robada en una empresa robada.\n\nLo has contenido, y no ha terminado. Un servidor en el que alguien fue administrador durante cinco horas se reconstruye, no se limpia."
 },
 "p-shares": {
  "from": [
   "Toda la sede central",
   "07:15"
  ],
  "title": "Todos los archivos, ninguna puerta",
  "body": "El disco del sistema de `FS01` murió durante la noche. El compañero de guardia ha instalado Windows en uno nuevo y ha conectado el disco de datos. «Están todos los archivos, lo he comprobado. A las cinco me fui a la cama.»\n\nLos archivos están ahí, y nadie puede llegar a ellos. Los recursos compartidos estaban guardados en el registro del disco de sistema antiguo. En tu equipo hay una lista de octubre: `C:\\Reports\\shares-2026.csv`.",
  "key": "Los recursos compartidos viven en el registro. Expórtalos en un día tranquilo.",
  "expect": [
   [
    "Existen los tres recursos compartidos, con sus nombres y carpetas de antes.",
    "Al menos uno de los tres recursos compartidos falta o lleva a la carpeta equivocada."
   ],
   [
    "Finanzas puede trabajar en su carpeta, y solo Finanzas.",
    "Finanzas no puede cambiar sus archivos, u otros pueden leerlos."
   ],
   [
    "El acceso a los recursos compartidos es el de la lista.",
    "Los permisos de los recursos compartidos no coinciden con la lista."
   ],
   [
    "Los archivos y sus propios permisos no se cambiaron.",
    "Se cambiaron los permisos de las propias carpetas. No estaban dañados."
   ]
  ],
  "direction": "La lista te dice todo lo que el registro ha olvidado. Crea los recursos compartidos como dice, y prueba con alguien que debe entrar y con alguien que no debe.",
  "debrief": "Los permisos de los archivos se guardan en el disco de datos, junto a los archivos. Los recursos compartidos se guardan en el registro del servidor. Cuando muere el disco del sistema, uno de los dos sobrevive.\n\nLa lista de octubre salvó la mañana. Hacerla costó una línea: `Get-SmbShare | Get-SmbShareAccess | Export-Csv`. Las copias de seguridad salvan datos. La documentación salva las cosas que no están en ningún archivo."
 },
 "p-switch": {
  "from": [
   "Lucia Santos, Sucursal 2",
   "Desde su teléfono particular, 07:20"
  ],
  "title": "El conmutador lo olvidó todo",
  "body": "«Se fue la luz diez minutos. Ahora ha vuelto, todas las luces están encendidas, y no funciona nada: ni los dos equipos ni la impresora de etiquetas. El camión llega a las nueve.»\n\nEl conmutador `SW-BR2` responde. Su registro dice que ha cargado una configuración de agosto del año pasado. Entre tus informes está `C:\\Reports\\sw-br2-ports.txt`, que es mucho más reciente.",
  "key": "Lo que no se guarda existe hasta el próximo corte de corriente.",
  "expect": [
   [
    "Se llega a los dos equipos y a la impresora de etiquetas.",
    "Sigue sin poderse llegar al menos a uno de los tres dispositivos de la sucursal."
   ],
   [
    "La línea con la sede central no se tocó.",
    "Se cambió el enlace ascendente del conmutador."
   ],
   [
    "El próximo corte de corriente será aburrido.",
    "No se guardó la configuración. Lo has reparado hasta el próximo corte de corriente."
   ]
  ],
  "direction": "Compara lo que el conmutador dice de sus puertos con lo que dice el documento.",
  "debrief": "Un conmutador tiene dos configuraciones: la que está en marcha y la que carga al arrancar. Durante quince meses, la gente había cambiado la primera y nunca la había guardado. Todo funcionaba, hasta que se fue la luz. En los foros de los fabricantes esta pregunta sale una y otra vez, y la primera respuesta es siempre: ¿la guardaste?\n\n`write memory` al final de cada cambio, y una copia de la configuración en otro sitio."
 },
 "p-lockout": {
  "from": [
   "Tu compañero Jonas",
   "En tu mesa, muy pálido, 11:30"
  ],
  "title": "La regla que dejó fuera a su autor",
  "body": "«Había una dirección de `203.0.113.0/24` que no paraba de explorar nuestro servidor web. Quise bloquear esa red en `WEB01`. Tenía el plan de red abierto al lado, y creo que copié la línea equivocada. Mi sesión se congeló. Desde la red de servidores ya no entra nadie, y no me atrevo a reiniciarlo.»\n\nPara los clientes el portal sigue funcionando. `WEB01` es una máquina virtual en `HV01`, y el camino por el host no necesita la red.",
  "key": "Antes de bloquear, planifica el camino de vuelta. Y conoce la puerta que no necesita red.",
  "expect": [
   [
    "`WEB01` se puede volver a administrar desde `ADM01`.",
    "`ADM01` sigue sin poder conectarse a `WEB01`."
   ],
   [
    "La red que él quería está bloqueada.",
    "El explorador de `203.0.113.0/24` todavía llega al servidor web. La tarea original no está hecha."
   ],
   [
    "El cortafuegos está activo, y el portal nunca se interrumpió.",
    "El cortafuegos está apagado, se reinició el servidor, o el portal no responde."
   ]
  ],
  "direction": "Entra por el host. Allí, busca reglas que bloqueen, y mira qué direcciones bloquean.",
  "debrief": "Todo el que administra cortafuegos a distancia ha hecho esto una vez, y quien dice que no lleva poco tiempo. Una regla que bloquea gana a cualquier regla que permite.\n\nHay una protección sencilla: antes de un cambio arriesgado, planifica el camino de vuelta. Una tarea programada que quite la regla en diez minutos cuesta una línea. Si todavía puedes entrar, eliminas la tarea. Si no, te tomas un café y esperas.\n\nY sé amable con Jonas. Vino a verte a los dos minutos, y no a las dos horas."
 },
 "p-growing": {
  "from": [
   "Supervisión",
   "Alarma, 15:52"
  ],
  "title": "El disco que se llena mientras lo miras",
  "body": "«`WEB01`: 14 GB libres en C:.» Dos minutos después: «12 GB». Luego: «11 GB». No hace falta calculadora para ver cómo acaba esto, y el portal vive en esa unidad.\n\nCada comando que escribes lleva un poco de tiempo, y el disco no espera.",
  "key": "Primero el grifo, luego el cubo.",
  "expect": [
   [
    "El disco ya no se llena más.",
    "Lo que llena el disco sigue trabajando."
   ],
   [
    "Hay al menos 60 GB libres en C:.",
    "Todavía hay muy poco sitio en C:."
   ],
   [
    "No vuelve a empezar tras el próximo reinicio.",
    "Tras el próximo reinicio empezará otra vez."
   ],
   [
    "El portal funciona, y sus propios registros están completos.",
    "El portal no responde, o también se borraron sus registros de visitantes."
   ]
  ],
  "direction": "Si una barca se está llenando, no empiezas por el cubo. ¿Qué archivo crece, y quién lo escribe?",
  "debrief": "Borrar el archivo primero te habría dado 71 GB, una falsa sensación de seguridad y la próxima alarma a la hora de cenar. Así que: busca el archivo más grande con la fecha más reciente, busca el proceso que lo escribe, para el proceso, deshabilita el servicio, y luego limpia.\n\nEl proveedor había activado un seguimiento detallado para una prueba, con un amable recordatorio de volver a desactivarlo. Los recordatorios de un registro de eventos no los lee nadie."
 },
 "p-hostpatch": {
  "from": [
   "El compañero del turno de noche",
   "Relevo, 07:30"
  ],
  "title": "En marcha, sano, inalcanzable",
  "body": "«El host `HV01` recibió controladores de red nuevos. Todo en verde. Todas las máquinas virtuales están en marcha, las he comprobado.» Tiene razón. Están en marcha. Y aun así `FS01`, `PRN01` y `WEB01` no responden, y suenan los teléfonos.\n\n`DC01` está en el mismo host, y funciona. Los servidores de Harborpine van en la VLAN 20.",
  "key": "En marcha no es accesible. Compara el que funciona con los que no.",
  "expect": [
   [
    "Se vuelve a llegar a `FS01`, `PRN01` y `WEB01`.",
    "Al menos uno de los tres servidores sigue sin responder."
   ],
   [
    "Los usuarios lo notan: archivos, impresión y el portal.",
    "Desde los equipos de los usuarios sigue faltando uno de los servicios."
   ],
   [
    "No se reinició ninguna máquina para ello.",
    "Se reinició un servidor. Por dentro no le pasaba nada."
   ],
   [
    "`DC01` está donde estaba.",
    "También cambiaste la red de `DC01`, que era el único que funcionaba."
   ]
  ],
  "direction": "Una máquina funciona y tres no, en el mismo host. Compara las cuatro: ¿a qué conmutador están conectadas, y en qué VLAN están?",
  "debrief": "Una máquina virtual tiene un cable virtual. Tras la actualización de los controladores, el conmutador se había creado de nuevo, y dos cables estaban tirados en el suelo. El tercero estaba enchufado en el conmutador correcto, en la VLAN equivocada. Por dentro, a las máquinas no les pasaba nada, así que un reinicio no habría cambiado nada.\n\n«En marcha» es el estado de la máquina, y no el del servicio. Tras un mantenimiento, prueba lo que usan los usuarios: un archivo, una página, una impresión."
 },
 "p-friday": {
  "from": [
   "Cuatro tickets en seis minutos",
   "Viernes, 16:40"
  ],
  "title": "Viernes, 16:40",
  "body": "«El portal está caído.» «Han desaparecido todas las unidades compartidas.» «No puede imprimir nadie.» Y la supervisión añade: «`DC02`: el DNS no responde.» Tu tren sale a las 17:30.\n\nCuatro sistemas, cuatro equipos, cuatro comienzos de una reunión. En las últimas semanas has visto que varios fallos en el mismo minuto rara vez tienen varias causas. Si los reparas uno a uno, sé rápido, y prepárate para hacerlo otra vez.",
  "key": "Cuatro fallos, un minuto, una causa. Párala, repáralo todo, comprueba los silenciosos, anótalo.",
  "expect": [
   [
    "El portal, las unidades compartidas y la impresión funcionan para los usuarios.",
    "Al menos uno de los tres servicios sigue faltando. Si ya había vuelto: algo lo ha parado otra vez."
   ],
   [
    "El segundo servidor DNS vuelve a responder.",
    "El servicio DNS de `DC02` no se ejecuta."
   ],
   [
    "Todos los servicios afectados vuelven a arrancar solos, también los silenciosos.",
    "Al menos un servicio sigue deshabilitado. Se tocaron seis, y solo cuatro hicieron sonar un teléfono."
   ],
   [
    "La causa está desactivada.",
    "La causa común sigue activa, y volverá a golpear dentro de una hora."
   ],
   [
    "`C:\\Reports\\friday.txt` cuenta la historia: `Cause:`, `Effect:`, `Fix:`, `Prevention:`.",
    "El informe `C:\\Reports\\friday.txt` falta o está incompleto."
   ]
  ],
  "direction": "¿Qué tienen en común los cuatro servidores en el mismo minuto? Sus registros de eventos te dicen lo que les hicieron. Luego pregunta quién puede llegar a los cuatro.",
  "debrief": "Un script, encontrado en internet, con una promesa en su primera línea. Se ejecutó con los permisos más altos en la única máquina que puede llegar a todas las demás. Tu host de administración es una llave para todo, y este es el aspecto de una llave prestada.\n\nEl orden volvió a ser la lección: primero la causa común, luego los servicios, y luego los dos silenciosos por los que nadie había llamado. `W32Time` se habría convertido en un ticket el martes, llamado «contraseña incorrecta».\n\nLuego el informe, mientras aún sabes las horas. Tu tren sale a las 17:30, y tú irás en él."
 },
 "p-badupdate": {
  "from": [
   "Toda la empresa",
   "Lunes, 08:05"
  ],
  "title": "Parche el viernes, pánico el lunes",
  "body": "Nadie puede imprimir. En `PRN01`, el servicio de impresión muere un segundo después de cada inicio. La cola está vacía, así que esta vez no es un trabajo dañado.\n\nLa semana pasada todo iba bien. En `C:\\Reports\\advisory.txt` hay un aviso del proveedor de las impresoras. Nadie tiene la sesión iniciada en `PRN01`, así que puedes reiniciarlo. En todos los demás servidores, las actualizaciones se quedan.",
  "key": "Quita lo menos posible, del menor número posible, y con una fecha para el camino de vuelta.",
  "expect": [
   [
    "El servicio de impresión se ejecuta, y sigue en marcha.",
    "El servicio de impresión de `PRN01` no se ejecuta."
   ],
   [
    "Solo se quitó de él la actualización defectuosa. Las demás siguen ahí.",
    "La actualización defectuosa sigue activa en `PRN01`, o también quitaste una que necesitabas."
   ],
   [
    "Todos los demás servidores conservaron sus actualizaciones y no se reiniciaron.",
    "Quitaste una actualización de un servidor que no estaba afectado, o reiniciaste alguno."
   ],
   [
    "La gente puede volver a imprimir.",
    "No se llega a `PRN01`."
   ]
  ],
  "direction": "¿Qué ha cambiado desde la última vez que funcionó? ¿Y cómo se quita un paquete sin ventanas?",
  "debrief": "Una actualización que estropea algo es una decisión entre dos riesgos. Con ella, nadie puede imprimir. Sin ella, un agujero queda abierto. Para un servidor, durante ocho días, con una fecha en la que llega la versión corregida, es una buena decisión. Para todos los servidores habría sido mala.\n\nAnótalo: qué servidor, qué actualización, hasta cuándo. Una actualización quitada que todos han olvidado es peor que el fallo."
 },
 "p-recyclebin": {
  "from": [
   "El nuevo aprendiz",
   "En tu mesa, pálido, 08:20"
  ],
  "title": "Han desaparecido dos personas",
  "body": "«Tenía que eliminar dos cuentas de prueba antiguas. Creo que marqué las líneas equivocadas. Acaban de llamar de Finanzas. Dos personas ya no pueden iniciar sesión. Ya no... ya no existen.»\n\nSon Daniel Okafor y Sofia Brandt. La papelera de reciclaje de Active Directory está activada. En la misma papelera está Jordan Hale, cuya cuenta se eliminó a propósito hace dos meses.",
  "key": "Restaura, nunca vuelvas a crear. Y da las gracias a quien vino enseguida.",
  "expect": [
   [
    "Daniel y Sofia vuelven a existir, y pueden iniciar sesión.",
    "Al menos una de las dos cuentas sigue faltando."
   ],
   [
    "Son las **mismas** cuentas que antes, no otras nuevas con el mismo nombre.",
    "Creaste cuentas nuevas. Parecen iguales, pero Windows no las conoce: los permisos, archivos y perfiles antiguos pertenecen a otro número."
   ],
   [
    "Pueden trabajar con sus archivos, sin contraseña nueva.",
    "No pueden abrir sus archivos, o recibieron una contraseña nueva."
   ],
   [
    "Jordan Hale se quedó en la papelera.",
    "También recuperaste una cuenta que se había eliminado a propósito."
   ]
  ],
  "direction": "No crees a nadie. Mira en la papelera, saca exactamente a dos, y comprueba qué traen consigo.",
  "debrief": "Un usuario no es un nombre, sino un número largo, el SID. De él cuelgan todos los permisos de la empresa. Una cuenta nueva con el mismo nombre habría sido un extraño que se parece a Daniel. La papelera devuelve el original, con sus grupos y su contraseña.\n\nY el aprendiz: vino en diez minutos, y lo dijo abiertamente. Por eso esto llevó cinco minutos y no cinco días. Díselo antes de hablar de cualquier otra cosa. Luego enséñale a proteger un objeto contra la eliminación accidental."
 },
 "p-dnsfake": {
  "from": [
   "Priya Nair, Ventas",
   "Chat, 08:15"
  ],
  "title": "El portal se ve un poco distinto",
  "body": "«¿Han rediseñado el portal? El logotipo está un poco borroso, y el navegador me avisó del certificado. Lo cerré de un clic y escribí mi contraseña dos veces, pero no me deja entrar.»\n\nTrabaja en `WS-033`. Desde la sucursal, Tomas (`BR2-WS07`) informa de la misma advertencia. Él **no** escribió nada. El portal de verdad está en `WEB01`.",
  "key": "Una advertencia de certificado en tu propio sitio es una alarma. Sigue el nombre hasta su dirección, y el cambio hasta su cuenta.",
  "expect": [
   [
    "El nombre `portal` vuelve a llevar a `WEB01`, para todo el que pregunte.",
    "Al menos un equipo sigue llegando a la dirección equivocada. Quizá todavía recuerda la respuesta antigua."
   ],
   [
    "En el DNS no queda ni rastro de la dirección equivocada.",
    "El registro equivocado sigue en la zona."
   ],
   [
    "La contraseña de Priya no le sirve de nada al atacante, y ella tiene que elegir una nueva.",
    "Priya escribió su contraseña en la página equivocada, y sigue siendo válida."
   ],
   [
    "La cuenta que cambió el registro ya no puede hacer más daño.",
    "La cuenta que hizo esto sigue activa. El registro del servidor DNS conoce su nombre."
   ],
   [
    "A Tomas se le dejó en paz.",
    "Tomas no escribió ninguna contraseña. Lo dejaste fuera para nada."
   ]
  ],
  "direction": "La página no está mal, lo está la dirección. ¿Adónde lleva el nombre, y quién lo cambió?",
  "debrief": "Todo lo que vio Priya era una pista: un logotipo borroso, una advertencia, una contraseña que no funciona. Avisó, y eso valió más que cualquier cortafuegos.\n\nLa puerta era una vieja cuenta de servicio: seis años sin contraseña nueva, y miembro de `Domain Admins`, porque «si no, las impresoras no funcionaban». Hay una en casi todas las empresas. Búscalas antes de que lo haga otro.\n\nEl orden: primero quítale la llave al atacante, luego repara el registro, luego borra la memoria de los equipos, y luego la contraseña."
 },
 "p-defaced": {
  "from": [
   "Un cliente",
   "Correo con una captura de pantalla, 07:58"
  ],
  "title": "Una portada nueva",
  "body": "«¿Se supone que tiene que verse así?» La portada del portal muestra un saludo de alguien que se hace llamar *n1ghtfl00d*. La dirección quiere de vuelta la página auténtica **ya**. Mara quiere saber cómo entró, y necesita los archivos ajenos como prueba.\n\nEn `WEB01`, el sitio está en `C:\\inetpub\\portal`. Hay una copia del viernes pasado en `C:\\Backup\\portal-2026-11-13`. Pon las pruebas en `C:\\Evidence`, en el mismo servidor, por favor.",
  "key": "Busca lo que es nuevo, no solo lo que está roto. Pruebas, agujero, reparación.",
  "expect": [
   [
    "Los visitantes vuelven a ver el portal de verdad.",
    "La portada sigue sin ser la auténtica."
   ],
   [
    "La puerta trasera del atacante ha desaparecido del sitio web.",
    "En algún lugar debajo de `C:\\inetpub` sigue habiendo un archivo del atacante. Volverá en una hora."
   ],
   [
    "Sus archivos se conservan como prueba, los dos.",
    "En `C:\\Evidence` falta la página cambiada o el archivo oculto. Sin ellos, nadie puede averiguar qué pasó."
   ],
   [
    "Ya no puede escribir cualquiera en el sitio web.",
    "La carpeta sigue permitiendo que `Everyone` la cambie. Esa fue la entrada."
   ]
  ],
  "direction": "Ordena los archivos por hora. ¿Qué se cambió esta noche, y qué es nuevo? Guárdalo, cierra la puerta, y luego limpia.",
  "debrief": "El daño visible era un archivo, y todos miraban solo ese. El peligroso tenía un nombre inofensivo y estaba en una carpeta con imágenes. Si solo restauras la portada, reparas la ventana y dejas al ladrón en el sótano.\n\nPrimero las pruebas, luego el agujero, luego la reparación. En la vida real sigue un paso más: en un servidor en el que ha funcionado un shell ajeno ya no se confía. Se construye de nuevo, y se cambian todas las contraseñas que había en él."
 },
 "p-powerout": {
  "from": [
   "El conserje",
   "Teléfono, 06:20"
  ],
  "title": "Han vuelto las luces",
  "body": "«Ha vuelto la corriente. Estuvo cortada cuatro horas. Las baterías no aguantaron tanto. En su sala, el grande vuelve a zumbar.» Ese es `HV01`. Todas sus máquinas virtuales están apagadas.\n\nDentro de cuarenta minutos empieza el primer turno. El plan para este caso está en `C:\\Reports\\start-plan.txt`.",
  "key": "Primero los nombres, luego los archivos, luego el resto. El plan va en papel.",
  "expect": [
   [
    "Los cuatro servidores están en marcha, y `TEST01` está apagada.",
    "Uno de los cuatro servidores está apagado, o `TEST01` está en marcha."
   ],
   [
    "Iniciaste `DC01` primero, y `FS01` antes que los otros dos.",
    "El orden no fue el del plan. Los servicios que arrancan antes que el controlador de dominio no encuentran a nadie a quien preguntar."
   ],
   [
    "El servicio `ShipSync` se ejecuta.",
    "El paso 2 tiene dos partes. El servicio `ShipSync` todavía no se ejecuta."
   ],
   [
    "El primer turno puede trabajar: archivos, impresión, portal.",
    "Los archivos, la impresión o el portal todavía no funcionan."
   ]
  ],
  "direction": "Primero lee el plan, luego inicia uno tras otro. Y prueba cada uno antes de que lo necesite el siguiente.",
  "debrief": "Todo a la vez habría sido tres minutos más rápido y una hora más lento: servidores sin nombres, servicios sin inicio de sesión y errores que parecen máquinas rotas.\n\nEl plan era bueno, y alguien lo había escrito en un día tranquilo. También decía cuándo has terminado: no cuando las máquinas están en marcha, sino cuando alguien puede abrir un archivo. Si tu empresa no tiene una hoja así, escríbela. Basta una página, en papel, porque ese día el servidor de archivos estará apagado."
 },
 "p-exfil": {
  "from": [
   "El proveedor de internet",
   "Teléfono, 07:10"
  ],
  "title": "Se están llevando algo",
  "body": "«Su línea lleva enviando a toda velocidad desde las once de la noche. No es habitual en ustedes. ¿Tiene que ser así?» No. Según el router, el tráfico viene de `FS01`, el servidor de archivos.\n\nMara va en el tren y escribe: *Páralo. No borres nada. Quiero saber **adónde** va y **qué** se llevaron.* Ponlo en `C:\\Reports\\exfil.txt`, por favor.",
  "key": "Proceso, inicio, cuenta: para las tres cosas. Y conserva cada archivo.",
  "expect": [
   [
    "Ya no sale nada del servidor.",
    "El programa sigue enviando."
   ],
   [
    "No volverá a arrancar.",
    "En el próximo arranque del servidor continuará. Algo inicia el programa."
   ],
   [
    "La cuenta que usaba ya no funciona con la contraseña antigua.",
    "El atacante todavía conoce una cuenta válida: la que usaba el programa para ejecutarse."
   ],
   [
    "Las pruebas siguen ahí.",
    "Borraste el programa o su configuración. Mara te pidió que no lo hicieras."
   ],
   [
    "La nota para Mara dice adónde fueron los datos y qué carpeta se llevaron.",
    "En `C:\\Reports\\exfil.txt` falta el destino o el origen. La configuración del programa conoce los dos."
   ]
  ],
  "direction": "¿Quién está hablando con el exterior? Una conexión tiene un proceso, el proceso tiene un archivo, y el archivo tiene un vecino con ajustes.",
  "debrief": "El nombre estaba bien elegido. *OneDrive Sync Helper* suena a algo que siempre ha estado ahí. El auténtico no está en `ProgramData`, no se ejecuta en un servidor de archivos y no habla con una dirección desnuda.\n\nTres cosas lo mantenían vivo: el proceso, la tarea y la cuenta. Si se te escapa una, volverá esta noche. Y no borraste nada. La configuración dice qué se llevaron, y eso es justo lo que la empresa necesita saber ahora, porque hay leyes sobre a quién tiene que informar, y en qué plazo."
 },
 "p-spray": {
  "from": [
   "Supervisión de seguridad",
   "Alarma, 07:00"
  ],
  "title": "Una contraseña para todos",
  "body": "«Muchos inicios de sesión fallidos en `DC01` desde las cuatro y media. Cuentas distintas, siempre solo uno o dos intentos en cada una.» Ninguna cuenta está bloqueada. Eso es precisamente lo raro.\n\nAverigua de dónde vino y si alguno de los intentos tuvo éxito. El equipo del que vino tiene que salir de la red, pero debe quedarse **encendido**, para la investigación. El conmutador de la sucursal es `SW-BR2` (`netadmin`).",
  "key": "Pocos intentos en muchas cuentas: busca el que funcionó.",
  "expect": [
   [
    "El equipo desde el que vino el ataque está aislado de la red.",
    "El equipo atacante todavía puede llegar a todo. Su dirección está en cada una de las entradas."
   ],
   [
    "Sigue encendido.",
    "El equipo se apagó o se reinició. Todo lo que había en su memoria ha desaparecido."
   ],
   [
    "La cuenta que cayó tiene una contraseña nueva o está cerrada.",
    "Uno de los intentos tuvo éxito, y esa cuenta todavía funciona. Busca inicios de sesión que **no** fallaron (4624)."
   ],
   [
    "El otro equipo de la sucursal puede seguir trabajando, y las cuentas inocentes están intactas.",
    "Aislaste más de lo necesario, o cambiaste cuentas en las que nadie entró."
   ]
  ],
  "direction": "Los intentos fallidos tienen el número 4625, los que tuvieron éxito el 4624. Todos nombran la dirección de la que vinieron.",
  "debrief": "Normalmente alguien prueba muchas contraseñas en una cuenta, y la cuenta se bloquea tras cinco intentos. Aquí fue al revés: **una** contraseña en **todas** las cuentas, luego una pausa, luego la siguiente. Ninguna cuenta llega al límite, y no salta ninguna alarma. En una empresa con unos cientos de personas siempre hay alguien con una contraseña como *Autumn2026!*.\n\nPor eso el inicio de sesión correcto entre los fallidos es la línea más importante del registro. Y por eso las contraseñas largas, una lista de las prohibidas y un segundo factor ayudan más que cualquier límite."
 },
 "p-inspection": {
  "from": [
   "Tu calendario",
   "Lunes, 06:30"
  ],
  "title": "Todavía no ha llamado nadie",
  "body": "*Revisión matinal.* No hay ningún ticket. No hay ninguna alarma. El edificio sigue a oscuras, y a las ocho llegan los auditores.\n\nLa lista de comprobación está en `C:\\Reports\\checklist.txt`. Es corta, y es para cinco servidores. Repara lo que encuentres, y escribe una línea sobre cada uno en `C:\\Reports\\morning-check.txt`. Nadie te dice cuántos son.",
  "key": "Conoce el aspecto de lo normal. Busca lo que es distinto, antes de que otro lo note.",
  "expect": [
   [
    "Todos los servicios que la empresa necesita se ejecutan, y mañana arrancarán solos.",
    "En uno de los servidores, un servicio importante está desactivado. Dentro de una hora, todos querrán imprimir."
   ],
   [
    "Hay sitio suficiente en cada unidad, y no se borró nada que alguien necesite.",
    "A una unidad todavía le queda menos del 15 por ciento libre, o se borró demasiado."
   ],
   [
    "El cortafuegos está activo en todas partes, en todos los perfiles.",
    "En uno de los servidores, el cortafuegos está apagado en un perfil."
   ],
   [
    "Ninguna cuenta está bloqueada.",
    "Alguien no podrá iniciar sesión esta mañana."
   ],
   [
    "Los trabajos de la empresa están habilitados.",
    "Hay una tarea programada desactivada, y es una que solo echarás de menos cuando sea demasiado tarde."
   ],
   [
    "Tu registro nombra los servidores en los que encontraste algo.",
    "En `C:\\Reports\\morning-check.txt` falta al menos un servidor en el que algo estaba mal."
   ]
  ],
  "direction": "Haz a los cinco servidores la misma pregunta, cinco veces. Mira lo que es distinto, y no te fíes de nada que solo parezca tranquilo.",
  "debrief": "A las ocho llegaron los auditores, y no pasó nada. Nadie te dio las gracias. Nadie lo supo siquiera.\n\nEse es el mejor día de esta profesión. No esperaste a que algo doliera. Conocías el aspecto de lo normal, hiciste cinco preguntas a cinco servidores, y reparaste lo que era distinto. La copia de seguridad deshabilitada se habría descubierto el peor día del año.\n\nSi has llegado hasta aquí por tu cuenta, has resuelto cien tickets. Has escuchado, mirado, pensado y comprobado, y solo entonces has cambiado algo. Todo lo demás en este trabajo es práctica, y ahora ya sabes cómo se siente la práctica."
 }
};
