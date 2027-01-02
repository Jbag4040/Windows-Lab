/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a7, es. The fields are explained at fill() in js/i18n.js.
export default {
 "a-winfail": {
  "title": "Doce maneras en que Windows es infeliz",
  "body": "El examen describe un síntoma y pregunta por el *primer* paso o por el *mejor*. Así que aprende los síntomas junto con su primer paso. Y hay una pregunta por encima de todas: **¿qué ha cambiado?**\n\n- **Pantalla azul** (BSOD): Windows se ha detenido a sí mismo para proteger los datos. Apunta el **código de detención**. Un hardware nuevo, un controlador nuevo o una memoria rota son los sospechosos habituales. Vuelve al controlador viejo, y prueba la RAM con `mdsched`.\n- **Rendimiento degradado**: primero el Administrador de tareas. CPU, memoria o disco, uno de los tres está al 100 por cien.\n- **Problemas de arranque**: el entorno de recuperación tiene la **Reparación de inicio**. También ofrece el modo seguro y desinstalar la última actualización.\n- **No se encuentra el sistema operativo**: mira primero si hay una memoria USB conectada. Después, el orden de arranque en el firmware. Y solo entonces piensa en un disco muerto.\n- **Apagados frecuentes**: casi siempre calor o corriente. Polvo, un ventilador parado, un cable suelto. El evento 41 del registro solo dice *que* ha pasado.\n\n- **Servicios que no arrancan**: mira las dependencias, la cuenta del servicio y su contraseña. El registro de eventos dice la razón.\n- **Aplicaciones que se cierran**: actualizar, reparar, reinstalar, en ese orden. ¿Le pasa también a otro usuario? Entonces es el programa. ¿Solo a este? Entonces es el perfil.\n- **Avisos de poca memoria**: cierra algo, busca una fuga, y comprueba el archivo de paginación. Si pasa todos los días, compra RAM.\n- **Avisos de recursos del controlador USB**: «Not enough USB controller resources». Demasiados aparatos cuelgan de un solo controlador. Conecta algunos en otros puertos, mejor USB 2.0, o quita un concentrador.\n- **Inestabilidad del sistema**: fallos sin un patrón. `sfc /scannow`, después `DISM`, después la prueba de memoria.\n- **Carga lenta del perfil**: iniciar sesión tarda minutos. Un perfil con 40 GB en el escritorio, un perfil móvil por una línea lenta, o un script de inicio de sesión que busca un servidor que ya no existe.\n- **Desfase horario**: el reloj está mal. Suena inofensivo, y luego nadie puede iniciar sesión, porque Kerberos acepta como mucho cinco minutos de diferencia. Servidor de hora, y en un ordenador viejo, la pila pequeña de la placa base.\n\n## Modo seguro\n\nEn **modo seguro**, Windows arranca con lo mínimo. Si ahí el fallo ha desaparecido, la culpa es de un controlador o de un programa, y no de Windows ni del hardware. Eso no es una reparación. Es la mejor pregunta que puedes hacer.\n\n## El orden del examen\n\nDe lo pequeño a lo grande: reiniciar, actualizar, desinstalar el último cambio, reparar, restaurar, reinstalar. Una respuesta que empieza por «reinstalar Windows» es falsa casi siempre, menos con los rootkits."
 },
 "a-winfail-match": {
  "title": "¿Qué haces primero?",
  "body": "La palabra *primero* decide. Los pasos posteriores también pueden ser correctos, pero no es lo que se ha preguntado.",
  "key": "Primero el paso barato e inofensivo que contesta una pregunta. Después el grande.",
  "ask": "Primer paso",
  "rows": [
   [
    "«No se encuentra el sistema operativo», esta mañana, en un ordenador que ayer funcionaba",
    "Quitar las memorias USB y comprobar el orden de arranque"
   ],
   [
    "Pantallas azules desde el controlador gráfico nuevo de ayer",
    "Revertir el controlador"
   ],
   [
    "El ordenador se apaga a los 20 minutos de trabajar fuerte, y el ventilador no suena",
    "Comprobar la refrigeración"
   ],
   [
    "Un programa se cierra, pero solo a uno de los tres usuarios del ordenador",
    "Mirar el perfil de ese usuario"
   ],
   [
    "«Not enough USB controller resources»",
    "Pasar algunos aparatos a otros puertos"
   ],
   [
    "Nadie de la sucursal puede iniciar sesión, y los relojes van 20 minutos atrasados",
    "Reparar la sincronización de la hora"
   ],
   [
    "Un servicio no arranca desde el cambio de contraseña del viernes",
    "Comprobar la cuenta de inicio de sesión del servicio"
   ]
  ]
 },
 "a-sc-safeboot": {
  "title": "Todo es grande y feo",
  "body": "«Desde ayer mi ordenador parece de 1998. En las cuatro esquinas pone *Safe Mode*, no hay internet, ¡y lo he reiniciado once veces!» Daniel Okafor quiso resolver ayer un problema él solo, con un vídeo de internet.\n\nEl modo seguro no está roto. Alguien ha escrito en la configuración de arranque que Windows arranque **siempre** así. En la ventana de *msconfig* es una casilla pequeña. Y el vídeo probablemente recomendaba algo más.",
  "key": "Si un estado raro sobrevive a todos los reinicios, es un ajuste. Busca quién lo escribió, y luego qué más escribió.",
  "hint": "bcdedit muestra la configuración de arranque, y una de sus líneas no tiene que estar ahí. Después busca servicios que estén deshabilitados aunque no deberían.",
  "goals": [
   "Windows volverá a arrancar con normalidad: el valor `safeboot` ya no está en la configuración de arranque.",
   "El servicio de impresión, que el vídeo desactivó, arranca otra vez automáticamente y está en marcha.",
   "`C:\\Users\\{user}\\Documents\\note.txt` contiene las líneas `Cause:` y `Fix:`."
  ]
 },
 "a-mobilefail": {
  "title": "El teléfono no quiere",
  "body": "Con los teléfonos, los primeros auxilios son cortos y casi siempre los mismos. Los aprendes una vez, y cubren tres cuartas partes de los tickets.\n\n- **1.** Cerrar la aplicación del todo y volver a abrirla\n- **2.** Reiniciar el teléfono\n- **3.** Actualizar la aplicación, y luego el sistema\n- **4.** Vaciar la caché de la aplicación (Android), o borrarla e instalarla de nuevo. ¡Pregunta antes por sus datos!\n- **5.** Restablecer los ajustes de red\n- **6.** Restablecer de fábrica, y solo con copia de seguridad\n\n## Los síntomas\n\n- **La aplicación no se abre, se cierra sola o no se puede cerrar**: pasos 1 a 4. Si desde esta mañana les pasa a todos, es la aplicación, y esperas a la actualización.\n- **La aplicación no se instala o no se actualiza**: ¿hay bastante almacenamiento? ¿Es demasiado viejo el sistema? ¿La bloquea el MDM? ¿Hay wifi, y está iniciada la cuenta de la tienda?\n- **Responde despacio**: almacenamiento casi lleno, demasiadas aplicaciones en segundo plano, o el teléfono está caliente.\n- **El sistema no se actualiza**: quiere almacenamiento, wifi, y una batería al menos a la mitad o un cargador. Y algunos aparatos simplemente ya no reciben actualizaciones.\n- **Duración de la batería**: *Ajustes, Batería* muestra quién se la come. Primero el brillo de la pantalla, después las aplicaciones con ubicación en segundo plano, después la edad de la batería.\n- **Reinicios al azar**: una aplicación, el calor, o una batería que se hincha. Si la carcasa está abombada, apágalo, no lo cargues más, y no lo aprietes.\n\n## Conexiones\n\n- **Bluetooth**: ¿activado? ¿Visible? ¿Ya emparejado con otra persona? Olvida el aparato y emparéjalo de nuevo.\n- **Wifi**: modo avión, activar y desactivar. Olvidar la red y unirse otra vez. ¿Contraseña correcta, distancia correcta?\n- **NFC** (comunicación de campo cercano, para pagar y para tarjetas): activado, el teléfono desbloqueado, el sitio correcto de la parte de atrás, y sin una funda gruesa con placa de metal.\n- **La pantalla no gira**: el bloqueo de rotación. Casi siempre es el bloqueo de rotación. Después, la propia aplicación, porque algunas solo conocen una dirección."
 },
 "a-mobilesec": {
  "title": "Cuando el teléfono trabaja para otro",
  "body": "Las señales son discretas. Nadie llama y dice «me han hackeado». Dicen: «La batería se me acaba al mediodía, y los datos se me gastan en diez días».\n\n## De dónde viene el problema\n\n- **Tiendas de aplicaciones no oficiales**, y archivos instalados a mano (APK). Las tiendas oficiales también se equivocan, pero comprueban.\n- **Modo de desarrollador**: tiene sentido para los desarrolladores, y abre puertas a todos los demás.\n- **Acceso root** en Android, y **jailbreak** en el iPhone: el dueño ha quitado las cerraduras del sistema, y ahora también están abiertas para todos los demás. Muchos MDM rechazan un aparato así, y tienen razón.\n- **Aplicaciones maliciosas**, y **suplantación de aplicaciones**: la aplicación se parece a la del banco, tiene casi el mismo nombre, y el desarrollador se llama *Bank Apps Inc 2*.\n\n## Cómo lo notas\n\n- **Mucho tráfico de red**, o un **aviso del límite de datos** a mitad de mes\n- **Reacciones lentas**, caliente en el bolsillo, aunque nadie lo esté usando\n- **Internet limitado o ninguno**, porque todo el tráfico pasa por la VPN o el proxy de otra persona\n- **Muchísimos anuncios**, también fuera del navegador\n- **Advertencias de seguridad falsas**: «¡Su teléfono tiene 13 virus! ¡Llame ahora!» Ninguna página web puede contar virus. Cierra la pestaña\n- **Comportamiento inesperado** de las aplicaciones: se abren solas, o quieren derechos que no necesitan. Una linterna no necesita tus contactos\n- **Archivos o datos personales filtrados**: alguien sabe algo que solo estaba en este teléfono\n\n## Qué haces\n\nModo avión. Mira las aplicaciones más nuevas y las que tienen muchos derechos. Borra lo que no tenga que estar ahí, también los perfiles de VPN y los administradores de dispositivo desconocidos. Actualiza. Analiza. Cambia las contraseñas desde **otro** aparato. Y si no estás seguro: restablecimiento de fábrica, y prepáralo como nuevo, y *no* desde una copia que puede llevar también la aplicación."
 },
 "a7-check": {
  "title": "Prueba de conocimientos: Windows y teléfonos en apuros",
  "q": [
   [
    "Por la mañana un ordenador muestra «No se encuentra el sistema operativo». Ayer funcionaba. ¿Qué haces primero?",
    [
     "Quitar las memorias USB y comprobar el orden de arranque",
     "Cambiar el disco duro por uno nuevo",
     "Reinstalar Windows desde una memoria USB",
     "Actualizar el BIOS a la versión más nueva"
    ],
    "Muchas veces el ordenador simplemente intenta arrancar desde donde no es."
   ],
   [
    "Desde una actualización del controlador de red, un portátil muestra pantallas azules. ¿Cuál es el mejor primer paso?",
    [
     "Revertir el controlador",
     "Reinstalar Windows",
     "Añadir memoria",
     "Cambiar el cable de red"
    ],
    "¿Qué ha cambiado? El controlador. Así que deshaz justo eso."
   ],
   [
    "Un fallo desaparece en modo seguro. ¿Qué te dice eso?",
    [
     "La culpa es de un controlador o de un programa",
     "La memoria está rota",
     "La fuente de alimentación es demasiado débil",
     "Windows no está activado"
    ],
    "El modo seguro carga solo lo mínimo. El hardware es el mismo."
   ],
   [
    "Un ordenador se apaga sin ningún mensaje, sobre todo con cálculos grandes. ¿Qué sospechas?",
    [
     "Sobrecalentamiento",
     "Un servidor DNS equivocado",
     "Un buzón lleno",
     "Una contraseña caducada"
    ],
    "Polvo, un ventilador muerto, o pasta térmica vieja."
   ],
   [
    "¿Por qué un reloj mal puesto puede impedir iniciar sesión en un dominio?",
    [
     "Kerberos solo acepta una pequeña diferencia de hora",
     "La contraseña se calcula a partir de la hora actual",
     "Los servidores DNS no contestan peticiones del pasado",
     "El protector de pantalla bloquea el ordenador demasiado pronto"
    ],
    "Cinco minutos de forma predeterminada."
   ],
   [
    "«Not enough USB controller resources» aparece después de la tercera cámara. ¿Qué ayuda?",
    [
     "Conectar algunos aparatos a otros puertos, por ejemplo USB 2.0",
     "Formatear las memorias USB con NTFS en vez de exFAT",
     "Instalar más memoria, para que haya más sitio para USB",
     "Apagar el cortafuegos para todos los aparatos que usan USB"
    ],
    "Los aparatos comparten los recursos de un solo controlador."
   ],
   [
    "Una usuaria espera cuatro minutos en cada inicio de sesión, sus compañeros no. ¿Qué miras?",
    [
     "El tamaño de su perfil y su script de inicio de sesión",
     "El plan de energía del controlador de dominio",
     "La licencia de Windows de su ordenador",
     "El cable entre el monitor y el PC"
    ],
    "La carga lenta del perfil afecta a una persona, y viaja con ella."
   ],
   [
    "Windows falla de forma irregular, y cada vez nombra algo distinto. ¿Qué compruebas después de los archivos del sistema?",
    [
     "La memoria, con el Diagnóstico de memoria de Windows",
     "La caché del navegador, con sus ajustes",
     "La zona horaria, con el Panel de control",
     "El espacio libre, con el Liberador de espacio en disco"
    ],
    "Una RAM rota crea fallos sin patrón."
   ],
   [
    "Una aplicación de un teléfono se cierra sola a un usuario desde esta mañana. ¿Qué haces primero?",
    [
     "Cerrarla del todo y volver a abrirla",
     "Restablecer el teléfono a los ajustes de fábrica",
     "Pedir una batería nueva",
     "Quitar el MDM"
    ],
    "Primero los pasos pequeños."
   ],
   [
    "La pantalla de una tableta no gira. ¿Cuál es la razón más probable?",
    [
     "El bloqueo de rotación está activado",
     "La batería es demasiado vieja para eso",
     "La señal de la wifi es demasiado débil",
     "El almacenamiento está casi lleno"
    ],
    "Un deslizamiento y un toque."
   ],
   [
    "Un teléfono no instala la actualización del sistema. Di las razones habituales.",
    [
     "Poco almacenamiento, sin wifi, o una batería baja",
     "Demasiados contactos, o demasiados calendarios",
     "Bluetooth o NFC está activado",
     "La pantalla brilla demasiado, o está rajada"
    ],
    "Y para los aparatos viejos ya no hay ninguna actualización."
   ],
   [
    "La parte de atrás de un teléfono está abombada. ¿Qué haces?",
    [
     "Apagarlo, dejar de cargarlo, y desechar la batería como es debido",
     "Aplanarlo con cuidado, y ponerle una funda apretada",
     "Cargarlo entero una vez, y luego dejar que baje hasta cero",
     "Meterlo una noche en el congelador, para que baje la hinchazón"
    ],
    "Una batería hinchada puede arder."
   ],
   [
    "Un iPhone de la empresa tiene jailbreak. ¿Por qué lo rechaza el MDM?",
    [
     "Se ha quitado la protección del sistema",
     "El teléfono va más lento que antes",
     "El almacenamiento es más grande de lo que el MDM puede administrar",
     "Se ha acabado la garantía del fabricante"
    ],
    "Lo que puede abrir el dueño, también lo pueden abrir otros."
   ],
   [
    "Una página web le dice a un usuario: «¡13 virus encontrados! ¡Llame a este número!» ¿Qué es?",
    [
     "Una advertencia de seguridad falsa",
     "Un mensaje del antivirus",
     "Un mensaje del sistema operativo",
     "Una actualización de Windows"
    ],
    "Una página web no puede examinar un aparato. Cierra la pestaña, y no llames."
   ],
   [
    "Los datos móviles de un teléfono se gastan en una semana, aunque su dueño lo usa como siempre. ¿Qué buscas?",
    [
     "Una aplicación que envía datos en segundo plano",
     "Un altavoz que está siempre encendido",
     "Un ajuste de idioma o región equivocado",
     "Una tarjeta SIM demasiado vieja para 5G"
    ],
    "Mucho tráfico sin motivo es una señal típica."
   ]
  ]
 },
 "a-pcsec": {
  "title": "El ordenador se porta raro",
  "body": "Este objetivo trata del momento *antes* de saber que es malware. A la izquierda están los síntomas, y a la derecha lo que significan.\n\n- **Sin acceso a la red**, aunque el cable está puesto: un proxy, un servidor DNS cambiado, o un malware que se protege de las actualizaciones.\n- **Alertas en el escritorio** y **alertas falsas sobre tu antivirus**: «¡Su protección ha caducado!», con un botón. La auténtica Seguridad de Windows muestra sus mensajes en su propia ventana y nunca quiere una tarjeta de crédito.\n- **Archivos alterados**: archivos con otro nombre, archivos que faltan, archivos que ya nadie puede abrir. Si *todos* tienen de repente una terminación nueva, es ransomware, y cada segundo cuenta. Saca el cable. No apagues el ordenador, porque quizá los expertos encuentren la clave en la memoria.\n- **Notificaciones no deseadas** en la esquina de la pantalla: casi siempre inofensivas. Alguien le ha dado permiso a un sitio web para enviarlas. Retira el permiso en el navegador.\n- **Actualizaciones que fallan** una y otra vez: a veces un disco lleno, y a veces alguien que no quiere que se cierre el agujero.\n\n## En el navegador\n\n- **Ventanas emergentes al azar o frecuentes**: una extensión, o adware.\n- **Advertencias de certificado** en *todas* las páginas: el reloj está mal, o hay alguien en medio. En *una* página: su certificado ha caducado.\n- **Redirección**: buscas una cosa y acabas en otro sitio. Extensión, proxy, DNS, archivo hosts, en ese orden.\n- **Navegador lento**: demasiadas extensiones, la caché llena, o un criptominero en una pestaña.\n\nY si es malware: ya conoces los diez pasos. Mirar, aislar, cerrar el camino de vuelta, limpiar, actualizar, analizar, reinstalar si hace falta, programar, guardar, explicar."
 },
 "a-pcsec-match": {
  "title": "Raro, pero ¿qué es?",
  "body": "¿Qué explicación encaja mejor?",
  "key": "¿Una página, un navegador, o el ordenador entero? El tamaño del círculo te dice dónde mirar.",
  "ask": "Explicación",
  "rows": [
   [
    "Todos los sitios web muestran una advertencia de certificado, y la fecha del ordenador dice 2019",
    "El reloj está mal"
   ],
   [
    "Todos los documentos se llaman ahora `.locked`, y hay un archivo de texto con una exigencia",
    "Ransomware"
   ],
   [
    "En la esquina de la pantalla aparecen mensajes sobre premios, con el nombre de un sitio web",
    "Un sitio web puede enviar notificaciones"
   ],
   [
    "La búsqueda lleva a una página ajena en todos los navegadores, también después de reinstalarlos",
    "Un proxy o un servidor DNS cambiado"
   ],
   [
    "Solo un sitio web muestra una advertencia de certificado, a todos en la empresa",
    "El certificado de ese sitio web ha caducado"
   ],
   [
    "Aparece publicidad nueva en cada página, solo en un navegador",
    "Una extensión maliciosa"
   ],
   [
    "Una página a pantalla completa con una sirena y un número de teléfono",
    "Una advertencia de seguridad falsa"
   ]
  ]
 },
 "a-notify": {
  "title": "¿Cómo de grande es el círculo?",
  "body": "«Solo la página de mi banco se ve distinta. Todas las demás están normales. Y mi compañera ve la correcta». Una página, un ordenador. Es un círculo pequeño, y serio.\n\nSi solo un nombre lleva al sitio equivocado, y solo en un ordenador, alguien ha contestado antes de que se preguntara a DNS. El archivo `hosts` se lee siempre primero. A los atacantes les gusta, porque nadie mira nunca dentro. En un Windows sano solo contiene líneas que empiezan por `#`.\n\nDespués de repararlo, vacía la caché de DNS, porque Windows recuerda la respuesta equivocada un rato. Y luego viene la frase desagradable: quien haya iniciado sesión en esa página tiene que llamar hoy al banco.",
  "task": "Mira dentro de `C:\\Windows\\System32\\drivers\\etc\\hosts`. Quita la línea ajena, y conserva el comentario. Después vacía la caché de DNS.",
  "key": "Un nombre, un ordenador: mira el archivo hosts. Y llama al banco.",
  "anatomy": [
   "la libreta de direcciones privada de este ordenador",
   "olvidar lo que se recordaba"
  ]
 },
 "a7-check2": {
  "title": "Prueba de conocimientos: ¿Es esto un ataque?",
  "q": [
   [
    "En un segundo, todos los archivos de un recurso compartido reciben la terminación `.crypt`. ¿Qué haces primero?",
    [
     "Desconectar de la red el ordenador que lo está haciendo",
     "Llamar al fabricante de Windows y abrir un caso",
     "Reiniciar el servidor de archivos para que termine el proceso",
     "Devolver a los archivos su nombre antes de que alguien lo note"
    ],
    "Cada segundo cuesta más archivos. Déjalo encendido, para los expertos."
   ],
   [
    "Todos los sitios web muestran una advertencia de certificado. ¿Qué compruebas primero?",
    [
     "La fecha y la hora del ordenador",
     "La licencia del navegador",
     "El espacio libre del disco",
     "La distribución del teclado"
    ],
    "Los certificados tienen un principio y un final. Con una fecha equivocada, ninguno es válido."
   ],
   [
    "Aparecen abajo a la derecha ventanitas con publicidad, también con el navegador cerrado. Llevan el nombre de un sitio web. ¿Cuál es la causa?",
    [
     "El usuario ha dado permiso al sitio web para enviar notificaciones",
     "Un rootkit ha sustituido el escritorio de Windows",
     "Windows Update hace publicidad de su nueva versión",
     "El monitor muestra mensajes de su fabricante"
    ],
    "Retira el permiso en los ajustes del navegador."
   ],
   [
    "Solo un ordenador muestra una página falsa para el banco, y solo para ese nombre. ¿Dónde miras?",
    [
     "En el archivo hosts",
     "En el router de la empresa",
     "En la licencia de Windows",
     "En Administración de discos"
    ],
    "hosts se lee antes que DNS."
   ],
   [
    "«¡Su antivirus ha caducado! ¡Pague ahora!» aparece en una ventana del navegador. ¿Qué es lo correcto?",
    [
     "Es una alerta falsa. Cierra la ventana, y luego mira en Seguridad de Windows",
     "Es auténtica. Paga deprisa, porque sin protección está todo perdido",
     "Probablemente es auténtica. Llama al número, y pregunta a la gente amable de allí",
     "Es un fallo del antivirus. Desinstálalo, y reinicia el ordenador"
    ],
    "Los mensajes auténticos no vienen de una página web."
   ],
   [
    "Las actualizaciones de Windows fallan desde hace semanas, y las páginas de las empresas de antivirus no se abren. Todas las demás sí. ¿Qué sospechas?",
    [
     "Un malware que se protege a sí mismo",
     "Una conexión lenta",
     "Un buzón lleno",
     "Un monitor viejo"
    ],
    "Bloquea justo lo que podría hacerle daño."
   ],
   [
    "Las búsquedas se redirigen, pero solo en uno de dos navegadores. ¿Cuál es la causa más probable?",
    [
     "Una extensión de ese navegador",
     "El servidor DNS",
     "El archivo hosts",
     "El proxy de Windows"
    ],
    "Las otras afectarían a los dos navegadores."
   ],
   [
    "Una pestaña hace que suene el ventilador y el ordenador vaya lento. Al cerrarla, todo queda en silencio. ¿Qué puede ser?",
    [
     "Un criptominero en la página web",
     "Un virus del sector de arranque",
     "Un ventilador roto",
     "Un disco lleno"
    ],
    "Calcula mientras la pestaña está abierta."
   ],
   [
    "¿Por qué no hay que apagar enseguida un ordenador con ransomware?",
    [
     "Puede que la clave siga en la memoria, y es una prueba",
     "La garantía termina si se apaga durante un ataque",
     "Windows borraría al arrancar todos los archivos cifrados",
     "Los atacantes lo notarían y pedirían más dinero"
    ],
    "Aíslalo, y deja la decisión al equipo de incidentes."
   ],
   [
    "Has quitado un adware. ¿Qué incluye después una comprobación completa?",
    [
     "Proxy, servidores DNS, archivo hosts y extensiones",
     "Solo los accesos directos del escritorio del usuario",
     "Resolución, colores y brillo del monitor",
     "Los nombres de todas las carpetas de Program Files"
    ],
    "Los ajustes se quedan cuando el programa se ha ido."
   ]
  ]
 }
};
