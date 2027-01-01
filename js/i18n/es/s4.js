/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s4, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s4-layers": {
  "title": "Del cable al nombre",
  "body": "Un fallo de red tiene una planta en la que vive. Si buscas en la planta equivocada, puedes tener todo el talento del mundo y aun así no encontrar nada. Así que recorre el edificio de abajo arriba, y no tomes el ascensor.\n\n- **Planta baja: el cable y el puerto.** ¿Está encendida la luz? ¿Está habilitado el puerto del switch, y en la VLAN correcta? Si esto está mal, nada de lo que hay encima puede funcionar.\n- **Primera planta: la dirección.** ¿Tiene la máquina una dirección de la red correcta, o una que empieza por 169.254? ¿Está vivo el DHCP, y le quedan direcciones?\n- **Segunda planta: el camino.** ¿Hay una puerta de enlace? ¿Lleva el camino hasta el destino, **y lleva también de vuelta**?\n- **Tercera planta: la puerta.** ¿Escucha el servicio, y te deja pasar el cortafuegos?\n- **Última planta: el nombre.** ¿Da el DNS la respuesta correcta, y se la cree el cliente?\n\nLa frase «lleva también de vuelta» merece un minuto más, porque es la más olvidada en redes. Toda conversación necesita dos caminos. Puedes enviar un paquete perfecto a un servidor, y el servidor puede recibirlo, responderlo, y enviar su respuesta al vacío porque **su** ruta hacia ti está mal. Desde tu lado esto se ve exactamente igual que un servidor muerto. Cuando se llega a una máquina desde una red y no desde otra, mira las rutas del **destino**.\n\nEn este capítulo trabajas en las cinco plantas, y lo haces a distancia. Esto tiene una consecuencia que deberías escribir en un papel y pegar en tu monitor: **no cortes la rama en la que estás sentado.** Si cambias la dirección, la ruta, el cortafuegos o el puerto del switch por el que estás conectado, y te equivocas, la única reparación es un coche. Así que prueba antes, cambia una sola cosa, y ten un camino de vuelta que funcione sin ti."
 },
 "s4-records": {
  "title": "Escribir en la guía telefónica",
  "body": "El servidor DNS se ejecuta en los controladores de dominio, y lo administras con cmdlets que contienen `DnsServer`. Como no estás en el servidor, nómbralo cada vez: `-ComputerName DC01`. `Get-DnsServerResourceRecord -ZoneName harborpine.example` lista los registros de nuestra zona.\n\nUsa un registro **A** para una máquina (nombre a dirección), y un **CNAME** para un servicio (nombre a nombre). La diferencia compensa el día de una mudanza. Si todos los usuarios conocen `reports.harborpine.example`, un CNAME que apunta a WEB01, cambias una línea cuando el servicio se muda. Si todos conocen el nombre del servidor, cambias doscientos ordenadores. Da a los servicios nombres propios, y guárdate los nombres de las máquinas.",
  "task": "Añade un registro A `scale01` con la dirección `10.22.10.70`, y un CNAME `reports` que apunte a `WEB01.harborpine.example`. Después demuestra los dos con `Resolve-DnsName`.",
  "key": "Las máquinas reciben un registro A. Los servicios reciben un CNAME, para que puedan mudarse.",
  "linux": "Editarías un archivo de zona de BIND y aumentarías el número de serie. Aquí el servidor hace las dos cosas.",
  "anatomy": [
   "un nombre adicional",
   "reports.harborpine.example",
   "quiere decir en realidad esta máquina",
   "en esta zona, en este servidor"
  ]
 },
 "s4-move": {
  "title": "Mudar una dirección sin lágrimas",
  "body": "`PRN01` se mudó anoche a la dirección nueva `10.20.0.51`. El DNS sigue diciendo `.50`, así que nadie puede imprimir. Corregir el registro es la mitad fácil: quitar el antiguo, añadir el nuevo.\n\nLa otra mitad son los clientes. Recuerdan la respuesta antigua hasta que se agota su **tiempo de vida** (TTL), aquí 20 minutos. Para un usuario impaciente, vacías la caché a distancia: `Invoke-Command WS-033 { Clear-DnsClientCache }`. Para la empresa entera, un profesional planifica. El día antes de una mudanza, pon el TTL del registro en cinco minutos. El mismo día, el mundo entero olvida rápido. Después, devuélvelo a su valor.",
  "task": "Sustituye en el DNS el registro A de `PRN01`: `10.20.0.51` en lugar de `10.20.0.50`. Vacía la caché DNS de `WS-033`, y demuestra que `WS-033` llega ahora a `PRN01`.",
  "key": "Baja el TTL el día antes. Así el mundo olvida a tiempo.",
  "linux": "`dig +noall +answer prn01` muestra el TTL restante, que va bajando mientras miras.",
  "anatomy": [
   "elimina",
   "el registro A de esta máquina",
   "de nuestra zona",
   "en este servidor, sin preguntar"
  ]
 },
 "s4-dhcp": {
  "title": "¿Quién vive en qué dirección?",
  "body": "El servidor DHCP de `DC01` tiene un **ámbito** para cada red de clientes: un rango de direcciones, una máscara, una puerta de enlace, y un periodo de alquiler. `Get-DhcpServerv4Scope -ComputerName DC01` los lista, `Get-DhcpServerv4Lease` muestra qué máquina tiene qué dirección, y `Get-DhcpServerv4ScopeStatistics` lo llenos que están.\n\nAlgunos aparatos necesitan la misma dirección todos los días, una impresora por ejemplo. Puedes escribirla en el aparato, y entonces ese conocimiento vive en una caja gris del almacén. O haces una **reserva**: el aparato pregunta por DHCP como siempre, y el servidor reconoce su dirección MAC y le da siempre la misma respuesta. Entonces el plan está en un solo sitio, y ese sitio tiene copia de seguridad.",
  "task": "Lista los ámbitos y las concesiones del almacén (`10.22.10.0`). La impresora de etiquetas `PRT-BR2` tiene la dirección MAC `3c-2a-f4-22-60-01`: resérvale `10.22.10.60`, con el nombre `PRT-BR2`.",
  "key": "Una reserva es una dirección fija que alguien puede volver a encontrar.",
  "linux": "`host prt-br2 { hardware ethernet ...; fixed-address ...; }` en `dhcpd.conf`.",
  "anatomy": [
   "da siempre la misma dirección",
   "en el ámbito del almacén",
   "esta",
   "al aparato con esta dirección MAC"
  ]
 },
 "s4-switch": {
  "title": "Habla con el switch",
  "body": "El switch del almacén no conoce PowerShell. Habla el idioma que habla la mayoría de los aparatos de red, y llegas a él con SSH: `ssh netadmin@SW-BR2`. El prompt termina en `#`. Puedes acortar cada palabra mientras siga siendo única, así que `sh int status` significa `show interfaces status`.\n\nCuatro preguntas te llevan lejos. `show interfaces status` lista los puertos: conectados o no, y en qué VLAN. `show mac address-table` muestra qué dirección MAC se ha visto en qué puerto, y así encuentras **dónde** está enchufada una máquina. `show vlan brief` lista las redes virtuales. `show running-config interface Gi1/0/7` muestra cómo está configurado un puerto. Con un `|` e `include` filtras: `show mac address-table | include 0a67`. Sales con `exit`.",
  "task": "Averigua desde `ADM01` la dirección MAC de `BR2-WS07` (la conoce su concesión en el servidor DHCP). Después conéctate a `SW-BR2`, encuentra el puerto con esa dirección MAC, y mira el estado de los puertos. Sal del switch, y escribe el puerto (por ejemplo `Gi1/0/5`) en `C:\\Reports\\port.txt`.",
  "key": "De la dirección MAC al puerto: el switch sabe dónde están las cosas de verdad.",
  "linux": "Aquí tampoco estás en Linux. Muchos switches lo llevan dentro, y lo esconden bien.",
  "anatomy": [
   "conéctate al switch",
   "ejecuta un comando y vuelve"
  ]
 },
 "s4-vlan": {
  "title": "Cambiar un puerto",
  "body": "Para cambiar algo en el switch bajas dos escalones. `configure terminal` abre el modo de configuración, y el prompt cambia a `(config)#`. `interface Gi1/0/15` elige un puerto, y el prompt pasa a ser `(config-if)#`. Ahora `switchport access vlan 20` pone el puerto en la VLAN de las impresoras y los aparatos. `shutdown` apaga un puerto, `no shutdown` lo vuelve a encender.\n\n`end` te devuelve al principio. Y ahora la parte que todo el mundo olvida una vez en la vida: el cambio vive solo en la memoria del switch. Funciona a la perfección hasta el próximo corte de luz, y entonces vuelve la configuración antigua, un día en que nadie recuerda la tuya. **`write memory` la guarda.** Por otro lado, este olvido puede ayudarte. Si te has cortado el acceso con un cambio sin guardar, alguien tira del enchufe, y todo queda como antes.",
  "task": "Hay una báscula nueva conectada al puerto `Gi1/0/15` de `SW-BR2`. Pon este puerto en la VLAN 20, compruébalo con `show running-config interface Gi1/0/15`, y guarda la configuración.",
  "key": "Sin write memory, no hay memoria.",
  "linux": "La configuración en marcha y la guardada son dos cosas, como con `iptables` e `iptables-save`.",
  "anatomy": [
   "quiero cambiar algo",
   "en este puerto",
   "ahora pertenece a la VLAN 20",
   "terminado",
   "y recuérdalo"
  ]
 },
 "s4-route": {
  "title": "El camino de vuelta",
  "body": "El almacén no llega al servidor de archivos, pero la central sí. Desde `BR2-WS07`, `FS01` parece muerto. Desde tu mesa está bien. Recuerdas la primera página de este capítulo: cuando depende de **desde dónde preguntas**, mira las rutas del destino.\n\n`Invoke-Command FS01 { Get-NetRoute }` muestra su tabla. La línea `0.0.0.0/0` envía todo lo desconocido a la puerta de enlace `10.20.0.1`, y eso también sería correcto para el almacén. Pero siempre gana una ruta más específica, y alguien ha añadido una. `Remove-NetRoute` la elimina. Una ruta persistente es una nota adhesiva en un servidor: útil un día, y olvidada durante años.",
  "task": "Muestra el problema: prueba el puerto 445 de `FS01` **desde** `BR2-WS07`. Mira las rutas de `FS01`, quita la equivocada para el almacén, y prueba otra vez desde `BR2-WS07`.",
  "key": "¿Se llega desde aquí pero no desde allí? El destino no conoce el camino de vuelta.",
  "linux": "`ip route get 10.22.10.107` te diría enseguida qué ruta gana.",
  "anatomy": [
   "elimina una ruta",
   "para este destino",
   "sin preguntar, porque allí nadie puede responder"
  ]
 },
 "s4-capture": {
  "title": "Mira los propios paquetes",
  "body": "Cuando dos personas dicen lo contrario («nosotros lo enviamos», «nosotros no recibimos nada»), dejas de preguntar y miras el cable. Windows lleva incorporada una grabadora de paquetes: `pktmon`. Pones un filtro, para no grabar el mundo entero, después `pktmon start --capture`, esperas el problema, `pktmon stop`, y conviertes la grabación en texto con `pktmon etl2txt`. Con `etl2pcap` obtienes un archivo para Wireshark.\n\nSolo tienes que reconocer un patrón: el **saludo** (handshake) que abre cada conexión TCP. El cliente envía `S` (SYN: ¿puedo?). El servidor responde `S.` (SYN-ACK: sí, puedes). El cliente confirma con `.` (ACK). Si ves el primero y después ese mismo primero una y otra vez, la pregunta llegó y **nadie respondió**. Entonces la red es inocente, y calla el servidor, o su cortafuegos.",
  "task": "El almacén no puede abrir el portal. En `WEB01`, graba el puerto 443 con `pktmon` y convierte la grabación en `C:\\Windows\\Temp\\cap.txt`. Léela: ¿la pregunta de quién no recibe respuesta? Encuentra en `WEB01` la regla del cortafuegos responsable, y quítala.",
  "key": "S, S-punto, punto: una conversación. S, S, S: alguien llama y nadie abre.",
  "linux": "`tcpdump -ni eth0 port 443`. Los indicadores se ven igual, porque los paquetes son los mismos.",
  "anatomy": [
   "solo el puerto 443",
   "graba",
   "basta",
   "y hazlo legible"
  ]
 },
 "s4-vpn": {
  "title": "La oficina en casa: VPN",
  "body": "Una VPN es un túnel desde un ordenador de fuera hasta la red de la empresa. Windows lleva un cliente incorporado, y `Add-VpnConnection` lo configura con una línea, así que no tienes que explicar once clics por teléfono. `-TunnelType Ikev2` es la opción moderna. Evita PPTP, que lleva años roto.\n\nLa decisión importante es el **túnel dividido** (split tunneling). Sin él, todo pasa por la empresa, incluida la película que alguien ve por la noche. Con `-SplitTunneling`, solo pasa por el túnel el tráfico para la empresa, y tienes que decir cuál es: `Add-VpnConnectionRoute -DestinationPrefix 10.20.0.0/16`. Ahorra ancho de banda, y significa que el ordenador está conectado a la empresa y al internet abierto a la vez. Esa es una pregunta para tus compañeros de seguridad, no una cuestión de comodidad.",
  "task": "Crea la conexión VPN `Harborpine` a `vpn.harborpine.example` con IKEv2 y túnel dividido. Añade rutas para `10.20.0.0/16` y `10.22.0.0/16`, y muestra la conexión.",
  "key": "Túnel dividido: por la empresa solo pasa la empresa. Decídelo junto con seguridad.",
  "linux": "Las rutas son lo que en WireGuard es `AllowedIPs`.",
  "anatomy": [
   "una conexión nueva",
   "a este servidor",
   "con este protocolo",
   "y solo para el tráfico de la empresa"
  ]
 },
 "s4-safe": {
  "title": "Cambiar la red sin coche de rescate",
  "body": "Se apagó un servidor DNS antiguo, `10.20.0.12`, pero algunos servidores siguen preguntándole primero. Cada pregunta espera entonces una respuesta que nunca llega, así que en esos servidores todo va lento sin motivo visible. Tienes que encontrarlos todos y corregirlos, a distancia.\n\nEl orden de un cambio seguro: **primero pregunta a todos**, sin cambiar nada. Guarda los valores antiguos. Cambia **una** máquina y pruébala. Después haz el resto. Como el ajuste trata del DNS y no de la dirección, no pierdes la conexión. Si alguna vez tienes que cambiar la dirección o el cortafuegos de una máquina remota, crea allí primero una tarea programada que restaure el estado antiguo en diez minutos, y elimina la tarea cuando todo funcione. Si no funciona, te tomas un café y esperas.",
  "task": "Pregunta a `DC01`, `DC02`, `FS01`, `WEB01` y `PRN01` por sus servidores DNS. Guarda el resultado en `C:\\Reports\\dns-before.txt`. Corrige solo las máquinas que todavía usan `10.20.0.12`: deberían usar `10.20.0.10` y `10.20.0.11`.",
  "key": "Antes de un cambio remoto arriesgado, programa cómo deshacerlo.",
  "linux": "El truco de la tarea es el viejo `at now + 10 minutes` con `iptables-restore`.",
  "anatomy": [
   "pregúntales a todos",
   "¿a quién preguntáis los nombres?",
   ""
  ]
 },
 "s4-cable": {
  "title": "El cable que funcionaba, casi siempre",
  "body": "En un almacén había un ordenador lento. No roto, lento. Las páginas se abrían, pero copiar tardaba una eternidad. Ordenador nuevo: lo mismo. Usuario nuevo: lo mismo. Después de dos semanas, alguien preguntó al switch, y el switch lo había sabido todo el tiempo: cuarenta mil paquetes dañados en el puerto 7, y más cada minuto.\n\nUna carretilla elevadora había pasado por encima del cable. No lo había cortado, eso habría sido fácil. Solo estaba aplastado. La mayoría de los paquetes pasaban. Algunos llegaban con un bit volcado, y el receptor los tiraba y los pedía otra vez. Y otra.\n\nUna conexión tiene más estados que *encendida* y *apagada*. Por eso la luz del conector dice tan poco. Está verde si hay algo en el otro extremo. No dice nada de lo bien que se entienden los dos.\n\nEl switch cuenta. `show interfaces Gi1/0/7` muestra una línea con `input errors` y `CRC`. Cero es bueno. Un número pequeño y antiguo que no crece es historia. Un número que crece mientras lo miras es un cable, un conector o un puerto, en ese orden de probabilidad.\n\nLo estupendo es que lo ves desde tu mesa, a dos horas de distancia. Y entonces puedes decir una frase que siempre impresiona a la gente: «Por favor, cambie el cable azul de detrás de la tercera mesa. Lo han aplastado»."
 },
 "s4-errors": {
  "title": "Lo que ha contado el switch",
  "body": "Acabas de leer la historia de la carretilla. Aquí está el comando. En el switch, `show interfaces` seguido del puerto muestra su diario: activo o no, velocidad, dúplex, y la línea con los errores.\n\nFíjate en tres cosas. **Velocidad**: un puerto que va a 100 y no a 1000 suele tener un cable en el que uno de los cuatro pares está roto. **Dúplex**: debería decir full. **Errores**: `CRC` significa que los paquetes llegan dañados.\n\nUn número solo dice poco, porque no sabes desde cuándo lleva acumulando. Mira dos veces, con un minuto de por medio, o compara con el puerto vecino.",
  "task": "En la sucursal, uno de los dos ordenadores va lento. Mira los puertos `Gi1/0/3` y `Gi1/0/7` de `SW-BR2`, y escribe el **nombre del ordenador** con el cable dañado en `C:\\Reports\\cable.txt`.",
  "key": "Luz verde significa conectado. El contador CRC te dice cómo de bien.",
  "linux": "`ip -s link` muestra los mismos contadores para una tarjeta propia.",
  "anatomy": [
   "al switch",
   "todo sobre este puerto"
  ]
 },
 "s4-options": {
  "title": "Más que una dirección",
  "body": "Un servidor DHCP reparte más que direcciones. Con cada dirección envía una pequeña lista de **opciones**: la número 3 es la salida (la puerta de enlace), la número 6 son los servidores DNS, la número 15 es el nombre del dominio. Si algo de esto está mal, está mal para todo el mundo, y esa es también la buena noticia: lo reparas para todo el mundo en un solo sitio.\n\nLas opciones se pueden poner para el servidor entero o para un ámbito, y gana la más cercana. Cuando cambias algo, los ordenadores no se enteran enseguida. Vuelven a preguntar cuando ha pasado la mitad de su concesión, o tras un reinicio, o cuando se lo dices con `ipconfig /renew`.\n\nUn error clásico es un único servidor DNS. Todo funciona, durante años, hasta que a ese único servidor le tocan sus actualizaciones.",
  "task": "Compara las opciones de los dos ámbitos. La sucursal (`10.22.10.0`) recibe un solo servidor DNS. Dale los dos, `10.20.0.10` y `10.20.0.11`, haz que `BR2-WS03` renueve su dirección, y comprueba allí el resultado.",
  "key": "Mal para todo el mundo en un edificio: mira las opciones del ámbito.",
  "linux": "La línea `option domain-name-servers` de `dhcpd.conf`.",
  "anatomy": [
   "cambia lo que se envía además",
   "en este ámbito",
   "los dos servidores",
   "en este servidor DHCP"
  ]
 },
 "s4-sc-vanished": {
  "title": "Escenario: El ordenador que desapareció",
  "body": "`BR2-WS07` está sin conexión desde las 07:40. Tomas ha comprobado el cable y ha reiniciado el ordenador dos veces. El ordenador de al lado, `BR2-WS03`, funciona. Así que la línea hasta el almacén está bien, y el switch está vivo.\n\nAlguien trabajó esta mañana en el switch, para conectar una impresora nueva. No puedes llegar al ordenador, pero sí a la cosa en la que está enchufado.",
  "key": "Si no puedes llegar a la máquina, pregunta al switch en el que está enchufada.",
  "hint": "Compara los puertos de los dos ordenadores. Una palabra es diferente, y es un número.",
  "goals": [
   "Muestra que `BR2-WS07` no responde, pero `BR2-WS03` sí.",
   "En `SW-BR2`, averigua qué le pasa al puerto de este ordenador, y corrígelo.",
   "Guarda la configuración del switch.",
   "Demuestra que `BR2-WS07` ha vuelto."
  ]
 },
 "s4-sc-full": {
  "title": "Escenario: No quedan habitaciones",
  "body": "Lucia llama desde su móvil: `BR2-WS03` no tiene red desde esta mañana. Te lee la dirección de la pantalla: `169.254.22.103`. Ya sabes lo que significa. Preguntó, y nadie le dio una dirección.\n\nPero el servidor DHCP está en marcha, y `BR2-WS07`, en la misma sala, está bien. De fondo oyes a alguien desempaquetar cajas. «Ah, ¿eso? Los nuevos escáneres de mano. Cincuenta. Ahora se están cargando».",
  "key": "DHCP vivo y 169.254 en el cliente: cuenta las direcciones libres.",
  "hint": "Cincuenta y una direcciones, cincuenta escáneres nuevos, y dos ordenadores. Cuenta.",
  "goals": [
   "Comprueba lo lleno que está el ámbito del almacén.",
   "Haz sitio: amplía el ámbito `10.22.10.0` hasta `10.22.10.200` (la impresora en `.60` queda fuera).",
   "`BR2-WS03` vuelve a recibir una dirección. Sigue preguntando solo cada pocos segundos.",
   "Llega a él desde aquí para demostrarlo."
  ]
 },
 "s4-sc-labels": {
  "title": "Escenario: El switch sin nombres",
  "body": "Las descripciones del switch `SW-BR2` se han perdido. La próxima vez que alguien pregunte «¿en qué puerto está la impresora de etiquetas?», nadie lo sabrá. Tienes media hora de paz y tranquilidad. Úsala.\n\nEn la sucursal hay dos ordenadores, `BR2-WS03` y `BR2-WS07`, y la impresora de etiquetas `PRT-BR2` con la dirección `10.22.10.60`. El servidor DHCP conoce las direcciones MAC de los ordenadores, y el switch sabe en qué puerto están. La impresora está en el tercer puerto en uso. No toques el enlace ascendente.",
  "key": "Pon nombre a los puertos un día tranquilo. El día ruidoso los necesitarás.",
  "hint": "Compara el final de las direcciones MAC en las dos listas.",
  "goals": [
   "El puerto `Gi1/0/3` tiene la descripción del aparato que está enchufado ahí.",
   "El puerto `Gi1/0/7` también.",
   "El puerto de la impresora de etiquetas dice que es la impresora.",
   "La configuración está guardada, y no se ha apagado nada."
  ]
 },
 "s4-check": {
  "title": "Prueba de conocimientos: Servicios de red",
  "q": [
   [
    "Se llega a un servidor desde la central pero no desde la sucursal. ¿Qué compruebas en el servidor?",
    [
     "Sus rutas y su puerta de enlace, porque el camino de vuelta puede estar mal",
     "Su procesador",
     "Su nombre DNS",
     "Su licencia"
    ],
    "Tu paquete llega, pero la respuesta va por el camino equivocado."
   ],
   [
    "¿Por qué le das a un servicio un CNAME en lugar de usar el nombre del servidor?",
    [
     "El servicio puede mudarse sin cambios en los clientes",
     "Un CNAME es más rápido",
     "Un CNAME va cifrado",
     "Los registros A están obsoletos"
    ],
    "Cambias un registro, y todo el mundo lo sigue."
   ],
   [
    "Cambiaste un puerto en un switch, y tras un corte de luz ha vuelto el estado antiguo. ¿Qué faltaba?",
    [
     "`write memory`",
     "`no shutdown`",
     "`enable`",
     "`show running-config`"
    ],
    "Sin eso, el cambio vive solo en la configuración en marcha."
   ],
   [
    "Una captura muestra SYN, SYN, SYN del cliente, y nada del servidor. ¿Qué significa?",
    [
     "La pregunta llega, pero el servidor o su cortafuegos no responde",
     "El cable del cliente está roto",
     "La conexión está establecida",
     "El DNS está mal"
    ],
    "Estás grabando en el servidor, así que la red ha entregado los paquetes."
   ],
   [
    "¿Qué haces el día antes de mudar un servidor a una dirección nueva?",
    [
     "Bajar el TTL de su registro DNS",
     "Eliminar su registro DNS",
     "Reiniciar el servidor DNS",
     "Acortar el nombre"
    ],
    "Así los clientes olvidan la dirección antigua en unos minutos."
   ],
   [
    "¿Cómo averiguas en qué puerto de un switch está enchufado un ordenador?",
    [
     "Buscar su dirección MAC en `show mac address-table`",
     "Hacer ping al switch",
     "Leer el registro de eventos",
     "Mirar en el DNS"
    ],
    "El switch aprende en qué puerto ha visto cada dirección MAC."
   ],
   [
    "¿Qué ventaja tiene una reserva DHCP sobre una dirección escrita en el aparato?",
    [
     "El plan queda en un solo sitio, en el servidor",
     "Es más rápida",
     "Funciona sin red",
     "El aparato no necesita dirección MAC"
    ],
    "Nadie tiene que ir hasta el aparato para averiguarla o cambiarla."
   ],
   [
    "La luz del puerto está verde, pero la conexión va muy lenta. ¿Qué miras en el switch?",
    [
     "El contador de errores CRC de ese puerto",
     "El nombre del switch",
     "El número de VLAN",
     "La fecha"
    ],
    "Verde solo significa que hay algo conectado. El contador muestra cómo de bien."
   ],
   [
    "Todos los ordenadores de un edificio reciben la puerta de enlace equivocada. ¿Dónde lo reparas?",
    [
     "En las opciones del ámbito DHCP",
     "En cada ordenador",
     "En el archivo hosts",
     "En Active Directory"
    ],
    "Lo que todo el mundo recibe de un sitio se repara en un sitio."
   ],
   [
    "Has cambiado una opción DHCP. ¿Cuándo se entera un ordenador?",
    [
     "Cuando renueva su concesión, o después de `ipconfig /renew`",
     "Inmediatamente",
     "Nunca",
     "Después de una instalación nueva"
    ],
    "Vuelve a preguntar cuando ha pasado la mitad de la concesión, o cuando se lo dices."
   ]
  ]
 }
};
