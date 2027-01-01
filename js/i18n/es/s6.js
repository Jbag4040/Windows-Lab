/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s6, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s6-think": {
  "title": "Lo que busca un ladrón",
  "body": "La mayoría de los ataques no son brillantes. En las películas, alguien teclea muy rápido y dice «estoy dentro». En la realidad, alguien envía una factura adjunta a cuatrocientas empresas y se va a comer. Después de la comida la han abierto once personas, y una de ellas tenía demasiados permisos.\n\nLo que sigue tiene un patrón. El programa que llegó con la factura echa un vistazo en **un** ordenador. Busca contraseñas en los archivos y en la memoria. Si el administrador local tiene la misma contraseña en todos los ordenadores, ahora es dueño de todos. Busca protocolos antiguos como **SMB 1**, servidores sin actualizaciones, una cuenta de servicio con una contraseña del año 2019. Pasa de máquina en máquina, en silencio, a menudo durante semanas, hasta que encuentra a un administrador de dominio que ha iniciado sesión en algún sitio. Entonces elimina las copias de seguridad. Y entonces la empresa ve un texto rojo en todos los monitores.\n\nEn mayo de 2017, un programa llamado **WannaCry** hizo esto sin ninguna ayuda humana. Saltaba de ordenador en ordenador por un agujero de SMB 1, y en pocos días alcanzó más de doscientos mil ordenadores en unos 150 países, entre ellos los de hospitales. La actualización que cerraba el agujero llevaba casi dos meses disponible.\n\nSi vuelves a mirar el patrón, verás que cada paso del ladrón necesita algo que controlas tú. Actualizaciones. Una contraseña local distinta para cada máquina. Pocos permisos. Puertos cerrados. Registros que alguien lee. Copias de seguridad que nadie puede eliminar. Nada de esto es emocionante, y nadie te dará nunca las gracias por el ataque que no ocurrió. Pero este capítulo trata exactamente de estas cosas aburridas, porque funcionan.\n\nUna regla está por encima de todas: **el mínimo de permisos**. Cada persona, cada programa y cada servidor recibe los permisos que la tarea necesita, y ninguno por comodidad. Cuando alguien pregunta «¿no puedo ser simplemente administrador?», la respuesta amable es una pregunta: «¿Qué quiere hacer exactamente?». En la mayoría de los casos hay un camino más pequeño."
 },
 "s6-defender": {
  "title": "¿Está protegido todo el mundo?",
  "body": "Windows trae su propio antivirus, **Microsoft Defender**, y es bueno, siempre que esté en marcha y al día. Si lo está, te lo dice `Get-MpComputerStatus`. Dos valores son los que más importan: `RealTimeProtectionEnabled` debe ser `True`, y `AntivirusSignatureAge` debería ser 0 o 1. Es el número de días desde la última actualización de las definiciones.\n\nEn una máquina esto es un detalle. En todas las máquinas es una afirmación sobre la empresa. Así que pregunta a todas a la vez y aparta las que están mal. Una protección apagada en un ordenador es más interesante que una definición antigua, porque las definiciones no envejecen a propósito, pero la protección la tiene que apagar alguien. Pregunta quién y por qué antes de volver a encenderla.",
  "task": "Comprueba los seis ordenadores `WS-021`, `WS-033`, `WS-047`, `BR2-WS03`, `BR2-WS07` y `FS01`. Actualiza las definiciones en el que las tiene antiguas, y enciende la protección en tiempo real donde está apagada (`Set-MpPreference -DisableRealtimeMonitoring $false`). Inicia allí un análisis rápido.",
  "key": "Unas definiciones antiguas son un descuido. Apagado es una decisión. Pregunta de quién.",
  "linux": "Lo más parecido es `freshclam` y `clamdscan`, pero activo en tiempo real.",
  "anatomy": [
   "pregunta a todos",
   "quédate solo con los que te preocupan"
  ]
 },
 "s6-laps": {
  "title": "Una contraseña para sesenta puertas",
  "body": "Cada ordenador con Windows tiene un administrador local. Si esta cuenta tiene la misma contraseña en todas partes, porque los ordenadores se instalaron desde una sola imagen, quien la robe de una máquina la tiene para todas. Este fue durante años el ascensor de todo atacante.\n\n**Windows LAPS** (Local Administrator Password Solution) da a cada ordenador su propia contraseña aleatoria, la guarda en Active Directory, y la cambia con regularidad. La consultas solo cuando la necesitas: `Get-LapsADPassword WS-047 -AsPlainText`. Después de usarla, o de leerla en voz alta por teléfono, deja que caduque, y el ordenador se inventará una nueva. Una contraseña que conocen dos personas ha empezado su jubilación.",
  "task": "Consulta la contraseña del administrador local de `WS-047`. No la escribas en un archivo. Después haz que caduque ahora con `Set-LapsADPasswordExpirationTime`, y comprueba que el directorio muestra una nueva.",
  "key": "Cada puerta con su llave, y una cerradura nueva después de cada uso.",
  "linux": "No hay un equivalente directo. La idea más cercana es una contraseña de root por servidor en una caja fuerte.",
  "anatomy": [
   "pregunta al directorio",
   "por este ordenador",
   "legible, porque tengo que escribirla ahora"
  ]
 },
 "s6-smb": {
  "title": "Un viejo amigo tiene que irse",
  "body": "SMB es el idioma de los recursos compartidos de archivos. La versión 1 es de los años ochenta. No conoce ninguna protección de verdad, y WannaCry viajó a través de ella. El Windows moderno ya no la instala, pero los servidores que se actualizaron una y otra vez a veces todavía la tienen, junto con un escáner en el sótano que supuestamente la necesita.\n\nEncuéntrala con `Get-SmbServerConfiguration`, y apágala con `Set-SmbServerConfiguration -EnableSMB1Protocol $false`. Ya que estás ahí, `-RequireSecuritySignature $true` exige que cada mensaje vaya firmado, para que nadie pueda cambiarlo por el camino. Las versiones nuevas de Windows ya lo exigen. Si después de esto el escáner del sótano deja de funcionar, no lo has roto. Lo has encontrado.",
  "task": "Pregunta a los seis servidores (`DC01`, `DC02`, `FS01`, `WEB01`, `PRN01`, `HV01`) si SMB 1 está habilitado. Apágalo donde esté encendido, y exige allí también la firma. Pregunta otra vez.",
  "key": "No has roto el viejo escáner. Lo has encontrado.",
  "linux": "`server min protocol = SMB2` en `smb.conf`.",
  "anatomy": [
   "la configuración del servicio de servidor de archivos",
   "no hables más la versión 1",
   "y firma cada mensaje",
   "sin preguntar"
  ]
 },
 "s6-4625": {
  "title": "Lee los fallos",
  "body": "Cada inicio de sesión fallido deja el evento `4625` en el registro Security, y cada uno correcto deja el `4624`. Un fallo es un dedo que resbaló. Cuatro desde el propio ordenador de Priya, seguidos de un acierto, son un lunes. Treinta desde una dirección de fuera, con nombres como `admin`, `test` y `backup`, son alguien que prueba las puertas de la calle.\n\nPara ver el patrón, saca los campos de los eventos. Están en `Properties`, o los lees del texto del mensaje con una expresión regular. Después `Group-Object` cuenta por ti: por dirección y por cuenta. La pregunta es siempre la misma, y tiene tres partes. **¿Desde dónde? ¿Como quién? ¿Y hubo después un acierto?** Solo la tercera decide si vas a dormir esta noche.",
  "task": "En `WEB01`, cuenta los inicios de sesión fallidos (`4625`) por dirección de origen. Escribe la dirección con más fallos en `C:\\Reports\\source.txt`. Después comprueba si hay un acierto (`4624`) desde esta dirección, y añade al archivo una línea `Success: yes` o `Success: no`.",
  "key": "¿Desde dónde, como quién, y lo consiguió?",
  "linux": "`grep 'Failed password' auth.log | awk ... | sort | uniq -c | sort -rn`.",
  "anatomy": [
   "todos los inicios de sesión fallidos",
   "saca la dirección del texto",
   "y cuenta"
  ]
 },
 "s6-audit": {
  "title": "Dile a Windows qué tiene que recordar",
  "body": "El registro Security contiene solo lo que ordena la **directiva de auditoría**. De fábrica faltan algunas cosas interesantes, por ejemplo qué programas se iniciaron. Después de un incidente, esta es la primera pregunta de todo especialista: ¿qué se ejecutó en esta máquina, cuándo, y quién lo inició? Si nadie lo activó antes, la respuesta es encogerse de hombros.\n\n`auditpol /get /category:*` muestra la directiva actual, y `auditpol /set` cambia una subcategoría. Con `Process Creation`, Windows escribe el evento `4688` por cada programa. Más eventos necesitan más espacio, así que aumenta a la vez el registro: `wevtutil sl Security /ms:1073741824` le da 1 GB. Un registro que solo llega hasta esta mañana es un diario de una página.",
  "task": "En `FS01`, muestra la directiva de auditoría. Habilita la auditoría de aciertos para `Process Creation`, y da al registro Security un tamaño máximo de 1 GB (1073741824 bytes). Comprueba otra vez la directiva.",
  "key": "No puedes leer mañana lo que no registras hoy.",
  "linux": "`auditctl -a always,exit -S execve` para `auditd`.",
  "anatomy": [
   "cambia la directiva de auditoría",
   "para los programas iniciados",
   "escribe un evento por cada uno"
  ]
 },
 "s6-bitlocker": {
  "title": "El portátil en el tren",
  "body": "Si alguien olvida un portátil en el tren, la contraseña de la pantalla de inicio de sesión no protege nada. Quien lo encuentra saca el disco, lo conecta a otro ordenador, y lee. **BitLocker** cifra el disco, de modo que solo lee ruido. La clave está en un pequeño chip del portátil, el TPM, y el usuario no nota nada de esto.\n\nPara el día en que el chip sospeche, por ejemplo tras una reparación, hay una **clave de recuperación** de 48 cifras. Debe guardarse fuera del portátil, y antes de que la necesites. Así que el orden es: `Add-BitLockerKeyProtector` crea esta clave, `Backup-BitLockerKeyProtector` la escribe en Active Directory, y solo entonces `Enable-BitLocker` empieza a cifrar. El cifrado sin una clave de recuperación guardada es una manera muy eficaz de dejar fuera al dueño.",
  "task": "Averigua cuál de `WS-021`, `WS-033` y `WS-047` no está cifrado. En ese: añade una contraseña de recuperación a `C:`, guárdala en Active Directory, y después habilita BitLocker con el TPM.",
  "key": "Primero guarda la clave de recuperación, después pierde el portátil.",
  "linux": "LUKS con `cryptsetup`, y `systemd-cryptenroll` para el TPM.",
  "anatomy": [
   "cifra esta unidad",
   "la clave la guarda el chip del portátil",
   "solo la parte usada: mucho más rápido en una máquina nueva",
   "empieza ahora, y no tras el próximo reinicio"
  ]
 },
 "s6-jea": {
  "title": "Permisos para exactamente una tarea",
  "body": "El servicio de asistencia debe poder reiniciar la cola de impresión en `PRN01`. Para eso no hace falta que sea administrador del servidor. **Just Enough Administration** (JEA) construye una entrada por la que la gente solo puede usar los comandos que tú permites. Todo lo demás no existe para ella, ni siquiera `Get-ChildItem`.\n\nNecesitas dos pasos. `New-PSSessionConfigurationFile` describe la entrada en un archivo: `-SessionType RestrictedRemoteServer` lo quita todo, `-RoleDefinitions` nombra un grupo y los pocos comandos que recupera, y `-RunAsVirtualAccount` hace que el trabajo se ejecute con una cuenta temporal. `Register-PSSessionConfiguration` la abre con un nombre. El servicio de asistencia se conecta con `-ConfigurationName PrintDesk`.",
  "task": "En `PRN01`, crea el archivo `C:\\ProgramData\\PrintDesk.pssc` para el grupo `HARBORPINE\\GG-PrintOperators` con solo `Get-Service` y `Restart-Service`, y regístralo como `PrintDesk`. Para la prueba, tu cuenta es miembro de este grupo. Desde `ADM01`, ejecuta `Get-Service Spooler` a través de esta entrada, y después prueba `Get-Process` para ver cómo se rechaza.",
  "key": "No entregues el llavero. Abre un cajón.",
  "linux": "Una línea estricta en `sudoers` que solo permite `systemctl restart cups`.",
  "anatomy": [
   "describe la entrada",
   "no se permite nada",
   "salvo que este grupo",
   "puede usar estos dos comandos",
   "con una cuenta administrativa temporal"
  ]
 },
 "s6-friendly": {
  "title": "El ataque más amable del mundo",
  "body": "La mayoría de las intrusiones empiezan sin ninguna habilidad técnica. Alguien escribe un correo, o llama, y es amable.\n\nUna empleada nueva, segunda semana. Al teléfono: «Hola, soy Mark de informática, estamos trasladando su buzón. Ahora le llegará un código al móvil. ¿Me lo podría leer? Si no, sus correos habrán desaparecido esta noche». La voz es agradable, de fondo hay otras personas al teléfono. Ella lee seis cifras. Eso fue todo.\n\nFunciona porque se aprovecha de buenas cualidades. La gente quiere ayudar. No quiere molestar. Respeta la autoridad, y tiene miedo de cometer un error. Nada de esto es estupidez, y por eso nunca debes burlarte de nadie que haya caído. Si te ríes de una persona, otras diez no te avisarán.\n\n¿Qué ayuda? No un cartel con un hacker encapuchado. Ayudan tres acuerdos sencillos. **Nunca le pedimos su contraseña ni su código. Nunca, lo diga quien lo diga.** **Siempre puede colgar y devolver la llamada**, al número que conoce, aunque sea la jefa. Y: **quien avisa de algo recibe las gracias**, también a las tres de la madrugada, también si no era nada.\n\nY mira tu propio lado. ¿Llamas a veces a los usuarios y dices «solo necesito un momento su contraseña»? Entonces los estás entrenando para el atacante. Quien cumple las reglas no tiene que explicarlas tan a menudo."
 },
 "s6-scope": {
  "title": "Abierto, pero no para todo el mundo",
  "body": "Una regla de cortafuegos responde a cuatro preguntas: qué dirección, qué puerto, permitir o bloquear, y **desde dónde**. La última es la que más se olvida. Entonces pone `Any`, y *cualquiera* es una familia muy grande.\n\nTodo lo que es solo para administradores debería ser accesible solo desde la red de los administradores: el Escritorio remoto, la página web de la impresora, la administración de la base de datos. `Set-NetFirewallRule -RemoteAddress` limita una regla existente. Para esto no necesitas una regla nueva, y sobre todo ninguna regla de bloqueo adicional.\n\nLas reglas de bloqueo ganan a las de permiso, siempre. Suena práctico, y lleva a accidentes: quien bloquea una red que lo contiene a él mismo se queda fuera bajo la lluvia.",
  "task": "En `PRN01`, la regla `Print Administration` (puerto 8443) está abierta para todo el mundo. Limítala a la red de administración `10.20.0.0/24`. Demuéstralo dos veces: desde aquí sigue funcionando, y desde `WS-021` ya no funciona.",
  "key": "Toda regla tiene una cuarta pregunta: ¿desde dónde?",
  "linux": "`ufw allow from 10.20.0.0/24 to any port 8443`.",
  "anatomy": [
   "cambia esta regla",
   "solo desde esta red",
   "en este servidor"
  ]
 },
 "s6-powerful": {
  "title": "¿Quién puede hacerlo todo?",
  "body": "Hay dos listas que deberías saberte de memoria. La primera: ¿quién está en `Domain Admins`? Estas cuentas pueden hacerlo todo, en todas partes. En una empresa pequeña deberían ser dos o tres, y ninguna debería usarse para leer correo.\n\nLa segunda lista está en cada uno de los ordenadores: el grupo local `Administrators`. Normalmente contiene al administrador local y a los administradores de dominio. Cualquier otro nombre que haya ahí tiene una historia, y la historia suele empezar con «solo por hoy».\n\nMira también la edad de las contraseñas. Una cuenta de servicio de 2021, con una contraseña que no caduca nunca, en `Domain Admins`: con eso sueñan los atacantes.",
  "task": "Mira los miembros de `Domain Admins`, con la edad de sus contraseñas. Después mira el grupo local `Administrators` en `WS-021`, `WS-033` y `WS-047`. Escribe las dos cuentas que no deberían estar ahí en `C:\\Reports\\too-powerful.txt`, una por línea. No cambies nada todavía.",
  "key": "Dos listas: Domain Admins, y los administradores locales de cada máquina.",
  "linux": "Los grupos `sudo` y `wheel`, en cada máquina.",
  "anatomy": [
   "la primera lista",
   "la segunda, en todos los ordenadores"
  ]
 },
 "s6-sc-guess": {
  "title": "Escenario: Alguien está probando la puerta",
  "body": "La supervisión informa de un número inusual de inicios de sesión fallidos en `WEB01`. Su puerto de Escritorio remoto se abrió «solo por hoy» hace unas semanas. Lees `4625` y ves una dirección de fuera. Eso solo sería un día normal en internet.\n\nEntonces haces la tercera pregunta.",
  "key": "Cierra la puerta, conserva las huellas, y busca la segunda llave bajo el felpudo.",
  "hint": "Después de una intrusión, busca los eventos que crean algo: 4720 es una cuenta nueva, y 4732 es un miembro nuevo de un grupo local.",
  "goals": [
   "Averigua si la dirección con muchos fallos (`4625`) tuvo un acierto (`4624`), y con qué cuenta.",
   "Cierra la puerta: termina la sesión ajena en `WEB01`, y cierra el Escritorio remoto en el cortafuegos.",
   "Deshabilita la cuenta robada en Active Directory.",
   "La visita ha dejado algo en `WEB01`: deshabilita o quita la cuenta local que se creó.",
   "No borres ningún registro. Escribe `C:\\Reports\\incident.txt` con las líneas `Source:`, `Account:`, `Backdoor:`, `Actions:` y `Open:`."
  ]
 },
 "s6-sc-audit": {
  "title": "Escenario: La auditora viene el jueves",
  "body": "Una auditora externa ha enviado por adelantado la lista de hallazgos, y eso es generoso. Cinco puntos, todos en máquinas a las que llegas desde tu silla. «Por favor, corrija los hallazgos y aporte pruebas».\n\nLa última frase es importante. En una auditoría, lo que has hecho pero no puedes demostrar no ha ocurrido.",
  "key": "Lo que no puedes demostrar no ha ocurrido.",
  "hint": "Cada hallazgo tiene un cmdlet que lo cambia, y uno con Get que lo demuestra. Añade al informe la salida del segundo.",
  "goals": [
   "SMB 1 está deshabilitado en `PRN01`.",
   "El Escritorio remoto está cerrado en el cortafuegos de `FS01`.",
   "La unidad `C:` de `WS-047` está cifrada con BitLocker.",
   "Jordan Hale, que dejó la empresa, ya no es administrador de dominio, y la cuenta está deshabilitada.",
   "Las definiciones del antivirus de `BR2-WS07` están al día.",
   "`C:\\Reports\\audit.txt` contiene pruebas: al menos los nombres `PRN01`, `FS01`, `WS-047`, `j.hale` y `BR2-WS07` con el estado nuevo."
  ]
 },
 "s6-sc-listener": {
  "title": "Escenario: ¿Quién escucha en el 4444?",
  "body": "Un escaneo de la red ha encontrado en `PRN01` un puerto abierto que no está en ninguna lista: **4444**. El servidor de impresión no lo necesita. Nadie sabe qué es.\n\nSíguelo del puerto al proceso, y del proceso al archivo. Después detenlo, asegúrate de que no vuelva, y cierra el puerto. **No** elimines el archivo: cámbiale el nombre o déjalo donde está, porque el equipo de seguridad quiere examinarlo. Escribe su hash SHA-256 en `C:\\Reports\\hash.txt`.",
  "key": "Puerto, proceso, archivo. Después detenlo a él, su arranque y su puerta.",
  "hint": "El auténtico `svchost.exe` vive en `System32`, y no lleva ningún número en el nombre.",
  "goals": [
   "Averigua qué programa está detrás del puerto.",
   "Ya nada escucha en el puerto 4444.",
   "Tras el próximo reinicio, no volverá.",
   "El cortafuegos ya no deja pasar el puerto.",
   "El archivo sigue existiendo, y su hash está en `C:\\Reports\\hash.txt`."
  ]
 },
 "s6-check": {
  "title": "Prueba de conocimientos: Seguridad",
  "q": [
   [
    "¿Qué hace Windows LAPS?",
    [
     "Da a cada ordenador su propia contraseña de administrador local y la cambia",
     "Busca virus",
     "Cifra el disco",
     "Bloquea las memorias USB"
    ],
    "Una contraseña robada abre entonces una sola puerta."
   ],
   [
    "¿Qué evento corresponde a un inicio de sesión fallido?",
    [
     "`4625`",
     "`4624`",
     "`4740`",
     "`7045`"
    ],
    "4624 es un acierto, 4740 un bloqueo, 7045 un servicio nuevo."
   ],
   [
    "Ves cientos de fallos desde una dirección. ¿Cuál es la siguiente pregunta más importante?",
    [
     "¿Tuvo esta dirección un acierto después?",
     "¿De qué país es?",
     "¿A qué velocidad iban los intentos?",
     "¿Qué navegador se usó?"
    ],
    "Separa el ruido de un incidente."
   ],
   [
    "¿Por qué hay que apagar SMB 1?",
    [
     "No tiene protección de verdad, y WannaCry se propagó a través de él",
     "Es lento",
     "Necesita una licencia",
     "Usa demasiada memoria"
    ],
    "Es de los años ochenta, y el Windows moderno ya no lo instala."
   ],
   [
    "¿Qué tiene que pasar antes de dar a un usuario un portátil con BitLocker?",
    [
     "La clave de recuperación está guardada fuera del portátil",
     "El TPM está apagado",
     "La contraseña está escrita en una etiqueta",
     "El disco está formateado"
    ],
    "Si no, una reparación de la placa base puede dejar fuera al dueño para siempre."
   ],
   [
    "El servicio de asistencia debe reiniciar un servicio en un servidor. ¿Qué le das?",
    [
     "Un punto de conexión JEA con exactamente esos comandos",
     "Pertenencia a Domain Admins",
     "Tu contraseña",
     "Escritorio remoto con un administrador local"
    ],
    "El mínimo de permisos: un cajón, no el llavero."
   ],
   [
    "Tras una intrusión en un servidor, ¿qué no haces nunca lo primero?",
    [
     "Borrar los registros",
     "Terminar la sesión",
     "Deshabilitar la cuenta",
     "Informar a alguien"
    ],
    "Los registros son los únicos testigos."
   ],
   [
    "Una regla de cortafuegos que permite y otra que bloquea encajan con la misma conexión. ¿Cuál gana?",
    [
     "La que bloquea",
     "La que permite",
     "La más antigua",
     "La del nombre más corto"
    ],
    "Bloquear vence a permitir. Por eso suele ser mejor limitar una regla de permiso."
   ],
   [
    "¿Qué dos listas te muestran quién puede hacer más en una empresa?",
    [
     "`Domain Admins`, y el grupo local `Administrators` de cada ordenador",
     "`Domain Users` y `Guests`",
     "La lista de teléfonos y el calendario",
     "Las concesiones DHCP y los registros DNS"
    ],
    "La segunda lista está en cada una de las máquinas, y es la que más se olvida."
   ],
   [
    "Una empleada te informa de que le ha dado su código a alguien que llamó. ¿Qué dices primero?",
    [
     "«Gracias por decírmelo enseguida».",
     "«¿Cómo ha podido hacer eso?».",
     "«Eso irá a su expediente».",
     "«No pasará nada»."
    ],
    "A quien se le dan las gracias avisa pronto. Aquí cuentan los minutos."
   ]
  ]
 }
};
