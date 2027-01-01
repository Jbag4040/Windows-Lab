/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t7, es. The fields are explained at fill() in js/i18n.js.
export default {
 "r-method": {
  "title": "La diferencia entre arreglar y adivinar",
  "body": "En septiembre de 1947, los ingenieros del Harvard Mark II encontraron una polilla en uno de los relés, la pegaron con cinta en el libro de registro y escribieron al lado: primer caso real de un bicho (bug) encontrado. El chiste tiene setenta y nueve años. Lo que la gente olvida es el libro. Pudieron reírse de la polilla porque alguien había mirado, relé por relé, hasta que solo quedó un sitio donde podía estar el fallo.\n\nLa mayoría de la gente no repara así los ordenadores. Prueba cosas. Reinicia, reinstala, cambia un ajuste que alguien mencionó en un foro en 2014, y a veces el problema desaparece. Entonces no ha aprendido nada, porque cambió cinco cosas y no sabe cuál era. Y a veces el problema se va mientras se instala uno nuevo.\n\nUn método es más lento los primeros cinco minutos y más rápido el resto de tu vida:\n\n- **1. Di con precisión qué va mal.** No «la red está rota», sino «este ordenador no puede abrir el portal, desde esta mañana, con este mensaje». La mitad de los problemas pierde aquí su misterio.\n- **2. Encuentra la frontera.** ¿Quién más lo tiene? ¿Funciona con otro nombre, otro usuario, otra máquina? Cada respuesta corta el mundo por la mitad.\n- **3. Mira antes de tocar.** Estado, registro de eventos, espacio libre, red. Leer es gratis y no puede empeorar nada.\n- **4. Formula una sola sospecha, y comprueba solo esa.** Di en voz alta qué esperas ver si tienes razón.\n- **5. Cambia una cosa.** Si no ayuda, devuélvela a como estaba antes de probar la siguiente.\n- **6. Demuestra que funciona,** desde el lugar donde está el usuario.\n- **7. Anótalo.** Bastan dos líneas. La próxima víctima de este problema puedes ser tú.\n\nLa pregunta más vieja del oficio encaja en el paso dos, y resuelve más casos que cualquier herramienta: **¿qué ha cambiado?** Las máquinas no se levantan de mal humor. Algo se instaló, se movió, cambió de nombre, se llenó, caducó o «solo se probó un momento»."
 },
 "t7-gather": {
  "title": "Primero recoger, después pensar",
  "body": "Cuando una máquina se porta mal, hazle una foto antes de tocarla. Un reinicio vacía la memoria, y con ella las pruebas. Cuatro áreas lo cubren casi todo: el sistema (versión, tiempo en marcha), el espacio en el disco, los servicios que deberían funcionar y no lo hacen, y los errores del registro.\n\nEscribe la foto en un solo archivo. La compararás con el estado después de tu reparación, la adjuntarás al ticket, o se la enseñarás a una compañera que hará la pregunta que tú olvidaste. El operador `>>` y el cmdlet `Out-File -Append` añaden al mismo archivo, y un título con `Write-Output` entre las partes lo hace legible.",
  "task": "Crea `C:\\Logs\\snapshot.txt` con cuatro partes: el sistema operativo con la hora de su último arranque, la información de los volúmenes, los servicios que están `Stopped` aunque son `Automatic`, y los errores del registro `System`.",
  "key": "Un reinicio es una reparación y una trituradora de papel. Primero la foto.",
  "linux": "Este es el momento de `uptime`, `df -h`, `systemctl --failed` y `journalctl -p err`."
 },
 "t7-perf": {
  "title": "Lento: pero ¿qué clase de lento?",
  "body": "«Lento» es una sensación. A un ordenador le pueden faltar cuatro cosas: procesador, memoria, disco o red, y cada una tiene su propio remedio. Comprar memoria para una máquina con el disco saturado es una forma cara de no cambiar nada.\n\n`Get-Counter` las mide. `\\Processor(_Total)\\% Processor Time` por encima de 85 durante minutos significa que el límite es el procesador. `\\Memory\\Available MBytes` por debajo de unos cientos, junto con muchas `\\Memory\\Pages/sec`, significa que falta memoria. `\\PhysicalDisk(_Total)\\Avg. Disk Queue Length` por encima de 2 por cada disco significa que hay peticiones haciendo cola. Sin parámetros, `Get-Counter` muestra las más importantes de una vez. Después pregunta qué proceso lo causa.",
  "task": "Ejecuta `Get-Counter` y decide cuál de las cuatro es el cuello de botella. Mídelo tres veces con `-MaxSamples 3`. Después escribe una palabra en `C:\\Logs\\bottleneck.txt`: `processor`, `memory`, `disk` o `network`.",
  "key": "Procesador, memoria, disco, red. Mide cuál es, antes de comprar uno.",
  "linux": "`vmstat`, `iostat` y `top` en un solo cmdlet.",
  "anatomy": [
   "mide",
   "cuántas peticiones esperan al disco",
   "tres veces, porque un solo valor es casualidad"
  ]
 },
 "r-registry": {
  "title": "Los ajustes que hay detrás de los ajustes",
  "body": "Detrás de casi todos los interruptores de la configuración de Windows hay un valor en una base de datos llamada **registro de Windows** (registry). En los noventa sustituyó a cientos de pequeños archivos de texto, y desde entonces tiene fama de casa encantada. Es injusto. Es un árbol de carpetas, llamadas **claves**, con **valores** con nombre dentro, y puedes recorrerlo como se recorre un disco.\n\nDos ramas importan en la vida diaria. `HKLM` (HKEY_LOCAL_MACHINE) contiene los ajustes del ordenador. Para cambiarlos necesitas una ventana con privilegios elevados. `HKCU` (HKEY_CURRENT_USER) contiene los ajustes de la persona que ha iniciado sesión, y esa persona puede cambiarlos libremente. Cuando un programa se comporta de forma distinta para dos usuarios del mismo ordenador, la diferencia suele vivir en HKCU.\n\nPowerShell muestra el registro como unidades: `Get-ChildItem HKLM:\\SOFTWARE` lista claves, y `Get-ItemProperty` lee los valores de una clave. La antigua herramienta `reg` hace lo mismo en cualquier shell.\n\nVale la pena recordar tres lugares. Los programas que arrancan en cada inicio de sesión están en `...\\CurrentVersion\\Run`, y ahí es donde les gusta inscribirse a los invitados indeseados. La lista de programas instalados está en `...\\CurrentVersion\\Uninstall`. Y si Escritorio remoto está permitido lo decide un valor con el encantador nombre `fDenyTSConnections`, donde 0 significa sí, porque está permitido cuando no está denegado.\n\nEl registro no tiene deshacer ni conciencia. Acepta cualquier valor, incluidos los que impiden que Windows arranque. Así que exporta la clave antes de cambiarla. `reg export` tarda un segundo, y el archivo que escribe es un botón de deshacer que has construido tú."
 },
 "t7-registry": {
  "title": "Leer, guardar, cambiar",
  "body": "`Get-ItemProperty` con una clave imprime sus valores. `Set-ItemProperty` cambia uno, `Remove-ItemProperty` elimina uno. Escribe siempre la unidad con sus dos puntos: `HKCU:\\Software\\...`. Las rutas con espacios necesitan comillas.\n\nAntes de cada cambio, guarda la clave: `reg export HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run C:\\Logs\\run.reg`. Fíjate en que `reg` escribe la misma ruta **sin** los dos puntos, porque es más antiguo. El archivo es texto plano, y un doble clic en él restaura lo que había.",
  "task": "Un programa llamado `QuickCoupons` arranca cada vez que este usuario inicia sesión, y nadie lo quiere. Lee la clave `HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`, expórtala a `C:\\Logs\\run.reg`, y quita solo este valor.",
  "key": "Primero exporta. El registro no tiene deshacer, a menos que lo hagas tú.",
  "linux": "Imagina que todos los archivos de `/etc` y de tu `~/.config` fueran un solo árbol con tipos.",
  "anatomy": [
   "elimina un valor",
   "de esta clave",
   "con este nombre"
  ]
 },
 "t7-repair": {
  "title": "Cuando el propio Windows está dañado",
  "body": "A veces el fallo no está en un programa sino en Windows: un fallo durante una actualización, un disco que se muere, una herramienta de limpieza que limpió demasiado. Dos comandos reparan los archivos del sistema, y su orden importa.\n\n`sfc /scannow` compara cada archivo protegido del sistema con una copia de referencia y sustituye los dañados. Esa copia de referencia, el **almacén de componentes**, también puede estar dañada. Entonces `sfc` informa de que encontró archivos dañados y no pudo repararlos. En ese caso, repara primero el almacén con `DISM /Online /Cleanup-Image /RestoreHealth`, que trae archivos limpios de los servidores de actualización, y después ejecuta otra vez `sfc /scannow`. Los dos necesitan una ventana con privilegios elevados y algo de paciencia.",
  "task": "Ejecuta `sfc /scannow` y lee el resultado. Repara el almacén de componentes con DISM. Ejecuta `sfc /scannow` otra vez hasta que informe de éxito.",
  "key": "SFC repara Windows desde el almacén. DISM repara el almacén. Si SFC falla: DISM, y después SFC otra vez.",
  "linux": "La idea de `apt install --reinstall`, aplicada a todo el sistema.",
  "anatomy": [
   "trabaja sobre el Windows en marcha",
   "en su almacén de componentes",
   "y sustituye lo que esté dañado"
  ]
 },
 "t7-updates": {
  "title": "¿Qué ha cambiado? Actualizaciones e instalaciones",
  "body": "«No funciona desde ayer». Entonces, ¿qué pasó ayer? `Get-HotFix | Sort-Object InstalledOn -Descending` lista las actualizaciones, con la más reciente primero. El registro Application anota las instalaciones (origen `MsiInstaller`), y el registro System anota los reinicios (evento `1074`).\n\nUna actualización es sospechosa, no culpable. La mayoría de los problemas tras una noche de actualizaciones vienen del **reinicio**, no de la actualización: un servicio con el tipo de inicio equivocado, una unidad conectada, un programa que alguien había iniciado a mano en primavera. Así que haz dos preguntas por separado. ¿Qué se instaló? ¿Y qué dejó de estar en marcha después del reinicio?",
  "task": "Encuentra la actualización instalada más reciente, y escribe su número (KB...) en `C:\\Logs\\newest.txt`. Después encuentra el evento `1074` en el registro System, para ver quién pidió el último reinicio.",
  "key": "Después de una noche de actualizaciones, sospecha primero del reinicio.",
  "linux": "`/var/log/apt/history.log` y `last reboot`."
 },
 "t7-ticket": {
  "title": "Anótalo",
  "body": "Una buena nota responde a cuatro preguntas en cuatro líneas: cuál era el **síntoma**, cuál era la **causa**, cuál fue el **arreglo**, y cómo lo **comprobaste**. Nada más. Una página de prosa no la leerá nadie de noche, y «arreglado» no le sirve a nadie.\n\n`Start-Transcript` graba todo lo que escribes y ves, hasta `Stop-Transcript`. Ponlo en marcha antes de empezar la reparación, y las pruebas se escriben solas. Eso sí, sé consciente de lo que acaba en un archivo así. Una contraseña que escribiste en la línea de comandos está ahora en un archivo de texto.",
  "task": "Inicia una transcripción en `C:\\Logs\\session.txt`, ejecuta dos comandos a tu elección, y detenla. Después escribe en `Documents` una nota `ticket.txt` con cuatro líneas que empiecen por `Symptom:`, `Cause:`, `Fix:` y `Verified:`, sobre cualquier problema de este curso.",
  "key": "Síntoma, causa, arreglo, comprobación. Cuatro líneas, y trabajas como profesional.",
  "linux": "La transcripción es `script`. Las cuatro líneas son iguales en todas partes."
 },
 "t7-crash": {
  "title": "Leer un fallo",
  "body": "«Se cierra todo el rato». Windows cuenta con más precisión que las personas. Cada vez que un programa muere, hay un evento con el número `1000` en el registro Application, del origen `Application Error`. Contiene dos nombres. La **aplicación** es la víctima. El **módulo** es el trozo de código que se estaba ejecutando en el momento de la muerte, y a menudo es de otra empresa.\n\nVeinte fallos de un programa con el mismo módulo cuentan una historia clara: actualiza o quita este módulo, normalmente un controlador o un complemento. Veinte fallos de programas distintos con módulos distintos cuentan otra: mira la memoria o el disco. Así que no leas un evento. Léelos todos y agrúpalos.",
  "task": "Averigua, a partir de los eventos con el número `1000`, qué **aplicación** ha fallado más veces en los últimos días, y qué módulo estuvo implicado cada vez. Escribe `C:\\Logs\\crash.txt` con las líneas `Application:` y `Module:`.",
  "key": "La aplicación es la víctima. El módulo es el sospechoso.",
  "linux": "`coredumpctl list` tiene el mismo papel.",
  "anatomy": [
   "todos los fallos",
   "saca el módulo de cada texto",
   "y cuenta"
  ]
 },
 "t7-healthy": {
  "title": "Compáralo con uno que funciona",
  "body": "La herramienta más potente para resolver problemas no es una herramienta. Es una segunda máquina en la que lo mismo funciona. Si dos ordenadores deberían ser iguales y uno está enfermo, la enfermedad está en la diferencia. No hace falta que entiendas el programa. Solo tienes que encontrar en qué no se parecen los dos.\n\nPara los ajustes que viven en archivos de texto, `Compare-Object` encuentra las líneas en un segundo. Para el registro, exporta la clave en los dos lados y compara los dos archivos. Para todo lo demás, haz las mismas preguntas en ambas máquinas y pon las respuestas una al lado de la otra: versiones, servicios, controladores, permisos, direcciones.",
  "task": "El programa de etiquetas no imprime en este ordenador, pero en `WS-021` sí. En `C:\\Tools\\LabelPrint` encuentras tu `settings.ini` y una copia del otro ordenador. Encuentra las diferencias, y corrige `settings.ini` para que tenga el mismo contenido.",
  "key": "No preguntes qué está mal. Pregunta qué es diferente.",
  "linux": "`diff -u good bad`, y `diff <(ssh a cmd) <(ssh b cmd)` para dos máquinas.",
  "anatomy": [
   "muéstrame la diferencia",
   "entre el que funciona",
   "y el que no"
  ]
 },
 "t7-halves": {
  "title": "Corta el problema por la mitad",
  "body": "Entre un usuario y una página web hay unas diez cosas que se pueden estropear: el cable, la dirección, la puerta de enlace, el nombre, el puerto, el certificado, el servidor web, el programa, la base de datos y el usuario. Si las compruebas una tras otra, necesitas diez pasos en el peor caso. Si empiezas por la **mitad**, necesitas cuatro.\n\nHaz una pregunta cuya respuesta descarte media lista. «¿Funciona con la dirección en lugar del nombre?» Si es que sí, todo lo que hay por debajo del nombre está sano: cable, dirección, puerta de enlace, puerto, servidor. Has descartado seis cosas con un comando. Si es que no, sabes que el nombre es inocente. Después corta otra vez por la mitad la mitad que queda. En ingeniería se llama **bisección**. Todos los demás lo llaman experiencia.",
  "task": "No se puede llegar a `WEB01` desde este ordenador, pero otros sí pueden. Prueba el puerto 443 con el nombre y con la dirección `10.20.0.30`. El resultado te dice en qué mitad está el error. Encuéntralo ahí, y repáralo hasta que la prueba con el nombre tenga éxito.",
  "key": "Haz la pregunta que descarta media lista.",
  "linux": "El método no tiene sistema operativo.",
  "anatomy": [
   "sin el nombre: ¿está libre el camino?",
   "con el nombre: ¿es el nombre?"
  ]
 },
 "r-calm": {
  "title": "Los primeros cinco minutos",
  "body": "Suena un teléfono. Alguien habla muy alto. Detrás, otras personas hablan muy alto. Han fallado tres cosas, una de ellas importante, y todo el mundo te mira. Lo que pase en los próximos cinco minutos decide las próximas cinco horas.\n\n**Primero: baja el ritmo.** Bajo presión, la gente hace lo primero que se le ocurre. Suele ser un reinicio, y un reinicio destruye las pruebas. Toma un bolígrafo. Anota la hora y lo que se ha dicho. Cuesta veinte segundos, y parece que tengas un plan, lo cual ayuda hasta que lo tienes.\n\n**Segundo: pregunta por el tamaño.** ¿Una persona o todas? ¿Un programa o todos? ¿Un edificio? ¿Desde cuándo exactamente? Estas cuatro preguntas cuestan un minuto, y eliminan la mayoría de las causas posibles. Un problema que afecta a todo el mundo a las 08:03 no está en el ordenador de nadie.\n\n**Tercero: pregunta qué ha cambiado.** La respuesta será «nada». Pregunta otra vez, con ejemplos: una actualización, un aparato nuevo, una mesa que se ha movido, una contraseña cambiada, un compañero que puso orden. Siempre ha cambiado algo.\n\n**Cuarto: di algo.** La gente puede esperar una reparación. Lo que no puede es esperar en silencio. «Estamos al tanto. Están afectados el portal y las unidades, imprimir funciona. Le llamo otra vez a y media, aunque no tenga novedades». Y luego llama a y media, sin novedades. Funciona mejor de lo que creerías.\n\n**Quinto: un cambio cada vez.** Cambia algo, mira, y si no ha ayudado, devuélvelo a como estaba. Si giras cuatro mandos a la vez y funciona, nunca sabrás por qué, y volverá un día en que estés de vacaciones.\n\nNada de esto es técnico. Es lo que la gente quiere decir cuando dice de alguien: mantiene la calma. La calma no es un rasgo de carácter. Es una lista, y acabas de leerla."
 },
 "t7-sc-monday": {
  "title": "Escenario: Lunes, 08:12",
  "body": "Los envíos de esta estación de trabajo no se sincronizan desde la noche de las actualizaciones. El servicio responsable se llama `ShipSync`. Un compañero ya ha intentado iniciarlo cinco veces. «Siempre el mismo error. Ahora lo reinstalo».\n\nPor favor, no lo dejes. Lee el error, y sigue la cadena desde el síntoma hasta la causa. Hay una cosa más que traería el ticket de vuelta después del próximo reinicio.",
  "key": "El servicio que falla suele ser solo el mensajero. Sigue el error un paso más.",
  "hint": "El error menciona otra máquina. ¿Puede este ordenador traducir su nombre? ¿A quién pregunta?",
  "goals": [
   "Averigua en el registro de eventos por qué no arranca `ShipSync`.",
   "Repara los servidores DNS de este ordenador (`10.20.0.10` y `10.20.0.11`).",
   "Inicia `ShipSync`.",
   "Asegúrate de que arranca también después del próximo reinicio.",
   "Escribe `C:\\Logs\\shipsync.txt` con las líneas `Symptom:`, `Cause:`, `Fix:` y `Verified:`."
  ]
 },
 "t7-sc-update": {
  "title": "Escenario: Después de la actualización",
  "body": "El programa *ShipSync* funciona sin ningún error, y aun así no ha llegado ningún envío desde ayer por la tarde. «No hemos cambiado nada», dice el almacén. «Bueno, hubo una actualización. Pero era solo una actualización».\n\nUn servicio que funciona y hace lo que no debe es más difícil que uno que está muerto. Averigua qué cambió la actualización. La versión nueva conoce un ajuste más que la antigua, así que no pongas sin más el archivo antiguo encima.",
  "key": "Estar en marcha no es funcionar. Después de una actualización, compara la configuración.",
  "hint": "La actualización dejó el archivo antiguo con otro nombre. Dos líneas son distintas de una manera que importa.",
  "goals": [
   "Encuentra la actualización y la advertencia en el registro de eventos.",
   "Compara la configuración nueva con la de antes de la actualización.",
   "En `C:\\Program Files\\ShipSync\\shipsync.conf`, `server` y `share` vuelven a tener sus valores antiguos, y el ajuste nuevo `telemetry=off` sigue ahí.",
   "El servicio se ha reiniciado después de la corrección, para que lea el archivo."
  ]
 },
 "t7-check": {
  "title": "Prueba de conocimientos: Resolución de problemas",
  "q": [
   [
    "¿Cuál es la mejor primera pregunta sobre un problema nuevo?",
    [
     "¿Qué ha cambiado?",
     "¿Quién ha sido?",
     "¿Cuándo podemos reiniciar?",
     "¿Hay una versión más nueva?"
    ],
    "Algo se instaló, se movió, se llenó o caducó. Encuéntralo, y tienes un sospechoso."
   ],
   [
    "¿Por qué recoges información antes de reiniciar un ordenador?",
    [
     "Porque el reinicio destruye pruebas",
     "Porque el reinicio puede tardar mucho",
     "Porque Windows lo prohíbe",
     "Porque el usuario está mirando"
    ],
    "Después ya no están la memoria, los procesos ni las conexiones, y la causa se va con ellos."
   ],
   [
    "`sfc /scannow` encuentra archivos dañados pero no puede repararlos. ¿Qué viene después?",
    [
     "`DISM /Online /Cleanup-Image /RestoreHealth`, y después otra vez `sfc`",
     "`chkdsk /f`",
     "Una instalación nueva de Windows",
     "`sfc /verifyonly`"
    ],
    "El almacén del que SFC toma sus copias está dañado. DISM repara el almacén."
   ],
   [
    "¿Qué rama del registro contiene los ajustes del usuario que ha iniciado sesión?",
    [
     "`HKCU`",
     "`HKLM`",
     "`HKEY_USERS_ONLY`",
     "`C:\\Registry`"
    ],
    "HKEY_CURRENT_USER es del usuario, HKEY_LOCAL_MACHINE del ordenador."
   ],
   [
    "La longitud media de la cola del disco se mantiene en 14. ¿Cuál es el cuello de botella?",
    [
     "El disco",
     "La memoria",
     "El procesador",
     "La red"
    ],
    "Catorce peticiones esperan en fila. Más memoria o un procesador más rápido no ayudarían."
   ],
   [
    "¿Qué cuatro líneas hacen una buena nota?",
    [
     "Síntoma, causa, arreglo, comprobación",
     "Fecha, hora, nombre, firma",
     "Usuario, contraseña, servidor, puerto",
     "Problema, solución, factura, gracias"
    ],
    "Le dicen a la siguiente persona qué aspecto tenía, por qué, qué hiciste y cómo lo sabes."
   ],
   [
    "Un evento 1000 nombra `labelprint.exe` como aplicación y `zebradrv.dll` como módulo. ¿Qué actualizas primero?",
    [
     "El controlador al que pertenece `zebradrv.dll`",
     "El propio Windows",
     "El antivirus",
     "La tarjeta de red"
    ],
    "El módulo se estaba ejecutando cuando ocurrió. Es el sospechoso."
   ],
   [
    "Una página no se abre por el nombre, pero sí por la dirección. ¿Qué queda ya descartado?",
    [
     "Cable, dirección, puerta de enlace, puerto y servidor web",
     "Solo el cable",
     "Solo el nombre",
     "Nada"
    ],
    "Una buena pregunta descarta media lista. Lo que queda es el nombre."
   ],
   [
    "Todo el mundo espera, y todavía no conoces la causa. ¿Qué haces?",
    [
     "Decir qué está afectado y cuándo volverás a informar",
     "No decir nada hasta que esté reparado",
     "Reiniciar todos los servidores",
     "Prometer que tardará cinco minutos"
    ],
    "La gente puede esperar una reparación, pero no en silencio."
   ],
   [
    "Un servicio funciona sin errores pero hace lo que no debe desde una actualización. ¿Qué comparas?",
    [
     "Su configuración antes y después de la actualización",
     "El tamaño del monitor",
     "Los nombres de los usuarios",
     "Las zonas horarias"
    ],
    "A las actualizaciones les gusta traer consigo una configuración predeterminada recién hecha."
   ]
  ]
 }
};
