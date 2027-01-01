/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t4, es. The fields are explained at fill() in js/i18n.js.
export default {
 "r-process": {
  "title": "Un programa es una receta, un proceso es una comida",
  "body": "Un programa es un archivo en el disco. No hace nada. Es una receta en un cajón. Cuando lo inicias, Windows abre la receta, reserva algo de memoria, le da un número a todo el asunto y empieza a cocinar. Eso que está en marcha es un **proceso**, y el número es su **PID**. Inicia el mismo programa tres veces y tendrás una receta y tres comidas.\n\nEl número importa más que el nombre. Los nombres se repiten: en una máquina Windows sana funcionan decenas de procesos llamados `svchost`, cada uno un contenedor que aloja unos cuantos servicios del sistema. Si terminas «svchost» por su nombre no estás resolviendo un problema, te estás convirtiendo en uno. Así que encuentras el proceso correcto por el nombre y actúas sobre él por el número.\n\nLuego están los procesos que nadie ve. Un **servicio** es un proceso que arranca sin usuario, no tiene ventana y está a cargo de un supervisor, el Service Control Manager. La cola de impresión, el cliente DNS y el servidor web viven todos así. Si terminas el proceso de un servicio, el supervisor anota que su hijo ha muerto inesperadamente. Si **detienes el servicio**, todos quedan informados y nadie entra en pánico. Prefiere la segunda manera.\n\nPor último, una advertencia sobre una costumbre popular. Cuando un ordenador va lento, la gente busca algo que matar. Terminar un proceso no es un diagnóstico. Elimina el síntoma junto con las pruebas, y el mismo proceso volverá mañana a la misma hora. Mira primero quién lo inició, desde cuándo funciona y qué escribió en el registro. Después, adelante, mátalo."
 },
 "t4-ps": {
  "title": "¿Qué está en marcha?",
  "body": "`Get-Process` lista los programas en ejecución. Las columnas importantes son `Id`, el número del proceso, `WS` (working set), la memoria que usa de verdad, y `CPU`, el tiempo de procesador en segundos **desde que arrancó**. Este último no es un porcentaje. Un proceso que lleva un mes en marcha puede mostrar un número grande y ser perfectamente inocente.\n\nEl más antiguo `tasklist` funciona en cualquier shell y en cualquier versión de Windows. Dos de sus opciones no tienen sustituto fácil: `tasklist /svc` muestra qué servicios viven dentro de qué proceso, y así es como miras dentro de un `svchost`. `tasklist /fi \"STATUS eq NOT RESPONDING\"` lista los programas colgados.",
  "task": "Muestra el proceso `OUTLOOK`. Después los cinco procesos con más tiempo de procesador. Después usa `tasklist /svc` para ver qué servicios se esconden en los procesos `svchost`.",
  "key": "CPU significa aquí segundos desde el arranque, no el porcentaje de ahora mismo.",
  "linux": "`Get-Process` es `ps`, `tasklist` es `ps aux`, y no hay un `top` incorporado. Ordenar y tomar los cinco primeros es el sustituto habitual."
 },
 "t4-kill": {
  "title": "Terminar un proceso",
  "body": "`Stop-Process -Name notepad` termina todos los procesos con este nombre, y `Stop-Process -Id 6720` termina exactamente uno. `taskkill` hace lo mismo con `/im` para el nombre y `/pid` para el número. El trabajo sin guardar se pierde, así que en el ordenador de otra persona preguntas antes de hacerlo.\n\nUn programa colgado puede ignorar una petición normal. `-Force`, o `/f` en `taskkill`, lo termina sin preguntarle al programa. El orden es siempre el mismo: encontrarlo, comprobar que es el correcto, pedirlo con educación, y solo entonces usar la fuerza.",
  "task": "Un programa no responde. Encuéntralo, anota su `Id` y termínalo por su número. No toques `notepad`, que tiene notas sin guardar.",
  "key": "Encuentra por el nombre, actúa por el número.",
  "linux": "`Stop-Process` es `kill`, y `-Force` es `kill -9`.",
  "anatomy": [
   "todos los procesos",
   "que no responden"
  ]
 },
 "t4-services": {
  "title": "Servicios: detener, iniciar y la tercera pregunta",
  "body": "Un servicio tiene un **estado** y un **tipo de inicio**, y responden a preguntas distintas. El estado dice si funciona ahora. El tipo de inicio dice qué pasa en el próximo arranque: `Automatic` lo inicia, `Manual` espera a que algo lo necesite, `Disabled` lo prohíbe. `Get-Service Spooler | Select-Object Name, Status, StartType` muestra los dos.\n\n`Start-Service` y `Stop-Service` cambian el presente. `Set-Service -StartupType Automatic` cambia el futuro. Normalmente necesitas los dos, y olvidar el segundo es un clásico: todo funciona, el ticket se cierra, y después de la siguiente noche de actualizaciones vuelve el mismo ticket. Un servicio que está en `Disabled` no se puede iniciar de ninguna manera hasta que cambies su tipo de inicio.",
  "task": "El servicio de impresión `Spooler` no funciona, y se niega a iniciarse. Averigua por qué, repáralo de modo que sobreviva también a un reinicio, e inícialo.",
  "key": "¿Funciona ahora, y funcionará mañana? Dos preguntas, dos comandos.",
  "linux": "`Start-Service` es `systemctl start`, `Set-Service -StartupType Automatic` es `systemctl enable`, y `Disabled` es `mask`, no `disable`.",
  "anatomy": [
   "configura este servicio",
   "iniciar en cada arranque"
  ]
 },
 "t4-sc": {
  "title": "Lo mismo desde el lado antiguo: sc y net",
  "body": "En un entorno de rescate, en un script antiguo o en una máquina donde PowerShell está roto, sigues teniendo `sc` y `net`. `sc query Spooler` muestra el estado, `sc qc Spooler` muestra la configuración: el programa que hay detrás del servicio, su tipo de inicio y la cuenta con la que se ejecuta. `net start` y `net stop` esperan a que el trabajo esté hecho e informan del resultado, mientras que `sc start` solo envía la petición y vuelve.\n\n`sc config` tiene una peculiaridad que le ha costado muchas horas al mundo: **el espacio después del signo igual es obligatorio**. `start= auto` funciona, `start=auto` no se aceptó durante décadas. Y en Windows PowerShell 5.1, `sc` es un alias de un comando completamente distinto, `Set-Content`. Allí tienes que escribir `sc.exe`.",
  "task": "Con las herramientas antiguas: mira la configuración de `W32Time` (el servicio de hora de Windows), ponlo en inicio automático, e inícialo con `net start`.",
  "key": "start= auto, con el espacio. Nadie sabe por qué, todo el mundo lo recuerda.",
  "linux": "Piensa en `sc qc` como en `systemctl cat`: muestra cómo está definido el servicio."
 },
 "r-events": {
  "title": "La máquina lleva un diario",
  "body": "Cada ordenador con Windows lleva un diario, y es más sincero que cualquier usuario. «Yo no he tocado nada» es una frase que oirás a menudo. El registro de eventos tiene la hora, al segundo, en que se tocó.\n\nHay tres libros que deberías conocer por su nombre. **System** pertenece al propio Windows: servicios, controladores, reinicios, hora. **Application** pertenece a los programas. **Security** anota quién ha iniciado sesión, quién no lo consiguió y quién cambió una cuenta, y solo los administradores pueden leerlo. Debajo de estos tres hay cientos de registros más pequeños para componentes concretos, por ejemplo el del Programador de tareas.\n\nCada entrada tiene un origen, un nivel y un **identificador de evento**. El identificador es la parte útil, porque la misma cosa tiene siempre el mismo número, en todos los idiomas y en todas las máquinas. No necesitas muchos. Estos te sacarán adelante en la mayoría de los incidentes:\n\n- `1074` alguien o algo pidió un reinicio, y la entrada dice quién\n- `41` y `6008` la máquina se apagó sin despedirse: corriente, fallo o un dedo en el botón\n- `7000` a `7034` un servicio no arrancó, o murió\n- `4624` un inicio de sesión tuvo éxito, `4625` uno falló\n- `4740` una cuenta quedó bloqueada\n- `4720` se creó una cuenta\n- `1102` se borró el registro de seguridad, cosa que la gente honrada rara vez hace\n\nUna advertencia, porque aquí tropieza todo el mundo: **una máquina sana tiene errores en su registro.** Decenas, todos los días. Si abres el registro y sales a cazar lo rojo, encontrarás algo, y no tendrá nada que ver con tu problema. Así que empieza por la hora. ¿Cuándo empezó? ¿Qué se escribió en los dos minutos anteriores? Un registro no es una lista de sospechosos. Es una línea del tiempo."
 },
 "t4-events": {
  "title": "Lee el diario",
  "body": "`Get-WinEvent -LogName System -MaxEvents 10` muestra las diez entradas más recientes. Para buscar, usa una **tabla hash de filtro**, que deja el trabajo al servicio de registro en lugar de arrastrar cien mil entradas por la tubería: `Get-WinEvent -FilterHashtable @{LogName='System'; Level=2; StartTime=(Get-Date).AddHours(-4)}`.\n\nLos niveles son números: 1 crítico, 2 error, 3 advertencia, 4 información. También puedes filtrar por `Id`. La tabla corta los mensajes largos, así que envía la entrada interesante a `Format-List` para leerla entera. En scripts más antiguos encontrarás `Get-EventLog`. Solo existe en Windows PowerShell 5.1.",
  "task": "Muestra los errores (nivel 2) de las últimas 4 horas en el registro `System`. Algo terminó la cola de impresión. Mira en el registro `Application` en ese mismo minuto, y escribe el nombre del módulo culpable (una `.dll`) en `C:\\Logs\\cause.txt`.",
  "key": "No salgas a cazar lo rojo. Empieza por la hora.",
  "linux": "Esto es `journalctl -p err --since \"4 hours ago\"`, con llaves.",
  "anatomy": [
   "busca en los registros",
   "entradas del registro System",
   "que sean errores",
   "de las últimas cuatro horas"
  ]
 },
 "t4-info": {
  "title": "¿Quién eres, máquina?",
  "body": "Antes de reparar un ordenador, averigua qué es. `systeminfo` imprime una página sobre Windows, el hardware, el último arranque y las actualizaciones instaladas. Para datos sueltos, usa **CIM**, la base de datos de inventario incorporada en Windows. `Get-CimInstance Win32_OperatingSystem` conoce la versión y la hora del último arranque, `Win32_ComputerSystem` el modelo y la memoria, `Win32_BIOS` el número de serie.\n\nLa hora del último arranque vale más de lo que parece. «Lo reinicio todos los días» significa a menudo que alguien cierra la tapa. `(Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime` te da el tiempo real en marcha. En guías antiguas encontrarás `wmic`. Microsoft ha retirado esa herramienta de Windows 11, y `Get-CimInstance` es su sustituto.",
  "task": "Ejecuta `systeminfo`. Después obtén el número de serie de `Win32_BIOS`, y calcula el tiempo en marcha a partir de `Win32_OperatingSystem`.",
  "key": "Pregunta a la máquina cuánto lleva en marcha, no al usuario.",
  "linux": "`uptime`, `uname -a`, `dmidecode` y `free`, todo desde una base de datos.",
  "anatomy": [
   "ahora",
   "menos",
   "el momento del último arranque"
  ]
 },
 "t4-disk": {
  "title": "¿Adónde se fue el espacio?",
  "body": "`Get-Volume` muestra cuánto espacio queda. Un disco de sistema lleno causa problemas que parecen cualquier cosa menos un disco lleno: las actualizaciones fallan, los programas no guardan, los perfiles no se cargan. Por eso esta comprobación va al principio de todo diagnóstico.\n\nPara encontrar el espacio, deja que la máquina busque sus archivos más grandes. Vale la pena conservar la tubería: lista todo, quédate con los archivos, ordena por `Length`, toma los diez primeros. Añade `-Force` para incluir las carpetas ocultas y `-ErrorAction SilentlyContinue` para saltarte las que no puedes leer. Después para y piensa antes de borrar. Un archivo grande no es necesariamente inútil, y `C:\\Windows` se limpia con sus propias herramientas, nunca con `del`.",
  "task": "Comprueba el espacio libre. Encuentra los diez archivos más grandes de `C:`. Tres volcados de fallos de un programa de etiquetas llenan el disco: borra estos volcados, pero deja en paz el archivo de configuración del programa.",
  "key": "¿Un problema extraño? Comprueba el espacio libre antes de comprobar tu cordura.",
  "linux": "`Get-Volume` es `df -h`. La tubería es lo que haces con `du -a | sort -rn | head`.",
  "anatomy": [
   "todos los archivos, también los ocultos",
   "el más grande primero",
   "diez de ellos, con ruta y tamaño"
  ]
 },
 "t4-tasks": {
  "title": "Trabajo que empieza solo",
  "body": "El **Programador de tareas** inicia programas a una hora determinada, en el arranque o cuando alguien inicia sesión. Una tarea tiene tres partes: una **acción** (qué), un **desencadenador** (cuándo) y una **entidad de seguridad** (como quién). En PowerShell haces primero las partes y luego las registras juntas.\n\nLa tercera parte es la que más problemas causa. Una tarea que se ejecuta como tú solo funciona mientras tienes la sesión iniciada, salvo que guardes tu contraseña. Por eso las tareas de la máquina se ejecutan a menudo como `SYSTEM`, que siempre está ahí y tiene todos los derechos en este ordenador. Eso también significa que quien pueda cambiar el script puede hacer aquí cualquier cosa, así que guarda esos scripts en una carpeta en la que los usuarios normales no puedan escribir. `Get-ScheduledTaskInfo` muestra el último resultado: **0 significa éxito**, todo lo demás es un mensaje para ti.",
  "task": "Crea la tarea `Cleanup`, que ejecuta `pwsh -ExecutionPolicy Bypass -File C:\\Tools\\cleanup.ps1` todos los días a las 2 de la madrugada como `SYSTEM`. Iníciala una vez a mano, y comprueba su último resultado.",
  "key": "Qué, cuándo, como quién. Si una tarea falla, haz primero la tercera pregunta.",
  "linux": "Esto es `cron`, con un objeto aparte para cada columna del crontab.",
  "anatomy": [
   "qué",
   "cuándo",
   "registra las dos cosas, como SYSTEM"
  ]
 },
 "r-memory": {
  "title": "Lo que significa de verdad «memoria llena»",
  "body": "«Mi ordenador necesita más memoria». Oirás esta frase todas las semanas, y en la mitad de los casos será verdad. La otra mitad merece entenderse.\n\nLa **memoria**, o RAM, es el escritorio. El **disco** es el armario. Un programa que trabaja necesita sus papeles encima de la mesa. Si la mesa está llena, Windows toma los papeles que nadie ha mirado en un rato y los mete en un cajón del armario, llamado **archivo de paginación**. Cuando el programa los quiere de vuelta, se van a buscar. Es normal, y un poco de esto no le hace daño a nadie.\n\nSe pone mal cuando la mesa es tan pequeña que para cada frase hay que ir a buscar cada papel. Entonces el disco trabaja sin pausa, el procesador espera, y el ratón se mueve como una barca en una sopa espesa. El usuario dice «el disco es lento». El disco es inocente. Le han dado el trabajo de la memoria.\n\nAhora la parte sorprendente. En un ordenador sano, **casi toda** la memoria debería estar en uso. Windows llena la parte libre de la mesa con papeles que probablemente necesitarás después. Es la lista **standby**, y se devuelve en el momento en que un programa la pide. La memoria libre es memoria desperdiciada. Así que no mires «en uso». Mira **Available**, disponible. Si eso está cerca de cero durante mucho tiempo, hay un problema.\n\nY hay un tercer número, que pilla a quienes solo miran los dos primeros. El **commit** es la suma de todo lo que Windows ha prometido a todos los programas. El límite es la memoria más el archivo de paginación. Un programa que pide más y más, y nunca devuelve nada, tiene una **fuga**. Puede tardar días. Una mañana se alcanza el límite, los programas mueren sin motivo visible, y un reinicio lo «arregla» hasta el jueves siguiente. A este lo conocerás muy pronto en un escenario."
 },
 "t4-path": {
  "title": "El svchost equivocado",
  "body": "En todo Windows hay muchos procesos llamados `svchost`. Es la casa en la que Windows guarda sus servicios, y es completamente normal ver una docena. Precisamente por eso a los programas indeseados les gusta usar el nombre. En una lista de doce, nadie nota un decimotercero.\n\nUn nombre se puede elegir libremente. Un **lugar** es más difícil de falsificar. El `svchost.exe` auténtico vive en `C:\\Windows\\System32` y en ningún otro sitio. Así que la pregunta no es «¿es bueno este nombre?», sino «¿desde dónde se inició?». `Get-Process` conoce la respuesta en la propiedad `Path`. En una ventana normal no la ves para todos los procesos, así que usa una con privilegios elevados.",
  "task": "Un proceso con el nombre `svchost` no viene de `C:\\Windows\\System32`. Escribe su **ruta** en `C:\\Logs\\impostor.txt`, termina exactamente ese proceso y deja en paz a los auténticos. No borres el archivo: alguien querrá examinarlo.",
  "key": "No te fíes del nombre de un proceso. Pregunta por su ruta.",
  "linux": "`ls -l /proc/PID/exe` responde a la misma pregunta.",
  "anatomy": [
   "todos los procesos con este nombre",
   "con el archivo del que salieron"
  ]
 },
 "t4-depend": {
  "title": "Servicios que se apoyan unos en otros",
  "body": "Algunos servicios no pueden sostenerse solos. El cortafuegos necesita el *motor de filtrado de base* (Base Filtering Engine), y se niega a funcionar sin él. Windows conoce estas relaciones. Si inicias un servicio, primero se inicia todo lo que necesita. Si quieres detener uno en el que se apoyan otros, Windows te avisa.\n\n`Get-Service NAME -RequiredServices` pregunta hacia abajo: ¿qué necesita? `-DependentServices` pregunta hacia arriba: ¿quién lo necesita? Haz la segunda pregunta antes de detener nada en una máquina que no conoces. Se tarda tres segundos, y ha salvado muchas tardes.",
  "task": "Averigua qué necesita el servicio de cortafuegos `mpssvc`, y quién depende de `BFE`. Escribe el nombre del servicio que depende de `BFE` en `C:\\Logs\\depends.txt`.",
  "key": "Antes de detener un servicio, pregunta quién se apoya en él.",
  "linux": "`systemctl list-dependencies`, y con `--reverse` en la otra dirección.",
  "anatomy": [
   "este servicio",
   "¿quién se caería sin él?"
  ]
 },
 "t4-recovery": {
  "title": "Si se cae, levántalo",
  "body": "Los servicios fallan. Los buenos, rara vez; otros, los martes. Windows puede reaccionar por sí mismo: volver a iniciar el servicio después de un minuto, una vez, dos veces o siempre. Esto forma parte de la configuración del servicio, y de fábrica ahí no hay nada.\n\nLa herramienta es antigua, y su gramática es peculiar. `sc.exe failure NAME reset= 86400 actions= restart/60000/restart/60000//` significa: después de un fallo, reinícialo tras 60000 milisegundos, la segunda vez igual, y la tercera vez no hagas nada. Después de 86400 segundos sin fallos, empieza a contar de nuevo. El espacio **después** del signo igual es obligatorio. En PowerShell escribe `sc.exe`, porque las versiones antiguas tomaban `sc` por otra cosa.\n\nTen cuidado con la comodidad. Un servicio que se reinicia todas las noches tiene un problema, y ahora nadie lo ve. Así que mira de vez en cuando en el registro System si aparece el evento `7034`.",
  "task": "Configura el servicio `LabelPump` de modo que Windows lo reinicie un minuto después de un fallo (`restart/60000`). Compruébalo con `sc.exe qfailure`.",
  "key": "Deja que Windows lo reinicie, y deja que el registro te diga cuántas veces.",
  "linux": "`Restart=on-failure` y `RestartSec=60` en el archivo de unidad de systemd.",
  "anatomy": [
   "qué pasa si este servicio falla",
   "olvida los fallos después de un día",
   "reinícialo después de 60 segundos"
  ]
 },
 "t4-sc-print": {
  "title": "Escenario: No se imprime nada",
  "body": "«La impresora está rota», dice la nota de tu mesa. No lo está. Otras personas imprimen en ella. En este ordenador la cola está muerta, y cuando inicias el servicio vuelve a morir un segundo después.\n\nUn servicio que muere una y otra vez suele estar atragantándose con algo. Averigua con qué.",
  "key": "Detén la cola de impresión, vacía su carpeta, iníciala. El truco más viejo del servicio de asistencia sigue funcionando.",
  "hint": "El registro Application nombra un archivo. Los trabajos de impresión esperan como archivos en una carpeta, y uno dañado mata al servicio cada vez.",
  "goals": [
   "Encuentra el motivo en el registro de eventos.",
   "Quita de la carpeta de la cola el trabajo de impresión dañado.",
   "Pon en marcha el servicio `Spooler`."
  ]
 },
 "t4-sc-slow": {
  "title": "Escenario: Cada día va más lento",
  "body": "Esta estación de trabajo era rápida hace tres semanas. Cada día es un poco más lenta, y nadie ha instalado nada. Ese patrón, lento y constante, tiene una causa típica: un programa que pide memoria y nunca la devuelve. Se llama **fuga de memoria**.\n\nEncuentra al culpable, demuéstralo con números y acaba con el sufrimiento como es debido. Es un servicio, así que trátalo como tal.",
  "key": "Cada día más lento significa que algo crece cada día. Busca lo que crece.",
  "hint": "Ordena por WorkingSet, no por CPU. Después pregunta cuánto tiempo lleva la máquina en marcha.",
  "goals": [
   "Ordena los procesos por memoria y encuentra al culpable.",
   "Reinicia el servicio que hay detrás, para que se libere la memoria.",
   "Escribe una nota `C:\\Logs\\leak.txt` con el nombre del servicio y cuánto tiempo llevaba la máquina en marcha."
  ]
 },
 "t4-sc-port": {
  "title": "Escenario: Dos servicios, una puerta",
  "body": "El servicio `ShipSync` funcionó durante meses. Desde que el ordenador se reinició esta mañana, ya no arranca: «The process terminated unexpectedly». El archivo está ahí, la cuenta es correcta y el disco tiene sitio.\n\nEn un puerto solo puede escuchar un programa. Si dos quieren el mismo, gana el más rápido, y después de un reinicio puede que sea el otro.",
  "key": "Un puerto, un programa. Después de un reinicio gana el más rápido.",
  "hint": "El registro de eventos da un número. Pregunta quién está sentado en ese número.",
  "goals": [
   "Encuentra el motivo en el registro de eventos.",
   "Averigua qué proceso ocupa el puerto, y a qué servicio pertenece.",
   "El servicio antiguo `LegacyWeb`, que nadie necesita desde la primavera, está detenido y ya no arranca solo.",
   "`ShipSync` funciona."
  ]
 },
 "t4-check": {
  "title": "Prueba de conocimientos: La máquina en marcha",
  "q": [
   [
    "Un servicio funciona hoy, pero vuelve a estar detenido después de cada reinicio. ¿Qué cambias?",
    [
     "Su tipo de inicio, con `Set-Service -StartupType Automatic`",
     "Su estado, con `Start-Service`",
     "Su proceso, con `Stop-Process`",
     "Su nombre para mostrar"
    ],
    "El estado es el presente y el tipo de inicio es el futuro."
   ],
   [
    "¿Qué significa la columna `CPU` de `Get-Process`?",
    [
     "Los segundos de procesador usados desde que arrancó el proceso",
     "La carga actual en porcentaje",
     "El número de núcleos del procesador",
     "La prioridad del proceso"
    ],
    "Un proceso que lleva mucho tiempo en marcha tiene un número grande sin ser un problema."
   ],
   [
    "Diez procesos se llaman `svchost`. ¿Cómo averiguas cuál aloja el cliente DNS?",
    [
     "`tasklist /svc`",
     "`Get-Process svchost`",
     "`taskkill /im svchost.exe`",
     "`sc query`"
    ],
    "`/svc` imprime los servicios que hay dentro de cada proceso."
   ],
   [
    "Quieres saber quién reinició un servidor anoche. ¿Qué identificador de evento buscas?",
    [
     "`1074`",
     "`4625`",
     "`7036`",
     "`1000`"
    ],
    "1074 nombra al usuario y el proceso que pidieron el reinicio. 4625 es un inicio de sesión fallido."
   ],
   [
    "¿Qué significa un último resultado de tarea de `0`?",
    [
     "La tarea tuvo éxito",
     "La tarea no se ha ejecutado nunca",
     "La tarea está deshabilitada",
     "La tarea no se encontró"
    ],
    "Los programas comunican 0 cuando tienen éxito. Cualquier otro número es un código de error."
   ],
   [
    "Un programa se cuelga e ignora `Stop-Process`. ¿Qué viene después?",
    [
     "El mismo comando con `-Force`",
     "Reiniciar el ordenador",
     "Borrar el archivo del programa",
     "Terminar todos los procesos del usuario"
    ],
    "Primero con educación, después con fuerza, sobre un solo proceso y por su número."
   ],
   [
    "Una lista muestra `svchost` doce veces. ¿Cómo averiguas si uno de ellos es falso?",
    [
     "Por la ruta: el auténtico está en `C:\\Windows\\System32`",
     "Por el número: más de diez son sospechosos",
     "Por la memoria: el más grande es el falso",
     "Por el nombre: el falso tiene una mayúscula"
    ],
    "Un nombre se puede elegir libremente. El lugar es más difícil de falsificar."
   ],
   [
    "¿Qué preguntas antes de detener un servicio en un servidor desconocido?",
    [
     "Qué servicios dependen de él",
     "Qué antigüedad tiene",
     "Cuánto espacio de disco usa",
     "En qué lenguaje está escrito"
    ],
    "`Get-Service NAME -DependentServices` muestra quién se caería con él."
   ],
   [
    "Casi toda la memoria de un ordenador está en uso, pero `Available` es alto. ¿Cuál es la situación?",
    [
     "Es normal: Windows usa la memoria libre como caché",
     "Es urgente: el ordenador necesita más memoria",
     "Es una fuga de memoria",
     "Es un virus"
    ],
    "La caché se devuelve enseguida cuando un programa la necesita. Mira Available."
   ],
   [
    "Un servicio no arranca: «Cannot listen on port 8085». ¿Qué buscas?",
    [
     "Otro programa que ya usa este puerto",
     "Un cable de red roto",
     "Una contraseña equivocada del servicio",
     "Un disco lleno"
    ],
    "En un puerto solo puede escuchar un programa."
   ]
  ]
 }
};
