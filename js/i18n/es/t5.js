/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t5, es. The fields are explained at fill() in js/i18n.js.
export default {
 "r-packets": {
  "title": "Cómo encuentra una carta su camino",
  "body": "Toda conversación entre dos ordenadores se corta en trozos pequeños llamados **paquetes**. Cada paquete lleva la dirección del remitente y la del destinatario, y eso es casi todo lo que sabe. No tiene mapa. Tu ordenador lo envía, y en cada cruce alguien mira el destino y señala: por ahí.\n\nPara que esto funcione, un ordenador necesita exactamente cuatro datos, y puedes decirlos de un tirón: **quién soy, quién está cerca, dónde está la salida, a quién pregunto por los nombres.** En términos técnicos:\n\n- la **dirección IP**, por ejemplo `10.20.10.14`: quién soy\n- la **máscara de subred**, por ejemplo `255.255.255.0`: qué direcciones son mis vecinas\n- la **puerta de enlace predeterminada**, por ejemplo `10.20.10.1`: el router al que doy todo lo que no es para un vecino\n- los **servidores DNS**, por ejemplo `10.20.0.10`: a quién pregunto cuando sé un nombre y necesito un número\n\nCasi todos los problemas de red de un único ordenador son uno de estos cuatro datos, que falta o está mal. Es una noticia maravillosa, porque cuatro es un número pequeño. Antes de sospechar del switch, del proveedor, de la luna o del compañero nuevo, mira estos cuatro valores. Basta un comando.\n\nHarborpine te ayuda a recordar el patrón. El segundo número es el lugar: 20 es la sede central, 22 es el almacén. El tercero es la finalidad: 0 para servidores, 10 para personas. El `.1` del final es siempre el router. Tómate un momento para decirlo en voz alta: `10.22.10.1` es la puerta de salida del almacén. Acabas de leer una dirección como la lee quien trabaja en redes."
 },
 "t5-address": {
  "title": "Cuatro valores",
  "body": "`ipconfig` muestra la dirección, la máscara y la puerta de enlace de cada adaptador de red. `ipconfig /all` añade los servidores DNS, la dirección MAC (el número de serie de la tarjeta de red) y si los valores vinieron de DHCP. Este es el primer comando de casi todos los diagnósticos de red, en todas las versiones de Windows desde el siglo pasado.\n\nPowerShell tiene `Get-NetIPConfiguration`, o `gip` para abreviar, que muestra los mismos cuatro valores sin el ruido, y `Get-NetIPAddress` para los scripts. Hay dos señales de alarma que vale la pena reconocer a simple vista. Una dirección que empieza por `169.254` significa «pedí una dirección y nadie respondió». Y una puerta de enlace vacía significa que este ordenador puede hablar con sus vecinos y con nadie más.",
  "task": "Muestra la configuración completa con `ipconfig /all`, y la versión corta con `Get-NetIPConfiguration`. Después escribe tu puerta de enlace predeterminada en `C:\\Logs\\gateway.txt`.",
  "key": "Quién soy, quién está cerca, dónde está la salida, a quién pregunto.",
  "linux": "`ip a`, `ip route` y `cat /etc/resolv.conf` en un solo comando.",
  "anatomy": [
   "muestra la configuración de red",
   "con DNS, dirección MAC y DHCP"
  ]
 },
 "t5-near": {
  "title": "Vecinos y extraños",
  "body": "Antes de enviar un paquete, tu ordenador hace una pregunta: ¿el destino es un vecino o un extraño? La máscara de subred la responde. Con `255.255.255.0`, escrita también `/24`, los tres primeros números tienen que ser iguales. `10.20.10.33` es vecino de `10.20.10.14`. `10.20.0.30` no lo es, así que el paquete va a la puerta de enlace.\n\nPara los vecinos, el ordenador necesita la dirección MAC de la otra tarjeta de red. Grita una pregunta en la red local («¿quién tiene 10.20.10.33?») y recuerda la respuesta en la **tabla ARP**, que puedes ver con `arp -a` o `Get-NetNeighbor`. Las decisiones sobre los extraños están en la **tabla de enrutamiento**: `route print` o `Get-NetRoute`. La línea `0.0.0.0/0` significa «todo lo demás», y su próximo salto es tu puerta de enlace.",
  "task": "Muestra la tabla ARP y encuentra la dirección MAC de tu puerta de enlace. Después muestra la ruta de `0.0.0.0/0` con `Get-NetRoute`.",
  "key": "Los tres primeros números iguales con /24: vecino. Si no: puerta de enlace.",
  "linux": "`arp -a` es `ip neigh`, y `route print` es `ip route`."
 },
 "t5-ping": {
  "title": "Ping de dentro hacia fuera",
  "body": "`ping` envía una pequeña pregunta y espera el eco. Es una prueba pobre cuando la haces una vez, y excelente cuando la haces **en orden**. Empieza cerca y camina hacia fuera: primero la puerta de enlace (`10.20.10.1`), luego un servidor de la red siguiente (`10.20.0.10`), luego una dirección de Internet (`8.8.8.8`), y por último un **nombre** (`example.com`). La primera prueba que falla te muestra dónde vive el problema.\n\nLee los fallos, porque son distintos. «Request timed out» significa que no volvió ninguna respuesta. «Destination host unreachable» con tu propia dirección significa que nadie en tu red tiene esa dirección. «Could not find host» no es en absoluto un problema de ping: el nombre no se tradujo, así que mira el DNS. Y el silencio no demuestra la muerte, porque muchos cortafuegos descartan el ping a propósito.",
  "task": "Haz ping a estos cuatro en este orden: `10.20.10.1`, `10.20.0.10`, `8.8.8.8`, `example.com`.",
  "key": "Puerta de enlace, servidor, Internet, nombre. El primer silencio es la dirección del problema.",
  "linux": "En Linux, `ping` sigue hasta que lo detienes y `-c 2` fija la cantidad. En Windows para después de cuatro, la cantidad es `-n`, y `-t` no para nunca.",
  "anatomy": [
   "pide un eco",
   "dos veces (4 es lo predeterminado)",
   "a la puerta de enlace"
  ]
 },
 "r-dns": {
  "title": "La guía telefónica que nadie ve",
  "body": "Nadie escribe `10.20.0.30` para abrir la intranet. La gente escribe un nombre, y un momento después aparece una página, y en ese momento ha ocurrido un pequeño milagro de organización. Paul Mockapetris lo diseñó en 1983, porque hasta entonces los nombres de todos los ordenadores de la red estaban en un único archivo de texto, mantenido a mano en California y copiado por todos los demás.\n\nSu respuesta fue el **Domain Name System**. Ningún lugar lo sabe todo. Cada organización responde por sus propios nombres, y todos los demás saben a quién preguntar. Cuando preguntas por `portal.harborpine.example`, tu ordenador pregunta a nuestros controladores de dominio, porque es un nombre nuestro. Cuando preguntas por `example.com`, nuestros servidores pasan la pregunta.\n\nAntes de preguntar a nadie, Windows mira en dos sitios de tu propio ordenador, y ahí es donde se esconden los fallos interesantes:\n\n- Primero el **archivo hosts**, un pequeño archivo de texto que gana a cualquier servidor. Es el último descendiente de aquella lista de California. Una entrada olvidada en él hace que exactamente un ordenador de la empresa se comporte de forma extraña.\n- Luego la **caché DNS**, donde Windows guarda las respuestas recientes mientras el registro lo permita, su tiempo de vida. Cuando un servidor se muda a una dirección nueva, algunos ordenadores lo saben enseguida y otros creen en la antigua durante una hora más.\n- Solo entonces los **servidores DNS** de la configuración de red, en orden.\n\nY ahora un detalle que separa a principiantes de profesionales: `ping` usa los tres sitios. **`nslookup` se salta los dos primeros** y pregunta directamente al servidor. Cuando `nslookup` da la respuesta correcta y `ping` va a la dirección equivocada, el servidor es inocente. La mentira está en tu propio ordenador.\n\nEntre administradores hay un viejo haiku que dice que no es el DNS, que es imposible que sea el DNS, y luego era el DNS. No lo repetiremos aquí entero. Lo escribirás tú algún día, de noche."
 },
 "t5-dns": {
  "title": "Pregunta por un nombre",
  "body": "`nslookup portal.harborpine.example` pregunta a tu servidor DNS e imprime dos cosas: qué servidor respondió, y la respuesta. Añade un segundo argumento para preguntar a otro servidor: `nslookup WEB01 10.20.0.11`. Si dos servidores dan respuestas distintas, has encontrado tu problema sin tocar nada.\n\n`Resolve-DnsName` es la versión de PowerShell, y muestra el tipo de cada registro. Un registro **A** traduce un nombre a una dirección IPv4. Un **CNAME** dice que este nombre es otro nombre de otra cosa: nuestro portal es en realidad `WEB01`. **MX** nombra el servidor de correo. El tipo se elige con `-Type`, y el servidor con `-Server`.",
  "task": "Busca `portal.harborpine.example` con `nslookup`. Búscalo otra vez con `Resolve-DnsName`, pero pregunta al segundo servidor, `10.20.0.11`. Después encuentra el servidor de correo de `harborpine.example` (tipo `MX`).",
  "key": "Mira siempre quién respondió, no solo cuál fue la respuesta.",
  "linux": "`nslookup` es la misma herramienta. `Resolve-DnsName` es `dig` con objetos.",
  "anatomy": [
   "traduce",
   "este nombre",
   "y pregunta a este servidor, no al de siempre"
  ]
 },
 "t5-cache": {
  "title": "Cuando tu ordenador recuerda el pasado",
  "body": "Anoche el servidor de archivos recibió una dirección nueva. Se cambió el DNS y todos vuelven a trabajar, menos tú. Es la caché DNS: tu ordenador preguntó ayer, anotó la respuesta y todavía se la cree.\n\n`ipconfig /displaydns` o `Get-DnsClientCache` muestra lo que recuerda, y `ipconfig /flushdns` o `Clear-DnsClientCache` hace que lo olvide. Compara las dos visiones del mundo: `ping files` usa la memoria, `nslookup files` pregunta al servidor. Si no coinciden, vacía la caché. Si después **siguen** sin coincidir, abre el archivo hosts, `C:\\Windows\\System32\\drivers\\etc\\hosts`, porque gana a todo lo demás.",
  "task": "Haz ping a `files` y mira la dirección. Compárala con `nslookup files`. Muestra la caché, vacíala, y vuelve a hacer ping hasta que responda el servidor correcto.",
  "key": "ping pregunta a tu memoria, nslookup pregunta al servidor. Si no coinciden, vacía la caché.",
  "linux": "Con systemd, `resolvectl flush-caches`. El archivo hosts es `/etc/hosts`, con el mismo poder y las mismas entradas olvidadas."
 },
 "t5-trace": {
  "title": "Sigue el camino",
  "body": "`tracert` muestra cada router que hay entre tú y el destino, una línea por salto, con tres tiempos medidos. Usa `-d` para saltarte las consultas de nombres, lo que lo hace mucho más rápido. El truco que hay detrás es encantador: envía paquetes a los que solo se les permite vivir un salto, luego dos, luego tres, y cada router que tira uno se presenta.\n\nDos cosas que conviene saber al leerlo. Los asteriscos en medio son inofensivos mientras respondan líneas posteriores, porque algunos routers sencillamente no contestan. Los asteriscos **desde una línea hasta el final** significan que el camino se acaba ahí. Y un salto repentino en los tiempos que se mantiene alto hasta el final te muestra dónde está la gran distancia. `pathping` tarda unos minutos y mide las pérdidas en cada salto. Desde PowerShell, `Test-NetConnection NAME -TraceRoute` te da la lista de saltos.",
  "task": "Traza el camino hasta el ordenador del almacén `BR2-WS07` sin consultas de nombres, y cuenta los saltos. Después traza el camino hasta `8.8.8.8`.",
  "key": "Los asteriscos en medio son routers tímidos. Los asteriscos hasta el final son tu problema.",
  "linux": "`tracert` es `traceroute`, y `pathping` se parece a `mtr`."
 },
 "t5-port": {
  "title": "El servidor responde, pero la puerta está cerrada",
  "body": "`ping` te dice que una máquina está viva. No te dice si el servidor web que hay en ella funciona. Los servicios esperan detrás de puertas numeradas, los **puertos**: 443 para páginas web seguras, 445 para recursos compartidos, 3389 para Escritorio remoto, 53 para DNS, 5985 para la comunicación remota de PowerShell. `Test-NetConnection WEB01 -Port 443` llama a una puerta e informa con `TcpTestSucceeded`.\n\nEste único comando vale más que cualquier otro del capítulo, porque parte cada problema en dos mitades. Si el puerto responde, la red está bien, y el problema está en la aplicación o en los permisos. Si no responde, el problema está en el camino, en el cortafuegos, o el servicio no está en marcha. Entonces podéis dejar de discutir de quién es la culpa e ir a la mitad correcta.",
  "task": "Prueba el puerto 443 de `WEB01` y el puerto 445 de `FS01`. Después prueba el puerto 3389 (Escritorio remoto) de `WEB01`, que debería fallar.",
  "key": "Puerto abierto: mira la aplicación. Puerto cerrado: mira el camino.",
  "linux": "Esto es `nc -zv web01 443`.",
  "anatomy": [
   "intenta llegar a",
   "esta máquina",
   "por la puerta de las páginas web seguras"
  ]
 },
 "t5-listen": {
  "title": "¿Quién escucha en esta máquina?",
  "body": "Ahora la vista contraria: ¿qué puertas ha abierto **este** ordenador, y quién está detrás? `netstat -ano` lista todas las conexiones con las direcciones como números y el identificador del proceso en la última columna. Las líneas con `LISTENING` son puertas abiertas. `Get-NetTCPConnection -State Listen` te da lo mismo como objetos.\n\nEl número del final es el puente con el capítulo anterior. Toma el identificador del proceso y pregunta `Get-Process -Id 6888 | Select-Object Name, Path`. La **ruta** es la parte interesante. Los programas de `C:\\Windows\\System32` y `C:\\Program Files` son normales. Un programa que escucha conexiones desde una carpeta Temp no es normal, y merece la visita de alguien de seguridad antes de que borres nada.",
  "task": "Lista los puertos que escuchan. Uno de ellos, el 4444, no es de Windows. Encuentra su proceso, y guarda la **ruta** del programa en `C:\\Logs\\listener.txt`. No lo detengas todavía, porque es una prueba.",
  "key": "ano: todo, números, propietario (all, numbers, owner). Después pregunta al propietario dónde vive.",
  "linux": "`ss -tulpn`, y las letras son casi tan fáciles de recordar como a, n, o.",
  "anatomy": [
   "conexiones de red",
   "todas, también las puertas abiertas",
   "números en lugar de nombres",
   "con el propietario, el identificador del proceso"
  ]
 },
 "t5-dhcp": {
  "title": "Nadie respondió: 169.254",
  "body": "La mayoría de los ordenadores no son dueños de su dirección, la alquilan. Al arrancar llaman a la red, y un servidor **DHCP** ofrece una dirección, una máscara, una puerta de enlace y los servidores DNS, por un tiempo limitado llamado **concesión** (lease). Cuando nadie responde, Windows se inventa una dirección que empieza por `169.254` y confía en la suerte. Significa: el cable funciona, pero el servidor DHCP no contestó.\n\n`ipconfig /release` devuelve la dirección, e `ipconfig /renew` pide una nueva. Si la renovación funciona, era un problema pasajero, por ejemplo un servidor que se estaba reiniciando. Si vuelve a fallar, sigue buscando: ¿está este puerto del switch en la VLAN correcta, funciona el servicio DHCP, quedan direcciones libres? Resolverás los tres casos en la Parte 2.",
  "task": "Mira tu dirección. Pide una nueva con `ipconfig /renew`, y confirma con un ping que la puerta de enlace `10.20.10.1` responde.",
  "key": "169.254 no es una dirección. Es un grito de auxilio.",
  "linux": "`dhclient -r` y `dhclient`, o `networkctl renew eth0`."
 },
 "t5-static": {
  "title": "Una dirección fija",
  "body": "Los servidores, las impresoras y los switches conservan la misma dirección durante años, así que la escribes a mano. En PowerShell son dos comandos: `New-NetIPAddress` para la dirección, la máscara y la puerta de enlace, y `Set-DnsClientServerAddress` para el DNS. La máscara se escribe como longitud de prefijo: `24` es `255.255.255.0`.\n\nComprueba primero que la dirección está libre. Un ping sin respuesta es un indicio, no una prueba, así que consulta también el plan de DHCP. Y recuerda que estás serrando la rama en la que te sientas: si lo haces por una conexión remota y te equivocas, la conexión desaparece. Para volver a DHCP, ejecuta `Set-NetIPInterface -InterfaceAlias Ethernet -Dhcp Enabled` y restablece los servidores DNS con `-ResetServerAddresses`.",
  "task": "Este ordenador se convierte en una estación de etiquetas con la dirección fija `10.20.10.240`, prefijo 24, puerta de enlace `10.20.10.1`, y los servidores DNS `10.20.0.10` y `10.20.0.11`. Comprueba primero que la dirección no responde. Después, demuestra que los nombres funcionan.",
  "key": "Dirección, prefijo, puerta de enlace, DNS. Otra vez cuatro valores, esta vez a mano.",
  "linux": "En Linux, `ip addr add` dura solo hasta el próximo reinicio. Los cmdlets de Windows son permanentes al instante.",
  "anatomy": [
   "en este adaptador",
   "esta dirección",
   "con esta máscara",
   "y esta salida"
  ]
 },
 "t5-firewall": {
  "title": "El portero",
  "body": "El cortafuegos de Windows bloquea todo lo que entra, a menos que una regla lo permita. Hay tres **perfiles** para tres clases de lugares: `Domain` (la red de la empresa), `Private` (tu casa) y `Public` (el aeropuerto). `Get-NetFirewallProfile` muestra si están activados. `Get-NetFirewallRule` lista las reglas, y como hay cientos, conviene filtrar: `-DisplayGroup 'Remote Desktop'`.\n\n`New-NetFirewallRule` abre una puerta. Sé específico: un nombre que entienda un extraño, un protocolo, un puerto, y con `-RemoteAddress` solo la red que lo necesita. Desactivar el cortafuegos «para probar una cosa» es la herramienta equivocada, porque la prueba sale bien y no te dice nada, y por algún motivo nadie se acuerda nunca de volver a activarlo.",
  "task": "Comprueba que el cortafuegos está activado en todos los perfiles. Después permite el puerto TCP `9100` de entrada, solo desde `10.20.10.0/24`, con el nombre para mostrar `Label service`.",
  "key": "Abre una puerta por un motivo. No derribes nunca el muro.",
  "linux": "`ufw allow from 10.20.10.0/24 to any port 9100 proto tcp`.",
  "anatomy": [
   "una regla con un nombre claro",
   "deja entrar",
   "las conexiones a este puerto",
   "pero solo desde la red del personal"
  ]
 },
 "t5-subnet": {
  "title": "Dónde acaba el vecindario",
  "body": "El `/24` que va detrás de una dirección no es un adorno. Dice cuántos de los 32 bits nombran la calle, y el resto son los números de las casas. Con `/24` quedan 8 bits: 256 números. Dos están reservados, el primero para la propia red y el último para «todos los de aquí» (la dirección de **difusión** o broadcast). Quedan 254 para los dispositivos.\n\nCada paso más parte la calle por la mitad. `/25` tiene 128 números, `/26` tiene 64, `/27` tiene 32, `/28` tiene 16. Así que `10.20.10.0/26` va de `.0` a `.63`, la siguiente empieza en `.64`, y un ordenador con `10.20.10.70/26` es un extraño para uno con `10.20.10.14/26`, aunque las direcciones parezcan vecinas. Cuando dos dispositivos de la misma sala no se ven, compara primero este pequeño número.\n\nEste es el cálculo para cualquier tamaño: **2 elevado a (32 menos el prefijo), menos 2**. PowerShell lo calcula por ti: `[math]::Pow(2, 32 - 26) - 2`.",
  "task": "Harborpine quiere dividir `10.20.10.0/24` en calles con el prefijo `/26`. Crea `C:\\Logs\\subnet.txt` con cuatro líneas: `Usable:` (cuántos dispositivos caben en una `/26`), `First:` y `Last:` (la primera y la última dirección utilizable de la **segunda** calle, que empieza en `10.20.10.64`), y `Broadcast:` (su dirección de difusión).",
  "key": "Un paso más parte la calle por la mitad. Utilizables: 2^(32 - prefijo) - 2.",
  "linux": "Las matemáticas son iguales en todas partes. `ipcalc 10.20.10.0/26` las imprime.",
  "anatomy": [
   "todos los números de una /26",
   "sin la dirección de red ni la de difusión"
  ]
 },
 "t5-http": {
  "title": "Habla con un servidor web sin navegador",
  "body": "Un navegador es educado. Si algo va mal, dibuja una página simpática y esconde la parte interesante. La línea de comandos no. Toda respuesta de un servidor web empieza por un número, y ya la primera cifra te dice quién tiene la culpa.\n\n`2xx` es éxito. `3xx` significa ve a otro sitio. `4xx` significa que **tú** has cometido un error: `404` la página no existe, `401` y `403` no puedes verla. `5xx` significa que **el servidor** tiene un problema: `500` el programa ha fallado, `503` el programa ni siquiera está en marcha.\n\n`curl.exe -I URL` pide solo la cabecera de la respuesta, y está en todos los Windows actuales. En PowerShell, `Invoke-WebRequest` devuelve un objeto con `StatusCode`. Trata un 404 como un error, lo cual es honesto, y con `-SkipHttpErrorCheck` mantiene la calma y te da el número.",
  "task": "Pide la cabecera de `https://portal.harborpine.example` y de `https://portal.harborpine.example/orders`. Escribe los dos números de estado, primero el bueno, en `C:\\Logs\\http.txt`, uno por línea.",
  "key": "4xx es la pregunta. 5xx es el servidor.",
  "linux": "El mismo `curl`, con las mismas opciones. En PowerShell escribe `curl.exe`, para que no se cruce ningún alias antiguo.",
  "anatomy": [
   "solo la cabecera de la respuesta",
   "de esta página"
  ]
 },
 "t5-domain": {
  "title": "Cómo encuentra un ordenador su dominio",
  "body": "Cuando inicias sesión, tu ordenador tiene que encontrar un controlador de dominio. Nadie le ha dicho la dirección. Le hace al DNS una pregunta especial: ¿quién ofrece aquí este **servicio**? La respuesta es un registro del tipo `SRV`, y contiene los nombres de todos los controladores. Por eso un ordenador con el servidor DNS equivocado no puede iniciar sesión, aunque el cable esté bien e Internet funcione.\n\n`nltest /dsgetdc:DOMAIN` muestra qué controlador está usando tu ordenador en este momento, y `$env:LOGONSERVER` quién comprobó tu contraseña esta mañana. Si uno de los dos da un error, sabes que el problema está en algún punto entre tú y el dominio, y no en la contraseña.",
  "task": "Pregunta al DNS por los controladores de dominio (el registro SRV del ejemplo). Después averigua con `nltest` cuál está usando tu ordenador, y escribe su nombre en `C:\\Logs\\dc.txt`.",
  "key": "Sin DNS no hay dominio. Los registros SRV son el letrero que lleva a los controladores.",
  "linux": "`dig SRV _ldap._tcp...` es la misma pregunta, y `realm discover` la hace por ti.",
  "anatomy": [
   "pregunta al DNS",
   "¿quién es controlador de este dominio?",
   "una pregunta por un servicio, no por una dirección"
  ]
 },
 "r-ipv6": {
  "title": "La dirección de los dos puntos",
  "body": "`fe80::1c4d:8a2f:77e0:1b3c%12`. Has visto líneas así en `ipconfig`, y probablemente has apartado la vista. Es una dirección IPv6, y es menos rara de lo que parece.\n\nLas direcciones antiguas, IPv4, tienen 32 bits. Eso da unos cuatro mil millones, que en 1981 parecían de sobra. Los últimos bloques libres se repartieron hace años. Desde entonces, Internet vive de trucos. Tu router de casa tiene una dirección y esconde todo detrás de ella. Redes móviles enteras hacen lo mismo con miles de clientes.\n\nIPv6 tiene 128 bits. El número de direcciones tiene 39 cifras, y no hay una buena comparación para él. Se escriben como ocho grupos de cuatro cifras hexadecimales, con dos puntos. Los ceros al principio de un grupo se pueden omitir, y **una** fila larga de ceros se puede sustituir por `::`. Así, `2001:0db8:0000:0000:0000:0000:0000:0010` se convierte en `2001:db8::10`.\n\nHay tres clases que vale la pena reconocer. Una dirección que empieza por `fe80` es de **enlace local**. Cada tarjeta se la da a sí misma, y solo es válida en su propio cable. Es la pariente bien educada de `169.254`, y aquí es normal y no indica ningún problema. Una que empieza por `2` o `3` es pública y válida en todo el mundo. Y `::1` eres tú, el nuevo `127.0.0.1`.\n\nAhora la parte práctica. Windows **prefiere** IPv6 cuando ambas son posibles. Así que un ping al servidor de al lado puede responder desde una dirección con dos puntos, y está bien. Si quieres la antigua, dilo: `ping -4 FS01`. Y por favor, no desactives IPv6, aunque muchas guías de Internet lo recomienden como remedio para todo. Microsoft no prueba Windows sin ella, y partes de Windows la necesitan. Si causa problemas, el problema tiene una causa, y ya has aprendido a buscarla."
 },
 "t5-sc-meeting": {
  "title": "Escenario: Sin red en la sala de reuniones",
  "body": "Priya vuelve después de una semana trabajando desde casa. Su portátil está conectado, la lucecita de la toma está verde, y no funciona nada: ni intranet, ni correo, ni archivos. Todos los demás portátiles de la sala van bien.\n\n«En casa, mi hermano arregló algo», dice. Esa es tu primera pista de verdad.",
  "key": "¿La red está bien y un portátil no? Entonces se ha traído el problema de casa.",
  "hint": "Una dirección que empieza por 192.168.1 pertenece a una casa, no a Harborpine. Alguien la escribió a mano.",
  "goals": [
   "Averigua cuáles de los cuatro valores están mal, con `ipconfig /all` o `Get-NetIPConfiguration`.",
   "Devuelve el adaptador a DHCP, para que reciba una dirección de esta red.",
   "Asegúrate de que usa los servidores DNS de la empresa.",
   "Demuéstralo: llega a `WEB01` por su nombre."
  ]
 },
 "t5-sc-hosts": {
  "title": "Escenario: Solo este ordenador",
  "body": "El portal de clientes funciona en toda la empresa, menos en este ordenador. El navegador dice que no se puede acceder al sitio. Un compañero ya lo ha reiniciado, ha reinstalado el navegador y ha propuesto un ordenador nuevo.\n\nUn ordenador, un nombre. Piensa quién da respuestas en esta máquina antes de que se pregunte a ningún servidor.",
  "key": "Un ordenador, un nombre equivocado: abre el archivo hosts.",
  "hint": "nslookup se salta el archivo hosts. Si acierta y ping se equivoca, ya sabes dónde mirar. El operador -notmatch se queda con las líneas que no coinciden.",
  "goals": [
   "Compara la respuesta del servidor DNS con la dirección que usa `ping`.",
   "Quita la entrada equivocada y deja el resto del archivo como está.",
   "Muestra que el portal responde en el puerto 443."
  ]
 },
 "t5-sc-port": {
  "title": "Escenario: En mi máquina funciona",
  "body": "Un compañero ha puesto en marcha un pequeño servicio de existencias en este ordenador. Escucha en el puerto 8080. Cuando abre aquí `http://localhost:8080`, funciona. Desde cualquier otro ordenador de la oficina, no.\n\n«En mi máquina funciona», dice, y en este caso tiene toda la razón. Haz que funcione para la red del personal, `10.20.10.0/24`, y para nadie más.",
  "key": "Funciona en local y falla desde fuera: es el cortafuegos, mientras no se demuestre lo contrario.",
  "hint": "Escucha, y en casa responde. ¿Qué hay entre esta máquina y las demás?",
  "goals": [
   "Muestra que el servicio escucha, y qué proceso es.",
   "Muestra que responde en local en el puerto 8080.",
   "Permite el puerto TCP 8080 de entrada solo para `10.20.10.0/24`.",
   "Deja el cortafuegos activado."
  ]
 },
 "t5-sc-slow": {
  "title": "Escenario: Todo tarda cuatro segundos",
  "body": "«Funciona, pero todo va muy lento». Cada página nueva, cada unidad, cada programa tarda unos cuatro segundos, y luego va rápido. La segunda vez va rápido enseguida. El procesador se aburre, el disco está vacío, y una copia desde el servidor de archivos va a toda velocidad.\n\nCuatro segundos y después éxito es un patrón muy característico. Se pregunta a alguien, no responde, y entonces se pregunta a otro.",
  "key": "Unos segundos y después éxito: el primer servidor de una lista no responde.",
  "hint": "¿Qué hace primero toda conexión nueva, antes de transferir nada?",
  "goals": [
   "Mira los servidores DNS de este ordenador, y prueba cuál de ellos responde.",
   "El ordenador usa `10.20.0.10` y `10.20.0.11`, en este orden.",
   "El servidor muerto ya no está en la lista.",
   "Demuéstralo: busca `portal.harborpine.example`."
  ]
 },
 "t5-check": {
  "title": "Prueba de conocimientos: Redes",
  "q": [
   [
    "Un ordenador tiene la dirección `169.254.31.7`. ¿Qué ha pasado?",
    [
     "Pidió una dirección y ningún servidor DHCP respondió",
     "Tiene una dirección pública del proveedor",
     "Otro ordenador usa su dirección",
     "El DNS no funciona"
    ],
    "Windows se asigna a sí mismo una dirección de 169.254 cuando no contesta ningún servidor DHCP."
   ],
   [
    "El ping a `8.8.8.8` funciona, el ping a `example.com` dice que no encuentra el host. ¿Dónde está el problema?",
    [
     "En la resolución de nombres (DNS)",
     "En el cable",
     "En la puerta de enlace predeterminada",
     "En el proveedor"
    ],
    "Los paquetes llegan a Internet, así que el camino está bien. Solo falla la traducción del nombre."
   ],
   [
    "`nslookup files` da la dirección correcta, pero `ping files` va a una antigua. ¿Qué haces?",
    [
     "Vaciar la caché DNS, y después comprobar el archivo hosts",
     "Reiniciar el servidor DNS",
     "Cambiar la tarjeta de red",
     "Cambiar el registro DNS"
    ],
    "nslookup pregunta directamente al servidor. La respuesta antigua viene de tu propio ordenador."
   ],
   [
    "`Test-NetConnection WEB01 -Port 443` tiene éxito, pero la página muestra un error. ¿Dónde miras?",
    [
     "En la aplicación del servidor",
     "En el cortafuegos",
     "En la tabla de enrutamiento",
     "En el servidor DHCP"
    ],
    "La conexión funciona, así que la red ha hecho su trabajo. El problema está detrás de la puerta."
   ],
   [
    "Tu ordenador tiene `10.20.10.14/24`. ¿A qué dirección llega sin la puerta de enlace?",
    [
     "`10.20.10.200`",
     "`10.20.0.14`",
     "`10.22.10.14`",
     "`8.8.8.8`"
    ],
    "Con /24, los tres primeros números deben ser iguales."
   ],
   [
    "¿Qué muestra la última columna de `netstat -ano`?",
    [
     "El identificador del proceso dueño de la conexión",
     "El número de paquetes",
     "El tiempo en milisegundos",
     "El nombre de usuario"
    ],
    "Con este número, `Get-Process -Id` te dice qué programa es."
   ],
   [
    "En un `tracert`, el salto 3 muestra tres asteriscos, pero los saltos 4 a 7 responden. ¿Qué significa?",
    [
     "Nada grave: este router no contesta a esas sondas",
     "El camino está cortado en el salto 3",
     "El salto 3 está sobrecargado",
     "El destino está caído"
    ],
    "Si responden saltos posteriores, los paquetes sí pasan. Solo los asteriscos hasta el final son un problema."
   ],
   [
    "¿Cuántos dispositivos caben en una red con el prefijo `/27`?",
    [
     "30",
     "27",
     "32",
     "254"
    ],
    "2 elevado a 5 es 32, menos la dirección de red y la de difusión."
   ],
   [
    "El portal responde con `503`. ¿Dónde miras?",
    [
     "En el servidor: su programa no está en marcha",
     "En tu propia dirección",
     "En el nombre del DNS",
     "En cómo está escrita la página"
    ],
    "5xx es el servidor. 503 significa que no hay nadie para hacer el trabajo."
   ],
   [
    "Internet funciona, pero el ordenador no encuentra un controlador de dominio. ¿Qué compruebas primero?",
    [
     "Si usa los servidores DNS del dominio",
     "Si el monitor está conectado",
     "Si la contraseña es lo bastante larga",
     "Si el puerto 80 está abierto"
    ],
    "Los controladores se encuentran mediante registros SRV, y solo los servidores internos los tienen."
   ],
   [
    "`ipconfig` muestra una dirección IPv6 que empieza por `fe80`. ¿Qué significa?",
    [
     "Es normal: cada tarjeta se da a sí misma una dirección así",
     "El servidor DHCP está muerto",
     "El ordenador está conectado a una red ajena",
     "IPv4 está desactivado"
    ],
    "Las direcciones de enlace local pertenecen a todas las tarjetas. No es como 169.254."
   ]
  ]
 }
};
