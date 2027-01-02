/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter p2, es. The fields are explained at fill() in js/i18n.js.
export default {
 "p-oldsecret": {
  "from": [
   "Daniel Okafor, Finanzas",
   "Tercera llamada de hoy, 10:20"
  ],
  "title": "Bloqueado cada veinte minutos",
  "body": "«Cambié mi contraseña el viernes porque el equipo me lo pidió. Desde el lunes por la mañana me quedo bloqueado cada veinte minutos. Usted me desbloquea, funciona, y luego vuelve a pasar. ¡Y ni siquiera estoy escribiendo nada!»\n\nComparte su pantalla y te da el control. Trabajas **en su sesión**, en `WS-021`, con sus permisos. Para todo lo que requiera más, usa tu cuenta administrativa (`Get-Credential HARBORPINE\\adm-{user}`).",
  "key": "Detrás de una cuenta que se vuelve a bloquear hay una máquina.",
  "expect": [
   [
    "Lo que usaba la contraseña antigua ha dejado de usarla.",
    "Su equipo sigue enviando la contraseña antigua al servidor de archivos."
   ],
   [
    "Daniel está desbloqueado.",
    "La cuenta está bloqueada."
   ],
   [
    "La contraseña que guardó para el proveedor sigue existiendo.",
    "También has borrado una contraseña guardada que no tenía nada que ver con el problema."
   ],
   [
    "Conserva la contraseña que eligió el viernes.",
    "Se restableció su contraseña. La antigua del almacén habría causado el siguiente bloqueo de todos modos."
   ]
  ],
  "direction": "Él no está escribiendo, pero alguien sí. ¿Qué lugar de este equipo recuerda contraseñas?",
  "debrief": "Una vez había marcado «Recordar mis credenciales» para el servidor de archivos. Windows conservó la contraseña antigua y la ofreció una y otra vez, fiel y equivocado, hasta que el dominio cerró la puerta. Desbloquear la cuenta trata el síntoma, y dura veinte minutos.\n\nEl orden importa: primero quita la causa, luego desbloquea. Los sospechosos habituales son las credenciales guardadas, las unidades asignadas, las tareas programadas, los servicios y el teléfono del bolsillo."
 },
 "p-trust": {
  "from": [
   "Lucia Santos, Sucursal 2",
   "Teléfono, 07:50"
  ],
  "title": "El equipo en el que nadie confía",
  "body": "El equipo `BR2-WS03` del almacén tuvo un problema de disco. El viernes el proveedor lo restauró desde una imagen de hacía cuatro meses. Desde entonces nadie puede iniciar sesión: «Error en la relación de confianza entre esta estación de trabajo y el dominio principal.»\n\nLucia te ha dejado entrar con una herramienta de asistencia remota. Has iniciado sesión con la cuenta de administrador **local** del equipo, la única que aún funciona. La próxima persona que podría ir en coche a la sucursal está libre el miércoles.",
  "key": "Repara el canal, no vuelvas a unirlo al dominio.",
  "expect": [
   [
    "El equipo y el dominio vuelven a confiar el uno en el otro.",
    "La confianza entre el equipo y el dominio sigue rota."
   ],
   [
    "Es el mismo equipo que antes, con su nombre y su cuenta.",
    "Se cambió el nombre del equipo o se deshabilitó su cuenta en el dominio."
   ],
   [
    "El administrador local no se ha quedado con un ayudante nuevo.",
    "En este equipo hay una cuenta local nueva que nadie necesita."
   ]
  ],
  "direction": "El equipo tiene una contraseña propia, y la imagen recuerda una antigua. Hay un cmdlet cuyo nombre dice lo que prueba, y también sabe reparar.",
  "debrief": "Cada equipo de un dominio tiene una cuenta y una contraseña, que cambia cada mes sin decírselo a nadie. La imagen era de julio, y su contraseña también. Mucha gente saca el equipo del dominio y lo vuelve a unir. Eso cuesta dos reinicios y a veces el perfil del usuario, y hace falta alguien que pueda iniciar sesión después. La reparación ocupa una línea."
 },
 "p-ou": {
  "from": [
   "Informe de seguridad",
   "Lunes, automático"
  ],
  "title": "La directiva que nunca llega",
  "body": "«5 de 6 estaciones de trabajo cumplen *Workstation Baseline*. 1 estación de trabajo no tiene bloqueo de pantalla y su configuración de cortafuegos es desconocida: `WS-033`.»\n\nEl equipo se reinstaló la semana pasada. Tu compañero ha ejecutado `gpupdate /force` en él cuatro veces y empieza a dudar de sí mismo. La directiva en sí está bien: funciona en todos los demás equipos.",
  "key": "Las directivas se vinculan a lugares. Comprueba dónde está el equipo.",
  "expect": [
   [
    "`WS-033` está en el mismo lugar del directorio que las demás estaciones de trabajo.",
    "La cuenta del equipo sigue en el lugar equivocado."
   ],
   [
    "El equipo ha recogido sus directivas desde allí.",
    "El equipo no ha actualizado sus directivas desde que está en el lugar correcto."
   ],
   [
    "Las directivas están vinculadas donde lo estaban antes.",
    "Se cambió el vínculo de la directiva. La directiva nunca fue el problema."
   ]
  ],
  "direction": "Una directiva se vincula a un lugar del árbol. ¿Dónde está este equipo?",
  "debrief": "Cuando un equipo se une al dominio y nadie dice dónde, acaba en el contenedor `Computers`. Allí no se puede vincular ninguna directiva. Así que es miembro del dominio, todo parece funcionar, y no sigue ninguna de las reglas. `gpupdate` informa de éxito con toda honradez, porque ha recibido todo lo que estaba destinado a ese lugar: nada."
 },
 "p-newprinter": {
  "from": [
   "Recepción",
   "Teléfono, 09:40"
  ],
  "title": "Solo cambiaron la impresora",
  "body": "«Vino el técnico y nos cambió la impresora en garantía. Es el mismo modelo y está encendida, con luz verde. Pero no sale nada. Dijo que es un problema de los informáticos y se fue.»\n\nLa cola es `HQ-Office` en `PRN01`. La impresora antigua tenía una dirección fija mediante una reserva en DHCP. La nueva pide una dirección cada minuto, como cualquier otro dispositivo. En su pequeña pantalla, la recepcionista lee en voz alta su dirección de hardware: `3C-2A-F4-99-7E-02`.",
  "key": "Hardware nuevo, dirección MAC nueva, reserva antigua.",
  "expect": [
   [
    "La cola `HQ-Office` envía a un dispositivo que responde.",
    "La dirección que hay detrás de la cola `HQ-Office` no pertenece a nadie que pueda imprimir."
   ],
   [
    "La impresora nueva recibirá siempre esta misma dirección.",
    "DHCP no tiene ninguna reserva que una la impresora nueva a la dirección que usa la cola."
   ],
   [
    "Los pases de visitante siguen en la cola.",
    "Se ha perdido el documento que esperaba."
   ]
  ],
  "direction": "Una reserva pertenece a una dirección de hardware, y el hardware es nuevo. Puedes llevar la impresora a la dirección antigua o la cola a la nueva. El primer camino cambia menos.",
  "debrief": "La impresora nueva era el mismo modelo en el mismo sitio, y para la red era una desconocida. La reserva se hizo para la dirección de hardware de la antigua. Así que la nueva recibió una dirección libre cualquiera, y la cola siguió enviando sus documentos a una habitación vacía.\n\nMover la reserva lo arregló en un solo sitio. La cola, el nombre DNS y la documentación volvieron a ser correctos sin que nadie los tocara."
 },
 "p-contractor": {
  "from": [
   "Recursos Humanos",
   "Correo, 16:00"
  ],
  "title": "El último día del colaborador externo",
  "body": "«El contrato de Viktor Kral termina hoy. Trabajaba en el portal, sobre todo en el servidor web. Por favor, cierre su acceso. **No** elimine todavía su cuenta, porque el departamento jurídico quiere revisar algunas cosas.»\n\nMara añade: «Estuvo aquí diez meses. Mira también en el servidor. La primera semana íbamos con prisa.»",
  "key": "Cuando alguien se va, busca la segunda cuenta.",
  "expect": [
   [
    "Su cuenta del dominio está deshabilitada, pero sigue existiendo.",
    "La cuenta de dominio `v.kral` sigue activa o se eliminó."
   ],
   [
    "Ya no está en los grupos de TI y de la VPN.",
    "La cuenta sigue en un grupo que abre puertas."
   ],
   [
    "El servidor web no tiene otra entrada para él.",
    "En el propio `WEB01` sigue habiendo una cuenta suya activa."
   ],
   [
    "Su sesión en el servidor web está cerrada.",
    "Sigue con la sesión iniciada en `WEB01`. Una cuenta deshabilitada no termina una sesión."
   ]
  ],
  "direction": "Tres preguntas: ¿qué cuentas tiene, en qué grupos están y dónde tiene la sesión iniciada ahora mismo?",
  "debrief": "La cuenta del dominio es la puerta que todos recuerdan. Las peligrosas son las otras: una cuenta local creada con prisa, una sesión abierta desde el viernes, una contraseña que conocen tres personas. Unos atacantes usaron la cuenta olvidada de un antiguo empleado para entrar en una red gubernamental, y el consejo posterior fue sencillo: elimine las cuentas de quienes se van, todas.\n\nPrimero deshabilita, después elimina. Una cuenta eliminada no se puede examinar."
 },
 "p-temporary": {
  "from": [
   "Mara Lindqvist, TI",
   "Ronda del lunes, 09:00"
  ],
  "title": "Solo por hoy",
  "body": "«En primavera hicimos administradores locales a unas cuantas personas, \"solo por hoy\", para instalar algo. Apostaría a que nadie lo deshizo. Repasa **las seis estaciones de trabajo** y quita a todos los que no deban estar ahí.»\n\nLa regla en Harborpine: en una estación de trabajo solo son administradores el `Administrator` integrado, los `Domain Admins` y, en el equipo del técnico (`WS-014`), el técnico.",
  "key": "Los permisos temporales necesitan una fecha de fin o un vistazo mensual.",
  "expect": [
   [
    "Ningún usuario corriente es administrador en ninguna estación de trabajo.",
    "Al menos en una estación de trabajo, un usuario sigue siendo administrador."
   ],
   [
    "Los administradores de la empresa todavía pueden ayudar en todos los equipos.",
    "Al menos en una estación de trabajo faltan ahora los `Domain Admins`. Te has dejado fuera a ti mismo."
   ],
   [
    "Tu propia estación de trabajo está como estaba.",
    "Te quitaste a ti mismo en `WS-014`. Esa entrada estaba permitida."
   ]
  ],
  "direction": "Un solo comando puede preguntar a todos los equipos a la vez. El tuyo no responde desde fuera, pero sabes lo que hay en él.",
  "debrief": "No hay nada tan permanente como un permiso temporal. Si alguien abre un adjunto envenenado como usuario corriente, se daña un perfil. Como administrador, es el equipo, y desde ahí a menudo el siguiente. La comprobación ocupa una línea, así que debe estar en el calendario."
 },
 "p-suspended": {
  "from": [
   "Mara Lindqvist, TI",
   "Tras una reunión con la aseguradora, 14:00"
  ],
  "title": "Cifrado, pero no protegido",
  "body": "«Quieren saber si todas nuestras estaciones de trabajo están cifradas. Dije que sí, porque lo están. Luego me acordé de la actualización de firmware de hace dos semanas. Para eso, el proveedor tuvo que **suspender** BitLocker en algunas máquinas. ¿Puedes comprobar que de verdad vuelve a estar activo en todas partes?»\n\nLas estaciones de trabajo son `WS-021`, `WS-033`, `WS-047`, `BR2-WS03` y `BR2-WS07`. La tuya está bien.",
  "key": "Cifrado es un estado del disco. Protegido es un estado de la clave.",
  "expect": [
   [
    "La protección está activa en todas las estaciones de trabajo.",
    "Al menos una estación de trabajo está cifrada, pero su protección sigue suspendida."
   ],
   [
    "Ninguna unidad se descifró por el camino.",
    "Una unidad ya no está cifrada por completo."
   ]
  ],
  "direction": "El volumen tiene dos propiedades que suenan parecido. Una dice si está cifrado, y la otra si eso sirve de algo.",
  "debrief": "Mientras BitLocker está suspendido, los datos siguen cifrados y la clave está al lado en texto sin cifrar. Es intencionado: el equipo tiene que arrancar tras una actualización de firmware sin pedir la clave de recuperación. Se convierte en un problema cuando nadie lo vuelve a activar. Un informe que solo pregunta «¿cifrado?» recibe la respuesta «sí» y no encuentra nada."
 },
 "p-exclusion": {
  "from": [
   "Informe de seguridad",
   "Lunes, automático"
  ],
  "title": "El antivirus que mira hacia otro lado",
  "body": "«`WS-047`: protección en tiempo real desactivada. Definiciones de hace 23 días. Exclusiones: 2.»\n\nPreguntas por ahí. En octubre, el proveedor del programa de contabilidad *Ledger* estuvo conectado a este equipo una hora y «desactivó unas cuantas cosas, porque la instalación iba muy lenta». Para la carpeta del propio programa, `C:\\Program Files\\Ledger`, hay una excepción aprobada. Para todo lo demás, no.",
  "key": "Lee las exclusiones. Un icono verde puede estar ciego.",
  "expect": [
   [
    "El antivirus vuelve a vigilar en tiempo real.",
    "La protección en tiempo real sigue desactivada."
   ],
   [
    "Ya no pasa por alto toda la unidad.",
    "Toda la unidad C: sigue excluida."
   ],
   [
    "La excepción aprobada para *Ledger* sigue ahí.",
    "La excepción aprobada ha desaparecido, y el programa de contabilidad irá lento mañana."
   ],
   [
    "Las definiciones están al día, y el equipo se examinó después.",
    "Las definiciones son antiguas, o nadie miró qué pasó en los últimos 23 días."
   ]
  ],
  "direction": "Mira el estado y las preferencias. Luego repara una línea del informe tras otra y termina echando un vistazo al pasado.",
  "debrief": "Una exclusión para `C:\\` deja el antivirus en marcha, con un icono verde y nada que hacer. También es lo primero que configuraría un intruso. Por eso la lista de exclusiones merece un vistazo en cada equipo, y por eso el último paso fue un examen: durante 23 días nadie habría notado nada."
 },
 "p-phish": {
  "from": [
   "Lucia Santos, Sucursal 2",
   "Teléfono, 08:10, en voz muy baja"
  ],
  "title": "Creo que hice una tontería",
  "body": "«Había un correo que decía que mi buzón está lleno. Hice clic y escribí mi contraseña. Y entonces vi que la dirección estaba mal. Fue hace veinte minutos. Lo siento muchísimo.»\n\nLe dices que llamar fue exactamente lo correcto, y lo dices en serio. Está sentada en `BR2-WS03` y nunca ha usado el servidor de archivos directamente. En tu segunda pantalla, `FS01` avisa de un inicio de sesión poco habitual.",
  "key": "Contraseña nueva, luego terminar las sesiones. Y dar las gracias a quien llama.",
  "expect": [
   [
    "La contraseña robada no vale nada.",
    "La contraseña que escribió en la página equivocada sigue funcionando."
   ],
   [
    "Lucia elegirá la suya en el próximo inicio de sesión.",
    "No se le pide una contraseña nueva, o su cuenta está deshabilitada y no puede trabajar."
   ],
   [
    "El extraño está fuera de `FS01`.",
    "Alguien sigue con la sesión iniciada en `FS01` a su nombre. Una contraseña nueva no termina una sesión."
   ],
   [
    "Las huellas siguen ahí.",
    "Se borró el registro de eventos de `FS01`. Con él se fue la única prueba de lo que pasó."
   ]
  ],
  "direction": "Primero quita la llave, luego mira quién está ya dentro.",
  "debrief": "La gente espera que una contraseña nueva eche a todo el mundo. No es así. Quien tiene la sesión iniciada sigue dentro. Así que siempre son dos pasos: cambiar la contraseña y terminar las sesiones.\n\nLo más valioso de esta historia fue la llamada. Llamó porque esperaba ayuda y no un sermón. Si ahora eres amable, ella y todos sus compañeros llamarán también la próxima vez."
 },
 "p-startup": {
  "from": [
   "Tomas Weber, Sucursal 2",
   "Teléfono, 13:25"
  ],
  "title": "La herramienta de PDF gratuita",
  "body": "«El equipo suena como un secador de pelo y tarda una eternidad en arrancar. Ya he cerrado ese programa en el administrador de tareas, algo con PDF. Entonces se calla, y al cabo de una hora ha vuelto. Después de reiniciar, también.»\n\nSu equipo es `BR2-WS07`. Cree que llegó la semana pasada con un programa que une archivos PDF.",
  "key": "Si vuelve, busca a quien lo llama.",
  "expect": [
   [
    "El programa no se está ejecutando.",
    "El programa sigue en ejecución."
   ],
   [
    "No vuelve en el próximo inicio de sesión.",
    "Sigue en la lista de programas que arrancan con Windows."
   ],
   [
    "No vuelve al cabo de una hora.",
    "Algo lo sigue llamando cada hora."
   ],
   [
    "Windows y los documentos de Tomas están intactos.",
    "Has quitado algo que pertenece a Windows o a Tomas."
   ]
  ],
  "direction": "«Al cabo de una hora» y «después de reiniciar» son dos mecanismos distintos. Windows los guarda en dos lugares distintos.",
  "debrief": "Un programa que vuelve tiene a alguien que lo llama. Tras un reinicio suele ser la clave del registro `Run`, y tras un tiempo fijo, una tarea programada. Los servicios son el tercer lugar. Primero quita a los que llaman, luego el proceso, y al final los archivos. En el otro orden juegas contra un reloj."
 },
 "p-moved": {
  "from": [
   "Daniel Okafor, Finanzas",
   "Correo, 08:50"
  ],
  "title": "Solo se movió",
  "body": "«Ayer su compañero reparó nuestro archivo `closing-november.xlsx` y lo devolvió a nuestra carpeta. ¡Gracias! Pero ahora ni Sofia ni yo podemos abrirlo: acceso denegado. Todos los demás archivos de la misma carpeta funcionan.»\n\nEl archivo está en `FS01`, en `D:\\Shares\\Finance`. Tu compañero lo había reparado en la carpeta del departamento de TI, en la misma unidad.",
  "key": "Los archivos copiados se adaptan. Los archivos movidos conservan su antigua cerradura.",
  "expect": [
   [
    "Finanzas puede abrir y cambiar el archivo.",
    "Daniel o Sofia siguen sin poder cambiar el archivo."
   ],
   [
    "El archivo vuelve a seguir las reglas de su carpeta, sin entradas especiales.",
    "El archivo sigue teniendo su propia lista de permisos. El próximo cambio de la carpeta no le llegará."
   ],
   [
    "La carpeta que lo contiene no se abrió para nadie más.",
    "Personas ajenas a Finanzas pueden leer ahora los archivos de Finanzas."
   ]
  ],
  "direction": "Compara los permisos del archivo con los de su carpeta. Uno de los dos vino de otro sitio.",
  "debrief": "Un archivo que se **copia** toma los permisos de su carpeta nueva. Un archivo que se **mueve** dentro de la misma unidad conserva los antiguos, porque para Windows solo ha recibido un nombre nuevo. A todo el mundo le sorprende una vez.\n\nAñadir Finanzas a la lista del archivo habría funcionado hoy. `/reset` es mejor, porque así el archivo vuelve a heredar de su carpeta, hoy y en el futuro."
 },
 "p-twochairs": {
  "from": [
   "El proveedor del portal",
   "Teléfono, 14:00"
  ],
  "title": "Dos sillas, las dos ocupadas",
  "body": "«Necesitamos entrar en su servidor web con Escritorio remoto, como acordamos. Pero dice que se ha alcanzado el número máximo de conexiones. ¿Puede echar a alguien?»\n\nWindows Server permite dos sesiones administrativas a la vez. En `WEB01` las dos están ocupadas, y las dos figuran como desconectadas. Nadie responde a tu pregunta en el chat.",
  "key": "Desconectado no es inactivo. Mira dentro antes de cerrar la sesión de alguien.",
  "expect": [
   [
    "Al menos uno de los dos sitios de `WEB01` está libre.",
    "Los dos sitios siguen ocupados."
   ],
   [
    "No se cortó el trabajo en marcha de nadie.",
    "La sesión de Mara ha desaparecido, y con ella la copia que llevaba dos horas en marcha."
   ],
   [
    "El servidor no se reinició.",
    "El servidor web se reinició en mitad del día."
   ]
  ],
  "direction": "Desconectado no significa inactivo. Antes de elegir, mira qué se está ejecutando en cada una de las dos sesiones.",
  "debrief": "`Disc` solo dice que se cerró la ventana. La sesión continúa, con todo lo que hay en ella. Una llevaba 19 días olvidada. En la otra, una compañera había iniciado una copia larga y había cerrado su portátil a propósito. Una lista de procesos con nombres de usuario te muestra la diferencia en una línea."
 },
 "p-stolen": {
  "from": [
   "Priya Nair, Ventas",
   "Teléfono desde la estación de tren, 18:35"
  ],
  "title": "El portátil del tren",
  "body": "«Mi portátil ha desaparecido. En el tren lo tenía, y ahora la bolsa está vacía. Es `WS-033`. Tenía la sesión iniciada. ¿Tengo que pagarlo?»\n\nLo ha denunciado a la policía. El disco estaba cifrado, y la clave de recuperación está guardada con la cuenta del equipo en Active Directory. Mañana trabajará en un equipo de repuesto, así que sigue necesitando su cuenta.",
  "key": "Un portátil robado son dos cuentas: la persona y la máquina.",
  "expect": [
   [
    "El dominio ya no acepta a `WS-033`.",
    "La cuenta del equipo `WS-033` sigue activa en el dominio."
   ],
   [
    "La contraseña que se usaba en el portátil no vale nada, y Priya elegirá una nueva.",
    "La contraseña antigua de Priya sigue funcionando, o no se le pide una nueva."
   ],
   [
    "Priya puede trabajar mañana.",
    "Su propia cuenta está deshabilitada o incompleta. Robaron el portátil, no a Priya."
   ]
  ],
  "direction": "En esa bolsa había dos cuentas: una de una persona y otra de un equipo.",
  "debrief": "Los equipos también tienen cuentas, y `Disable-ADAccount` funciona con ellas. Deshabilitada, y no eliminada: la clave de recuperación de BitLocker cuelga de este objeto, y la aseguradora o la policía pueden pedir una prueba de que el disco estaba cifrado.\n\nGracias al cifrado, la pérdida es un portátil y no una filtración de datos. Alguien lo configuró mucho antes del robo, en un día tranquilo."
 },
 "p-undelete": {
  "from": [
   "Daniel Okafor, Finanzas",
   "Teléfono, 13:20"
  ],
  "title": "Desaparecido desde la comida",
  "body": "«He borrado `supplier-contracts.docx`. En una unidad de red no hay papelera de reciclaje, ahora ya lo sé. Esta mañana estaba ahí. ¿Puede recuperarlo? ¡Pero solo este archivo, por favor! Llevo toda la mañana trabajando en la nómina en la misma carpeta.»\n\nLa carpeta es `D:\\Shares\\Finance` en `FS01`. La unidad D: se guarda en E: cada noche con Copias de seguridad de Windows Server.",
  "key": "Restaura lo menos posible, y nunca encima de algo más nuevo.",
  "expect": [
   [
    "`supplier-contracts.docx` ha vuelto a su carpeta.",
    "El archivo sigue faltando en `D:\\Shares\\Finance`."
   ],
   [
    "El trabajo de esta mañana en la nómina no se sobrescribió.",
    "La nómina vuelve a ser la de anoche. El trabajo de esta mañana se ha perdido."
   ],
   [
    "Finanzas puede abrir el archivo restaurado.",
    "Daniel no puede cambiar el archivo restaurado."
   ]
  ],
  "direction": "La versión más reciente, un solo elemento. Lee el destino dos veces antes de pulsar Intro.",
  "debrief": "Un archivo, y no la carpeta. El desastre más común al restaurar es la propia restauración: alguien recupera la carpeta entera, y el trabajo de la mañana desaparece bajo el estado de anoche.\n\nSi no estás seguro, restaura en una carpeta vacía al lado, mira, y luego copia."
 },
 "p-transfer": {
  "from": [
   "Recursos Humanos",
   "Formulario, aprobado"
  ],
  "title": "De Ventas a Finanzas",
  "body": "«Priya Nair pasa hoy de Ventas a `Finance`. Nuevo cargo: `Controller`. Nueva responsable: Sofia Brandt.»\n\nSofia añade en el chat: «Necesita nuestras carpetas. Y por favor no olvide la otra mitad. Su predecesor todavía podía ver los precios de los clientes dos años después.» Priya sigue trabajando desde casa dos días a la semana.",
  "key": "Permisos nuevos, permisos antiguos y un vistazo a cada grupo intermedio.",
  "expect": [
   [
    "Su cuenta muestra el departamento y el cargo nuevos, y está en la unidad de Finanzas.",
    "El departamento, el cargo o el lugar en el directorio no están al día."
   ],
   [
    "Tiene los permisos de Finanzas.",
    "No puede abrir las carpetas de Finanzas."
   ],
   [
    "Ya no tiene los permisos de Ventas.",
    "Sigue en el grupo de Ventas."
   ],
   [
    "Todavía puede usar la VPN.",
    "Ha perdido la VPN. Mañana te llamará desde casa."
   ]
  ],
  "direction": "Un cambio de departamento tiene dos mitades, y alguien echará de menos solo una de ellas.",
  "debrief": "Si faltan los permisos nuevos, el teléfono suena en diez minutos. Si quedan los antiguos, nunca llama nadie. Después de tres cambios de departamento, la gente tiene una llave para todo. Los auditores tienen un nombre para eso, *privilege creep*, y es una de las primeras cosas que buscan.\n\nLa VPN no pertenecía al departamento, sino a la persona. Por eso miraste cada grupo y no los quitaste todos sin más."
 },
 "p-agent": {
  "from": [
   "Informe de inventario",
   "Lunes, automático"
  ],
  "title": "Dos equipos que no dan señales",
  "body": "«3 de 5 estaciones de trabajo han informado en los últimos 7 días.» El informe no dice cuáles son las dos que faltan. Eso habría sido demasiado fácil.\n\nEn cada estación de trabajo debería ejecutarse el servicio `HarborAgent`. Informa del estado del equipo y trae las actualizaciones de software.",
  "key": "Pregunta a toda la flota a la vez. Status es hoy, StartType es mañana.",
  "expect": [
   [
    "El agente se ejecuta en las cinco estaciones de trabajo.",
    "Al menos en una estación de trabajo, el agente no se ejecuta."
   ],
   [
    "Arrancará solo en todas partes, también tras el próximo reinicio.",
    "Al menos en una estación de trabajo, el agente volverá a faltar tras el próximo reinicio."
   ]
  ],
  "direction": "Haz a las cinco la misma pregunta en una línea y mira dos columnas de la respuesta.",
  "debrief": "Las dos estaban enfermas de maneras distintas: un servicio estaba deshabilitado y el otro puesto en manual. Si solo hubieras mirado `Status`, habrías iniciado los dos. El viernes, tras las actualizaciones, uno de ellos habría vuelto a desaparecer.\n\nPor eso la pregunta sobre un servicio siempre tiene dos partes: ¿se ejecuta ahora? ¿Y se ejecutará mañana?"
 },
 "p-appport": {
  "from": [
   "Tomas Weber, Sucursal 2",
   "Correo, 11:15"
  ],
  "title": "La báscula que nadie oye",
  "body": "«La báscula nueva está conectada a mi equipo, y el programa *ScaleHub* muestra el peso. Pero se supone que el servidor web recoge los pesos, y no le llega nada.»\n\nEl proveedor escribe: «Nuestro programa escucha en el **puerto TCP 9200**. Por favor, desactive el cortafuegos del equipo.» El equipo es `BR2-WS07`, y solo `WEB01` (`10.20.0.30`) tiene que llegar al programa.",
  "key": "Nunca el cortafuegos apagado. Un puerto, un origen, un nombre claro.",
  "expect": [
   [
    "`WEB01` puede llegar al programa.",
    "Desde `WEB01`, el puerto 9200 de `BR2-WS07` no responde."
   ],
   [
    "Nadie más puede.",
    "Otros equipos también pueden llegar al puerto. Solo un servidor lo necesita."
   ],
   [
    "El cortafuegos está activo y no se abrió ningún otro puerto.",
    "El cortafuegos está desactivado, o deja pasar más que ese único puerto."
   ]
  ],
  "direction": "El programa escucha, así que no es culpa del programa. Una buena regla nombra el puerto y a quien puede venir.",
  "debrief": "«Por favor, desactive el cortafuegos» aparece en más manuales de lo que a uno le gustaría creer. Es la respuesta de alguien que no tiene que vivir con el resultado. Lo que necesita el programa es un puerto, para un servidor. Eso es una línea, y el resto del muro se queda donde estaba.\n\nPonle a la regla un nombre que alguien entienda todavía dentro de tres años."
 },
 "p-stalepcs": {
  "from": [
   "Mara Lindqvist, TI",
   "Antes de la auditoría, 15:00"
  ],
  "title": "Equipos que nadie ha visto",
  "body": "«Los auditores cuentan los equipos de Active Directory y los comparan con los que hay en las mesas. Nunca coinciden. Busca, por favor, todas las cuentas de equipo que no han iniciado sesión **desde hace más de 90 días**. Deshabilítalas y muévelas a `OU=Disabled,DC=harborpine,DC=example`. Pero no elimines nada. Hace dos años borramos el portátil de alguien que estaba de permiso parental.»",
  "key": "Primero mira, luego deshabilita, mucho después elimina.",
  "expect": [
   [
    "Los equipos que nadie ha visto en 90 días están deshabilitados.",
    "Una cuenta de equipo inactiva sigue activa, o se eliminó."
   ],
   [
    "Están en la unidad `Disabled`.",
    "Una cuenta de equipo inactiva no se movió."
   ],
   [
    "No se tocó ningún equipo en uso.",
    "Deshabilitaste o moviste un equipo en el que alguien está trabajando."
   ]
  ],
  "direction": "Ordena por el último inicio de sesión, mira la lista con tus propios ojos y solo entonces actúa sobre exactamente esa lista.",
  "debrief": "Dos máquinas antiguas con Windows 10, desaparecidas desde hace medio año. Una cuenta activa para un equipo que no existe es una puerta sin casa. Deshabilitada y movida, se recupera en diez segundos si alguien vuelve del permiso parental. Tras unos meses sin quejas, se puede eliminar.\n\nLa variable `$old` garantizó que deshabilitaras exactamente lo que habías mirado."
 },
 "p-spacehog": {
  "from": [
   "Supervisión",
   "Advertencia, 07:30"
  ],
  "title": "¿Quién llenó la unidad compartida?",
  "body": "«`FS01`: a la unidad D: le quedan 21 GB de 1 TB.» El mes pasado eran más de 400. El departamento de Mara tiene una regla: nadie elimina archivos de otras personas. Lo que es demasiado grande se **mueve** a `E:\\Archive-Move`, y el dueño recibe un mensaje.\n\nA Mara también le gustaría ver `C:\\Reports\\large-files.csv` con los cinco archivos más grandes de los recursos compartidos: `FullName` y `Length`.",
  "key": "Medir, documentar, mover, avisar al dueño. Nunca elimines lo que no es tuyo.",
  "expect": [
   [
    "Vuelve a haber sitio en D:, al menos 300 GB.",
    "La unidad D: de `FS01` sigue demasiado llena."
   ],
   [
    "Los archivos grandes siguen existiendo, en la unidad E:.",
    "Los vídeos no están en E:. Si los eliminaste, eliminaste algo que era de otra persona."
   ],
   [
    "La lista para Mara nombra los archivos más grandes, con el mayor en primer lugar.",
    "`C:\\Reports\\large-files.csv` falta, o no contiene los cinco archivos más grandes en el orden correcto."
   ]
  ],
  "direction": "Primero la lista, mientras todo sigue en su sitio. Luego mueve, y mira otra vez.",
  "debrief": "Dos vídeos en bruto de la fiesta de verano: 319 GB. En todas las empresas hay una carpeta así, y siempre se llama algo con *party*.\n\nEl orden era importante. Si mueves primero, la lista de los archivos grandes está mal. Y mover en vez de eliminar no es debilidad. Es una decisión que se puede deshacer."
 },
 "p-strayright": {
  "from": [
   "El auditor",
   "Pregunta 14 de 60"
  ],
  "title": "Un nombre en la lista equivocada",
  "body": "«Por favor, explique por qué un empleado del **almacén** puede leer la nómina.» Nadie puede explicarlo. Alguien recuerda que Tomas Weber ayudó una vez con el inventario, en 2024.\n\nLa carpeta es `D:\\Shares\\Finance` en `FS01`, y está compartida como `Finance`. La regla: los permisos se dan a grupos. Los administradores conservan su acceso.",
  "key": "Las personas de una lista se olvidan. Revisa las dos listas, y revisa primero el grupo.",
  "expect": [
   [
    "Tomas Weber ya no puede leer los archivos de Finanzas.",
    "Tomas todavía puede abrir la nómina."
   ],
   [
    "No hay ninguna persona suelta en ninguna de las dos listas, ni en la carpeta ni en el recurso compartido.",
    "En una de las dos listas sigue habiendo una persona. Mira en el recurso compartido **y** en la carpeta."
   ],
   [
    "Finanzas trabaja como antes, Sofia también.",
    "Alguien de Finanzas ha perdido el acceso."
   ]
  ],
  "direction": "Un recurso compartido tiene dos listas. Lee las dos y busca nombres de personas.",
  "debrief": "Tomas estaba en las dos listas, y Sofia tenía una entrada personal con control total, aunque su grupo le da todo lo que necesita. Su entrada no hizo daño hoy. Lo habría hecho el día en que se vaya, porque nadie busca personas en las listas de las carpetas.\n\nAntes de quitar a Sofia comprobaste si está en el grupo. Ese es el paso que marca la diferencia entre ordenar y causar problemas."
 }
};
