/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s5, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s5-server": {
  "title": "Un servidor es una promesa",
  "body": "Técnicamente, un servidor es un ordenador como el tuyo, sin monitor y con mejores modales. Lo que lo convierte en servidor no es el hardware, sino la expectativa: está ahí. Alguien confía en él a las tres de la madrugada, y no conoce su nombre, ni dónde está, ni a ti.\n\nEsta expectativa cambia tu forma de trabajar. En tu propio ordenador instalas algo, miras si te gusta, y lo quitas otra vez. En un servidor instalas solo lo que la tarea necesita, porque cada programa de más es una cosa más que hay que actualizar, que se puede romper, y que se puede atacar. Microsoft sigue la misma idea con los **roles y características**: un Windows Server recién instalado no sabe hacer casi nada, y tú añades exactamente el rol que debe desempeñar. Hay incluso una instalación sin escritorio, **Server Core**. Necesita menos actualizaciones y menos reinicios, y a quien ha leído este curso no le da miedo.\n\nTambién cambia tu forma de pensar en el tiempo. Cada servidor tiene una **ventana de mantenimiento**, por ejemplo el segundo domingo del mes de 22:00 a 02:00. Dentro de esa ventana puedes reiniciar. Fuera de ella, necesitas un motivo muy bueno y un número de teléfono. Si alguien te pide «un reinicio rápido, nadie lo notará», acuérdate de la farmacia, del turno de noche, y de la copia de seguridad que dura hasta las seis.\n\nUna cosa más para el comienzo de este capítulo. Los servidores tienen dueño. No en el sentido de propiedad, sino de responsabilidad: una persona que sabe para qué sirve la máquina y a la que hay que preguntar. Si encuentras un servidor sin dueño, has encontrado tu próximo problema. Suele llevar un sistema operativo más viejo que algunos de tus compañeros, y hace algo muy importante el último viernes de cada trimestre."
 },
 "s5-features": {
  "title": "Dale al servidor su rol",
  "body": "`Get-WindowsFeature -ComputerName FS01` lista todo lo que un servidor podría hacer, y una `X` entre corchetes marca lo que ya hace. `Install-WindowsFeature` añade algo, e `-IncludeManagementTools` instala además los cmdlets para administrarlo. Olvida una vez esta opción, y tendrás un rol que no puedes controlar.\n\nEn el resultado, fíjate en dos columnas. `Success` te dice si funcionó, y `Restart Needed` te dice si ahora tienes una cita con la ventana de mantenimiento. `Uninstall-WindowsFeature` quita un rol, y eso también pertenece a la profesión. Un rol que nadie usa no es más que una puerta.",
  "task": "Muestra las características instaladas de `FS01`. Instala en él `FS-Resource-Manager`, con las herramientas de administración, y demuestra que está instalado.",
  "key": "Instala lo que la tarea necesita, y ni una característica más.",
  "linux": "`apt install`, con un catálogo que solo contiene el propio sistema operativo.",
  "anatomy": [
   "añade un rol o una característica",
   "esta: cuotas e informes para servidores de archivos",
   "en este servidor",
   "junto con sus herramientas"
  ]
 },
 "s5-disk": {
  "title": "Aparece un disco nuevo",
  "body": "El equipo de virtualización ha añadido un disco a `FS01`. Está ahí, pero Windows lo muestra como `RAW`: sin estructura, sin letra, solo espacio vacío. Cuatro pasos lo convierten en una unidad, y PowerShell te deja escribirlos como una sola frase. **Inicializar** el disco, hacer una **partición**, darle una **letra**, **formatearlo**.\n\nAntes de la tubería, mira siempre: `Get-Disk` muestra número, tamaño y estilo. Quieres el que está `RAW`. Elegir de memoria por el número es como la gente formatea el disco equivocado, y formatear es una de las pocas cosas de Windows que de verdad hace lo que dice, inmediatamente y sin remordimientos. Así que deja que elija el filtro: `Where-Object PartitionStyle -eq 'RAW'`.",
  "task": "En `FS01`, encuentra el disco RAW y conviértelo en la unidad `E:` con NTFS y la etiqueta `Archive`. Compruébalo con `Get-Volume`.",
  "key": "Deja que el disco lo elija un filtro, nunca tu memoria.",
  "linux": "`lsblk`, `parted`, `mkfs.ext4` y una línea en `/etc/fstab`.",
  "anatomy": [
   "el disco vacío, y solo el disco vacío",
   "dale una tabla de particiones",
   "una partición que lo ocupe todo, letra E",
   "y un sistema de archivos con nombre"
  ]
 },
 "s5-share": {
  "title": "Dos cerraduras en una puerta",
  "body": "Una carpeta a la que la gente llega por la red tiene dos cerraduras. El **permiso del recurso compartido** guarda la entrada desde la red. El **permiso NTFS** guarda la propia carpeta. Quien llega debe pasar las dos, así que gana la **más estricta**. Si una de ellas dice que no, la respuesta es no, y la otra puede decir que sí tan alto como quiera.\n\nLos administradores lo mantienen sencillo. Abren el recurso compartido para el grupo correcto con `Change` y hacen las distinciones finas solo con NTFS. Y nunca des permisos a personas sueltas. La pregunta «¿quién puede leer esto?» debería tener una sola respuesta, el nombre de un grupo. `New-SmbShare` crea el recurso compartido, `icacls` o `Set-Acl` pone la parte NTFS, y `Get-SmbShareAccess` muestra la primera cerradura.",
  "task": "En `FS01`, comparte `D:\\Shares\\Projects` como `Projects`. El grupo `HARBORPINE\\GG-Sales` recibe `Change` en el recurso compartido y `Modify` en NTFS (heredado por archivos y carpetas). Nadie más del personal recibe acceso.",
  "key": "Dos cerraduras, y decide la más estricta.",
  "linux": "Samba tiene las mismas dos cerraduras: `smb.conf` y los permisos del sistema de archivos.",
  "anatomy": [
   "un recurso compartido con este nombre",
   "para esta carpeta del servidor",
   "este grupo puede leer y escribir",
   "y estos pueden hacerlo todo"
  ]
 },
 "s5-open": {
  "title": "Alguien lo tiene abierto",
  "body": "«El archivo está bloqueado para edición por otro usuario». El otro usuario está en un tren, y Sofia necesita `budget-2027.xlsx` ahora. `Get-SmbOpenFile` en el servidor de archivos muestra cada archivo que está abierto por la red, junto con el usuario y la dirección del ordenador.\n\n`Close-SmbOpenFile -FileId 41 -Force` cierra uno de ellos. Es una herramienta afilada. Lo que la otra persona no haya guardado se pierde, y su programa ni siquiera lo sabe todavía. Así que el orden profesional es: averigua quién es, **llámale**, y solo entonces cierra el archivo. El comando tarda un segundo. La disculpa tarda más.",
  "task": "Averigua quién tiene abierto `budget-2027.xlsx` en `FS01`, y escribe la cuenta en `C:\\Reports\\open-file.txt`. (Ya has llamado: se puede cerrar.) Cierra este archivo y ningún otro.",
  "key": "Primero el teléfono, después Close-SmbOpenFile.",
  "linux": "`smbstatus -L` para Samba, o `lsof`.",
  "anatomy": [
   "archivos que están abiertos por la red",
   "este",
   "quién lo tiene, y con qué número"
  ]
 },
 "s5-robocopy": {
  "title": "Mudar un departamento",
  "body": "Para mudar medio millón de archivos no los arrastras con el ratón. `robocopy` (robust file copy) continúa después de una interrupción, copia solo lo que ha cambiado, y se lleva los permisos. Su parámetro `/MIR` convierte el destino en un espejo exacto del origen, **y por lo tanto elimina en el destino lo que no existe en el origen**. Si intercambias origen y destino, has reflejado una carpeta vacía sobre tus datos. Esto le ha pasado a gente mejor que nosotros.\n\nAsí que haz primero un ensayo con `/L`, que solo lista. Lee qué ruta aparece junto a «Source». Después copia. El truco profesional para mudanzas grandes: copia todo el jueves mientras la gente trabaja, y otra vez el domingo cuando nadie lo hace. La segunda pasada dura solo unos minutos, porque copia únicamente las diferencias.",
  "task": "En `FS01`, ensaya con `/L` un espejo de `D:\\Shares\\Finance` a `E:\\Finance`. Después hazlo, con `/COPYALL` y un registro en `C:\\Windows\\Temp\\copy.log`. El origen debe quedar completo.",
  "key": "Lee «Source» en voz alta antes de hacer un espejo. Y /L antes de /MIR.",
  "linux": "`rsync -aHAX --delete`, y `-n` para el ensayo.",
  "anatomy": [
   "de aquí a allí, en este orden",
   "un espejo exacto, eliminaciones incluidas",
   "con permisos, propietario y horas",
   "intenta dos veces, espera cinco segundos",
   "y escribe un registro"
  ]
 },
 "s5-iis": {
  "title": "El servidor web",
  "body": "El servidor web de Windows se llama **IIS**. Tres términos bastan para empezar. Un **sitio** tiene una carpeta y un **enlace** (binding): el puerto y el nombre en los que escucha. Detrás de cada sitio trabaja un **grupo de aplicaciones**, un proceso aparte con su propia cuenta. Si una aplicación falla, muere solo su grupo, y el vecino no se entera.\n\nEso te regala un diagnóstico. Si el puerto no responde, está detenido el **sitio** o el servicio. Si recibes la respuesta `503 Service Unavailable`, el sitio está ahí, pero su **grupo de aplicaciones** está muerto. Si recibes `404`, todo funciona y falta el archivo. `Get-Website`, `Get-IISAppPool` y `curl.exe -I` responden a estas tres preguntas en diez segundos.",
  "task": "En `WEB01`, crea la carpeta `C:\\inetpub\\status` con un `index.html` que contenga `OK`. Crea el grupo de aplicaciones `StatusPool` y el sitio `Status` en el puerto `8080`, y abre el puerto 8080 en el cortafuegos solo para `10.20.0.0/16`. Después obtén `http://WEB01:8080` desde aquí.",
  "key": "Sin respuesta: el sitio. 503: el grupo de aplicaciones. 404: el archivo.",
  "linux": "El sitio es un bloque `server` de nginx, y el grupo es como un pool de PHP-FPM.",
  "anatomy": [
   "un sitio nuevo",
   "con esta carpeta",
   "en este puerto",
   "en su propio grupo de aplicaciones"
  ]
 },
 "s5-cert": {
  "title": "El certificado que caduca un domingo",
  "body": "Un certificado es un documento de identidad para un servidor, y tiene fecha de caducidad. Nada te avisa cuando se acerca. Una mañana los navegadores de todos los clientes muestran una página roja, aunque nadie ha cambiado nada. Grandes empresas, redes telefónicas y gobiernos enteros han sufrido cortes por este motivo. Lo evitas con una línea que mira en el almacén: `Get-ChildItem Cert:\\LocalMachine\\My`.\n\nUno nuevo viene de la entidad de certificación de la empresa: `Get-Certificate -Template WebServer -DnsName portal.harborpine.example`. Entonces tienes un certificado nuevo en el almacén, y el sitio web sigue usando el antiguo. Este segundo paso es el que la gente olvida. Hay que decírselo al **enlace**, con la huella digital del certificado nuevo.",
  "task": "En `WEB01`, lista los certificados que caducan en los próximos 30 días. Solicita uno nuevo con la plantilla `WebServer` para `portal.harborpine.example`, y únelo al enlace del puerto 443 del sitio `Portal` con `.AddSslCertificate($thumbprint, 'My')`.",
  "key": "Renovado no significa usado. El enlace debe apuntar al certificado nuevo.",
  "linux": "`openssl x509 -enddate`, y `certbot renew` con una recarga del servidor web.",
  "anatomy": [
   "los certificados de este ordenador",
   "que caducan en los próximos 30 días"
  ]
 },
 "s5-patch": {
  "title": "El segundo martes",
  "body": "El segundo martes de cada mes, Microsoft publica actualizaciones para todo lo que fabrica. Los administradores lo llaman **Patch Tuesday**. El día siguiente también tiene nombre, **Exploit Wednesday**, porque los atacantes leen los mismos documentos. Una actualización le cuenta al mundo exactamente dónde estaba el agujero. Desde ese momento, cada ordenador sin la actualización es un acertijo con la solución publicada.\n\nEntonces, ¿por qué no instalarlo todo el martes por la noche? Porque las actualizaciones también pueden romper algo. En julio de 2024, una actualización defectuosa de un producto de seguridad, no de Microsoft, detuvo en unas horas unos ocho millones y medio de ordenadores con Windows. Los aeropuertos escribían las tarjetas de embarque a mano. Las máquinas ya no podían arrancar, y en muchos casos alguien tuvo que caminar hasta cada una. Ese es el otro platillo de la balanza.\n\nLa respuesta de la profesión se llama **anillos**. En el primer anillo están vuestros propios ordenadores y unas pocas máquinas de prueba, el primer día. En el segundo está el diez por ciento de la empresa, de cada departamento, a los tres días. Todos los demás siguen a la semana. Si algo está roto, lo notan diez personas y no mil. Para un agujero de seguridad que se está atacando en este momento, acortas los días, pero nunca te saltas el primer anillo.\n\nPara los servidores hay una regla más. Nunca actualices los dos de una pareja la misma noche. DC01 el domingo, DC02 el domingo siguiente. Todo el sentido de un segundo es estar sano cuando el primero no lo está.\n\nY después de la actualización, el trabajo no ha terminado. ¿Ha vuelto la máquina? ¿Funcionan los servicios que funcionaban antes? ¿Puede un usuario hacer lo que hacen los usuarios? La respuesta a la segunda pregunta la encuentras fácilmente si has anotado **antes** de la actualización qué servicios estaban en marcha. En la próxima lección haces exactamente eso."
 },
 "s5-window": {
  "title": "Antes y después",
  "body": "Un reinicio es un pequeño terremoto. La mayoría de las cosas se vuelven a levantar, y una no. Si conoces el estado de antes, encuentras la que falta en segundos con `Compare-Object`.\n\nGuarda en una variable la lista de servicios en marcha antes del reinicio. Reinicia con `-Wait`. Toma la lista otra vez, y compara. Una línea con `<=` estaba antes y ahora falta. Esto funciona con un servidor que ves por primera vez en tu vida, y ahí está su belleza. No tienes que saber qué es normal. Te lo dice la máquina.",
  "task": "Guarda los servicios en marcha de `WEB01` en `$before`, reinicia el servidor y espera, guárdalos otra vez en `$after`, y compara. Inicia lo que falte, y demuestra que `https://portal.harborpine.example` responde.",
  "key": "Fotografía la habitación antes del terremoto.",
  "linux": "`systemctl list-units --state=running > before.txt`, y después `diff`.",
  "anatomy": [
   "el estado de antes",
   "el terremoto",
   "¿quién no se ha levantado?"
  ]
 },
 "s5-grow": {
  "title": "Mover la valla",
  "body": "Un disco virtual se amplía con unos pocos clics. Después todo el mundo espera que la unidad también crezca, y no crece. Hay tres capas: el **disco** (el terreno), la **partición** (la valla) y el **volumen** (el jardín). Ampliar el terreno no mueve la valla.\n\n`Get-Disk` muestra el terreno, `Get-Partition` la valla. `Get-PartitionSupportedSize` te dice hasta dónde se puede mover la valla, y `Resize-Partition` la mueve, junto con el jardín. Funciona mientras la gente usa la unidad.\n\nSolo funciona si el terreno libre está justo **detrás** de la partición. Si en medio hay una pequeña partición de recuperación, algo frecuente en la unidad C:, estorba. Entonces necesitas más tiempo, y una copia de seguridad.",
  "task": "Se ha ampliado el disco de `FS01`. Mira el disco y las particiones, averigua el tamaño máximo para la unidad `D:`, y amplíala hasta ese tamaño.",
  "key": "Disco, partición, volumen. Mira qué capa no ha crecido todavía.",
  "linux": "`growpart` y después `resize2fs`, en un solo paso.",
  "anatomy": [
   "¿hasta qué tamaño puede crecer?",
   "mueve la valla"
  ]
 },
 "s5-hosthead": {
  "title": "Dos nombres, una dirección",
  "body": "`WEB01` tiene una dirección, y el puerto 80 ya está ocupado. Aun así puede llevar un segundo sitio web, y un tercero, y el que hace cien. El secreto es una línea que envía todo navegador: `Host: canteen.harborpine.example`. El servidor web la lee y elige el sitio correcto.\n\nNecesitas dos cosas. En el DNS, el nombre nuevo debe llevar al servidor, mejor como **alias** (CNAME). Y en IIS, el sitio necesita un **enlace** con ese nombre, el encabezado de host. Un sitio sin nombre en su enlace se queda con todo lo que nadie más quiere.\n\nEsto explica también un enigma frecuente: la página se abre por su nombre, pero con la dirección del servidor ves otra cosa. No es un fallo. Sin un nombre, el servidor no puede saber a qué te refieres.",
  "task": "La cantina tendrá una página. Los archivos están en `WEB01`, en `C:\\inetpub\\canteen`. Hazla disponible en `http://canteen.harborpine.example`, con un alias en el DNS y un sitio llamado `Canteen`. La página antigua del puerto 80 tiene que quedarse.",
  "key": "El DNS lleva hasta la casa. El encabezado de host lleva a la puerta correcta.",
  "linux": "La línea `server_name` en nginx, o `ServerName` en Apache.",
  "anatomy": [
   "el nombre en el DNS",
   "lleva a este servidor",
   "un sitio nuevo",
   "para exactamente este nombre"
  ]
 },
 "s5-weblog": {
  "title": "Lee el libro de visitas",
  "body": "Todo servidor web lleva un libro de visitas: una línea por visita, con la hora, la dirección, la página y la respuesta. En IIS está en `C:\\inetpub\\logs\\LogFiles`. Un servidor tranquilo escribe unas pocas líneas al día, uno ocupado escribe millones. Eso nadie lo lee. Se **cuenta**.\n\nLa receta son siempre las mismas tres palabras: partir, agrupar, ordenar. `-split ' '` corta la línea por los espacios, `[2]` toma el tercer trozo, y `Group-Object` cuenta los iguales.\n\nLas visitas interesantes son las que tienen muchos errores. Una persona comete un 404. Quien pide `/admin`, `/wp-login.php` y `/admin.php` uno tras otro no es una persona. Es un programa que sacude las puertas, y lo hace en todos los servidores del mundo, todos los días. No es motivo de pánico, y es un buen motivo para saber que las puertas están cerradas.",
  "task": "En `WEB01`, cuenta las visitas por dirección en `C:\\inetpub\\logs\\LogFiles\\W3SVC1`. Escribe la dirección que está sacudiendo las puertas en `C:\\Reports\\visitor.txt`.",
  "key": "Un registro no se lee, se cuenta: partir, agrupar, ordenar.",
  "linux": "`awk '{print $3}' log | sort | uniq -c | sort -rn`, la línea más famosa de todas.",
  "anatomy": [
   "las líneas de hoy",
   "solo la dirección",
   "cuenta las iguales",
   "la más frecuente arriba"
  ]
 },
 "s5-sc-denied": {
  "title": "Escenario: Finanzas no puede entrar",
  "body": "Dos llamadas en cinco minutos. Sofia (`s.brandt`): «Puedo abrir el presupuesto, pero ya no puedo guardarlo». Ida (`i.berg`), que es nueva en Finanzas: «Yo ni siquiera puedo abrir la carpeta».\n\nEl viernes «pusieron orden» en el servidor de archivos. Es el mismo recurso compartido, pero no es el mismo problema. Recuerda que hay dos cerraduras, y que la gente necesita el llavero correcto.",
  "key": "Un grupo nuevo funciona solo tras un nuevo inicio de sesión, porque el token se hace en la puerta.",
  "hint": "Pregunta por cada persona por separado: ¿qué cerradura la detiene? Sofia ha pasado la primera puerta, pero no del todo. Ida no tiene la llave en absoluto.",
  "goals": [
   "Mira las dos cerraduras del recurso compartido `Finance` en `FS01`: el permiso del recurso compartido y NTFS.",
   "Sofia: devuélvele a `GG-Finance` el derecho a cambiar archivos, en la cerradura que está mal.",
   "Ida: resuélvelo con un grupo, no con un permiso solo para ella.",
   "Escribe en `C:\\Reports\\finance.txt` cuáles eran las dos causas, y que Ida debe cerrar la sesión y volver a iniciarla."
  ]
 },
 "s5-sc-503": {
  "title": "Escenario: Servicio no disponible",
  "body": "Los clientes de Harborpine siguen sus envíos en `https://portal.harborpine.example`. Desde las 07:54, la página dice `503 Service Unavailable`. En ventas suenan los teléfonos, y alguien ya ha escrito a todo el mundo «¿se ha caído internet?».\n\nSabes lo que significa 503. Pero un grupo de aplicaciones no se para por gusto. Si solo lo inicias otra vez, pronto volverás a encontrártelo.",
  "key": "IIS nunca elimina sus registros. Una tarea que lo haga cada semana es parte de la instalación.",
  "hint": "Intenta iniciar el grupo de aplicaciones, y lee qué dice el registro System. Después pregunta por qué.",
  "goals": [
   "Obtén tú la respuesta `503`, y encuentra el grupo de aplicaciones detenido en `WEB01`.",
   "Encuentra el motivo en el registro de eventos de `WEB01`.",
   "Elimina la causa: debe haber al menos 20 GB libres en la unidad C. No elimines el propio sitio.",
   "Inicia el grupo de aplicaciones, y demuestra que el portal responde con 200."
  ]
 },
 "s5-sc-archive": {
  "title": "Escenario: Limpieza de primavera",
  "body": "La carpeta `D:\\Shares\\Public\\Projects` de `FS01` lleva creciendo desde 2019. La regla de la empresa: lo que nadie haya cambiado en **tres años** va al archivo, `E:\\Archive\\Projects`. No se elimina.\n\nLos compañeros buscarán sus archivos. Así que déjales una nota en el sitio antiguo: un archivo `READ-ME.txt` que diga dónde están ahora los archivos viejos.",
  "key": "Mover, no eliminar. Y dejar una nota en la dirección antigua.",
  "hint": "Mete los archivos viejos en una variable, mírala, y después mueve exactamente eso.",
  "goals": [
   "Los archivos de más de tres años están en `E:\\Archive\\Projects`.",
   "Ya no están en la carpeta antigua.",
   "Los archivos que siguen en uso se han quedado donde estaban.",
   "`READ-ME.txt` en la carpeta antigua le dice a la gente dónde buscar."
  ]
 },
 "s5-check": {
  "title": "Prueba de conocimientos: Servidores y almacenamiento",
  "q": [
   [
    "El permiso del recurso compartido es `Read`, y el permiso NTFS es `Modify`. ¿Qué puede hacer el usuario por la red?",
    [
     "Solo leer",
     "Cambiar archivos",
     "Nada",
     "Depende del tipo de archivo"
    ],
    "Cuentan las dos cerraduras, y decide la más estricta."
   ],
   [
    "¿Qué tiene de peligroso `robocopy /MIR`?",
    [
     "Elimina en el destino los archivos que no existen en el origen",
     "Elimina el origen",
     "Quita los permisos",
     "No se puede interrumpir"
    ],
    "Intercambia una vez origen y destino, y reflejas el vacío. Ensaya con `/L`."
   ],
   [
    "Un sitio web responde con 503. ¿Dónde miras primero?",
    [
     "En el grupo de aplicaciones",
     "En el registro DNS",
     "En el cortafuegos",
     "En el switch"
    ],
    "El sitio aceptó la conexión, pero el proceso que hay detrás no está disponible."
   ],
   [
    "Has solicitado un certificado nuevo, pero los navegadores siguen mostrando el antiguo. ¿Por qué?",
    [
     "El enlace del sitio sigue apuntando al certificado antiguo",
     "El navegador necesita una actualización",
     "La caché DNS está llena",
     "La entidad está sin conexión"
    ],
    "El sitio usa la huella digital que figura en su enlace."
   ],
   [
    "¿Por qué se instalan las actualizaciones por anillos?",
    [
     "Una actualización defectuosa afecta primero a unas pocas máquinas y no a todo el mundo",
     "La red es demasiado lenta",
     "Lo exige la licencia",
     "Los servidores deben ir primero"
    ],
    "El problema lo notan diez personas, no mil."
   ],
   [
    "Añades a un usuario a un grupo, pero sigue sin tener acceso. ¿Qué falta?",
    [
     "Tiene que cerrar la sesión y volver a iniciarla",
     "Un reinicio del controlador de dominio",
     "Una contraseña nueva",
     "Un segundo grupo"
    ],
    "Los grupos se escriben en el token al iniciar sesión."
   ],
   [
    "¿Cómo eliges con seguridad el disco nuevo antes de formatearlo?",
    [
     "Con un filtro como `PartitionStyle -eq 'RAW'`",
     "Tomas el número más alto",
     "Tomas el disco 1",
     "Por su color en Administración de discos"
    ],
    "Un disco nuevo aún no tiene tabla de particiones, así que el filtro solo puede encontrar uno vacío."
   ],
   [
    "Se amplió el disco virtual, pero la unidad D: es tan pequeña como antes. ¿Qué falta?",
    [
     "Hay que ampliar la partición",
     "El servidor necesita más memoria",
     "Hay que formatear la unidad",
     "Hay que volver a crear el recurso compartido"
    ],
    "Disco, partición, volumen: la valla no se ha movido todavía."
   ],
   [
    "¿Cómo puede un servidor mostrar varios sitios web en el puerto 80?",
    [
     "Lee el nombre en la petición y elige el sitio",
     "No puede",
     "Cada sitio necesita su propia tarjeta de red",
     "Por el orden en el sistema de archivos"
    ],
    "El encabezado de host le dice al servidor a qué sitio se refiere."
   ],
   [
    "Una dirección pide `/admin`, `/wp-login.php` y `/admin.php` en unos minutos. ¿Qué es eso?",
    [
     "Un programa que prueba puertas",
     "Un cliente perdido",
     "La copia de seguridad",
     "Un cable dañado"
    ],
    "Le pasa a todos los servidores de internet. Asegúrate de que las puertas estén cerradas."
   ]
  ]
 }
};
