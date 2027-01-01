/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t1, es. The fields are explained at fill() in js/i18n.js.
export default {
 "r-welcome": {
  "title": "Bienvenida: otra clase de conversación",
  "body": "A las 02:40 de un martes, un almacén en otra ciudad deja de imprimir etiquetas de envío. Los camiones salen a las cinco. Allí nadie puede abrirte una ventana de configuración, porque allí nadie está despierto. Tienes un rectángulo negro, un cursor que parpadea y un cable de red que termina a 300 kilómetros. Ese es el momento para el que te prepara este curso.\n\nWindows es famoso por sus ventanas, así que a la gente le sorprende que el trabajo serio se haga sin ellas. Toda gran red de Windows se maneja con texto: una línea que hace la misma pregunta a cincuenta ordenadores, una línea que reinicia un servicio en un edificio que nunca has visto. El ratón es excelente para hacer algo una vez. El teclado es la forma de hacerlo cien veces, exactamente igual, y poder demostrar después lo que hiciste.\n\nHay dos lenguajes que aprender, y los separa una generación. El **símbolo del sistema** (Command Prompt) se remonta a 1981 y al primer IBM PC. Pasa texto simple de un lado a otro, es parco y está en todas las máquinas Windows que te encontrarás. **PowerShell** llegó en 2006 porque su inventor, Jeffrey Snover, se había dado cuenta de algo: Unix guarda su configuración en archivos de texto, así que las herramientas de texto pueden manejarla, pero Windows guarda la suya en objetos detrás de interfaces de programación, y ahí las herramientas de texto resbalan. Construyó un shell que pasa objetos. Aprenderás primero el viejo, porque es pequeño, y después verás exactamente qué arregló el nuevo.\n\nEscribirás un comando, fallará y leerás el error. No es señal de que se te dé mal. Leer errores con calma es la profesión. Los ordenadores de este laboratorio son simulados, así que nada de lo que rompas aquí le cuesta un camión a nadie.\n\n## Cómo funciona el laboratorio\n\n- Las **lecturas** como esta explican por qué las cosas son como son. Nunca bloquean tu avance.\n- Las **lecciones** enseñan una idea y luego te piden que la uses. El laboratorio mira el estado de la máquina y lo que ejecutaste, no cómo lo escribiste exactamente, así que vale cualquier forma correcta.\n- Los **escenarios** te dan una queja y ninguna receta. Se parecen al trabajo.\n- Las **pruebas de conocimientos** cierran cada capítulo. Necesitas el 80 por ciento, cada respuesta se explica y puedes repetirlas cuantas veces quieras.\n- Las **pistas** vienen en tres pasos: una dirección, las herramientas y después los comandos completos. No cuestan nada.\n- La **Guía de campo**, arriba en la página, es tu referencia. Contiene el plano de la red, los comandos en los tres dialectos (símbolo del sistema, PowerShell, Linux) y todas las ideas clave que has reunido."
 },
 "r-company": {
  "title": "Conoce Harborpine: la red que vas a cuidar",
  "body": "A la memoria le gustan los lugares y las personas, así que este curso te da ambos. Durante todo el recorrido trabajas en **Harborpine**, una pequeña empresa de transporte, como nuevo técnico de redes. Tu mentora es **Mara Lindqvist**, una ingeniera de redes veterana que tiene dos reglas. Regla uno: mira antes de escribir. Regla dos: anota lo que has cambiado.\n\n## Los lugares\n\n- La **sede central** tiene los servidores en la red `10.20.0.0/24` y los ordenadores del personal en `10.20.10.0/24`.\n- La **sucursal 2** es un almacén en `10.22.10.0/24`, conectado a la central por una sola línea alquilada. Cuando esa línea falla, el almacén es una isla.\n\n## Las máquinas que conocerás\n\n- `WS-014` es tu estación de trabajo. En la Parte 1 pasas aquí la mayor parte del tiempo.\n- `DC01` y `DC02` son los controladores de dominio. Conocen todas las cuentas y responden a las preguntas de DNS. DC01 también reparte direcciones IP.\n- `FS01` guarda los archivos compartidos, `WEB01` la intranet y el portal de clientes, `PRN01` las impresoras.\n- `HV01` es el host físico en el que viven la mayoría de estos servidores como máquinas virtuales.\n- `BR2-WS07` es un ordenador del almacén, `PRT-BR2` su impresora de etiquetas y `SW-BR2` el switch al que están conectados.\n- `ADM01` es la máquina desde la que trabajan los administradores. Te espera en la Parte 2.\n\nMira las direcciones un momento. El segundo número es el edificio (20 o 22) y el tercero es la función (0 para servidores, 10 para personas). Mara lo hizo a propósito. Cuando veas `10.22.10.60` en un registro a las tres de la mañana, ya sabrás que es algo del almacén. Un buen plan de direcciones es documentación que viaja dentro de cada paquete."
 },
 "r-letters": {
  "title": "Por qué tu disco se llama C",
  "body": "Tu disco se llama C porque antes había un A y un B. Los primeros PC no tenían disco duro. Tenían una o dos disqueteras, y el sistema las llamó A y B. Cuando los discos duros se volvieron asequibles, la siguiente letra libre era la C, y cuatro décadas después un ordenador sin una sola disquetera en todo el continente sigue empezando a contar por el tres.\n\nLa barra invertida también tiene su historia. La primera versión de DOS no tenía carpetas y ya usaba la barra normal para marcar opciones, como en `dir /w`. Cuando llegaron las carpetas en 1983 con DOS 2.0, el carácter natural estaba ocupado, así que las rutas de Windows se inclinan hacia el otro lado: `C:\\Users\\Public`. Las opciones siguen usando la barra normal. Cuando sabes esto, las dos barras dejan de ser una trampa: **la barra invertida baja por una ruta, la barra normal pide una opción.**\n\nAsí que una máquina Windows no es un árbol, sino un pequeño bosque. Cada letra de unidad tiene su propia raíz, escrita como `C:\\`, y sus propias carpetas debajo. En todo momento estás de pie en exactamente una de esas carpetas, y el prompt te dice en cuál. `C:\\Users\\{user}>` no es decoración. Es la respuesta a la pregunta que causa la mayoría de los accidentes: ¿dónde va a hacer su trabajo este comando?\n\nUna diferencia más si vienes de Linux: en Windows los nombres conservan sus mayúsculas, pero nadie las compara. `Notes.txt` y `NOTES.TXT` son el mismo archivo. Es un detalle por parte de Windows no discutir por eso."
 },
 "t1-where": {
  "title": "¿Dónde estoy?",
  "body": "El texto a la izquierda de tu cursor es el **prompt**, y siempre muestra la carpeta en la que estás. Esa carpeta se llama **directorio actual**. Cuando le das a un comando solo un nombre de archivo, busca aquí y en ningún otro sitio.\n\nEl comando `dir` lista lo que hay en el directorio actual. Cada línea muestra la fecha del último cambio, la palabra `<DIR>` o un tamaño en bytes, y el nombre. Al final ves cuánto espacio queda libre. Si solo quieres los nombres, añade la opción `/b`, de «bare» (a secas). Escribir `cd` solo imprime el directorio actual, lo cual es útil en los scripts, donde nadie ve un prompt.",
  "anatomy": [
   "lista el contenido",
   "de esta carpeta (omítela para la actual)",
   "bare, a secas: solo los nombres"
  ],
  "linux": "`dir` es `ls`, y `cd` solo es `pwd`. En Linux, `cd` solo te lleva a casa; aquí únicamente te dice dónde estás.",
  "key": "El prompt es tu posición. Léelo antes de cada comando que cambie algo.",
  "task": "Lista tu carpeta actual con `dir`. Después lista la carpeta `C:\\Logs`, y lístala otra vez solo con los nombres."
 },
 "t1-move": {
  "title": "Moverse",
  "body": "`cd` seguido de una ruta te mueve. Una ruta que empieza por una unidad o por una barra invertida es **absoluta**: significa el mismo lugar estés donde estés. Todo lo demás es **relativo** y parte del directorio actual. Dos puntos seguidos significan siempre un nivel hacia arriba, así que `cd ..` sale de una carpeta y `cd ..\\..` sale de dos.\n\nCasi nunca escribes completos los nombres largos. Pulsa **Tab** después de las primeras letras y el shell completa el nombre; púlsalo otra vez para la siguiente coincidencia. No solo es más rápido. Si Tab no encuentra nada, la carpeta no existe, y lo has sabido antes de ejecutar nada. Los nombres con espacios necesitan comillas, como en `cd \"C:\\Program Files\"`. Para cambiar de unidad además de carpeta, usa `cd /d D:\\Data`.",
  "linux": "Las mismas ideas con otras barras. `cd ~` no funciona en el símbolo del sistema; usa `cd %USERPROFILE%`.",
  "key": "Tab es una pregunta al disco: ¿existe esto?",
  "task": "Entra en `Documents`, después en `Reports`, y lístala. Sube dos niveles con un solo comando. Por último ve a `C:\\Program Files`, con comillas."
 },
 "t1-create": {
  "title": "Crear carpetas y archivos",
  "body": "`mkdir` (o `md`) crea una carpeta, y crea la ruta entera si faltan partes. Así, `md C:\\Work\\2026\\Q4` hace tres carpetas de una vez.\n\nNo hay ningún comando que signifique «archivo nuevo». En su lugar, envías la salida de un comando a un archivo. Eso lo hace el símbolo `>`: `echo Ticket 4102 > note.txt` escribe una línea en un archivo nuevo. Si el archivo ya existe, `>` **reemplaza todo su contenido sin preguntar**. Dos de ellos, `>>`, añaden al final. `type` muestra un archivo en la pantalla. Acostúmbrate a escribir `>>` cuando llevas un registro, y a mirar dos veces cuando veas un solo `>`.",
  "anatomy": [
   "imprime este texto",
   "el texto",
   "pero añádelo al final de",
   "este archivo"
  ],
  "linux": "Los mismos operadores que en Bash. `type` es `cat`, y `md` se comporta como `mkdir -p`.",
  "key": "Una flecha reemplaza, dos flechas añaden.",
  "task": "Crea la carpeta `C:\\Work\\Tickets`. Dentro, crea el archivo `4102.txt` con una línea de texto, añade una segunda línea y muestra el archivo con `type`."
 },
 "t1-copy": {
  "title": "Copiar, mover, renombrar, borrar",
  "body": "Cuatro comandos cubren las tareas de la casa. `copy` hace un segundo archivo y deja el primero como estaba. `move` se lleva el archivo a otro sitio. `ren` le da un nombre nuevo en el mismo lugar. `del` lo borra.\n\nEste último merece una pausa. En el Explorador de archivos, un archivo borrado va a la papelera. **En la línea de comandos no hay papelera.** `del` es definitivo, no pregunta y no te felicita. Por eso los profesionales copian antes de cambiar y renombran antes de borrar: un archivo llamado `config.old` ha salvado más carreras que cualquier certificado. Cuando de verdad borres, ejecuta antes `dir` con el mismo patrón. Lo que muestra `dir` es lo que se llevará `del`.",
  "linux": "`copy` es `cp`, `move` y `ren` son ambos `mv`, `del` es `rm`. Las carpetas se eliminan con `rmdir /s`, que es `rm -r`.",
  "key": "Antes de del, ejecuta dir con las mismas palabras.",
  "task": "Estás en `Documents\\Reports`. Copia `shipments-oct.txt` con el nombre nuevo `shipments-oct.bak`, renombra `budget-draft.txt` a `budget-old.txt` y borra `shipments-sep.txt`."
 },
 "r-star": {
  "title": "El asterisco, la interrogación y una tarde muy mala",
  "body": "En 1981 alguien tuvo que decidir cómo decir «todos», y eligió un asterisco. `*.log` significa todo nombre que termina en .log. `report-?.txt` significa un carácter donde está la interrogación. Ese es todo el lenguaje de patrones, y basta para casi toda una vida laboral.\n\nEl peligro es que un patrón es una promesa sobre archivos que no has mirado. Todo administrador con experiencia tiene una historia que empieza con un asterisco. La versión habitual es esta: alguien quiere limpiar `C:\\Temp\\Export`, el `cd` falla por un error al teclear, nadie lee el prompt, y `del *.*` hace fielmente su trabajo en la carpeta donde seguía estando.\n\nFíjate en qué salió mal. No fue el asterisco. El asterisco hizo exactamente lo que dice. Lo que salió mal es que dos comandos dependían uno del otro y solo se vigiló el segundo. Hay tres protecciones baratas, y juntas cuestan unos cuatro segundos:\n\n- Pon la ruta completa en el comando peligroso: `del C:\\Temp\\Export\\*.tmp`. Entonces no importa dónde estés.\n- Ejecuta antes `dir` con el mismo patrón y lee el recuento del final.\n- Une los comandos dependientes con `&&`. En `cd C:\\Temp\\Export && del *.tmp`, la segunda mitad solo se ejecuta si la primera tuvo éxito.\n\nPowerShell añadió más tarde una respuesta mejor, un modificador llamado `-WhatIf` que describe el daño sin hacerlo. Lo conocerás en el próximo capítulo. Hasta entonces, `dir` es tu ensayo."
 },
 "t1-wild": {
  "title": "Muchos archivos a la vez",
  "body": "`*` representa cualquier número de caracteres y `?` exactamente uno. `dir *.tmp` lista todos los archivos temporales de aquí, y `del *.tmp` los elimina. La opción `/s` hace que `dir` recorra todas las carpetas de debajo, así que `dir C:\\ /s /b *.log` encuentra todos los archivos de registro del disco.\n\nTodos los comandos se explican solos. Añade `/?` y obtienes las opciones, una línea para cada una: `dir /?`, `copy /?`, `shutdown /?`. No hace falta memorizar opciones, y nadie lo hace. Lo que hay que recordar es que la respuesta está a dos caracteres de distancia.",
  "linux": "En Bash, el shell expande `*` antes de que el comando lo vea. En el símbolo del sistema lo hace cada programa por su cuenta, y por eso algunas herramientas antiguas no entienden los asteriscos.",
  "key": "Nunca memorices opciones. Memoriza /? en su lugar.",
  "task": "Lee `dir /?`. Encuentra todos los archivos `.log` que hay debajo de `C:\\Logs`, incluidas las subcarpetas. Después borra todos los archivos `.tmp` de tu carpeta `Downloads`, y nada más."
 },
 "t1-pipe": {
  "title": "Filtros y tuberías",
  "body": "La barra vertical `|` es una **tubería** (pipe). Toma lo que imprime el comando de la izquierda y se lo entrega al de la derecha. Eso convierte herramientas pequeñas en preguntas precisas.\n\n`findstr` conserva solo las líneas que contienen un texto: `findstr ERROR app.log`. Opciones útiles son `/i` (ignorar mayúsculas y minúsculas), `/n` (mostrar los números de línea) y `/v` (conservar las líneas que **no** coinciden). `find /c \"ERROR\"` solo cuenta, e insiste en las comillas. `sort` ordena, y `more` muestra una salida larga página a página. Así, `ipconfig /all | findstr DNS` saca las líneas sobre DNS de tres pantallas de texto.",
  "anatomy": [
   "imprime el registro",
   "y entrega el texto a",
   "un contador de las líneas que contienen ERROR"
  ],
  "linux": "`findstr` es `grep`, `find /c` es `grep -c`, y `more` es `more`. No confundas el `find` de aquí con el `find` que conoces: este busca texto, no archivos.",
  "key": "Una tubería convierte un muro de texto en una respuesta.",
  "task": "En `C:\\Logs`, muestra las líneas de `app.log` con `ERROR` y sus números de línea. Después usa una tubería para contarlas, y guarda solo las líneas con `WARN` en `C:\\Logs\\warnings.txt`."
 },
 "t1-vars": {
  "title": "El entorno: %variables%",
  "body": "Windows guarda para cada programa un pequeño conjunto de valores con nombre, llamados **variables de entorno**. En el símbolo del sistema lees una poniendo signos de porcentaje alrededor del nombre: `echo %USERNAME%`, `echo %COMPUTERNAME%`. `set` las lista todas. Hacen que los comandos sean portátiles, porque `cd %USERPROFILE%` funciona para cualquier usuario en cualquier máquina.\n\nLa más importante es `PATH`. Cuando escribes `ping`, Windows recorre las carpetas de `PATH` hasta encontrar un programa con ese nombre. Si una herramienta existe pero «no se reconoce», probablemente su carpeta no está en la lista. `where ping` muestra qué archivo se ejecutaría. Las variables que creas con `set NAME=value` viven solo en esta ventana. `setx` las guarda para ventanas futuras, pero no para la que tienes delante, y eso confunde a todo el mundo una vez.",
  "linux": "`%NAME%` es `$NAME`, `set` es `env`, `where` es `which`, y `setx` es una línea en `~/.bashrc`.",
  "key": "¿No se reconoce? Pregunta a PATH antes de reinstalar nada.",
  "task": "Imprime tu nombre de usuario y el nombre del ordenador con `echo`. Averigua dónde vive `ping` con `where`. Después asigna `HQ` a una variable `SITE` e imprímela."
 },
 "t1-sc-lost": {
  "title": "Escenario: El informe perdido",
  "body": "Llama Daniel, de Finanzas. La semana pasada guardó un archivo con la palabra `invoice` en el nombre «en algún sitio debajo de C:\\Data», y ahora no lo encuentra. Lo necesita en una carpeta que pueda recordar, y lo necesita antes de su reunión.\n\nTienes un dato, parte de un nombre, y un disco lleno de carpetas. Con eso basta.",
  "goals": [
   "Encuentra el archivo debajo de `C:\\Data` por una parte de su nombre.",
   "Crea la carpeta `C:\\Data\\For-Daniel` y copia el archivo en ella.",
   "Deja el original donde estaba.",
   "Muestra el contenido de la copia, para poder confirmarlo por teléfono."
  ],
  "hint": "Un asterisco a cada lado de una palabra la encuentra en cualquier parte de un nombre, y una opción de dir mira en todas las subcarpetas.",
  "key": "No necesitas saber dónde está un archivo. Necesitas saber una cosa cierta sobre él."
 },
 "t1-sc-evidence": {
  "title": "Escenario: ¿Quién no para de llamar a la puerta?",
  "body": "Mara te pone un archivo delante: `C:\\Logs\\web-access.log`. Cada línea tiene una fecha, una hora, la dirección del visitante, la página y un código de estado. El código 401 significa que alguien intentó abrir una página protegida y fue rechazado.\n\n«Uno de estos visitantes no es de aquí», dice. «Nuestras direcciones empiezan por 10. Averigua quién es, pon las pruebas en un archivo y dime cuántas veces ha venido. En un archivo, por favor. Lo que la gente me cuenta en los pasillos se me olvida.»",
  "goals": [
   "Guarda todas las líneas del visitante sospechoso (el de los errores 401) en `C:\\Logs\\evidence.txt`.",
   "Crea `C:\\Logs\\summary.txt`. Su texto debe contener la dirección y el número de peticiones.",
   "No cambies el registro original."
  ],
  "hint": "Busca primero el código 401. Después olvida el código y busca la dirección que has encontrado.",
  "key": "Sigue la dirección, no el error. El error solo es cómo te diste cuenta."
 },
 "t1-check": {
  "title": "Prueba de conocimientos: Primer contacto",
  "q": [
   [
    "Tu prompt muestra `C:\\Windows>` y escribes `del *.log`. ¿Qué ocurre?",
    [
     "Todos los archivos .log de `C:\\Windows` se borran de inmediato",
     "Windows pide confirmación para cada archivo",
     "Los archivos van a la papelera",
     "Nada, porque el comando necesita una ruta completa"
    ],
    "Un patrón sin ruta actúa en el directorio actual, y la línea de comandos no tiene papelera. Por eso se lee primero el prompt."
   ],
   [
    "¿Cuál es la diferencia entre `>` y `>>`?",
    [
     "`>` reemplaza el archivo, `>>` añade al final",
     "`>` añade al final, `>>` reemplaza el archivo",
     "`>` escribe en un archivo, `>>` escribe en la pantalla",
     "Ninguna, los dos añaden al archivo"
    ],
    "Una flecha reemplaza sin preguntar, dos flechas añaden. Para registros y notas casi siempre quieres dos."
   ],
   [
    "¿Qué comando encuentra todos los archivos `.cfg` en cualquier lugar debajo de `C:\\App`?",
    [
     "`dir /s /b C:\\App\\*.cfg`",
     "`dir C:\\App\\*.cfg`",
     "`cd C:\\App *.cfg`",
     "`findstr .cfg C:\\App`"
    ],
    "`/s` recorre todas las subcarpetas. Sin él, `dir` mira solo en la propia carpeta. `findstr` mira dentro de los archivos, no sus nombres."
   ],
   [
    "Una herramienta está instalada, pero Windows dice que «no se reconoce». ¿Qué compruebas primero?",
    [
     "Si su carpeta está en la variable `PATH`",
     "Si el sistema de archivos está dañado",
     "Si estás conectado al dominio",
     "Si la herramienta es un virus"
    ],
    "Windows solo busca en las carpetas que figuran en `PATH`. Si no, tienes que escribir la ruta completa del programa."
   ],
   [
    "¿Qué hace `ipconfig /all | findstr DNS`?",
    [
     "Muestra solo las líneas de la salida que contienen DNS",
     "Cambia el servidor DNS",
     "Busca un archivo llamado DNS",
     "Guarda la salida en un archivo llamado DNS"
    ],
    "La tubería entrega la salida de `ipconfig` a `findstr`, que conserva solo las líneas que coinciden."
   ],
   [
    "¿Qué forma de limpiar una carpeta es la más segura?",
    [
     "`dir C:\\Temp\\*.tmp`, leer la lista y después `del C:\\Temp\\*.tmp`",
     "`cd C:\\Temp` y después `del *.*`",
     "`del C:\\Temp\\*.* /q`",
     "`rmdir /s C:\\Temp`"
    ],
    "La ruta completa hace que tu posición no importe, y `dir` con el mismo patrón es un ensayo."
   ],
   [
    "Falta un archivo en la salida de `dir`, pero el programa que lo usa sigue funcionando. ¿Qué pruebas primero?",
    [
     "`dir /a`, porque el archivo puede estar oculto",
     "`del /f`, porque el archivo está dañado",
     "`chkdsk`, porque el disco está dañado",
     "`ver`, porque Windows puede ser demasiado antiguo"
    ],
    "Un dir a secas no lista los archivos ocultos. El modificador /a lo muestra todo."
   ],
   [
    "Quieres encontrar la expresión *access denied* con `findstr`. ¿Cuál es correcto?",
    [
     "`findstr /c:\"access denied\" app.log`",
     "`findstr \"access denied\" app.log`",
     "`findstr access denied app.log`",
     "`findstr /v \"access denied\" app.log`"
    ],
    "Sin /c: el espacio separa dos palabras, y se encuentran las líneas que tienen cualquiera de ellas."
   ],
   [
    "¿Qué hace `ping -n 1 FS01 >nul && echo OK`?",
    [
     "Imprime `OK` solo si el ping tuvo éxito",
     "Siempre imprime `OK`",
     "Imprime `OK` solo si el ping falló",
     "Hace dos pings y después imprime `OK`"
    ],
    "&& ejecuta el segundo comando solo cuando el primero terminó con cero."
   ],
   [
    "¿Qué es `%~nf` en un bucle `for`?",
    [
     "El nombre del archivo sin su extensión",
     "El número de archivos",
     "El tamaño del archivo",
     "El archivo siguiente"
    ],
    "n es el nombre, x la extensión, z el tamaño, y dp la unidad y la ruta."
   ]
  ]
 },
 "r-prompt": {
  "title": "Una ventana que se negó a morir",
  "body": "En 1981, el primer IBM PC mostraba a su dueño una letra, dos puntos y una pequeña línea parpadeante. `A>`. No había imagen, ni menú, ni botón. Había una máquina que esperaba, con mucha paciencia, una frase.\n\nTodo el mundo esperaba que esto terminara. En 1995, Windows le puso encima un paisaje verde y un botón, y la ventana negra pasó a ser el sitio donde se sentaban los viejos y los hackers. En las películas sigue siéndolo. En las oficinas pasó otra cosa. El número de ordenadores creció, y con él las veces que alguien tenía que hacer lo mismo doscientas veces. Una imagen con un botón es maravillosa la primera vez. No mejora la vez número doscientos.\n\nAsí que la ventana volvió, y esta vez desde el otro lado. En 2006, Microsoft publicó **PowerShell**, y sus diseñadores tuvieron que convencer primero a su propia empresa, porque Windows era famoso por no necesitar algo así. Tres años después formaba parte de todos los Windows. Hoy, Microsoft publica servidores que no tienen escritorio. Los administras con texto, o no los administras.\n\nVas a aprender las dos generaciones. La vieja, **cmd**, porque la encontrarás en todas las empresas, en archivos por lotes que nadie se atreve a tocar y en el entorno de recuperación cuando no arranca nada más. Y la nueva, porque es el lenguaje en el que se hace el trabajo.\n\nHay una segunda razón, y es la mejor. Un comando se puede escribir. Se puede enviar a un colega, leer antes de ejecutarlo, repetir mañana y poner en un informe. «He hecho clic en algo, y entonces funcionó» no permite nada de eso. La línea de comandos no es para gente a la que le gusta lo difícil. Es para gente que quiere saber después qué ha hecho."
 },
 "t1-hidden": {
  "title": "Lo que dir no te cuenta",
  "body": "`dir` es honesto, pero no completo. Los archivos pueden llevar pequeñas marcas, llamadas **atributos**. Dos de ellas te importan: `H` de oculto (hidden) y `R` de solo lectura (read-only). Un archivo oculto sigue ahí, sigue abriéndose, y `dir` simplemente no lo menciona. Windows esconde así sus propias partes delicadas, y también lo hace cierto malware, por otro motivo.\n\n`dir /a` lo muestra todo, sean cuales sean sus atributos, y `dir /a:h` muestra solo lo oculto. `attrib`, sin nada más, lista las marcas de los archivos de una carpeta. Con un más o un menos las pone o las quita: `attrib -h file.txt` devuelve un archivo a la luz.",
  "anatomy": [
   "lista solo los archivos ocultos",
   "muestra o cambia las marcas",
   "quita la marca «oculto»",
   "de este archivo"
  ],
  "linux": "Linux oculta un archivo con un punto al principio del nombre, y `ls -a` lo muestra. Aquí es una propiedad, y el nombre se queda como estaba.",
  "key": "Si un archivo ha desaparecido, pregunta con dir /a antes de pedir la copia de seguridad.",
  "task": "A Tomas le falta el plan de rutas en `C:\\Data\\Shipments`. Encuentra allí el archivo oculto y quítale la marca, para que todos puedan verlo otra vez."
 },
 "t1-search": {
  "title": "¿Cuál de estos archivos lo dice?",
  "body": "En la última lección sobre filtros, `findstr` leía un solo archivo. Se vuelve útil de verdad cuando no sabes en qué archivo está. `/s` busca en todas las subcarpetas, `/i` ignora la diferencia entre mayúsculas y minúsculas, y `/m` imprime solo los **nombres** de los archivos que contienen algo, uno por línea.\n\nUna expresión con un espacio necesita `/c:`, porque `findstr \"access denied\"` busca líneas con *access* **o** *denied*. Esta pequeña trampa le ha costado una tarde a mucha gente. Y con `/r`, el texto se convierte en un patrón: `\"06:4[0-9]\"` encuentra todo lo que hay entre las 06:40 y las 06:49.",
  "anatomy": [
   "busca en archivos",
   "subcarpetas, sin distinguir mayúsculas, solo nombres de archivo",
   "exactamente esta expresión",
   "en todos los archivos de registro de aquí hacia abajo"
  ],
  "linux": "`grep -ril \"access denied\" /var/log`. Las opciones tienen otras letras y las mismas ideas.",
  "key": "Una expresión con un espacio necesita /c:. Sin él, buscas cualquiera de las dos palabras.",
  "task": "Encuentra todos los archivos `.log` debajo de `C:\\Logs` que contienen la expresión `access denied`, y guarda la lista de sus nombres en `C:\\Logs\\denied.txt`. Son tres. Después muestra todas las líneas de `C:\\Logs\\app.log` de los minutos 06:40 a 06:49."
 },
 "t1-chain": {
  "title": "Si esto funciona, entonces aquello",
  "body": "Todo comando deja un número al terminar. **Cero** significa éxito, y todo lo demás significa algún tipo de problema. Puedes leerlo con `echo %errorlevel%`. La gente rara vez mira este número. La máquina lo mira todo el tiempo.\n\nHay dos signos que lo usan. `A && B` ejecuta B solo si A tuvo éxito. `A || B` ejecuta B solo si A falló. Un único `&` no se fija y ejecuta los dos. Y como un mensaje de error a menudo es ruido, `2>nul` lo envía al vacío, mientras que `>nul` hace lo mismo con la salida normal. Con estas piezas puedes escribir una pequeña decisión en una sola línea.",
  "anatomy": [
   "prueba esto",
   "y hazlo en silencio",
   "si funcionó",
   "si no funcionó"
  ],
  "linux": "Los mismos signos con el mismo significado. El número es `$?`, y el vacío es `/dev/null`.",
  "key": "Cero es bueno. && espera un cero, || espera cualquier otra cosa.",
  "task": "Escribe una línea que imprima `Logs are there` si la carpeta `C:\\Logs` se puede listar, sin mostrar la lista. Escribe una segunda línea que imprima `No backup folder` si `C:\\Backup` no se puede listar, sin mensaje de error. Después intenta listar `C:\\Backup` sin más, e imprime el nivel de error."
 },
 "t1-for": {
  "title": "Lo mismo, cuarenta veces",
  "body": "Tarde o temprano querrás hacer con cada archivo de una carpeta algo que ningún asterisco puede hacer. El viejo shell tiene un bucle para eso. `for %f in (*.txt) do ...` toma cada archivo que encaja, pone su nombre en `%f` y ejecuta lo que hay después de `do`. La variable tiene una sola letra, y es el único lugar donde a cmd le importan las mayúsculas.\n\nLo interesante es lo que puedes pedirle a `%f`. `%~nf` es solo el **n**ombre sin la extensión, `%~xf` es la extensión, `%~zf` el tamaño, y `%~dpf` la unidad y la ruta. Dentro de un archivo por lotes, cada uno de estos signos de porcentaje debe escribirse dos veces. Nadie conoce una buena razón para eso, y a todo el mundo se le ha olvidado alguna vez.",
  "anatomy": [
   "para cada archivo de texto de aquí",
   "cópialo, y no imprimas el comando (@)",
   "con su nombre",
   "al mismo nombre con una extensión nueva"
  ],
  "linux": "`for f in *.txt; do cp \"$f\" \"${f%.txt}.bak\"; done`. Lo del signo de porcentaje es una coincidencia, y bonita.",
  "key": "for %f in (qué) do (esto). %~nf es el nombre sin su extensión.",
  "task": "Estás en `Documents\\Reports`. Haz una copia de cada archivo `.txt` de aquí con la extensión `.bak`, usando un solo bucle `for`. Los originales se quedan donde están."
 },
 "t1-sc-inbox": {
  "title": "Escenario: La carpeta que usaba todo el mundo",
  "body": "`C:\\Data\\Inbox` se pensó como una bandeja para un solo día. Eso fue en 2023. Mara te pide que pongas algo de orden antes de la auditoría: «Las facturas y los manifiestos, cada uno a su propia carpeta. Lo temporal puede irse. Y ahí dentro hay un archivo que alguien echará de menos.»\n\nOcho archivos no son muchos. Hazlo como si fueran ocho mil, con asteriscos y sin ratón.",
  "key": "Mira con dir, actúa con el mismo asterisco. Lo que has listado es lo que tocas.",
  "hint": "Primero las carpetas, después mueve con un asterisco para cada extensión y luego borra con un asterisco. Mira con `dir` antes de cada asterisco.",
  "goals": [
   "Crea `C:\\Data\\Sorted\\Invoices` y `C:\\Data\\Sorted\\Manifests`.",
   "Mueve todos los archivos `.pdf` a la primera carpeta y todos los `.csv` a la segunda.",
   "Borra los archivos temporales.",
   "Deja el archivo de recepción donde está, y guarda una lista de todo lo que hay en `C:\\Data\\Sorted` (con subcarpetas, solo nombres) en `C:\\Data\\Sorted\\list.txt`."
  ]
 }
};
