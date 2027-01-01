/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s1, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s-welcome": {
  "title": "La silla ha desaparecido",
  "body": "En la Parte 1 estabas delante del ordenador que reparabas. Era cómodo, y el trabajo no es así. Los servidores de Harborpine están en una sala en la que nadie entra sin motivo. El almacén está a dos horas. La persona que necesita ayuda está al teléfono, y entre tú y el problema hay una red, un cortafuegos y una cuestión de confianza: ¿por qué debería obedecerte esa máquina?\n\nEsta parte responde a las preguntas en el orden en que el trabajo las plantea. Primero aprendes a llegar a una máquina y a ejecutar comandos en ella. Después lo usas para personas que necesitan ayuda, para cuentas, para la propia red, para servidores, para la seguridad, y al final para que la máquina lo haga sin ti.\n\nAquí asumes un papel nuevo. A partir de ahora estás ante `ADM01`, un servidor que solo existe para administrar, y has iniciado sesión como `adm-{user}`, tu cuenta administrativa. La ventana tiene privilegios elevados. Eso significa que ya no hay ninguna pregunta antes de que pase algo. Querías las llaves, y aquí están.\n\n## Los once capítulos\n\n- **1. Fundamentos de lo remoto:** sesiones, un comando en muchas máquinas, SSH, Escritorio remoto\n- **2. El soporte a distancia:** clasificar, software, impresoras, y personas\n- **3. Active Directory:** cuentas, grupos, directivas, controladores de dominio\n- **4. Servicios de red:** DNS, DHCP, enrutamiento, un switch, paquetes\n- **5. Servidores y archivos:** roles, discos, recursos compartidos, sitios web, certificados\n- **6. Seguridad:** rastros, contraseñas, refuerzo, permisos limitados\n- **7. Microsoft 365:** Entra ID, correo, licencias, y dispositivos que nunca están en el edificio\n- **8. Supervisión:** medir, comparar, y entender una noche\n- **9. Automatización:** scripts en los que otros pueden confiar\n- **10. Máquinas virtuales y recuperación:** puntos de control, copias de seguridad, el camino de vuelta\n- **11. Práctica profesional:** cambios, documentación, la primera noche de guardia\n\nCada lección empieza con una red recién hecha, así que puedes romper Harborpine tantas veces como lo necesites. Intenta necesitarlo al menos una vez."
 },
 "s1-trust": {
  "title": "Tres caminos hacia una máquina que nunca verás",
  "body": "Hay tres puertas para entrar en una máquina Windows remota, y cada una tiene su carácter.\n\n**La comunicación remota de PowerShell** es la entrada principal. Usa un protocolo llamado WinRM en el puerto **5985**, o 5986 con HTTPS, y lleva objetos en las dos direcciones. Está hecha para un comando en cien máquinas. El nombre del puerto no lo sugiere, pero también en 5985 el contenido va cifrado cuando las máquinas pertenecen a un dominio.\n\n**SSH** es el visitante del mundo Unix, y Windows ha aprendido su idioma. Escucha en el puerto **22**, funciona entre todos los sistemas, y es el único de los tres que también entiende un switch de red.\n\n**Escritorio remoto**, en el puerto **3389**, te da la pantalla entera con un ratón. Es maravilloso para programas que no tienen más que ventanas, y terrible para todo lo que necesites hacer más de una vez. También es la puerta que los atacantes prueban primero, así que permanece cerrada allí donde nadie la necesita.\n\nDetrás de las tres está la misma pregunta: ¿quién eres, y quién lo dice? En un dominio, el controlador de dominio responde por ti, con un sistema que lleva el nombre del perro de tres cabezas que guarda el inframundo: **Kerberos**. Trabaja con nombres, no con direcciones. Por eso `Enter-PSSession WEB01` funciona enseguida, mientras que `Enter-PSSession 10.20.0.30` se queja de los hosts de confianza. Usa nombres. Kerberos no habla con números.\n\nY una regla sobre ti. Tienes dos cuentas. Con la normal lees el correo y abres páginas web. Con la administrativa administras, y nada más. Si un adjunto envenenado se abre con tu cuenta normal, una persona tiene un mal día. Si se abre con la otra, lo tiene la empresa."
 },
 "s1-cred": {
  "title": "La credencial adecuada para cada trabajo",
  "body": "Estás en tu estación de trabajo, con la sesión iniciada con tu cuenta **normal**. Intenta ejecutar desde aquí un comando en un servidor: `Invoke-Command -ComputerName WEB01 -ScriptBlock { hostname }`. La red funciona, el servicio responde, y aun así lees «Access is denied». Es correcto. A tu cuenta normal no se le ha perdido nada en un servidor.\n\n`Get-Credential` pide otra cuenta y guarda el nombre y la contraseña en un objeto seguro. Lo metes en una variable y se lo das a los comandos que lo necesitan, con `-Credential $cred`. Solo esos comandos se ejecutan con la cuenta más fuerte. Todo lo demás en tu ventana sigue siendo normal, y de eso se trata.",
  "task": "Ejecuta `hostname` en `WEB01` con tu cuenta normal y lee el error. Después guarda la credencial de `HARBORPINE\\adm-{user}` en una variable, y ejecútalo otra vez con esa credencial.",
  "key": "Dos cuentas: una para el correo, otra para las máquinas. Nunca las mezcles.",
  "linux": "Escribirías `ssh admin@web01 hostname`. Aquí la cuenta es un objeto que puedes volver a usar.",
  "anatomy": [
   "pregunta una vez, guárdalo en una variable",
   "en este servidor",
   "con esta cuenta",
   "ejecuta esto"
  ]
 },
 "s1-enable": {
  "title": "Abre la puerta a la comunicación remota",
  "body": "Windows **Server** acepta la comunicación remota de PowerShell desde el principio. Windows en una **estación de trabajo** no, y alguien tiene que permitirlo. `Enable-PSRemoting` en una ventana con privilegios elevados lo hace todo de una vez: inicia el servicio `WinRM`, lo pone en inicio automático, y abre el cortafuegos para el puerto 5985.\n\n`Test-WSMan NAME` es la pregunta «¿estás listo?» sin iniciar sesión. Si responde con unas líneas sobre el protocolo, la comunicación remota funcionará. En una empresa no irías de mesa en mesa para esto. Lo hace la directiva de grupo para todas las máquinas, como verás en el capítulo 3. Pero deberías haberlo hecho una vez a mano, para saber qué tres cosas tienen que estar bien: **servicio, tipo de inicio, cortafuegos**.",
  "task": "Comprueba si esta estación de trabajo responde (`Test-WSMan localhost`). Habilita la comunicación remota. Compruébalo otra vez, y verifica con `Get-Service` que `WinRM` se inicia automáticamente.",
  "key": "La comunicación remota necesita tres cosas: el servicio, su tipo de inicio y la regla del cortafuegos.",
  "linux": "Es el momento en que instalas `openssh-server` y abres el puerto 22."
 },
 "s1-enter": {
  "title": "Entra en la máquina",
  "body": "`Enter-PSSession WEB01` abre una sesión en el servidor, y a partir de ahí todo lo que escribes se ejecuta **allí**. El prompt cambia a `[WEB01]: PS C:\\...>`. La palabra entre corchetes es la palabra más importante de tu pantalla. Se han reiniciado más servidores por accidente en la ventana equivocada que por culpa de ningún virus.\n\nDentro de la sesión tienes el disco, los servicios y los registros del servidor, pero no un escritorio. `notepad` abriría una ventana que nadie ve, así que no funciona. Mira alrededor, haz lo que venías a hacer, y sal con `exit` o `Exit-PSSession`. Una sesión interactiva es para explorar. Para todo lo que ya sabes hacer, hay una herramienta mejor en la próxima lección.",
  "task": "Entra en una sesión en `WEB01`. Pregunta por el `hostname`, mira el servicio `W3SVC` (el servidor web) y los últimos 3 eventos del registro System. Después sal.",
  "key": "Lee el nombre entre corchetes. Siempre. Antes de Intro.",
  "linux": "Esto es `ssh web01`, con objetos en lugar de texto."
 },
 "s1-many": {
  "title": "Una frase, muchas máquinas",
  "body": "`Invoke-Command` envía un bloque de script a una o a mil máquinas **al mismo tiempo**, y recoge las respuestas. `-ComputerName WEB01, FS01` nombra los destinos, las llaves contienen el trabajo. PowerShell añade la propiedad `PSComputerName` a cada resultado, para que sepas quién dijo qué.\n\nPiensa en dónde ocurre el trabajo. En `Invoke-Command FS01 { Get-Service | Where-Object Status -eq Stopped }`, el servidor filtra y te envía cinco objetos. Si el filtro está fuera de las llaves, el servidor los envía todos y tú filtras en casa. Las dos formas dan el mismo resultado. Solo la primera es amable con la red. **Filtrar a la izquierda** tiene ahora un segundo significado: filtrar allí.",
  "task": "Pregunta a `DC01`, `FS01`, `WEB01` y `PRN01` con **un solo** comando por la hora de su último arranque (`Get-CimInstance Win32_OperatingSystem`, dentro de las llaves). Exporta el nombre del ordenador y la hora de arranque a `C:\\Reports\\boot.csv`.",
  "key": "Dentro de las llaves es allí. Fuera de las llaves es aquí.",
  "linux": "Un bucle sobre `ssh`, o Ansible en modo ad hoc, ya incorporado y en paralelo.",
  "anatomy": [
   "en las dos máquinas a la vez",
   "ejecuta esto allí",
   "y mira aquí las respuestas"
  ]
 },
 "s1-using": {
  "title": "Llévate algo contigo",
  "body": "La otra máquina no conoce tus variables. `$name = 'Spooler'; Invoke-Command WEB01 { Get-Service $name }` pregunta por un servicio sin nombre, porque allí `$name` está vacío. Escribe `$using:name`, y PowerShell toma el valor de aquí y lo mete en la maleta.\n\nLa segunda forma es un bloque `param` con `-ArgumentList`, que verás en scripts más antiguos. Si necesitas varios pasos en la misma máquina, abre una sesión que se quede: `$s = New-PSSession WEB01`. Cada `Invoke-Command -Session $s` se ejecuta en el mismo sitio, recuerda sus variables, y ahorra el tiempo de un nuevo inicio de sesión. `Copy-Item file -ToSession $s` envía archivos a través de ella, aunque no exista ningún recurso compartido. Ciérrala con `Remove-PSSession $s`.",
  "task": "Mete el nombre `Spooler` en una variable y pregunta a `PRN01` por ese servicio con `$using:`. Después abre una sesión `$s` con `WEB01`, crea allí la carpeta `C:\\Tools`, copia en ella `C:\\Windows\\win.ini` de aquí a través de la sesión, y cierra la sesión.",
  "key": "$using: mete en la maleta un valor de aquí.",
  "linux": "Con `ssh` pelearías con las comillas para pasar una variable. `$using:` te ahorra esa pelea.",
  "anatomy": [
   "un valor aquí",
   "en la otra máquina",
   "usa el valor de aquí"
  ]
 },
 "s1-hop": {
  "title": "El segundo salto",
  "body": "Este es el error que ha costado una tarde a todo el que administra Windows. Desde una sesión en `WEB01` intentas abrir un archivo en `FS01`, y dice «Access is denied». La misma cuenta abre el mismo archivo desde tu mesa. Los permisos están perfectamente.\n\nLa explicación: `WEB01` sabe **que** tú eres tú, porque lo dijo el dominio. Pero no le diste tu contraseña, así que no puede demostrar tu identidad a una tercera máquina. Ese es el **segundo salto**, y es una protección. De lo contrario, cualquier servidor que visites podría actuar en tu nombre. La mejor respuesta es evitar el salto: pregunta a las dos máquinas desde tu mesa, o lleva tú el archivo con dos sesiones. Hay una opción que envía también la contraseña (CredSSP). Déjala en paz, porque un servidor tomado por un atacante sería entonces dueño de tu cuenta administrativa.",
  "task": "Mira el error: ejecuta `Get-ChildItem \\\\FS01\\Software` **en** `WEB01`. Después resuélvelo sin un segundo salto: copia `vpn-client.msi` de `\\\\FS01\\Software` a `C:\\Windows\\Temp` en `WEB01`, trabajando desde tu mesa.",
  "key": "No envíes tu contraseña de viaje. Ve tú a los dos sitios.",
  "linux": "Con SSH es la cuestión del reenvío del agente, y el consejo es el mismo: no lo hagas, si puedes rodearlo.",
  "anatomy": [
   "el dominio responde por ti",
   "primer salto: funciona",
   "segundo salto: WEB01 no puede responder por ti"
  ]
 },
 "s1-ssh": {
  "title": "SSH, con una clave",
  "body": "Windows Server 2025 ya contiene un servidor OpenSSH, pero está apagado. Inicia el servicio `sshd`, ponlo en automático, y permite el puerto 22 en el cortafuegos. Después de eso, `ssh adm-{user}@WEB01` funciona desde Windows, Linux y un teléfono.\n\nLas contraseñas se pueden adivinar, las claves no. `ssh-keygen -t ed25519` crea un par. La mitad privada se queda en tu carpeta `.ssh` y nunca sale de esta máquina. La mitad pública (`.pub`) va al servidor. Windows tiene aquí una regla especial que sorprende a la gente de Linux: para los miembros del grupo **Administrators**, las claves no están en la carpeta personal, sino en un solo archivo para todos: `C:\\ProgramData\\ssh\\administrators_authorized_keys`.",
  "task": "En `WEB01`: inicia `sshd`, ponlo en automático, y permite el puerto TCP 22 de entrada. Crea aquí un par de claves con `ssh-keygen -t ed25519`. Pon tu clave pública en el archivo correcto de `WEB01`, y ejecuta `ssh adm-{user}@WEB01 hostname`.",
  "key": "La clave privada nunca viaja. Para los administradores, la pública va a ProgramData.",
  "linux": "Las mismas herramientas, salvo `administrators_authorized_keys`, que sustituye a `~/.ssh/authorized_keys` para los administradores.",
  "anatomy": [
   "conecta",
   "con este usuario, a esta máquina",
   "ejecuta un comando y vuelve"
  ]
 },
 "s1-rdp": {
  "title": "Abre Escritorio remoto, y ciérralo otra vez",
  "body": "A veces un programa no tiene más que ventanas, y necesitas la pantalla. Escritorio remoto está apagado por defecto, y abrirlo requiere dos pasos. En el registro de Windows, el valor `fDenyTSConnections` tiene que ser `0`: está permitido cuando no está denegado. Y el grupo del cortafuegos `Remote Desktop` tiene que estar habilitado.\n\nPuedes hacer las dos cosas a distancia en un solo `Invoke-Command`. Después `mstsc /v:WEB01` conecta. Cuando termines, cierra otra vez la puerta. Un puerto de Escritorio remoto que se abrió «solo por hoy» hace dos años es una de las entradas más habituales para los atacantes. `quser /server:WEB01` muestra quién tiene la sesión iniciada, y también quién solo se desconectó y dejó la sesión en marcha.",
  "task": "Permite Escritorio remoto en `WEB01` (registro y cortafuegos) y demuéstralo con `Test-NetConnection WEB01 -Port 3389`. Después ciérralo otra vez: valor `1`, grupo del cortafuegos deshabilitado.",
  "key": "fDeny = 0 significa permitido. Y quien abre una puerta también la cierra.",
  "linux": "No hay un equivalente igual de popular. El reenvío X11 nunca llegó a la oficina.",
  "anatomy": [
   "en esta clave del registro",
   "no deniegues las conexiones",
   "y abre el cortafuegos para ello"
  ]
 },
 "s1-cim": {
  "title": "Preguntar sin mudarse",
  "body": "`Invoke-Command` se muda un momento a la otra máquina y ejecuta algo allí. A menudo no quieres ejecutar nada. Solo quieres saber algo: cuánta memoria, qué modelo, desde cuándo. Para eso hay una forma más discreta. `Get-CimInstance` pregunta a la **base de datos** que todo Windows lleva sobre sí mismo, y puede preguntar por la red.\n\nLas tablas tienen nombres largos. `Win32_OperatingSystem` conoce la versión y el último arranque. `Win32_ComputerSystem` conoce el modelo y la memoria. `Win32_BIOS` conoce el número de serie. `Win32_LogicalDisk` conoce las unidades.\n\nSi tienes varias preguntas para las mismas máquinas, abre una **sesión CIM** una vez y vuelve a usarla. El inicio de sesión ocurre entonces una vez y no cada vez. Muchos otros comandos conocen también el parámetro `-CimSession`: `Get-Volume`, `Get-NetAdapter`, `Get-SmbShare`, `Get-ScheduledTask`.",
  "task": "Abre sesiones CIM con `WS-021`, `WS-033` y `WS-047`. Lee a través de ellas el sistema operativo (`Win32_OperatingSystem`) y el BIOS (`Win32_BIOS`). Guarda `PSComputerName` y `SerialNumber` en `C:\\Reports\\serials.csv`. Después cierra las sesiones.",
  "key": "Para saber algo: Get-CimInstance. Para hacer algo: Invoke-Command.",
  "linux": "No hay nada del todo parecido. Los parientes más cercanos son `dmidecode`, `/proc` y `/sys`, reunidos en una base de datos con un solo idioma.",
  "anatomy": [
   "abre dos sesiones",
   "lee esta tabla",
   "en las dos máquinas",
   "ciérralas otra vez"
  ]
 },
 "s1-carry": {
  "title": "Llevar archivos por la puerta",
  "body": "A veces un archivo tiene que ir a la otra máquina, o venir de ella. La forma antigua es el recurso compartido administrativo: `\\\\WS-021\\C$` es la unidad C: del otro ordenador, abierta solo para administradores. `Copy-Item` lo trata como cualquier carpeta. Necesita el puerto 445.\n\nEn muchas redes, este puerto está cerrado entre los ordenadores, y con razón, porque al malware le encanta. Entonces envías el archivo por la puerta que ya está abierta: la sesión. `Copy-Item -ToSession $s` lo lleva allí, y `-FromSession $s` lo trae de vuelta.\n\nCuidado con la dirección. La ruta del principio pertenece siempre al lado donde el archivo **está**, y `-Destination` pertenece al lado adonde **va**.",
  "task": "Abre una sesión con `WS-021`. Trae `C:\\Logs\\agent.log` de allí a `C:\\Reports` en tu ordenador. Después lleva `C:\\Reports\\agent.conf` a `C:\\ProgramData` en `WS-021`. Cierra la sesión.",
  "key": "ToSession lleva, FromSession trae. La primera ruta es donde está el archivo.",
  "linux": "`scp file host:` y `scp host:file .`, solo que la sesión es una variable.",
  "anatomy": [
   "abre una sesión",
   "este archivo de aquí",
   "a esta carpeta de allí",
   "por esta puerta"
  ]
 },
 "s1-winrs": {
  "title": "La pequeña llave antigua",
  "body": "Un día te encontrarás ante una máquina en la que solo hay un símbolo del sistema, o encontrarás un archivo por lotes de 2009 que nadie se atreve a tocar. Para eso está **winrs**: la hermana pequeña de la comunicación remota, para `cmd`. Usa el mismo servicio y el mismo puerto 5985.\n\n`winrs -r:WS-021 ipconfig` ejecuta un comando allí y muestra la respuesta aquí. Recibes texto, no objetos. Para un vistazo rápido es suficiente, y es fácil de escribir.\n\nAlgunas de las herramientas antiguas ni siquiera necesitan eso. `tasklist /s WS-021`, `query user /server:WS-021`, `sc \\\\WS-021 query Spooler`, `shutdown /m \\\\WS-021`: todas preguntan por su cuenta, por otros puertos. Fíjate en que cada una escribe el nombre del ordenador a su manera. PowerShell se inventó para gente cansada de esto.",
  "task": "En el símbolo del sistema: ejecuta `hostname` e `ipconfig` en `WS-033` con `winrs`. Después pregunta al mismo ordenador por sus procesos con `tasklist /s`, y por su servicio `Spooler` con `sc`.",
  "key": "winrs para un vistazo rápido desde cmd. Para todo lo demás: Invoke-Command.",
  "linux": "`ssh host command`, y nada más.",
  "anatomy": [
   "ejecutar por WinRM",
   "en esta máquina",
   "este comando"
  ]
 },
 "s1-sc-silent": {
  "title": "Escenario: El servidor que no te deja entrar",
  "body": "`Invoke-Command PRN01 { hostname }` funcionaba ayer. Hoy el servidor de impresión se niega. La gente sigue pudiendo imprimir, así que está vivo. Alguien «mejoró la seguridad» anoche, y ese alguien está en un avión.\n\nLa entrada principal está cerrada por dentro. Pero Windows tenía herramientas remotas mucho antes de PowerShell, y usan otra puerta. Piensa en el viejo comando que acepta un nombre con dos barras invertidas delante.",
  "key": "Conoce siempre una segunda puerta. sc.exe \\\\NAME abre cuando PowerShell no puede.",
  "hint": "sc.exe \\\\SERVER habla directamente con el administrador de servicios, por RPC. No necesita WinRM.",
  "goals": [
   "Muestra que el servidor está vivo, pero el puerto 5985 no responde.",
   "Encuentra la causa con una herramienta que no necesite WinRM.",
   "Repara el servicio para que funcione ahora y después de un reinicio.",
   "Demuéstralo: ejecuta `hostname` en `PRN01` mediante la comunicación remota de PowerShell."
  ]
 },
 "s1-sc-inventory": {
  "title": "Escenario: ¿Qué tenemos en realidad?",
  "body": "La aseguradora quiere saber qué servidores tiene Harborpine, qué versión de Windows usan, y cuánto espacio libre hay en sus discos de sistema. «Antes de las doce», dice el correo, que llegó a las 11:20.\n\nPregúntales a todos a la vez: `DC01`, `DC02`, `FS01`, `WEB01`, `PRN01` y `HV01`. A uno lo están cambiando de armario en este momento y no responderá. La aseguradora debería saberlo también, en lugar de recibir una lista a la que le falta una máquina en silencio.",
  "key": "Un informe debe decir lo que no sabe. Una fila que falta es una mentira por cortesía.",
  "hint": "Construye un [pscustomobject] dentro de las llaves, con tres propiedades. Después compara tu lista con los nombres que volvieron.",
  "goals": [
   "Crea `C:\\Reports\\servers.csv` con una fila por cada servidor que responda. Debe contener el nombre, la versión de Windows (`Caption`) y el espacio libre de la unidad C.",
   "Escribe los nombres de los servidores que no respondieron en `C:\\Reports\\missing.txt`."
  ]
 },
 "s1-sc-fivefiles": {
  "title": "Escenario: Cinco archivos con el mismo nombre",
  "body": "El proveedor del programa de etiquetas quiere ver el registro de cada estación de trabajo. «Por favor, envíennos los cinco archivos». En cada uno de los ordenadores `WS-021`, `WS-033`, `WS-047`, `BR2-WS03` y `BR2-WS07` se llama `C:\\ProgramData\\LabelHub\\service.log`.\n\nCinco veces el mismo nombre: si simplemente los copias en una carpeta, al final quedará uno. Dale a cada uno el nombre de su ordenador.",
  "key": "Recoge de muchos, y pon el origen en el nombre.",
  "hint": "Un bucle sobre los nombres, y el nombre del ordenador en el nombre del destino.",
  "goals": [
   "Trae los cinco registros a `C:\\Reports\\logs`, con el nombre del ordenador en el nombre del archivo (por ejemplo `WS-021.log`).",
   "Averigua en qué ordenadores hay un `ERROR`, y escribe sus nombres en `C:\\Reports\\label-errors.txt`, uno por línea.",
   "No has cambiado nada en los ordenadores."
  ]
 },
 "s1-check": {
  "title": "Prueba de conocimientos: Fundamentos de lo remoto",
  "q": [
   [
    "¿Qué puerto usa por defecto la comunicación remota de PowerShell?",
    [
     "5985",
     "3389",
     "22",
     "443"
    ],
    "5985 es WinRM sobre HTTP, con contenido cifrado en un dominio. 5986 es WinRM sobre HTTPS."
   ],
   [
    "`Invoke-Command WEB01 { Get-Service $name }` no devuelve nada útil, aunque `$name` tiene un valor. ¿Por qué?",
    [
     "La variable solo existe aquí; escribe `$using:name`",
     "El servicio no existe",
     "La comunicación remota prohíbe las variables",
     "Las llaves tienen que ser paréntesis"
    ],
    "El bloque de script se ejecuta en otro lugar. `$using:` se lleva el valor."
   ],
   [
    "¿Por qué falla `Enter-PSSession 10.20.0.30` cuando `Enter-PSSession WEB01` funciona?",
    [
     "Kerberos trabaja con nombres; una dirección necesita TrustedHosts o HTTPS",
     "La dirección es incorrecta",
     "El puerto 5985 está cerrado para direcciones",
     "El DNS está roto"
    ],
    "El dominio puede responder por un nombre, no por un número."
   ],
   [
    "En una sesión en WEB01 no puedes abrir un recurso compartido de FS01, pero desde tu mesa sí. ¿Qué es esto?",
    [
     "El segundo salto: WEB01 no puede demostrar tu identidad a FS01",
     "Un permiso equivocado en el recurso compartido",
     "Un cortafuegos entre los servidores",
     "Falta una letra de unidad"
    ],
    "Tu contraseña no se envió a WEB01, y eso es bueno."
   ],
   [
    "¿Dónde tiene que estar el filtro para no cargar la red?",
    [
     "Dentro de las llaves de `Invoke-Command`",
     "Después de `Invoke-Command`, en tu lado",
     "En un script aparte",
     "En el archivo de exportación"
    ],
    "Dentro de las llaves, la máquina remota filtra y envía solo el resultado."
   ],
   [
    "WinRM está detenido en un servidor. ¿Cómo lo inicias a distancia?",
    [
     "`sc.exe \\\\SERVER start WinRM`",
     "`Enter-PSSession SERVER`",
     "`Invoke-Command SERVER { Start-Service WinRM }`",
     "`Test-WSMan SERVER`"
    ],
    "Los otros tres necesitan WinRM. `sc.exe` usa RPC."
   ],
   [
    "Solo quieres saber los números de serie de tres ordenadores. ¿Qué encaja mejor?",
    [
     "`Get-CimInstance Win32_BIOS -ComputerName ...`",
     "`Enter-PSSession`, tres veces",
     "`Restart-Computer`",
     "`Copy-Item -FromSession`"
    ],
    "Para saber algo, pregunta a la base de datos de la máquina. No hace falta mudarse."
   ],
   [
    "El puerto 445 entre tú y un ordenador está cerrado, pero la comunicación remota funciona. ¿Cómo llevas un archivo allí?",
    [
     "`Copy-Item ... -ToSession $s`",
     "`Copy-Item ... \\\\PC\\C$`",
     "Abrir el puerto 445 para todo el mundo",
     "No es posible"
    ],
    "La sesión es una puerta que ya está abierta, y puede llevar archivos."
   ],
   [
    "Estás ante una máquina que solo tiene `cmd`. ¿Cómo ejecutas `ipconfig` en `WS-021`?",
    [
     "`winrs -r:WS-021 ipconfig`",
     "`ipconfig \\\\WS-021`",
     "`cd \\\\WS-021`",
     "`ping WS-021 ipconfig`"
    ],
    "winrs es la comunicación remota para el símbolo del sistema, por el mismo servicio."
   ]
  ]
 }
};
