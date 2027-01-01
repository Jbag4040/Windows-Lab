/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s7, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s7-normal": {
  "title": "¿Qué es lo normal?",
  "body": "Un médico que ve un pulso de 48 pregunta primero: ¿está usted enfermo, o corre maratones? El número solo no dice nada. Se convierte en información únicamente cuando sabes qué es normal para esa persona. Con los servidores pasa lo mismo. Un procesador al 70 por ciento puede ser un desastre o un lunes.\n\nAsí que la medición más importante es la que haces un día aburrido, cuando nadie se queja. Se llama **línea base**. Cuatro números bastan para empezar: procesador, memoria libre, espacio libre en disco, y la longitud de la cola delante del disco. Anótalos para cada servidor, una vez por semana, con un script que escribirás en este capítulo. Cuando alguien diga en marzo que todo se ha vuelto muy lento, no tendrás que discutir sobre sensaciones. Abres noviembre.\n\nDespués está el arte de las **alertas**. Un principiante deja que la supervisión informe de todo. Al cabo de una semana hay doscientos mensajes al día, y al cabo de dos semanas un filtro los manda todos a una carpeta que nadie abre. El día del problema de verdad, el mensaje está ahí dentro, el número 143, y es correcto. Una alerta debería cumplir dos condiciones: alguien tiene que hacer algo, y no puede esperar. Todo lo demás es un informe, y los informes se leen por la mañana con un café.\n\nY guarda una tabla en la cabeza. Una máquina lenta tiene siempre uno de cuatro cuellos de botella: procesador, memoria, disco o red. La memoria es la gran mentirosa entre ellos. Cuando está llena, Windows pasa memoria al disco, y entonces el que parece ocupado es el **disco**, y todo el mundo mira el disco. Comprueba primero la memoria, y te ahorrarás algún camino equivocado."
 },
 "s7-counter": {
  "title": "Tómales el pulso a todos los servidores",
  "body": "`Get-Counter` lee los instrumentos de medida que Windows lleva incorporados. Un contador tiene un nombre parecido a una ruta: `\\Processor(_Total)\\% Processor Time`. Con `-ComputerName` lees muchas máquinas a la vez, y `-SampleInterval 2 -MaxSamples 5` toma cinco mediciones en lugar de una. Una sola medición es la fotografía de una cascada.\n\nLos cuatro que necesitas: `\\Processor(_Total)\\% Processor Time` (por encima de 85 durante mucho tiempo es demasiado), `\\Memory\\Available MBytes` (por debajo del 10 por ciento de la memoria es poco), `\\PhysicalDisk(_Total)\\Avg. Disk Queue Length` (más de 2 por cada disco significa espera), y `\\LogicalDisk(C:)\\% Free Space`. El resultado tiene una propiedad `CounterSamples`, y en ella `Path` y `CookedValue`, que es el número ya calculado para ti.",
  "task": "Lee `\\Memory\\Available MBytes` y `\\PhysicalDisk(_Total)\\Avg. Disk Queue Length` de `DC01`, `FS01`, `WEB01` y `PRN01`. Un servidor casi no tiene memoria libre y tiene el disco ocupado. Encuentra el proceso que usa la memoria, y escribe el servidor y el nombre del proceso en `C:\\Reports\\memory.txt`.",
  "key": "Primero la memoria. Cuando está llena, la culpa se la lleva el disco.",
  "linux": "`vmstat 2 5`, `iostat` y `free`, con una sola gramática para todo.",
  "anatomy": [
   "cuánta memoria queda libre",
   "en estas máquinas",
   "saca los valores",
   "y muestra máquina y número"
  ]
 },
 "s7-space": {
  "title": "Los discos de una empresa entera",
  "body": "Los discos se llenan despacio y se paran de golpe. Eso los convierte en el problema más amable del oficio: lo ves venir con semanas de antelación. Solo tienes que mirar, y como nadie mira todos los días, lo hace un script.\n\nPregunta a cada servidor por todos sus volúmenes, y deja que PowerShell calcule el porcentaje con una **propiedad calculada**: `@{ n = 'FreePct'; e = { ... } }`. `n` es el nombre de la columna nueva, `e` la expresión que la rellena. El porcentaje y los gigabytes van juntos. El cinco por ciento de 4 TB es mucho espacio, y el treinta por ciento de 40 GB es casi nada.",
  "task": "Exporta ordenador, letra de unidad y `FreePct` de los volúmenes de los seis servidores a `C:\\Reports\\disks.csv`, ordenados con el más lleno primero. Después escribe solo los volúmenes con menos del 15 por ciento libre en `C:\\Reports\\disk-alarm.csv`.",
  "key": "Porcentaje y gigabytes juntos. Un número solo puede mentir en los dos sentidos.",
  "linux": "`df -h` en un bucle, y `awk` para el porcentaje.",
  "anatomy": [
   "todos los volúmenes de todos los servidores",
   "solo los que tienen letra",
   "quién y cuál",
   "y una columna nueva: espacio libre en porcentaje"
  ]
 },
 "s7-logs": {
  "title": "Seis diarios, una tabla",
  "body": "Cada servidor escribe un diario, y la mayor parte no tiene interés. El arte está en pedir un poco, a todos, cada mañana: errores y advertencias de las últimas 24 horas. `-FilterHashtable` con `Level = 1, 2, 3` y `StartTime` lo hace en la máquina remota, de modo que solo viajan las líneas interesantes.\n\nDespués agrupas: `Group-Object PSComputerName, ProviderName, Id`. Un 1 es un evento. Un 9 es un **patrón**, y los patrones son la razón de este ejercicio. Fíjate sobre todo en el proveedor `disk`. Un disco que repite sus operaciones (evento 153) no está roto todavía. Te está pidiendo, con educación y por escrito, que lo sustituyas.",
  "task": "Reúne los errores y advertencias del último día de los registros System de los seis servidores, y agrúpalos. Un servidor tiene un problema de disco que se repite: escribe su nombre y la palabra `disk` en `C:\\Reports\\pattern.txt`.",
  "key": "Uno es un evento. Nueve son un patrón.",
  "linux": "`journalctl -p warning --since yesterday`, por SSH, con `sort | uniq -c`.",
  "anatomy": [
   "en todos los servidores",
   "errores y advertencias del último día",
   "y sin quejas si no hay ninguno",
   "cuenta juntos los iguales"
  ]
 },
 "s7-reboot": {
  "title": "¿Por qué se reinició?",
  "body": "«El servidor se reinició durante la noche». Eso es un hecho, y todavía no es una explicación. Windows guarda tres números para ello. **1074** es un reinicio ordenado, y el mensaje nombra el proceso, el usuario y el motivo. **6008** dice que el último apagado fue inesperado. **41** (Kernel-Power) dice que la máquina volvió sin haber sido apagada: un fallo, un corte de luz, o un dedo en el botón.\n\nAsí que la búsqueda es siempre la misma: `Id = 1074, 6008, 41`. Si encuentras un 1074, hay una persona o un programa responsable, y puedes preguntar. Si encuentras 41 y 6008, no lo quiso nadie, y sigues con el hardware, la alimentación eléctrica, y el archivo `C:\\Windows\\MEMORY.DMP`.",
  "task": "Dos servidores se reiniciaron esta mañana: `FS01` y `PRN01`. Averigua por qué en cada caso. Escribe en `C:\\Reports\\restarts.txt` una línea por servidor, con el número de evento y la palabra `planned` o `unexpected`.",
  "key": "1074: alguien lo quiso. 41 y 6008: no lo quiso nadie.",
  "linux": "`last -x reboot` y `journalctl --list-boots`.",
  "anatomy": [
   "pregunta al registro de eventos",
   "por los tres números de un reinicio",
   "los últimos cinco"
  ]
 },
 "s7-report": {
  "title": "Una página que alguien lee",
  "body": "Ahora lo juntas todo en una página para la mañana. `ConvertTo-Html` convierte objetos en una tabla. Con `-Fragment` hace solo la tabla, así que puedes poner varias bajo encabezados, y con `-PostContent` o `-Body` montas la página.\n\nTres reglas para un informe que se siga leyendo al cabo de un mes. **Lo malo primero**, porque la gente deja de leer a las diez líneas. **Solo aquello sobre lo que alguien puede actuar.** Y **la hora de su creación** arriba del todo, porque un informe que muestra los números verdes de ayer durante el corte de hoy es peor que ninguno.",
  "task": "Escribe `C:\\Scripts\\health.ps1`. Pregunta a los seis servidores por el nombre del ordenador, la hora del último arranque y el espacio libre de la unidad C en porcentaje, ordena por el espacio libre con el menor primero, y escribe `C:\\Reports\\health.html` con un encabezado y la fecha. Ejecútalo.",
  "key": "Primero las malas noticias, solo lo que importa, y siempre con la hora.",
  "linux": "Sustituye al correo que envía `logwatch` cada mañana.",
  "anatomy": [
   "una página con una tabla",
   "un encabezado y la hora",
   "guárdala como archivo"
  ]
 },
 "s7-wolf": {
  "title": "La alarma que gritaba que venía el lobo",
  "body": "Un sistema de supervisión enviaba cuatrocientos mensajes al día. *Procesador por encima del 80 por ciento. Procesador normal. Procesador por encima del 80 por ciento.* A las dos semanas, todos en el equipo tenían en el buzón una regla que llevaba esos mensajes a una carpeta. A los dos meses se llenó el disco del servidor de correo. El mensaje que lo avisaba había llegado a tiempo, tres días antes. Estaba en la carpeta.\n\nUna alarma no es información. Una alarma es una interrupción, y tiene un precio. Solo lo vale si alguien tiene que **hacer** algo, y tiene que hacerlo **ahora**.\n\nHaz tres preguntas sobre cada alarma. ¿Lo nota una persona? Procesador al 90 por ciento: quizá nadie. El portal tarda ocho segundos: todo el mundo. ¿Puedo hacer algo al respecto? ¿Y qué pasa si no lo miro hasta mañana? Si la respuesta es «nada», no es una alarma. Es una línea de un informe.\n\nLas buenas alarmas se miden donde está el usuario. No preguntes si el servicio está en marcha. Pregunta si se puede hacer un pedido. No preguntes lo lleno que está el disco. Pregunta cuántos días faltan para que se llene. Un 85 por ciento en un disco que crece un uno por ciento al año es paz. Un 60 por ciento en un disco que se ha llenado un 20 por ciento más desde ayer es un incendio.\n\nY una regla más, la más difícil: una alarma que se ha equivocado tres veces se repara o se elimina. Hoy. Si no, enseña a tu equipo a mirar hacia otro lado, y eso es lo único peor que no tener ninguna alarma."
 },
 "s7-probe": {
  "title": "Llama donde llaman los clientes",
  "body": "Un ping te dice que una máquina está despierta. No dice si allí trabaja alguien. Por eso las buenas comprobaciones llaman a la puerta que usan los usuarios: puerto 445 para los archivos, 443 para el portal, 53 para los nombres.\n\nEscribe las comprobaciones como una **lista**: una tabla pequeña con un nombre, una máquina y un puerto. Después la recorre un bucle. Una comprobación nueva es entonces una línea nueva, y no un programa nuevo. `-InformationLevel Quiet` convierte la larga respuesta de `Test-NetConnection` en `True` o `False`.\n\nRecoge los resultados como objetos, no como texto. Así puedes ordenarlos, filtrarlos y guardarlos.",
  "task": "Comprueba cuatro puertas: archivos (`FS01`, 445), portal (`WEB01`, 443), nombres (`DC01`, 53) y administración remota del servidor de impresión (`PRN01`, 5985). Guarda las columnas `Name` y `OK` en `C:\\Reports\\doors.csv`. Después averigua con `Get-Service` por qué nadie puede imprimir, aunque las cuatro puertas están abiertas.",
  "key": "No preguntes si el servidor está despierto. Pregunta si se abre la puerta.",
  "linux": "`nc -z host port`, en un bucle sobre una lista.",
  "anatomy": [
   "la lista",
   "recórrela",
   "True o False",
   "un objeto por cada resultado"
  ]
 },
 "s7-trend": {
  "title": "¿Cuántos días quedan?",
  "body": "«Lleno al 44 por ciento» suena a vida tranquila. ¿Lo es? Depende de dónde estaba hace una semana. Una medición es una foto. Dos mediciones son una dirección.\n\nAsí que guarda cada día un número pequeño: la fecha y los gigabytes usados. Después la aritmética es fácil. La diferencia entre el último valor y el primero, dividida por los días que hay entre ellos, te da el crecimiento **por día**. El espacio libre dividido por ese crecimiento te da los **días que quedan**.\n\nEste número es la mejor frase que puedes llevar a una reunión. Nadie compra un disco por un porcentaje. «Dentro de diez semanas nadie podrá guardar nada» es otra cosa.",
  "task": "`C:\\Reports\\fs01-used.csv` contiene el espacio usado de la unidad D: de `FS01` durante siete días. La unidad tiene 1024 GB. Calcula el crecimiento por día y el número de días que quedan. Escribe los días como **número entero** (redondeado hacia abajo) en `C:\\Reports\\days-left.txt`.",
  "key": "Un valor es una foto, dos son una dirección. Dilo en días.",
  "linux": "Lo mismo con `awk`, o con un gráfico en Grafana.",
  "anatomy": [
   "los valores recogidos",
   "el último menos el primero",
   "por día"
  ]
 },
 "s7-sc-portal": {
  "title": "Escenario: Lento desde las diez",
  "body": "Ventas informa de que el portal va «increíblemente lento desde esta mañana». Responde, no muestra errores, y nadie ha cambiado nada. (Siempre hay alguien que ha cambiado algo.)\n\nEncuentra el cuello de botella, después el proceso, después el motivo por el que empezó. Tienes tres testigos: los contadores, la lista de procesos y los registros de eventos.",
  "key": "El alivio es para los usuarios. La causa es para mañana. Anota las dos cosas.",
  "hint": "El registro de eventos contiene una advertencia que se repite con números crecientes. Esa es la firma de una fuga de memoria. Después pregunta al registro Application qué se instaló.",
  "goals": [
   "Mide en `WEB01`: procesador, memoria disponible y cola del disco.",
   "Encuentra el proceso que usa la memoria, y desde cuándo crece (registro System).",
   "Da alivio a los usuarios ahora: recicla el grupo de aplicaciones `PortalPool`, para que se reinicie solo ese.",
   "Escribe `C:\\Reports\\portal.txt` con `Symptom:`, `Cause:`, `Relief:` y `Next:`. La causa contiene lo que se cambió ayer por la tarde."
  ]
 },
 "s7-sc-three": {
  "title": "Escenario: Tres alarmas a las 05:50",
  "body": "La supervisión envió tres alarmas esta mañana, todas en un minuto: el servidor de archivos no está, el portal no está, el servidor de impresión no está. Tu compañero ya ha empezado a examinar el servidor de archivos y pregunta por el medio de instalación.\n\nLe pones una mano en el brazo. Tres máquinas no fallan en el mismo minuto por casualidad. ¿Qué tienen en común?",
  "key": "Varios fallos en un minuto tienen una sola causa. Mira una planta más abajo.",
  "hint": "Get-VM -ComputerName HV01 muestra todas las máquinas virtuales con su estado.",
  "goals": [
   "Muestra que `FS01`, `WEB01` y `PRN01` no responden, pero `HV01` sí.",
   "Averigua en el host común qué ocurrió a las 05:47.",
   "Inicia las tres máquinas virtuales.",
   "Asegúrate de que la próxima vez todas las máquinas de producción arranquen solas (`AutomaticStartAction`).",
   "Escribe `C:\\Reports\\0550.txt` con `Cause:`, `Fix:` y `Prevention:`."
  ]
 },
 "s7-sc-green": {
  "title": "Escenario: Todo está en verde",
  "body": "«¡El portal lleva una hora caído, y vuestra supervisión está en verde!». El script `C:\\Scripts\\portal-check.ps1` se ejecuta cada cinco minutos, y dice `Portal OK: True`.\n\nMira qué comprueba. Después enséñale a hacer la pregunta que hace un cliente: ¿responde `https://portal.harborpine.example`? La línea de `C:\\Reports\\portal-status.txt` debe seguir igual: `Portal OK: True` o `Portal OK: False`. Primero ejecuta el script nuevo mientras el portal sigue caído, después repara el portal, y después ejecútalo otra vez.",
  "key": "Mide lo que ve el cliente, y prueba la comprobación mientras algo está roto.",
  "hint": "Un servidor puede responder a un ping mientras su sitio web está apagado.",
  "goals": [
   "El script ya no hace solo ping. Pregunta al sitio web.",
   "El script nuevo informó del fallo mientras el portal estaba caído.",
   "El portal vuelve a funcionar.",
   "Tras la reparación, el archivo dice `Portal OK: True`."
  ]
 },
 "s7-check": {
  "title": "Prueba de conocimientos: Supervisión",
  "q": [
   [
    "¿Por qué mides un día sin problemas?",
    [
     "Para saber qué es normal en esta máquina",
     "Porque es más rápido",
     "Porque los contadores son más exactos",
     "Por la licencia"
    ],
    "Sin una línea base, un número es solo un número."
   ],
   [
    "El disco de un servidor está ocupadísimo. ¿Qué compruebas antes de pedir un disco más rápido?",
    [
     "La memoria libre",
     "La tarjeta de red",
     "El servidor DNS",
     "El certificado"
    ],
    "Cuando la memoria está llena, Windows la pasa al disco, y la culpa se la lleva el disco."
   ],
   [
    "¿Qué evento dice que alguien o algo reinició la máquina de forma ordenada?",
    [
     "`1074`",
     "`41`",
     "`6008`",
     "`4625`"
    ],
    "Nombra el proceso, el usuario y el motivo."
   ],
   [
    "Tres servidores fallan en el mismo minuto. ¿Cuál es la mejor primera pregunta?",
    [
     "¿Qué tienen en común?",
     "¿Cuál es el más antiguo?",
     "¿Cuál tiene más usuarios?",
     "¿Quién fue el último en iniciar sesión?"
    ],
    "El mismo host, switch, alimentación eléctrica o almacenamiento."
   ],
   [
    "¿Qué mensaje merece una alerta por la noche?",
    [
     "Uno sobre el que alguien debe actuar y que no puede esperar",
     "Toda advertencia",
     "Todo reinicio",
     "Toda copia de seguridad correcta"
    ],
    "Todo lo demás es un informe para la mañana."
   ],
   [
    "Una aplicación web crece 2 GB de memoria cada hora. Reciclar el grupo ayuda. ¿Qué falta todavía?",
    [
     "La causa: averiguar qué se cambió, y arreglarlo",
     "Nada, funciona",
     "Más memoria",
     "Un servidor nuevo"
    ],
    "El alivio no es una reparación. Dentro de cinco horas habrá vuelto."
   ],
   [
    "Un servidor responde a un ping, pero nadie puede hacer pedidos. ¿Qué debería preguntar la comprobación?",
    [
     "Si el sitio web responde",
     "Si el ping tarda menos de 1 ms",
     "Si el servidor está encendido",
     "Si gira el ventilador"
    ],
    "Mide lo que ve el cliente."
   ],
   [
    "Un disco tenía 400 GB hace una semana y hoy tiene 470 GB. Caben 1000. ¿De qué informas?",
    [
     "Estará lleno en unos 53 días",
     "Está lleno al 47 por ciento, así que todo va bien",
     "Está roto",
     "De nada"
    ],
    "70 GB en siete días son 10 GB por día. Quedan 530 GB."
   ],
   [
    "Una alarma se ha equivocado tres veces esta semana. ¿Qué haces?",
    [
     "Repararla o quitarla hoy",
     "Moverla a una carpeta",
     "Acostumbrarte a ella",
     "Hacerla más ruidosa"
    ],
    "Las falsas alarmas enseñan a un equipo a mirar hacia otro lado."
   ]
  ]
 }
};
