/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t2, es. The fields are explained at fill() in js/i18n.js.
export default {
 "r-objects": {
  "title": "La idea que cambió el shell",
  "body": "Imagina que le pides a un compañero el número de teléfono de un cliente y, en lugar del número, te da la foto de una página de la guía telefónica. El número está ahí. Puedes buscarlo con los ojos o recortarlo con unas tijeras. Así funciona un shell clásico: cada comando imprime un dibujo hecho de letras, y el siguiente recorta la parte que necesita. Las tijeras se llaman `findstr`, `awk` y `cut`, y funcionan hasta que alguien añade una columna.\n\nEn 2002, Jeffrey Snover escribió en Microsoft un documento llamado Monad Manifesto. Su propuesta era sencilla y un poco escandalosa: no imprimas un dibujo. Entrega la cosa misma. Un proceso debe llegar al siguiente comando como un proceso, con su nombre, su número de identidad, su hora de inicio y su cantidad de memoria, cada dato con su propia etiqueta. Según cuenta él mismo, lo degradaron por insistir en ello. En 2006 se publicó con el nombre de **PowerShell**.\n\nPor eso lo primero que hay que desaprender es la pantalla. Cuando `Get-Service` muestra tres columnas, estás viendo una cortesía. Detrás de cada línea hay un objeto con una docena de propiedades, y la tabla de la pantalla se hace en el último momento, para ojos humanos. Hasta ese momento puedes filtrar, ordenar, agrupar y calcular con valores reales. Las fechas son fechas. Los números son números. No hay que recortar nada de ningún sitio.\n\nTambién explica los nombres largos. Cada cmdlet es un **verbo**, un guion y un **sustantivo** en singular: `Get-Service`, `Stop-Process`, `Test-NetConnection`. Parece que hay que escribir más, hasta que te das cuenta de que puedes adivinar comandos que nunca has visto. Si existe `Get-Service`, ¿cómo reiniciarías un servicio?"
 },
 "t2-verbs": {
  "title": "Verbo-sustantivo: adivina el comando",
  "body": "En tu ventana funciona ahora **PowerShell**. Lo reconoces por las letras `PS` delante del prompt. Los comandos se llaman **cmdlets**, y todos siguen un mismo patrón: un verbo de una lista fija, un guion, un sustantivo en singular. `Get` lee y no cambia nada. `Set` cambia, `New` crea, `Remove` elimina, `Test` responde sí o no.\n\n`Get-Command` es la guía telefónica. Busca por la cosa que te interesa con `Get-Command -Noun Service`, o por lo que quieres hacer con `Get-Command -Verb Test`. Los asteriscos también funcionan aquí: `Get-Command *firewall*`. Las mayúsculas y minúsculas nunca importan, y el tabulador completa nombres y parámetros, así que nadie escribe enteras estas palabras tan largas.",
  "task": "Encuentra todos los comandos que trabajan con el sustantivo `Service`, y después todos los comandos con el verbo `Test`.",
  "key": "No aprendas comandos de memoria. Aprende la gramática y adivina.",
  "linux": "No hay un equivalente real. Lo más parecido es `apropos`, pero los nombres de los comandos de Linux no siguen ninguna gramática, así que no puedes adivinarlos.",
  "anatomy": [
   "muéstrame comandos",
   "cuyo objeto es",
   "un servicio"
  ]
 },
 "t2-help": {
  "title": "Pregúntale a la máquina",
  "body": "`Get-Help` explica cualquier cmdlet. Solo, muestra un resumen y la sintaxis. Con `-Examples` muestra únicamente ejemplos, que es lo que quieres nueve de cada diez veces. Con `-Full` describe cada parámetro. Para tener una visión general de un concepto, mira los temas `about_`, como `Get-Help about_Operators`.\n\nLeer la sintaxis es una pequeña habilidad aparte. Los corchetes significan opcional. `[[-Name] <Object>]` dice que el parámetro es opcional y que incluso puedes omitir su nombre y escribir solo el valor. `[-Force]` sin valor es un **interruptor**: si está, significa sí. En una máquina real, ejecuta `Update-Help` una vez en una ventana con privilegios elevados, porque Windows viene sin los textos de ayuda completos.",
  "task": "Muestra los ejemplos de `Get-Service`, después la ayuda completa de `Stop-Process`, y lee el tema `about_Comparison_Operators`.",
  "key": "Primero los ejemplos: Get-Help NOMBRE -Examples.",
  "linux": "`Get-Help` es `man`, y aquí `help` y `man` incluso funcionan como alias."
 },
 "t2-files": {
  "title": "Viejas costumbres, nombres nuevos",
  "body": "Todo lo del capítulo anterior sigue funcionando, y una parte no es lo que parece. Cuando escribes `dir` aquí, estás usando un **alias**, un apodo de `Get-ChildItem`. `cd` es `Set-Location`, `copy` es `Copy-Item`, `del` es `Remove-Item`. Hasta `ls` y `cat` funcionan, porque PowerShell es amable con las visitas que llegan de Linux. `Get-Alias dir` muestra qué significa un apodo.\n\nLos nombres son los mismos, pero las opciones no. `dir /s` falla aquí; la manera de PowerShell es `Get-ChildItem -Recurse`. Usa los alias en el teclado, donde vas rápido y no hay nadie más. Escribe los nombres completos en los scripts y en la documentación, donde alguien tiene que entenderlos un año después. Las cosas nuevas se crean con `New-Item`: `New-Item C:\\Work -ItemType Directory`.",
  "task": "Averigua con `Get-Alias` qué son en realidad `dir` y `cat`. Lista todos los archivos `.log` que hay debajo de `C:\\Logs` con `-Recurse`. Crea la carpeta `C:\\Work` con `New-Item`.",
  "key": "Alias para tus dedos, nombres completos para quien te lea.",
  "linux": "`ls`, `cat`, `cp`, `mv`, `rm` y `pwd` existen todos como alias, pero `ls -la` no. Para los archivos ocultos hace falta `-Force`.",
  "anatomy": [
   "lista lo que hay dentro",
   "de esta carpeta",
   "solo nombres como este",
   "y en todas las carpetas de debajo"
  ]
 },
 "t2-objects": {
  "title": "Mira dentro de un objeto",
  "body": "`Get-Service Spooler` muestra tres columnas, pero el objeto que hay detrás de la línea sabe mucho más. `Get-Member` lista lo que tiene un objeto: sus **propiedades** (valores que puedes leer) y sus **métodos** (cosas que puede hacer). `Select-Object` elige las propiedades que quieres, y `Format-List *` las muestra todas.\n\nPara usar un solo valor, pon el comando entre paréntesis y añade un punto: `(Get-Service Spooler).StartType`. Léelo como «el tipo de inicio del resultado». Este pequeño truco sustituye la mayor parte de los recortes de texto que harías en otros shells. Cuando no sepas el nombre de una propiedad, no lo adivines: envía el objeto por la tubería a `Get-Member` y mira.",
  "task": "Mira los miembros de un objeto de servicio. Muestra todas las propiedades del servicio `Spooler` en forma de lista. Después imprime solo su `StartType` con el punto.",
  "key": "La pantalla muestra un resumen. Get-Member muestra la verdad.",
  "linux": "No hay nada que comparar. En este punto se separan los dos mundos: ni `awk`, ni `cut`, ni contar columnas.",
  "anatomy": [
   "ejecuta esto primero y toma el resultado",
   "de él",
   "la propiedad con este nombre"
  ]
 },
 "t2-where": {
  "title": "Quédate solo con lo que importa",
  "body": "`Where-Object` es una puerta. Cada objeto que llega de la izquierda se examina, y solo siguen los que pasan. La forma corta se lee como inglés: `Get-Service | Where-Object Status -eq Stopped`. Para más de una condición se usa un bloque de script entre llaves, donde `$_` significa «el objeto que estoy mirando ahora mismo»: `Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' }`.\n\nPowerShell compara con palabras, porque `>` ya está ocupado con los archivos: `-eq` igual, `-ne` distinto, `-gt` mayor, `-lt` menor, `-like` con comodines, `-match` con una expresión regular. Vale la pena recordar el ejemplo de arriba tal como está. Encuentra los servicios que deberían estar en marcha y no lo están, y esa es la primera pregunta para cualquier máquina Windows con problemas.",
  "task": "Lista los servicios que están detenidos. Después lista solo los que están detenidos aunque su `StartType` es `Automatic`, y guarda esta lista en `C:\\Logs\\suspects.txt`.",
  "key": "Stopped pero Automatic: la primera pregunta a una máquina enferma.",
  "linux": "`Where-Object` hace lo que hace `grep`, pero pregunta por una propiedad y no por las letras de una línea.",
  "anatomy": [
   "envía cada servicio a",
   "una puerta que solo deja pasar a aquellos",
   "cuyo estado es Stopped",
   ""
  ]
 },
 "t2-sort": {
  "title": "Ordenar, agrupar, contar",
  "body": "Tres cmdlets convierten una lista en una respuesta. `Sort-Object WorkingSet -Descending` pone primero los más grandes, y `Select-Object -First 5` se queda con el principio de la lista. `Group-Object Status` cuenta cuántos hay de cada clase. `Measure-Object` cuenta, y con `-Property Length -Sum` suma.\n\nEl orden importa. Filtra lo antes posible, para que el resto tenga menos que hacer, luego ordena, luego corta. PowerShell también conoce las unidades en las que piensas: `1KB`, `1MB` y `1GB` son números, así que `Where-Object WorkingSet -gt 200MB` funciona tal como está escrito. Sin calculadora y sin contar ceros.",
  "task": "Muestra los cinco procesos con el mayor `WorkingSet`. Cuenta los servicios por `Status` con `Group-Object`. Después suma el tamaño de todos los archivos de `C:\\Logs` con `Measure-Object`.",
  "key": "Filtrar, ordenar, cortar. En este orden.",
  "linux": "`sort | uniq -c | sort -rn | head` se convierte en `Group-Object | Sort-Object Count -Descending | Select-Object -First 10`."
 },
 "r-format": {
  "title": "Filtra a la izquierda, da formato a la derecha",
  "body": "Este es el error que toda persona que aprende PowerShell comete exactamente una vez. Construyes una tubería bonita, te gusta el aspecto de `Format-Table` y pones `Export-Csv` detrás. El archivo está lleno de disparates: palabras como `ClassId2e4f51ef21dd47e99d3c952918aff9cd`. ¿Qué ha pasado?\n\n`Format-Table` hace lo que dice. Toma objetos y los convierte en una tabla para ojos humanos: anchos de columna, saltos de línea, espacios. Después de él, los servicios ya no están, y solo quedan instrucciones de diseño. Le has pedido al siguiente comando que exporte el marco del cuadro.\n\nAsí que la regla es corta, y la oirás en todos los equipos de PowerShell del planeta: **filtra a la izquierda, da formato a la derecha.** Todo lo que reduce los datos va lo más a la izquierda posible. Todo lo que los pone bonitos va al final, o lo omites. Si la salida va a otro comando o a un archivo que leerá un programa, nunca necesita un cmdlet Format.\n\nLa mitad izquierda de la regla sale cara cuando trabajas a distancia. `Get-ADUser -Filter 'Department -eq \"Finance\"'` le pide al servidor doce personas. `Get-ADUser -Filter * | Where-Object Department -eq Finance` le pide al servidor que te envíe a las cuarenta mil, y luego tira la mayoría en tu máquina. El resultado parece el mismo. Quien cuida la red en tu empresa sí notará la diferencia.\n\nEn este laboratorio, `Format-Table` en el lugar equivocado te da un archivo vacío o extraño, igual que en la vida real. Pruébalo una vez, a propósito. Los errores que cometes a propósito son baratos, y se recuerdan."
 },
 "t2-export": {
  "title": "Llévate el resultado",
  "body": "Lo que está en la pantalla mañana ya no estará. `Export-Csv` escribe objetos en una tabla que Excel puede abrir, una columna por propiedad, así que elige primero las columnas con `Select-Object`. `ConvertTo-Json` produce el formato que hablan los servicios web. `Out-File` o `>` guarda exactamente el texto que ves.\n\nEl camino de vuelta también funciona, y aquí es donde la cosa se vuelve poderosa. `Import-Csv` lee el archivo y te devuelve **objetos**, con los nombres de las columnas como propiedades. Por eso, una lista de ordenadores en una hoja de cálculo no es un documento. Es la entrada de tu próximo comando. Una advertencia: todo lo que viene de un archivo CSV es texto, así que escribe `[int]$_.Count -gt 5` cuando compares números.",
  "task": "Exporta `Name`, `Status` y `StartType` de todos los servicios a `C:\\Logs\\services.csv`. Después importa tu `Documents\\inventory.csv` y muestra solo las filas cuyo `Site` es `Branch2`.",
  "key": "Un archivo CSV es una lista de objetos que duerme en un disco.",
  "linux": "Seguramente has troceado CSV con `cut -d,`. Aquí las comas entre comillas ya no son una trampa.",
  "anatomy": [
   "toma los servicios",
   "quédate con dos propiedades",
   "y escríbelas como tabla"
  ]
 },
 "t2-text": {
  "title": "Leer y escribir texto",
  "body": "`Get-Content` lee un archivo línea por línea. En los registros, lo que importa es el final: `Get-Content app.log -Tail 5`. Con `-Wait` se queda abierto y muestra las líneas nuevas a medida que llegan, y así es como observas un servicio mientras lo reinicias. `Select-String` busca en archivos y te dice el archivo y la línea: `Select-String ERROR *.log`.\n\n`Set-Content` reemplaza el contenido de un archivo, y `Add-Content` añade una línea, exactamente como `>` y `>>`. Para cambiar texto en un archivo, léelo, reemplaza y vuelve a escribirlo: `(Get-Content app.ini) -replace 'old', 'new' | Set-Content app.ini`. Los paréntesis no son opcionales. Hacen que PowerShell termine de leer antes de empezar a escribir.",
  "task": "Muestra las últimas 3 líneas de `app.log`. Busca `ERROR` en todos los archivos `.log` de la carpeta. Después cambia `WEB99` por `WEB01` en el archivo `agent.ini`.",
  "key": "Leer, reemplazar, volver a escribir. Y ojo con los paréntesis.",
  "linux": "`tail -n 5`, `tail -f`, `grep -n` y `sed`, en ese orden. Está todo aquí, y todo con nombres más largos."
 },
 "t2-whatif": {
  "title": "Ensaya antes de borrar",
  "body": "Los comandos que cambian cosas entienden dos interruptores de seguridad. `-WhatIf` describe lo que pasaría y no hace nada. `-Confirm` pregunta antes de cada paso. `Remove-Item C:\\Data\\*.tmp -WhatIf` imprime una línea por archivo: una lista de las víctimas, antes de que haya ninguna.\n\nÚsalo siempre que un patrón o un filtro decida qué resulta afectado. Escribes el comando con `-WhatIf`, lees la lista, pulsas la flecha hacia arriba, quitas el interruptor y pulsas Intro. Esos cinco segundos son el seguro más barato de esta profesión. Para borrar archivos viejos, combínalo con una fecha: `(Get-Date).AddDays(-30)` es el momento de hace treinta días, y `LastWriteTime -lt` ese momento significa más antiguo.",
  "task": "En `C:\\Logs\\Archive`, borra los registros de más de 45 días. Ensáyalo primero con `-WhatIf`. El archivo de octubre debe sobrevivir.",
  "key": "-WhatIf convierte un desastre en una lista.",
  "linux": "Linux no tiene un ensayo general. Existen `rsync --dry-run` y `apt -s`, pero `rm` no tiene esa misericordia.",
  "anatomy": [
   "cada registro archivado",
   "de más de 45 días",
   "bórralo",
   "pero solo cuéntamelo"
  ]
 },
 "t2-calc": {
  "title": "Columnas que todavía no existen",
  "body": "`Get-Process` te da la memoria en bytes: `421527552`. Tú quieres megabytes, redondeados, y un título más corto. El objeto no tiene esa propiedad. Así que te inventas una, en el acto.\n\nDonde `Select-Object` espera un nombre, también puedes dar una pequeña tabla con dos entradas: `Name` (o `n`) para el título y `Expression` (o `e`) para un trozo de código. En ese código, `$_` es el objeto que está pasando en ese momento. PowerShell conoce las unidades `KB`, `MB`, `GB` y `TB` como números, así que basta con `$_.WorkingSet / 1MB`. Del resto se encarga `[math]::Round(..., 1)`.",
  "task": "Exporta una lista de todos los procesos a `C:\\Logs\\memory.csv` con exactamente dos columnas: `Name` y `MB` (el `WorkingSet` en megabytes, redondeado a números enteros). El proceso con más memoria va primero.",
  "key": "Una columna que falta está a solo una pequeña tabla de distancia: nombre y expresión.",
  "linux": "Para esto sirve `awk '{ print $1, $6/1024 }'`, solo que aquí no tienes que contar columnas.",
  "anatomy": [
   "toma el nombre tal como está",
   "y una columna nueva llamada MB",
   "calculada para cada objeto"
  ]
 },
 "t2-compare": {
  "title": "Dos listas, una diferencia",
  "body": "«El viernes funcionaba». Esta frase contiene una pregunta maravillosa: ¿qué es diferente hoy? Si tienes una lista del viernes, no hace falta que busques la respuesta. `Compare-Object` lee dos listas y muestra solo lo que no está en ambas.\n\nEl resultado tiene dos columnas, la cosa misma y una flecha. `<=` significa que existe solo en la primera lista, la de referencia. `=>` significa solo en la segunda. Dilo así: la flecha apunta a la lista que lo tiene. Con `-IncludeEqual` ves también lo que no ha cambiado, marcado con `==`.",
  "task": "Compara los servicios en marcha del viernes y del lunes (`services-friday.txt` y `services-monday.txt` en `C:\\Logs`). Guarda solo los nombres de los servicios que son **nuevos** el lunes en `C:\\Logs\\new.txt`, y el nombre del que falta en `C:\\Logs\\missing.txt`.",
  "key": "Guarda una lista de un día bueno. La flecha apunta al lado que lo tiene.",
  "linux": "`diff` compara líneas en su orden. `Compare-Object` compara conjuntos, así que el orden no importa. Se parece más a `comm`.",
  "anatomy": [
   "muestra las diferencias",
   "primera lista: cómo era",
   "segunda lista: cómo es"
  ]
 },
 "t2-json": {
  "title": "Datos con llaves",
  "body": "CSV es una tabla, y el mundo no siempre es una tabla. Los servicios web, los portales de la nube y los programas modernos hablan en **JSON**: nombres y valores entre llaves, listas entre corchetes, y todo anidado tan hondo como a alguien le apeteció.\n\n`ConvertFrom-Json` convierte un texto así en objetos. A partir de ahí es PowerShell corriente, con un punto por cada escalón hacia abajo: `$data.sites[0].city`. El camino de vuelta es `ConvertTo-Json`. Recuerda el parámetro `-Depth`: sin él baja solo dos niveles y convierte el resto en basura sin decir nada. Es un clásico.",
  "task": "Lee `C:\\Data\\sites.json`. Exporta las sedes con más de 10 ordenadores a `C:\\Data\\large-sites.csv` (con todas sus columnas). Después escribe el número total de ordenadores de todas las sedes en `C:\\Data\\total.txt`.",
  "key": "Entra JSON, salen objetos. En el camino de vuelta, piensa en -Depth.",
  "linux": "En Linux recurrirías a `jq`, que tiene un lenguaje propio. Aquí el lenguaje ya lo conoces.",
  "anatomy": [
   "lee el archivo como un solo texto",
   "y haz objetos con él",
   "la lista que lleva dentro"
  ]
 },
 "t2-dates": {
  "title": "Con el tiempo se puede calcular",
  "body": "Una fecha en PowerShell no es un texto que parece una fecha. Es un objeto, y puedes calcular con ella. `(Get-Date).AddDays(-30)` es hace treinta días, al segundo. Si restas una fecha de otra, obtienes un **intervalo de tiempo**, con propiedades como `Days` y `TotalHours`.\n\nAsí las palabras vagas se vuelven exactas. «Archivos viejos» se convierte en `Where-Object LastWriteTime -lt (Get-Date).AddDays(-30)`. Para los nombres de archivo, usa `-Format yyyy-MM-dd`. Escritas en este orden, las fechas se ordenan bien solas, y alguien de América y alguien de Europa pueden leer el mismo archivo sin llamarse por teléfono.",
  "task": "Guarda los nombres completos de todos los archivos que hay debajo de `C:\\Logs` y que se modificaron por última vez hace más de 30 días en `C:\\Logs\\old.txt`. Después escribe en `C:\\Logs\\days.txt` cuántos días enteros hay entre el 16 de noviembre de 2026 y el 31 de diciembre de 2026 (`New-TimeSpan` o una resta).",
  "key": "AddDays con un menos va hacia atrás. En los nombres de archivo: año, mes, día.",
  "linux": "`find -mtime +30` y `date -d \"30 days ago\"`. Allí las piezas son textos; aquí son objetos que saben qué día de la semana son.",
  "anatomy": [
   "todos los archivos de debajo",
   "cuyo último cambio fue antes de",
   "hace treinta días"
  ]
 },
 "t2-sc-inventory": {
  "title": "Escenario: Números para la reunión de presupuesto",
  "body": "Sofia Brandt dirige Finanzas y está planificando el año que viene. «Necesito una lista, no una historia», escribe. «¿Cuáles de las máquinas de vuestro inventario son estaciones de trabajo, en qué edificio, y cuántas hay por edificio? Una tabla, por favor. Algo que Excel pueda abrir».\n\nLa materia prima es `Documents\\inventory.csv`. Podrías abrirlo y contar con el dedo. El mes que viene volverá a preguntar.",
  "key": "Si alguien va a volver a preguntar, que sea una tubería y no una tarde entera.",
  "hint": "Construye la tubería etapa por etapa y mira el resultado después de cada una: importar, filtrar, ordenar, seleccionar, exportar.",
  "goals": [
   "Crea `Documents\\workstations.csv` solo con las estaciones de trabajo y solo con las columnas `Name` y `Site`.",
   "Ordena la lista por sede.",
   "Crea `Documents\\per-site.csv` con una fila por sede y el número de estaciones de trabajo (columnas `Name` y `Count` de `Group-Object`)."
  ]
 },
 "t2-sc-log": {
  "title": "Escenario: La importación que falla en silencio",
  "body": "La importación nocturna de envíos «a veces pierde datos», dice el almacén. El registro es `C:\\Logs\\app.log`. Mara tiene una teoría: «Nunca es un solo problema. Agrupa los errores y sabremos si es una cosa que pasa a menudo o varias cosas que pasan una vez».\n\nQuiere dos cosas: las líneas de error en un archivo propio, y una frase en una nota que nombre el archivo que la importación no pudo escribir.",
  "key": "Lee los errores en grupos. Dos causas parecen un caos, pero son solo dos causas.",
  "hint": "Los objetos de Select-String tienen una propiedad llamada Line, y toda lista tiene una propiedad llamada Count.",
  "goals": [
   "Guarda el texto de todas las líneas `ERROR` (solo las líneas, son cuatro) en `C:\\Logs\\errors.txt`.",
   "Crea `C:\\Logs\\note.txt` con la ruta completa del archivo que no se puede escribir.",
   "Añade a la misma nota el número de advertencias (`WARN`)."
  ]
 },
 "t2-sc-licenses": {
  "title": "Escenario: ¿Quién necesita esto todavía?",
  "body": "Harborpine paga software cada mes, por persona. La directora de Finanzas te ha enviado una lista, `C:\\Data\\licenses.csv`, con la pregunta: «¿Quién no lo ha usado desde hace más de **90 días**, y cuánto ahorraríamos al mes?».\n\nUno de los usuarios es un proyector. Es de lo más normal en estas listas. Recuerda que en un archivo CSV todo es texto al principio: dile a PowerShell que una fecha es una fecha (`[datetime]$_.LastUsed`).",
  "key": "Los textos se convierten en fechas y números cuando tú lo dices: [datetime], [int].",
  "hint": "Importa, filtra por fecha, ordena por coste, exporta. Después suma el coste de la misma variable.",
  "goals": [
   "Crea `C:\\Data\\unused.csv` con todas las columnas de las licencias que se usaron por última vez hace más de 90 días.",
   "Ordena esta lista por coste, con la más cara primero.",
   "Escribe en `C:\\Data\\answer.txt` una frase que contenga la suma que se puede ahorrar al mes.",
   "No cambies la lista original."
  ]
 },
 "t2-check": {
  "title": "Prueba de conocimientos: PowerShell",
  "q": [
   [
    "¿Qué viaja por una tubería de PowerShell?",
    [
     "Objetos con propiedades y métodos",
     "Líneas de texto",
     "Filas de CSV",
     "Archivos"
    ],
    "El texto se hace solo al final, para la pantalla. Hasta entonces cada elemento conserva sus propiedades."
   ],
   [
    "Quieres saber qué propiedades tiene un proceso. ¿Qué ejecutas?",
    [
     "`Get-Process | Get-Member`",
     "`Get-Process /?`",
     "`Get-Process -List`",
     "`Get-Command Process`"
    ],
    "`Get-Member` lista las propiedades y los métodos de todo lo que le envíes por la tubería."
   ],
   [
    "¿Qué comando muestra los servicios que deberían estar en marcha y no lo están?",
    [
     "`Get-Service | Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' }`",
     "`Get-Service -Stopped -Automatic`",
     "`Get-Service | Where-Object Status = 'Stopped'`",
     "`Get-Service > Stopped`"
    ],
    "Dos condiciones necesitan un bloque de script, `$_` y `-and`. El signo `=` asigna un valor; para comparar, usa `-eq`."
   ],
   [
    "Tu archivo CSV exportado contiene palabras extrañas como `ClassId2e4f51`. ¿Por qué?",
    [
     "Hay un cmdlet Format delante de `Export-Csv`",
     "El archivo tiene una codificación equivocada",
     "Excel ha dañado el archivo",
     "Los servicios tienen nombres extraños"
    ],
    "`Format-Table` convierte los objetos en diseño. Filtra a la izquierda, da formato a la derecha, y nunca des formato antes de exportar."
   ],
   [
    "¿Qué hace `Remove-Item C:\\Data\\*.tmp -WhatIf`?",
    [
     "Lista lo que se borraría y no borra nada",
     "Pregunta antes de cada archivo",
     "Mueve los archivos a la papelera de reciclaje",
     "Borra los archivos y escribe un registro"
    ],
    "`-WhatIf` es un ensayo. `-Confirm` es el interruptor que pregunta."
   ],
   [
    "¿Por qué pones paréntesis alrededor de `Get-Content` en `(Get-Content a.txt) -replace 'x', 'y' | Set-Content a.txt`?",
    [
     "Para que el archivo se lea por completo antes de escribirse",
     "Para que funcione más rápido",
     "Porque `-replace` solo funciona con números",
     "Son un adorno"
    ],
    "Sin ellos, el archivo seguiría abierto para lectura cuando `Set-Content` quiere reemplazarlo."
   ],
   [
    "`Compare-Object $friday $monday` muestra `WinRM` con la flecha `=>`. ¿Qué significa?",
    [
     "`WinRM` está solo en la segunda lista, `$monday`",
     "`WinRM` está solo en la primera lista, `$friday`",
     "`WinRM` está en las dos listas",
     "`WinRM` tiene un valor más alto el lunes"
    ],
    "La flecha apunta al lado que lo tiene."
   ],
   [
    "¿Cómo obtienes una columna `MB` a partir de la propiedad `WorkingSet`, que está en bytes?",
    [
     "`Select-Object Name, @{ n = 'MB'; e = { $_.WorkingSet / 1MB } }`",
     "`Select-Object Name, WorkingSet -As MB`",
     "`Select-Object Name, MB(WorkingSet)`",
     "`Format-Table Name, WorkingSet -Unit MB`"
    ],
    "Una propiedad calculada tiene un nombre y una expresión."
   ],
   [
    "Conviertes un objeto muy anidado con `ConvertTo-Json`, y las partes interiores salen cortadas. ¿Qué falta?",
    [
     "`-Depth`, porque por defecto baja solo dos niveles",
     "`-Recurse`, porque los objetos están en carpetas",
     "`-Raw`, porque el texto tiene varias líneas",
     "`-Force`, porque las partes están ocultas"
    ],
    "La profundidad por defecto es 2. Todo lo que hay debajo se convierte en un texto inútil."
   ],
   [
    "¿Qué expresión describe «de más de 30 días»?",
    [
     "`LastWriteTime -lt (Get-Date).AddDays(-30)`",
     "`LastWriteTime -gt (Get-Date).AddDays(-30)`",
     "`LastWriteTime -lt (Get-Date).AddDays(30)`",
     "`LastWriteTime -eq '30 days'`"
    ],
    "Más viejo significa anterior, y anterior significa menor que. El menos va hacia atrás en el tiempo."
   ]
  ]
 }
};
