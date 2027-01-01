/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s8, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s8-trust": {
  "title": "Un compañero que nunca pregunta",
  "body": "Un script es un compañero con propiedades notables. Nunca se cansa, nunca olvida un paso, y trabaja a las tres de la madrugada sin quejarse. Tampoco tiene criterio alguno. Si le dices que elimine todo lo que hay en una carpeta cuyo nombre está vacío, eliminará todo lo que haya en la carpeta en la que casualmente se encuentre, e informará de un éxito.\n\nAsí que la pregunta no es si un script funciona. Funciona en tu máquina, el martes, con tus datos. La pregunta es qué hace cuando algo es distinto: cuando el servidor no responde, la lista está vacía, el disco está lleno, o el mismo script ya está en marcha. Los scripts profesionales son un tercio de trabajo y dos tercios de respuestas a preguntas así.\n\nCinco costumbres marcan la diferencia:\n\n- **Puede mostrar antes de hacer.** `-WhatIf` es la palabra más tranquilizadora de PowerShell.\n- **Puede ejecutarse dos veces.** La segunda pasada ve que ya está todo bien y no hace nada. Esta propiedad tiene un nombre bonito, *idempotente*, y significa que puedes repetir un script tras una interrupción sin miedo.\n- **Se detiene cuando no entiende algo**, en lugar de seguir con la mitad de los datos.\n- **Anota lo que ha hecho**, con hora y máquina.\n- **No contiene ninguna contraseña.** Nunca. Ni siquiera «de momento».\n\nPor último: pon tus scripts bajo control de versiones. Con `git` ves quién cambió qué, cuándo y por qué, y puedes volver atrás. Llegará el día en que alguien pregunte «¿desde cuándo hace eso?», y entonces tendrás una respuesta en lugar de una carpeta con `script_new_final2.ps1`."
 },
 "s8-whatif": {
  "title": "Primero enséñamelo",
  "body": "Conoces `-WhatIf` de cmdlets como `Remove-Item`. Tus propias funciones también pueden tenerlo. Pon `[CmdletBinding(SupportsShouldProcess)]` delante del bloque `param`, y PowerShell añade `-WhatIf`, `-Confirm` y `-Verbose` por sí solo. Todo cmdlet de dentro que conozca `-WhatIf` obedece.\n\nPara los pasos que no lo conocen, preguntas tú: `if ($PSCmdlet.ShouldProcess($name, 'delete')) { ... }`. En un ensayo esto responde que no, y muestra lo que habría pasado. Una compañera que reciba tu script lo llamará primero con `-WhatIf`, por puro instinto. Es una buena sensación cuando entonces hace lo que ella espera. Es un mal día cuando no.",
  "task": "Escribe `C:\\Scripts\\clean.ps1` con `SupportsShouldProcess` y los parámetros `$Path` y `$Days` (30 por defecto). Elimina los archivos `*.tmp` más antiguos. Ejecútalo primero con `-WhatIf` para `C:\\Temp`, y después de verdad.",
  "key": "Dale a cada script un ensayo, y no necesitará ninguna disculpa.",
  "linux": "El `--dry-run` que tenías que programar tú en cada script de Bash.",
  "anatomy": [
   "esta función conoce -WhatIf",
   "sus parámetros",
   "obedece a -WhatIf por sí solo",
   "pregunta tú, en todos los demás pasos"
  ]
 },
 "s8-errors": {
  "title": "Cuando un servidor no responde",
  "body": "En un bucle sobre muchas máquinas, faltará alguna. Por defecto, PowerShell imprime una línea roja y sigue, y al final nadie sabe qué máquinas se hicieron. Así que trata cada máquina como una pequeña tarea aparte: `try` hace el trabajo con `-ErrorAction Stop`, `catch` anota el fallo, y los dos producen **el mismo tipo de objeto** con un estado y un detalle.\n\nAl final no tienes una pantalla llena de colores, tienes una tabla. Filtra los fallos y dáselos al script otra vez mañana. Este patrón vale más que la mayoría de las herramientas que se pueden comprar. Apréndelo de memoria: *por cada máquina, try, catch, un objeto*.",
  "task": "Escribe `C:\\Scripts\\spooler.ps1`. Para `DC01`, `FS01`, `WEB01` y `PRN01`, pregunta por el estado del servicio `W32Time` y produce un objeto por servidor con `Server`, `State` (`OK` o `Failed`) y `Detail`. Exporta el resultado a `C:\\Reports\\time.csv`. Hay un servidor apagado.",
  "key": "Por cada máquina: try, catch, un objeto.",
  "linux": "`if ssh \"$h\" ...; then ...; else ...; fi`, pero con una tabla al final.",
  "anatomy": [
   "una después de otra",
   "un error debe detener el intento",
   "ha funcionado",
   "no ha funcionado, y este es el motivo",
   ""
  ]
 },
 "s8-parallel": {
  "title": "Todos a la vez",
  "body": "El bucle de la última lección visita un servidor después de otro. Con cuatro servidores da igual. Con cuatrocientos, y diez segundos para cada uno, tarda más de una hora. `Invoke-Command` con una lista de nombres trabaja en 32 máquinas a la vez, y `-ThrottleLimit` cambia ese número.\n\n`-AsJob` manda el trabajo al segundo plano, y recuperas el prompt enseguida. `Get-Job` muestra el estado, `Wait-Job` espera, `Receive-Job` recoge los resultados. Añádele `-Keep`, o los resultados desaparecen tras la primera mirada. Ten cuidado con una cosa: el trabajo en paralelo es un multiplicador. También multiplica tus errores. Así que primero una máquina, después cinco, después todas.",
  "task": "Inicia un trabajo en una variable que pregunte a los seis servidores por el número de procesos en marcha (`(Get-Process).Count`). Míralo con `Get-Job`, espéralo, recoge los resultados con `-Keep`, y quita el trabajo al final.",
  "key": "Primero una, después cinco, después todas. La velocidad también multiplica los errores.",
  "linux": "`xargs -P 32` o `parallel`, y `&` con `wait`.",
  "anatomy": [
   "en todos, en paralelo",
   "como mucho 50 a la vez",
   "en segundo plano",
   "espera, y recoge los resultados"
  ]
 },
 "s8-module": {
  "title": "Tu propia caja de herramientas",
  "body": "A estas alturas has tecleado más de una vez las cuatro preguntas del triaje. Conviértelas en un comando. Una función vive hasta que cierras la ventana. Un **módulo** se queda: un archivo con la extensión `.psm1`, en una carpeta con el mismo nombre, debajo de `Documents\\PowerShell\\Modules`. PowerShell lo encuentra allí por sí solo y lo carga cuando usas uno de sus comandos.\n\nLlama a tus funciones como a las demás: un verbo de la lista aprobada, un guion, y un sustantivo con un prefijo corto de la empresa, como `Get-HpTriage`. Así nadie lo confunde con un comando de Microsoft, y el autocompletado con Tab encuentra todas tus herramientas cuando tecleas `Get-Hp`. Escribe encima un bloque de comentarios con `.SYNOPSIS` y `.EXAMPLE`, y `Get-Help` explicará tu comando a una compañera mientras estás de vacaciones.",
  "task": "Crea el módulo `Harborpine` en tu carpeta de módulos, con una función `Get-HpTriage` que tenga un parámetro `$ComputerName` y devuelva el usuario, la hora de arranque y los gigabytes libres de la unidad C. Impórtalo y úsalo con `WS-021`.",
  "key": "Lo que tecleas tres veces merece un nombre.",
  "linux": "Un archivo con funciones cargado desde `.bashrc`, pero que se encuentra solo.",
  "anatomy": [
   "la carpeta tiene el nombre del módulo",
   "y el archivo también",
   "tu comando",
   "cárgalo otra vez tras un cambio"
  ]
 },
 "s8-schedule": {
  "title": "Trabaja mientras duermes",
  "body": "Ya creaste una tarea programada en la Parte 1. En un servidor, tres detalles se vuelven importantes. **La cuenta:** usa `SYSTEM` para el trabajo local, y para el trabajo por la red una **cuenta de servicio administrada de grupo**, cuya contraseña solo conoce el dominio. Nunca uses tu propia cuenta. Cuando cambias tu contraseña, tus tareas mueren, y ya conocimos las consecuencias en el capítulo 3.\n\n**El inicio:** `-Execute pwsh.exe -Argument '-NoProfile -File C:\\Scripts\\health.ps1'`. Sin `-NoProfile`, la tarea depende de un perfil que algún día alguien cambia. **La prueba:** una tarea que nunca se ha ejecutado con éxito es una esperanza. Iníciala una vez a mano, y mira `LastTaskResult`. `0` es bueno. Todo lo demás es un número que puedes buscar.",
  "task": "Registra en `ADM01` una tarea `Health Report` que ejecute `C:\\Scripts\\health.ps1` todos los días a las 6:00 como `SYSTEM`, con `pwsh.exe` y `-NoProfile`. Iníciala una vez, y comprueba que el resultado es 0.",
  "key": "Nunca tu propia cuenta. Nunca sin una ejecución de prueba.",
  "linux": "Un temporizador de `systemd` con su propio usuario de servicio.",
  "anatomy": [
   "qué",
   "cuándo",
   "como quién, y con qué nombre"
  ]
 },
 "s8-api": {
  "title": "Habla con otros sistemas",
  "body": "El sistema de tickets, el cortafuegos, la nube y el chat de tu equipo tienen todos una **API**: una dirección que responde a programas en lugar de a personas. Hablan JSON, e `Invoke-RestMethod` lo traduce a objetos sin que se lo pidas. Así un sistema de tickets se convierte en un cmdlet: `Invoke-RestMethod http://intranet/api/tickets | Where-Object status -eq open`.\n\nHay cuatro verbos. **GET** lee. **POST** crea. **PATCH** cambia. **DELETE** hace lo que piensas. Para enviar datos construyes una tabla hash, la conviertes en JSON con `ConvertTo-Json`, y nombras el tipo con `-ContentType 'application/json'`. Si hay un token de acceso, va en un encabezado, y viene de una caja fuerte, no del script.",
  "task": "Lee los tickets abiertos de la intranet (`http://intranet/api/tickets`). Crea uno nuevo con el título `Disk almost full on FS01` y prioridad 1. Cierra el ticket `4102` con `PATCH` y `status = closed`. Después exporta todos los tickets abiertos a `C:\\Reports\\open-tickets.csv`.",
  "key": "GET lee, POST crea, PATCH cambia. Y el token nunca está en el script.",
  "linux": "`curl -X POST -d @- | jq`, sin las comillas dentro de comillas.",
  "anatomy": [
   "a esta dirección",
   "crea algo",
   "con estos datos, como JSON",
   "y este es su formato"
  ]
 },
 "s8-config": {
  "title": "Saca los números del programa",
  "body": "Un script contiene dos clases de cosas: cómo se hace algo, y con qué. Los nombres de los servidores, el límite del 15 por ciento, la ruta del informe: esto cambia, y el programa no. Ponlo en un archivo aparte.\n\n**JSON** es una buena forma para ello. Es texto, todos los lenguajes saben leerlo, y `ConvertFrom-Json` lo convierte en un objeto con propiedades. Una barra invertida hay que escribirla dos veces en JSON. Si algo va mal, mira ahí primero.\n\nLa ventaja se ve un viernes por la tarde: un compañero que no conoce tu script añade un servidor a una lista, y no tiene que tocar ningún programa. Y en el entorno de pruebas, el mismo script funciona con otro archivo.",
  "task": "Lee `C:\\Scripts\\settings.json`. Para cada servidor que contiene, averigua el espacio libre de la unidad C: en porcentaje, y guarda `Server` y `FreePercent` en la ruta que figura en el archivo bajo `report`. No teclees tú ningún nombre de servidor.",
  "key": "El programa se queda, los números cambian. Sepáralos.",
  "linux": "`jq`, o un archivo con variables que se carga.",
  "anatomy": [
   "el archivo entero como un solo texto",
   "a un objeto",
   "y úsalo"
  ]
 },
 "s8-twice": {
  "title": "Ejecutarlo dos veces sin peligro",
  "body": "Imagina que tu script se detiene a mitad del trabajo. La red desapareció un momento. ¿Qué haces? Lo inicias otra vez. Y ahora depende de cómo se escribió.\n\nUn mal script dice: *crea la carpeta*, y se detiene, porque ya existe. O añade por segunda vez la misma línea a un archivo. Un buen script describe el **objetivo**: *la carpeta debe estar ahí*. Si ya está, no hay nada que hacer. La palabra para esto es **idempotente**. Significa: ejecutarlo una vez o cinco no cambia nada.\n\nLa receta: primero mira, después actúa solo si hace falta, y di lo que has hecho. `if (-not (Test-Path $p)) { New-Item ... }`. Todas las grandes herramientas de automatización, como Desired State Configuration o Ansible, están construidas sobre esta idea.",
  "task": "Escribe `C:\\Scripts\\folders.ps1`. Debe asegurarse de que en `FS01` y `WEB01` existan las carpetas `C:\\Data\\in` y `C:\\Data\\out`, y no hacer nada si ya están ahí. Ejecútalo **dos veces**. La segunda vez no debe haber ningún error.",
  "key": "Describe el objetivo, no el paso. Primero mira, después actúa.",
  "linux": "`mkdir -p` y `grep -q line file || echo line >> file`.",
  "anatomy": [
   "solo si no está ahí",
   "créala",
   "si no, dilo"
  ]
 },
 "s8-splat": {
  "title": "Un comando que cabe en la pantalla",
  "body": "Algunos comandos se alargan. Una regla de cortafuegos nueva tiene enseguida ocho parámetros, y el final de la línea queda en algún lugar fuera de la ventana. Lo que no ves, no lo compruebas.\n\nEl **splatting** ayuda: pones los parámetros en una tabla, uno por línea, y entregas la tabla entera. La tabla se escribe con `@{ }`, y cuando la usas, el `$` se convierte en `@`. `New-NetFirewallRule @rule` es entonces el comando completo.\n\nHay una segunda ventaja. Una tabla se puede cambiar. Añade una línea solo bajo ciertas condiciones, usa la misma tabla para tres servidores, o enséñasela a una compañera antes de ejecutarla.",
  "task": "Crea en `PRN01` una regla de cortafuegos con splatting: nombre `Label API`, entrante, TCP, puerto `9443`, solo desde `10.20.0.30`, permitir. Pon los parámetros en una tabla `$rule` (`CimSession = 'PRN01'` puede ser uno de ellos).",
  "key": "Los comandos largos se convierten en tablas. Se define con $, se usa con @.",
  "linux": "Un array en Bash: `args=(-a -b)` y después `command \"${args[@]}\"`.",
  "anatomy": [
   "una tabla",
   "un parámetro por línea",
   "",
   "entrega la tabla: @ y no $"
  ]
 },
 "s8-sc-fleet": {
  "title": "Escenario: Todas las máquinas de la empresa",
  "body": "Seguridad quiere un aviso legal en cada estación de trabajo al iniciar sesión. El ajuste está en el registro: `HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System`, valor `legalnoticecaption`, texto `Harborpine`. Una directiva de grupo sería el camino correcto, y llegará el mes que viene. Hasta entonces, lo haces con un script.\n\nLa lista viene de Active Directory, y por lo tanto contiene también ordenadores que hace mucho que no existen. Una máquina ya tiene el ajuste. Otra está en una bolsa camino de un cliente. Tu script debe arreglárselas con todo esto, y debe poder ejecutarse otra vez mañana para las que faltan.",
  "key": "Un script que puedes repetir sin miedo está terminado. Todo lo demás es un borrador.",
  "hint": "Primero lee, después decide. Si el valor ya es correcto, devuelve «Already». Si no, ponlo y devuelve «Changed». El bloque catch devuelve «Failed».",
  "goals": [
   "`C:\\Scripts\\notice.ps1` obtiene los ordenadores de Active Directory (todos los nombres que contienen `WS`), no de una lista tecleada.",
   "El ajuste está en todas las estaciones de trabajo a las que se llega.",
   "`C:\\Reports\\notice.csv` tiene una fila por ordenador con `Computer` y `State`: `Changed`, `Already` o `Failed`.",
   "El script puede ejecutarse dos veces: ejecútalo otra vez, y ya nada es `Changed`. (Escribe el segundo resultado en `C:\\Reports\\notice2.csv`, con un parámetro `$Report`.)"
  ]
 },
 "s8-sc-robot": {
  "title": "Escenario: El robot que escribe tickets",
  "body": "Mara está cansada de enterarse de los discos llenos por los usuarios. «¿No pueden los servidores escribir sus propios tickets?», pregunta, medio en broma. Tú te lo tomas en serio.\n\nConstruye un script que compruebe la unidad C de todos los servidores y cree un ticket de prioridad 1 por cada uno con menos del 15 por ciento de espacio libre. Y piensa en mañana por la mañana: el disco seguirá lleno, y nadie quiere un segundo ticket para el mismo servidor.",
  "key": "Antes de que un robot cree algo, debe mirar si ya lo hizo ayer.",
  "hint": "Lee primero los tickets abiertos, y compara el título antes de crear uno nuevo. Y un detalle: en una cadena, escribe ${title}: con llaves si sigue un signo de dos puntos, o PowerShell leerá los dos puntos como parte del nombre.",
  "goals": [
   "`C:\\Scripts\\disk-robot.ps1` existe y crea un ticket por cada servidor con menos del 15 por ciento libre en C: (título: `Low disk space on NAME`).",
   "Ningún otro servidor recibe un ticket.",
   "Ejecútalo una segunda vez: sigue habiendo un solo ticket abierto por servidor.",
   "Una tarea programada `Disk Robot` lo ejecuta todos los días."
  ]
 },
 "s8-sc-standard": {
  "title": "Escenario: Así es como debe ser",
  "body": "Mara está cansada de encontrar servicios que alguien apagó «solo un momento». Ha escrito cómo debe ser, en `C:\\Scripts\\standard.json`: para cada servidor, los servicios que tienen que estar en marcha e iniciarse automáticamente.\n\nEscribe `C:\\Scripts\\enforce.ps1`. Lee el archivo, mira cada servicio, y cambia **solo** lo que difiere. Por cada cambio escribe una línea en `C:\\Reports\\enforce.log`, con el servidor y el servicio. Ejecútalo dos veces. La segunda vez no queda nada por hacer, y el registro no debe crecer.",
  "key": "Describe cómo debe ser, compara, y repara solo la diferencia.",
  "hint": "Los nombres de los servidores son las propiedades del objeto: `$standard.PSObject.Properties` te da `Name` y `Value`.",
  "goals": [
   "El script lee el estándar del archivo. No contiene ningún nombre de servicio.",
   "En los tres servidores, los servicios del estándar están en marcha y se inician automáticamente.",
   "El registro contiene exactamente los tres cambios.",
   "Lo has ejecutado al menos dos veces."
  ]
 },
 "s8-check": {
  "title": "Prueba de conocimientos: Automatización",
  "q": [
   [
    "¿Qué significa *idempotente* para un script?",
    [
     "Puedes ejecutarlo otra vez, y solo cambia lo que todavía no está bien",
     "Es muy rápido",
     "No necesita permisos",
     "Funciona en todos los sistemas"
    ],
    "Tras una interrupción, simplemente lo inicias otra vez."
   ],
   [
    "¿Qué le da `[CmdletBinding(SupportsShouldProcess)]` a tu función?",
    [
     "Los parámetros `-WhatIf` y `-Confirm`",
     "Permisos de administrador",
     "Más velocidad",
     "Un archivo de registro"
    ],
    "Y los cmdlets de dentro también obedecen a `-WhatIf`."
   ],
   [
    "¿Por qué escribes `-ErrorAction Stop` dentro de `try`?",
    [
     "Si no, muchos errores solo se imprimen, y `catch` no se ejecuta nunca",
     "Oculta el error",
     "Detiene el script entero",
     "Es más rápido"
    ],
    "A `catch` solo llegan los errores de terminación."
   ],
   [
    "¿Con qué cuenta debería ejecutarse una tarea programada en un servidor?",
    [
     "Con `SYSTEM` o una cuenta de servicio administrada, nunca con la tuya",
     "Con tu cuenta administrativa",
     "Con la cuenta de invitado",
     "Con la cuenta del último usuario"
    ],
    "Cuando cambias tu contraseña, una tarea con tu cuenta falla, y puede bloquearte."
   ],
   [
    "¿Qué método crea algo nuevo a través de una API REST?",
    [
     "`POST`",
     "`GET`",
     "`PATCH`",
     "`HEAD`"
    ],
    "GET lee, PATCH cambia, DELETE elimina."
   ],
   [
    "¿Dónde tiene que estar un módulo `Harborpine` para que PowerShell lo encuentre?",
    [
     "`Documents\\PowerShell\\Modules\\Harborpine\\Harborpine.psm1`",
     "`C:\\Harborpine.psm1`",
     "`C:\\Windows\\Harborpine.ps1`",
     "En el escritorio"
    ],
    "Carpeta y archivo tienen el mismo nombre, debajo de una carpeta de `$env:PSModulePath`."
   ],
   [
    "¿Qué quiere decir *idempotente*?",
    [
     "Ejecutarlo varias veces da el mismo resultado que ejecutarlo una vez",
     "Se ejecuta sin contraseña",
     "Solo se ejecuta de noche",
     "No puede cometer errores"
    ],
    "Primero mira, actúa solo si hace falta. Así puedes iniciarlo otra vez sin miedo."
   ],
   [
    "¿Por qué una lista de servidores va en un archivo aparte, y no en el script?",
    [
     "Se puede cambiar sin tocar el programa",
     "Porque PowerShell no puede guardar listas",
     "Hace más rápido el script",
     "Para que nadie pueda leerla"
    ],
    "Los números cambian, el programa se queda."
   ],
   [
    "`$p = @{ Name = 'Spooler' }`. ¿Cómo le entregas esta tabla a `Get-Service`?",
    [
     "`Get-Service @p`",
     "`Get-Service $p`",
     "`Get-Service #p`",
     "`Get-Service {p}`"
    ],
    "Se define con $, se usa con @. Esto se llama splatting."
   ]
  ]
 }
};
