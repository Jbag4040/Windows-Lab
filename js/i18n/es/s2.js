/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s2, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s2-person": {
  "title": "Al otro lado hay una persona",
  "body": "Los tickets de un servicio de asistencia parecen técnicos, pero los escribe gente que quería hacer otra cosa. Nadie llama porque le interesen los ordenadores. Llaman porque hay que entregar el informe, porque el camión espera, o porque temen haberlo roto. Puedes tener razón sobre el ordenador y aun así hacer mal el trabajo.\n\nEl buen soporte tiene un ritmo. **Escucha** hasta que la persona haya terminado, porque la frase importante suele venir al final («ah, y desde entonces la luz está naranja»). **Repite** el problema con tus propias palabras. **Di lo que vas a hacer** antes de hacerlo, sobre todo antes de reiniciar algo, cerrar algo o mirar la pantalla de alguien. **Avisa cuando hayas terminado**, y deja que lo prueben mientras sigues ahí.\n\nTécnicamente, tienes que ser rápido en el primer minuto. Mientras la persona todavía habla, ya puedes saber quién tiene la sesión iniciada, cuánto tiempo lleva en marcha la máquina, si el disco está lleno, y qué programa se está comiendo el procesador. Cuatro preguntas, un comando. Lo construiremos en la próxima lección, y lo usarás tan a menudo que lo pondrás en tu propio módulo en el capítulo 9.\n\nY unas palabras sobre el poder. Con tu cuenta puedes ver cualquier archivo y terminar cualquier programa en cualquier ordenador de esta empresa. La tecnología no te impide mirar. Tus compañeros confían en que otra cosa lo haga. Así que nunca abras archivos privados porque casualmente estés ahí, nunca mires una pantalla sin preguntar, y nunca comentes en la comida lo que viste. No es una regla técnica, y es la que solo puedes romper una vez."
 },
 "s2-triage": {
  "title": "Sesenta segundos de clasificación",
  "body": "Tomas llama desde el almacén. «Hoy está raro», dice de `BR2-WS07`. Mientras describe la palabra raro, tú le haces cuatro preguntas a la máquina: ¿quién tiene la sesión iniciada, desde cuándo está en marcha, cuánto espacio libre hay, y qué usa la memoria?\n\nTodo cabe en un solo `Invoke-Command` que devuelve un solo objeto. `[pscustomobject]@{ ... }` construye ese objeto con valores con nombre, y los paréntesis te permiten poner un comando entero en el lado derecho. Este patrón, un objeto por máquina, es el más útil de este curso. Mañana le das diez nombres en lugar de uno, y la respuesta es una tabla.",
  "task": "Obtén de `BR2-WS07` el usuario con la sesión iniciada (`Win32_ComputerSystem`), la hora del último arranque (`Win32_OperatingSystem`), el espacio libre de la unidad C y los tres procesos más grandes. Después escribe en `C:\\Reports\\br2-ws07.txt` el nombre de usuario y cuántos días lleva en marcha la máquina.",
  "key": "Usuario, tiempo en marcha, espacio, memoria. Sábelo antes de que quien llama haya terminado la frase.",
  "linux": "Los conoces como `who`, `uptime`, `df -h` y `ps`.",
  "anatomy": [
   "allí",
   "construye un objeto",
   "quién tiene la sesión iniciada",
   "espacio libre, redondeado",
   ""
  ]
 },
 "s2-sessions": {
  "title": "¿Quién sigue aquí dentro?",
  "body": "`quser /server:WEB01` lista las personas con la sesión iniciada, con un número de sesión, un estado y el tiempo desde su última pulsación de tecla. `Active` significa que alguien está trabajando. `Disc` significa que alguien cerró la ventana sin cerrar la sesión, así que la sesión sigue ahí con todos sus programas, a veces durante semanas.\n\nEstos fantasmas usan memoria, bloquean archivos, y tras un cambio de contraseña prueban una y otra vez la antigua y bloquean la cuenta. `logoff 5 /server:WEB01` termina la sesión 5. Mira dos veces el número. Terminar la sesión de una persona activa lo cierra todo sin guardar, y `msg * /server:WEB01 \"text\"` habría sido la forma amable de preguntar antes.",
  "task": "Lista las sesiones de `WEB01`. Una lleva días desconectada: termina exactamente esa. La sesión activa debe sobrevivir.",
  "key": "Disc es un fantasma. Active es un compañero. Lee el estado antes que el número.",
  "linux": "`who` y `loginctl terminate-session`.",
  "anatomy": [
   "consulta las sesiones de usuario",
   "en este servidor"
  ]
 },
 "s2-restart": {
  "title": "Reiniciar, pero con modales",
  "body": "`Restart-Computer PRN01 -Wait -For PowerShell -Timeout 300` reinicia una máquina y te devuelve el prompt solo cuando está lista para aceptar comandos otra vez. Es lo que quieres para un servidor de noche. Después, comprueba siempre si los servicios han vuelto. El reinicio no es el final de la tarea, es la mitad.\n\nCuando hay una persona delante de la máquina, primero avisas. `shutdown /r /m \\\\WS-047 /t 600 /c \"Update, please save your work\"` muestra un mensaje y da diez minutos. `shutdown /a /m \\\\WS-047` lo cancela, por si la persona llama y pide clemencia. Si un día ves un comentario así en tu propia pantalla, sabrás que un compañero fue cortés.",
  "task": "Programa un reinicio de `WS-047` dentro de 10 minutos con un comentario, y cancélalo. Después reinicia `PRN01` con `-Wait`, y comprueba que su `Spooler` vuelve a funcionar.",
  "key": "Servidores: -Wait y comprobar. Personas: avisar y esperar.",
  "linux": "`shutdown -r +10 \"message\"`, y `shutdown -c` cancela.",
  "anatomy": [
   "reiniciar",
   "esta máquina remota",
   "en 600 segundos",
   "con este mensaje para el usuario"
  ]
 },
 "s2-software": {
  "title": "¿Qué versión tienen?",
  "body": "Los programas instalados se inscriben en el registro de Windows, debajo de `HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall`. `Get-ItemProperty` con un asterisco lee todas las entradas de una vez, y `DisplayName` y `DisplayVersion` son los valores interesantes. Las guías antiguas usan para esto la clase CIM `Win32_Product`. Evítala: es lenta, y mientras lista los paquetes, también los comprueba y a veces los repara uno por uno.\n\nInstalar por la red requiere dos pasos por culpa del segundo salto. Primero **tú** copias el paquete a la máquina, después la máquina lo instala desde su propio disco: `Start-Process msiexec -ArgumentList '/i C:\\Windows\\Temp\\app.msi /qn' -Wait`. `/i` significa instalar, `/qn` significa en silencio, sin ventanas. Sin `-Wait`, tu script seguiría adelante mientras la instalación aún está en marcha.",
  "task": "Averigua cuál de `WS-021`, `WS-033` y `WS-047` tiene todavía la versión 3 del `Harborpine VPN Client`. Copia `\\\\FS01\\Software\\vpn-client.msi` a `C:\\Windows\\Temp` en esa máquina, e instálalo en silencio.",
  "key": "Primero copiar, instalar en local, esperar al final.",
  "linux": "`dpkg -l` y `apt install -y`. La clave del registro hace el papel de la base de datos de paquetes.",
  "anatomy": [
   "el instalador de Windows",
   "instala este paquete en silencio",
   "y vuelve solo cuando haya terminado"
  ]
 },
 "s2-print": {
  "title": "La cola de impresión a distancia",
  "body": "En Harborpine se imprime a través de `PRN01`. Los ordenadores envían allí sus documentos, y el servidor habla con las impresoras. Cuando «la impresora no imprime», hay tres sitios donde mirar, en este orden: el **aparato** (¿responde en el puerto 9100?), la **cola** (¿hay un trabajo bloqueando a los demás?), y el **servicio** en el servidor de impresión.\n\n`Get-Printer -ComputerName PRN01` muestra las impresoras, y `Get-PrintJob` los documentos en espera. Un trabajo en estado `Error` a la cabeza de la cola retiene a todos los de detrás. Quita exactamente ese con `Remove-PrintJob`. Reiniciar el spooler entero también funcionaría, e interrumpiría a todo el edificio por un documento de una persona.",
  "task": "Comprueba si la impresora `PRT-HQ` responde en el puerto 9100. Mira los trabajos de `HQ-Office` en `PRN01`, y quita solo el que tiene un error. Los otros dos deben quedarse.",
  "key": "Aparato, cola, servicio. Un trabajo atascado no es una impresora rota.",
  "linux": "`lpstat -o` y `cancel`.",
  "anatomy": [
   "muestra los documentos en espera",
   "en el servidor de impresión",
   "para esta impresora"
  ]
 },
 "s2-question": {
  "title": "La pregunta detrás de la pregunta",
  "body": "«¿Puede hacer más grande la letra del sistema?», pregunta un hombre del almacén. Puedes. Tarda dos minutos. Lo haces, te da las gracias, y tres días después llama otra vez, porque ahora los botones ya no caben en la pantalla.\n\nLo que no había dicho: desde la semana pasada, su pantalla está en el otro extremo de la mesa, porque la impresora de etiquetas nueva necesitaba el sitio. Sus ojos estaban bien. No necesitaba una letra más grande. Necesitaba la pantalla más cerca, o un cable más largo para la impresora.\n\nLa gente te trae **soluciones**. Han pensado en su problema, han encontrado una idea, y te piden la idea. Es cortés por su parte, y a menudo lleva en la dirección equivocada. La pregunta más útil de un servicio de asistencia es por eso: «¿Qué le gustaría hacer cuando funcione?»\n\nSuena inocente, y lo abre todo. Quien quiere permisos de administrador quiere instalar un programa. Quien quiere una contraseña nueva para un compañero quiere un archivo que está en su carpeta. Quien necesita «internet más rápido» está esperando una sola página, y esa página va lenta para todo el mundo.\n\nVan con ella dos reglas. Primera: pregunta **antes** de hacer lo que te pidieron, no en lugar de hacerlo. Si de verdad el problema es la letra, hazla más grande. Segunda: pregunta con curiosidad y no como en una ventanilla. «¿Para qué necesita eso?» hace que la gente se defienda. «¿En qué está trabajando?» hace que te cuente una historia, y la causa suele estar en la segunda frase."
 },
 "s2-notes": {
  "title": "Un testigo que lo anota todo",
  "body": "Una llamada ha terminado, el problema está resuelto, y tres semanas después vuelve. ¿Qué hiciste exactamente aquella vez? No te acuerdas, y es normal. La gente buena en soporte no tiene mejor memoria. Tiene una **transcripción**.\n\n`Start-Transcript` escribe en un archivo todo lo que tecleas y todo lo que vuelve, hasta `Stop-Transcript`. Ponlo en marcha antes del primer comando, y nombra el archivo según el ticket. Al final copias las tres líneas importantes en el ticket, y el archivo queda como prueba.\n\nUna advertencia: de verdad lo anota todo. Si tecleas una contraseña en texto plano, está en el archivo. Es una razón más para usar `Get-Credential`, que no la muestra.",
  "task": "Inicia una transcripción en `C:\\Reports\\ticket-5120.txt`. Mira en `BR2-WS03` quién tiene la sesión iniciada y cuánto espacio tiene la unidad C:. Detén la transcripción, y mira el archivo.",
  "key": "Antes del primer comando: Start-Transcript. Después del último: Stop-Transcript.",
  "linux": "El comando `script` hace lo mismo.",
  "anatomy": [
   "empieza a tomar nota",
   "en este archivo",
   "y para"
  ]
 },
 "s2-compare": {
  "title": "Compara con uno sano",
  "body": "«A todo el mundo le funciona menos a mí». Esto es un regalo. Significa que en algún sitio hay un ordenador en el que todo está bien, y que solo tienes que encontrar la diferencia.\n\n`Compare-Object` pone dos listas una al lado de la otra y muestra solo lo que no es igual. La flechita te dice el lado: `<=` existe solo a la izquierda, `=>` solo a la derecha. Funciona con las líneas de un archivo, con nombres de servicios, con programas instalados, con todo lo que sea una lista.\n\nElige bien el ordenador sano: el mismo modelo, el mismo departamento, la misma versión. Cuanto más tengan en común, menos diferencias quedan que no importan.",
  "task": "El programa de clientes funciona en `WS-021`, y no en `WS-033`. Compara el archivo `C:\\ProgramData\\HarborCRM\\crm.ini` de los dos ordenadores. Escribe el nombre de servidor equivocado (solo el nombre, como `xxx.harborpine.example`) en `C:\\Reports\\difference.txt`.",
  "key": "Si a otra persona le funciona, no busques el fallo. Busca la diferencia.",
  "linux": "`diff`, y además puede comparar objetos.",
  "anatomy": [
   "el sano",
   "el otro",
   "solo las diferencias"
  ]
 },
 "s2-sc-strange": {
  "title": "Escenario: Otra vez está raro",
  "body": "Otra vez Tomas, `BR2-WS07`. Esta vez es preciso. «No puedo guardar mi inventario. Dice que no hay espacio. Y el ventilador suena como un helicóptero».\n\nDos síntomas. Puede que tengan una sola causa. El software del escáner lleva tres días haciendo cosas raras, añade, y esa es la frase que vino al final.",
  "key": "Primero detén lo que llena el disco, después vacía el disco.",
  "hint": "Termina primero el programa. Un archivo en el que todavía se escribe vuelve más rápido de lo que tú puedes borrarlo.",
  "goals": [
   "Encuentra el programa que mantiene ocupado el procesador, y termínalo.",
   "Libera el disco: debe haber más de 50 GB disponibles.",
   "No elimines nada que sea de Tomas: sus documentos y `notes.txt` deben sobrevivir.",
   "Escribe `C:\\Reports\\tomas.txt` con las líneas `Symptom:`, `Cause:`, `Fix:` y `Verified:`."
  ]
 },
 "s2-sc-label": {
  "title": "Escenario: La impresora de etiquetas",
  "body": "Lucia, en el almacén, tiene un camión ante la puerta y ninguna etiqueta. «Le doy a imprimir y no pasa nada. La impresora está encendida, hasta tiene una luz verde».\n\nAyer por la tarde cambiaron la impresora por garantía, y un compañero volvió a configurar la cola en `PRN01`, de memoria. Según el DNS, el aparato se llama `PRT-BR2`.",
  "key": "El aparato funciona y la cola funciona. Entonces mira la línea entre los dos.",
  "hint": "Compara dos direcciones: la que conoce el DNS, y la que usa la cola.",
  "goals": [
   "Muestra que el aparato responde en el puerto 9100.",
   "Averigua a qué dirección envía sus datos la cola `BR2-Labels` de `PRN01`.",
   "Corrige el puerto de la impresora. Los trabajos en espera no deben perderse."
  ]
 },
 "s2-sc-onlyme": {
  "title": "Escenario: A todo el mundo le funciona menos a mí",
  "body": "Priya no puede abrir el programa de clientes en `WS-033`. Daniel se sienta a su lado, en `WS-021`, y a él le funciona todo. La misma versión, el mismo departamento.\n\nNo busques el fallo. Busca la **diferencia**. Se trata del servicio `HarborCRM` y de sus ajustes en `C:\\ProgramData\\HarborCRM\\crm.ini`. Puede que haya más de una diferencia.",
  "key": "Un vecino sano es el mejor manual.",
  "hint": "Pon el ordenador sano al lado del enfermo: el archivo, el estado, el tipo de inicio.",
  "goals": [
   "Compara el archivo de ajustes de los dos ordenadores.",
   "Los ajustes de `WS-033` son los mismos que los de `WS-021`.",
   "El servicio está en marcha en `WS-033`, y arranca solo, como en el otro."
  ]
 },
 "s2-check": {
  "title": "Prueba de conocimientos: El soporte a distancia",
  "q": [
   [
    "¿Qué le dices a una persona antes de reiniciar su ordenador?",
    [
     "Lo que vas a hacer, por qué, y que guarde su trabajo",
     "Nada, para ahorrar tiempo",
     "La causa técnica",
     "Que es culpa suya"
    ],
    "El trabajo sin guardar se pierde, y la confianza también."
   ],
   [
    "`quser /server:TS01` muestra una sesión con el estado `Disc`. ¿Qué significa?",
    [
     "La persona cerró la ventana pero no cerró la sesión",
     "El disco está lleno",
     "La persona está trabajando",
     "La cuenta está deshabilitada"
    ],
    "La sesión y todos sus programas siguen en marcha."
   ],
   [
    "¿Por qué evitas `Win32_Product` para un inventario de software?",
    [
     "Es lenta y puede poner en marcha reparaciones de los paquetes",
     "Solo muestra software de Microsoft",
     "Necesita conexión a internet",
     "Elimina versiones antiguas"
    ],
    "Leer las claves Uninstall del registro es rápido y no tiene efectos secundarios."
   ],
   [
    "¿Cómo instalas un paquete de `\\\\FS01\\Software` en un ordenador remoto?",
    [
     "Copiarlo al ordenador, y después instalarlo en local con `msiexec`",
     "Iniciar `msiexec` en una sesión remota con la ruta del recurso compartido",
     "Enviarlo por correo",
     "Abrir el recurso compartido en el navegador"
    ],
    "Desde una sesión remota, la ruta al recurso compartido sería un segundo salto."
   ],
   [
    "Un documento de la cola tiene el estado `Error`, y otros tres esperan detrás. ¿Qué haces?",
    [
     "Quitar ese único trabajo",
     "Reiniciar el servidor de impresión",
     "Eliminar la impresora",
     "Quitar todos los trabajos"
    ],
    "El paso más pequeño que resuelve el problema es el correcto."
   ],
   [
    "¿Qué te da `Restart-Computer -Wait -For PowerShell`?",
    [
     "El prompt vuelve cuando la máquina acepta comandos otra vez",
     "Un reinicio que espera hasta que el usuario acepte",
     "Un reinicio solo de PowerShell",
     "Un reinicio por la noche"
    ],
    "Entonces puedes comprobar los servicios con el siguiente comando."
   ],
   [
    "Alguien te pide permisos de administrador. ¿Qué preguntas primero?",
    [
     "«¿Qué le gustaría hacer cuando los tenga?»",
     "«¿Qué contraseña le gustaría?»",
     "«¿Para qué necesita eso otra vez?»",
     "«¿Para cuántos días?»"
    ],
    "La gente te trae soluciones. Pregunta por la tarea que hay detrás."
   ],
   [
    "«A todo el mundo le funciona menos a mí». ¿Cuál es el camino más rápido?",
    [
     "Comparar el ordenador con uno en el que funciona",
     "Volver a instalar Windows",
     "Leer el manual del programa",
     "Esperar hasta que les pase también a otros"
    ],
    "En algún sitio hay un ordenador sano. Solo necesitas la diferencia."
   ],
   [
    "¿Qué deberías recordar de `Start-Transcript`?",
    [
     "También anota las contraseñas que tecleas en texto plano",
     "Solo funciona en servidores",
     "Hace más lento cada comando",
     "Envía el archivo a Microsoft"
    ],
    "Lo anota todo. Usa Get-Credential para las contraseñas."
   ]
  ]
 }
};
