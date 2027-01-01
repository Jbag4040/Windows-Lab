/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t6, es. The fields are explained at fill() in js/i18n.js.
export default {
 "r-script": {
  "title": "La segunda vez que lo escribes",
  "body": "Hay un momento en la semana de toda persona que administra sistemas en que la tecla de flecha hacia arriba ya no basta. Has comprobado los mismos cinco servidores tres mañanas seguidas con los mismos cuatro comandos. A la cuarta, algo en ti se rebela. Esa sensación no es pereza. Es el comienzo de la automatización, y deberías fiarte de ella.\n\nUn **script** no tiene nada de misterioso. Es un archivo de texto con los comandos que habrías escrito, uno detrás de otro. El archivo termina en `.ps1`, lo inicias por su ruta, y PowerShell lo lee de arriba abajo. Todo lo que has aprendido hasta ahora ya es lenguaje de scripts. Solo tienes que anotarlo.\n\nLo que cambia es quién lee. En el teclado escribes para una máquina que olvida la línea en cuanto se ha ejecutado. Un script lo leen personas: Mara, quien tenga tu puesto dentro de tres años, y tú a las 02:40, que es quien lee con menos paciencia de todos. Por eso un script usa nombres de comando completos en lugar de alias, variables con nombres que significan algo, y un comentario allí donde alguien podría preguntar por qué.\n\nEn este capítulo necesitas un editor. Escribe `notepad` seguido de una ruta, y se abre un pequeño editor aquí mismo, en el laboratorio. Escribe, pulsa Guardar y ejecuta el archivo. En tu propio ordenador, usa **Visual Studio Code** con la extensión de PowerShell. Subraya tus errores antes de que la máquina los encuentre, y los encuentra con más educación."
 },
 "t6-first": {
  "title": "Tu primer script",
  "body": "Crea un archivo, escribe comandos en él y ejecútalo con su ruta: `.\\hello.ps1`. El `.\\` significa «en esta carpeta» y es obligatorio. De lo contrario, Windows buscaría un comando con ese nombre, y nadie debería poder engañarte dejando un archivo llamado `dir.ps1` en una carpeta compartida.\n\nEl primer intento falla, porque en una estación de trabajo Windows la **directiva de ejecución** (execution policy) prohíbe todos los scripts. `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` permite tus propios scripts y pide una firma a los descargados. Con el ámbito `CurrentUser` no necesitas una ventana con privilegios elevados. Ten claro qué es este ajuste: un cinturón de seguridad contra accidentes, no una cerradura contra atacantes. Cualquiera que sepa escribir también puede cambiarlo.",
  "task": "Con `notepad hello.ps1`, escribe un script que imprima el nombre de este ordenador y la fecha. Intenta ejecutarlo, permite los scripts para tu cuenta, y ejecútalo otra vez.",
  "key": "La directiva de ejecución es un cinturón de seguridad, no una cerradura.",
  "linux": "Ni `chmod +x` ni línea `#!`. Deciden la terminación `.ps1` y la directiva.",
  "anatomy": [
   "qué scripts pueden ejecutarse",
   "los míos sí, los descargados solo con firma",
   "solo para mi cuenta"
  ]
 },
 "t6-vars": {
  "title": "Ponles nombre a las cosas",
  "body": "Una **variable** es un nombre para un valor, y empieza por el signo del dólar: `$server = 'WEB01'`. Puede contener un número, un texto, una fecha o el resultado completo de un comando: `$stopped = Get-Service | Where-Object Status -eq Stopped`. Después, `$stopped.Count` es el número de servicios detenidos, y no has tenido que preguntar dos veces.\n\nLas comillas marcan la diferencia. Entre comillas **dobles**, las variables se sustituyen por su valor: `\"Checking $server\"`. Entre comillas **simples**, todo queda exactamente como lo escribiste. Si quieres una propiedad dentro de un texto, envuélvela en `$( )`: `\"Found $($stopped.Count) services\"`. Sin estos paréntesis, PowerShell lee solo hasta el punto e imprime una tontería.",
  "task": "Escribe `count.ps1`: guarda todos los servicios detenidos en una variable, e imprime una frase con su número y el nombre del ordenador. Ejecútalo, y guarda la salida en `count.txt`.",
  "key": "Las comillas dobles piensan, las simples repiten.",
  "linux": "Bash prohíbe los espacios alrededor de `=`; a PowerShell le da igual. Y Bash escribe `$x` solo al leer, PowerShell siempre.",
  "anatomy": [
   "un texto entre comillas dobles",
   "aquí viene algo que calcular",
   "el número de objetos",
   "y el texto continúa"
  ]
 },
 "t6-if": {
  "title": "Decide",
  "body": "`if` ejecuta un bloque solo cuando una condición es verdadera, `else` se queda con el otro caso, y `elseif` añade más. La condición va entre paréntesis, el bloque entre llaves, y las comparaciones son las que ya conoces: `-eq`, `-lt`, `-and`.\n\nLa condición puede ser un comando entero. `if (Test-Path C:\\Logs)` pregunta si algo existe, e `if (Test-Connection WEB01 -Count 1 -Quiet)` pregunta si algo responde. PowerShell trata un resultado vacío, el cero y `$null` como «no», y casi todo lo demás como «sí». Así que `if ($stopped)` se lee con naturalidad: si hay algo dentro.",
  "task": "Escribe `disk.ps1`: lee el espacio libre de la unidad C en una variable (`(Get-Volume C).SizeRemaining`), e imprime una línea que empiece por `OK` si hay más de 20 GB libres, y si no, por `LOW`. Ejecútalo, y guarda la salida en `disk.txt`.",
  "key": "Vacío significa no. Cualquier cosa significa sí.",
  "linux": "Ni `[ ]`, ni `then`, ni `fi`, ni rituales con las comillas.",
  "anatomy": [
   "cuando hay menos de 20 GB libres",
   "di LOW",
   "si no, di OK"
  ]
 },
 "t6-loop": {
  "title": "Hazlo para cada uno",
  "body": "`foreach ($name in $names) { ... }` toma una lista y ejecuta el bloque una vez por cada elemento. La lista puede estar escrita a mano (`'WEB01','FS01'`), venir de un archivo (`Get-Content servers.txt`) o de cualquier comando. En este punto, una línea de trabajo se convierte en cincuenta.\n\nEn la tubería, `ForEach-Object` hace lo mismo con `$_`. Usa la forma de tubería para cosas cortas en el teclado, y la instrucción `foreach` en los scripts, porque una variable de bucle llamada `$server` se explica sola y `$_` no. Para los resultados, haz que cada vuelta del bucle **devuelva un objeto** en lugar de imprimir un texto. Una lista de objetos se puede ordenar, filtrar y exportar. Una frase impresa solo se puede admirar.",
  "task": "Escribe `reach.ps1`: recorre en un bucle `WEB01`, `FS01`, `DC01` y `WS-999`, y devuelve para cada uno un objeto con las propiedades `Name` y `Online` (de `Test-Connection -Count 1 -Quiet`). Ejecútalo y exporta el resultado a `reach.csv`.",
  "key": "Devuelve objetos desde un bucle, no frases.",
  "linux": "`for s in web01 fs01; do ...; done`",
  "anatomy": [
   "por cada nombre de esta lista",
   "¿responde? True o False"
  ]
 },
 "t6-func": {
  "title": "Enséñale al shell un comando nuevo",
  "body": "Una **función** es un script con nombre. La defines una vez, y luego la usas como cualquier cmdlet. Respeta la gramática y dale un verbo y un sustantivo: `Get-DiskReport`, no `diskstuff`. El bloque `param` nombra lo que acepta, y `[Parameter(Mandatory)]` hace obligatorio un valor.\n\nLos scripts también tienen un bloque `param`, en su primera línea, y entonces puedes llamarlos con parámetros: `.\\report.ps1 -ComputerName WEB01`. Ese pequeño paso separa un script que funciona de un script que otros usan. Un valor que has escrito en mitad del archivo (un nombre de servidor, una ruta, un límite) es la promesa de que volverás a editar ese archivo. Un parámetro con un valor por defecto no lo es.",
  "task": "Escribe `portcheck.ps1` con los parámetros `$ComputerName` y `$Port` (443 por defecto). Devuelve un objeto con `ComputerName`, `Port` y `Open`. Llámalo para `WEB01`, y otra vez para `FS01` con el puerto 445.",
  "key": "Si editarías el archivo para volver a usarlo, eso quiere ser un parámetro.",
  "linux": "En lugar de `$1` y `$2`, los parámetros tienen nombres, tipos y valores por defecto.",
  "anatomy": [
   "un comando nuevo",
   "acepta un nombre y tiene un valor por defecto",
   "y hace su trabajo con él"
  ]
 },
 "t6-errors": {
  "title": "Cuando sale mal",
  "body": "PowerShell conoce dos clases de errores. Un error **que no termina** imprime texto rojo, y el script sigue con el siguiente elemento. Un error **que termina** lo detiene. `try { } catch { }` solo se ocupa de la segunda clase, y eso sorprende a todo el mundo: tu `catch` se queda callado aunque la pantalla esté roja. El remedio es `-ErrorAction Stop`, que convierte cualquier error en uno que se puede atrapar.\n\nDentro de `catch`, `$_` es el error, y `$_.Exception.Message` es su texto. Haz algo útil con él: escríbelo en un registro, devuelve un objeto que diga qué ha fallado, o prueba otro camino. Lo único que no deberías hacer es poner `-ErrorAction SilentlyContinue` en todas partes. Es como tapar con cinta el testigo del coche. El silencio es agradable hasta que deja de serlo. Para programas como `ping` o `robocopy`, mira en cambio `$LASTEXITCODE`.",
  "task": "Escribe `names.ps1`: lee `C:\\Logs\\hosts.txt`, resuelve cada nombre con `Resolve-DnsName` en un bloque `try`, y en `catch` añade una línea con el nombre a `C:\\Logs\\failed.txt`. El script debe continuar con los nombres que vienen después del fallo.",
  "key": "Sin -ErrorAction Stop no hay catch.",
  "linux": "`set -e` y `|| echo failed` se le acercan. `$LASTEXITCODE` es `$?`.",
  "anatomy": [
   "inténtalo, y toma en serio todos los errores",
   "si falla, di cuál y por qué"
  ]
 },
 "t6-batch": {
  "title": "Leer viejos archivos por lotes",
  "body": "No escribirás muchos archivos por lotes, pero los heredarás. Terminan en `.cmd` o `.bat`, los escribió alguien que ya se fue, y la empresa no puede vivir sin ellos. Así que deberías ser capaz de leer uno.\n\n`@echo off` evita que se impriman los comandos. `rem` es un comentario. `%1` es el primer argumento. Todo programa deja un número, el **nivel de error**, donde 0 significa éxito, e `if errorlevel 1` significa «1 **o más**». `goto` salta a una línea que empieza por dos puntos, y `goto :eof` termina el script. Eso es casi todo el lenguaje. Antes de sustituir un archivo así, escribe en una frase lo que hace. Si no puedes, todavía no estás en condiciones de sustituirlo.",
  "task": "Lee `C:\\Tools\\morning.cmd` con `type`. Ejecútalo sin argumento, después para `FS01`, después para `WS-999`. Guarda la última salida en `C:\\Logs\\morning.txt`.",
  "key": "Léelo, descríbelo en una frase, y solo entonces sustitúyelo.",
  "linux": "Batch es el antepasado común de nada. Ten paciencia con él."
 },
 "t6-params": {
  "title": "Scripts que saben lo que necesitan",
  "body": "Un buen script es difícil de usar mal. Hasta ahora, tus parámetros aceptaban cualquier cosa. Con unas pocas palabras encima de cada uno, PowerShell comprueba la entrada por ti, antes de que se ejecute la primera línea de tu script.\n\n`[Parameter(Mandatory)]` significa: sin este valor no empiezo, y PowerShell lo pide. `[string[]]`, con los corchetes adicionales, significa: puedes darme **varios**. `[ValidateSet('Start', 'Stop')]` solo permite estas palabras, y el tabulador las completa. `[int]` rechaza una palabra donde va un número. Todo esto se escribe una vez, arriba del todo, y nunca más tienes que escribir `if (-not $Name) { ... }`.",
  "task": "Escribe `C:\\Tools\\online.ps1` con un parámetro **obligatorio** `$ComputerName` que acepte varios nombres. Para cada nombre devuelve un objeto con `Computer` y `Online` (`Test-Connection -Quiet -Count 1`). Ejecútalo para `FS01`, `WEB01` y `WS-999` en una sola llamada, y guarda el resultado en `C:\\Tools\\online.csv`.",
  "key": "Di arriba lo que necesitas, y PowerShell dirá que no por ti.",
  "linux": "En Bash comprobarías `$#` y escribirías una función `usage`. Aquí, la lista de parámetros es la documentación.",
  "anatomy": [
   "hay que darlo",
   "un nombre o varios",
   "solo uno de estos",
   "en esta variable"
  ]
 },
 "t6-switch": {
  "title": "Uno entre muchos",
  "body": "`if` va bien para dos caminos. Para cinco obtienes una escalera de `elseif` que nadie quiere leer. `switch` toma un valor y lo compara con una lista. La primera palabra de cada línea es el caso, y detrás, entre llaves, está lo que hay que hacer. `default` recoge todo lo que no encajó.\n\nSabe hacer más que sus parientes de otros lenguajes. Dale una **lista**, y recorre él solo todos los elementos. Con `switch -Wildcard` puedes usar asteriscos, y con `-Regex`, patrones. Es perfecto para los registros, donde la palabra está en algún punto de la línea.",
  "task": "Escribe `C:\\Tools\\levels.ps1`: lee `C:\\Logs\\app.log`, recorre las líneas con `switch -Wildcard`, cuenta `ERROR`, `WARN` y todo lo demás, y devuelve un objeto con `Errors`, `Warnings` y `Other`. Ejecútalo, y guarda el resultado en `C:\\Tools\\levels.csv`.",
  "key": "Dos caminos: if. Muchos caminos: switch. Y un default para la sorpresa.",
  "linux": "`case \"$line\" in *ERROR*) ... ;; esac`. Bash lo termina con su propio nombre al revés. PowerShell es más serio.",
  "anatomy": [
   "compara este texto, se permiten asteriscos",
   "si encaja esto, haz aquello",
   "si no encaja nada"
  ]
 },
 "t6-log": {
  "title": "Un script que lleva un diario",
  "body": "Un script que se ejecuta de noche no tiene a nadie que lo mire. Si algo sale mal, el único testigo es lo que haya dejado escrito. Así que dale a todo script serio un diario, desde el primer día.\n\nNecesitas una función pequeña, y la llevarás contigo toda tu vida profesional. Toma un texto, pone delante la fecha y la hora, y añade la línea a un archivo con `Add-Content`. El formato `yyyy-MM-dd HH:mm:ss` se ordena bien y se puede buscar. Escribe una línea al principio, una por cada paso importante y una al final. Si una mañana falta la última línea, ya sabes mucho.",
  "task": "Escribe `C:\\Tools\\nightly.ps1` con una función `Write-Log`. El script escribe `Start`, después borra todos los archivos `.tmp` de `C:\\Users\\{user}\\Downloads` y escribe cuántos eran, y al final `Done`. El diario es `C:\\Logs\\nightly.log`, cada línea con fecha y hora. Ejecútalo.",
  "key": "Principio, pasos, final. Que falte la última línea también es información.",
  "linux": "`echo \"$(date +%F\\ %T) $1\" >> file.log`, o `logger`. La costumbre es la misma.",
  "anatomy": [
   "una función con un parámetro",
   "marca de tiempo y texto",
   "añádelo al final del archivo"
  ]
 },
 "t6-until": {
  "title": "Espera, pero no para siempre",
  "body": "Algunas cosas necesitan un momento. Un servidor se reinicia, un servicio se calienta, un archivo llega. Un script que pregunta una sola vez te dirá que ha fallado, y un segundo después habría funcionado. Así que debe volver a preguntar, con una pausa, y en algún momento debe rendirse.\n\n`do { ... } until (condition)` se ejecuta al menos una vez y se repite hasta que la condición es verdadera. Lo que olvidan los principiantes es la segunda mitad de la condición: un **contador**. Sin él, el script espera hasta el fin del mundo, o hasta que alguien lo encuentra en marzo en el administrador de tareas. `Start-Sleep -Seconds 5` es la pausa intermedia.",
  "task": "El servicio `SlowSync` necesita a menudo varios intentos para arrancar. Escribe `C:\\Tools\\start-slow.ps1`: intenta iniciar el servicio hasta que funcione, como mucho 5 veces, con una pausa entre medias, y luego imprime `Running after N attempts` o `Gave up`. Ejecútalo, y guarda la salida en `C:\\Tools\\slow.txt`.",
  "key": "Todo bucle que espera necesita dos salidas: éxito y basta.",
  "linux": "`until systemctl is-active x; do sleep 5; done`, y también ahí la gente olvida el contador.",
  "anatomy": [
   "empieza",
   "cuenta, y respira",
   "para si ha funcionado",
   "o después de cinco intentos"
  ]
 },
 "t6-sc-broken": {
  "title": "Escenario: El script que no quiere funcionar",
  "body": "Un compañero pide ayuda con `C:\\Tools\\report.ps1`. «Primero, no se ejecuta en absoluto. Y si lo ejecuto en otra máquina, siempre dice que queda poco disco, y no imprime el nombre del ordenador. Además hay un archivo extraño llamado 50GB en mi carpeta».\n\nTres errores, todos muy populares. Lee el script antes de cambiar nada, y explícate a ti mismo cada línea.",
  "key": "En PowerShell, > escribe un archivo. Para comparar necesitas una palabra.",
  "hint": "¿Qué hace > en PowerShell? ¿Y qué comillas sustituyen las variables por su valor?",
  "goals": [
   "Permite los scripts locales para tu cuenta.",
   "Repara la comparación.",
   "Repara la línea que debería imprimir el nombre del ordenador.",
   "Ejecuta el script y guarda su salida en `C:\\Logs\\report.txt`."
  ]
 },
 "t6-sc-morning": {
  "title": "Escenario: La ronda de la mañana",
  "body": "Todas las mañanas a las ocho, Mara comprueba a mano si los servidores están ahí: `DC01`, `DC02`, `FS01`, `WEB01`, `PRN01`. «Tardo diez minutos, y llevo seis años haciéndolo», dice. «He calculado lo que eso significa, y ojalá no lo hubiera hecho».\n\nEscribe el script que le devuelva esos diez minutos. No debe detenerse en un servidor caído, porque existe precisamente para ese caso.",
  "key": "Una comprobación que se hace todos los días debería hacerla algo que no se aburra.",
  "hint": "Escribiste casi el mismo script hace unas lecciones. Reutilizar no es hacer trampa, es de lo que se trata.",
  "goals": [
   "Crea `Documents\\morning.ps1` con un bucle sobre una lista de servidores.",
   "El script devuelve objetos con `Name` y `Online`. Expórtalos a `Documents\\morning.csv`.",
   "Un servidor está caído. El archivo debe mostrar cuál."
  ]
 },
 "t6-sc-photos": {
  "title": "Escenario: De IMG_0001 a IMG_0040",
  "body": "El almacén ha fotografiado palés dañados para la compañía de seguros. Los archivos se llaman `IMG_0001.jpg` y así sucesivamente, que es lo que hacen las cámaras. El seguro quiere nombres que se ordenen por fecha: `2026-11-09_pallet_0001.jpg`.\n\nLa fecha es el día en que se modificó la foto por última vez (`LastWriteTime`). El número sigue siendo el de la cámara. Hoy son doce fotos, y el mes que viene habrá más. Así que escribe un script, y no doce comandos.",
  "key": "Construye el nombre nuevo con piezas, y prueba primero el bucle con -WhatIf.",
  "hint": "Para cada foto necesitas dos piezas: la fecha como texto, `ToString('yyyy-MM-dd')`, y el número, que es el nombre sin `IMG_`.",
  "goals": [
   "`C:\\Tools\\rename-photos.ps1` existe y contiene un bucle.",
   "Las doce fotos de `C:\\Data\\Photos` tienen un nombre como `2026-11-09_pallet_0001.jpg`, con su propia fecha y su propio número.",
   "El archivo `notes.txt` conserva su nombre."
  ]
 },
 "t6-check": {
  "title": "Prueba de conocimientos: Scripts",
  "q": [
   [
    "¿Qué imprime `\"Found $stopped.Count services\"`?",
    [
     "La propia lista seguida de `.Count`, porque falta `$( )`",
     "El número de servicios",
     "Un error",
     "El texto exactamente como está escrito"
    ],
    "En una cadena, PowerShell sustituye solo la variable. Para una propiedad necesitas `$($stopped.Count)`."
   ],
   [
    "Tu bloque `catch` no se ejecuta nunca aunque aparecen errores rojos. ¿Por qué?",
    [
     "Los errores no terminan; añade `-ErrorAction Stop`",
     "El `catch` está en el sitio equivocado",
     "`catch` solo funciona en funciones",
     "La directiva de ejecución lo prohíbe"
    ],
    "`try` solo atrapa errores que terminan, y la mayoría de los errores de cmdlets no lo son."
   ],
   [
    "¿Qué es la directiva de ejecución?",
    [
     "Una protección contra ejecutar scripts por accidente",
     "Una protección contra atacantes",
     "La lista de administradores permitidos",
     "Un cortafuegos para scripts"
    ],
    "Cualquiera puede cambiarla o saltársela para su propia sesión. Evita accidentes."
   ],
   [
    "¿Qué hace `if ($free > 50GB)` en PowerShell?",
    [
     "Escribe un archivo llamado 50GB",
     "Compara dos números",
     "Da un error de sintaxis",
     "Libera 50 GB"
    ],
    "`>` redirige la salida a un archivo. Para comparar, usa `-gt`."
   ],
   [
    "¿Por qué debería un bucle devolver objetos en lugar de texto?",
    [
     "Porque los objetos se pueden ordenar, filtrar y exportar",
     "Porque el texto no está permitido en los bucles",
     "Porque los objetos son más cortos",
     "Porque el texto necesita una ventana con privilegios elevados"
    ],
    "Un objeto conserva sus propiedades para el siguiente comando. Una frase no."
   ],
   [
    "En un archivo por lotes, ¿qué significa `if errorlevel 1`?",
    [
     "El último programa terminó con 1 o un número mayor",
     "El último programa terminó exactamente con 1",
     "El último programa tuvo éxito",
     "La línea 1 contiene un error"
    ],
    "Significa mayor o igual. Cero es éxito."
   ],
   [
    "¿Qué hace `[Parameter(Mandatory)]`?",
    [
     "PowerShell no inicia el script sin este valor",
     "El valor se guarda en el registro de Windows",
     "El script se ejecuta como administrador",
     "El valor solo puede tener una letra"
    ],
    "Pide el valor si lo olvidas."
   ],
   [
    "Tu script espera con `do { ... } until (...)` a un servidor que no vuelve nunca. ¿Qué se olvidó?",
    [
     "Una segunda salida, por ejemplo un número de intentos",
     "Una pausa más larga",
     "Un segundo servidor",
     "Un comentario"
    ],
    "Todo bucle que espera necesita una manera de rendirse."
   ],
   [
    "¿Por qué escribe un script nocturno una línea `Done` al final de su registro?",
    [
     "Si falta, sabes que el script se paró por el camino",
     "Porque Windows lo exige",
     "Para que el archivo no esté vacío",
     "Para iniciar el siguiente script"
    ],
    "Que falte la última línea es la alarma más sencilla."
   ]
  ]
 }
};
