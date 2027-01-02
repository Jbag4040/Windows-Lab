/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n2, es. The fields are explained at fill() in js/i18n.js.
export default {
 "n-ports": {
  "title": "Puertas con números",
  "body": "Una dirección IP te lleva al edificio. El **puerto** te dice a qué puerta llamar. Algunos los aprendiste en el capítulo de redes. El examen quiere la lista completa, y después de un año en el oficio te la sabrás de todos modos. Así que vamos a agruparlos según para qué sirven.\n\n**Archivos**: FTP 20 y 21, abierto y viejo. **SFTP** 22, la misma idea dentro de SSH. **TFTP** 69, diminuto y sin contraseña, lo usan switches y teléfonos para traer su software. **SMB** 445, las carpetas compartidas de Windows.\n\n**Hablar con una máquina**: SSH 22. **Telnet** 23, lo mismo sin cifrado, así que nunca más. **RDP** 3389, el escritorio de Windows.\n\n**Correo y web**: SMTP 25 entre servidores de correo. **SMTPS** 587, correo con cifrado. HTTP 80 y HTTPS 443.\n\n**Las tareas de la casa**: DNS 53. DHCP 67 (el servidor) y 68 (el cliente). **NTP** 123, la hora. **SNMP** 161 para las preguntas, y 162 para las alarmas que un dispositivo envía por su cuenta. **Syslog** 514, los mensajes de los dispositivos de red. LDAP 389 y, cifrado, **LDAPS** 636.\n\n**El resto**: Microsoft SQL Server 1433. **SIP** 5060, y cifrado 5061: hace sonar el teléfono.\n\nUna palabra sincera sobre el 587: la lista de CompTIA lo llama SMTPS. En la vida diaria, el 587 empieza sin cifrado y después cambia a él (STARTTLS), y el 465 está cifrado desde el primer byte. Para el examen, aprende el 587.\n\n## Cómo viaja\n\n**TCP** primero da la mano, lo cuenta todo, y vuelve a enviar lo que se perdió. Web, correo, archivos. **UDP** lanza los paquetes y no mira atrás. Llamadas, vídeo, DNS, hora. **ICMP** no tiene puertos: lleva los mensajes de la red misma, por ejemplo el ping. **GRE** es un túnel que envuelve un paquete en otro, sin cifrado. **IPsec** es el cifrado para ello. Tiene tres partes: **IKE** negocia las claves, **ESP** cifra el contenido, y **AH** solo demuestra que nadie ha cambiado nada.\n\n## ¿A quién?\n\n- **Unicast** (unidifusión): a uno. Casi todo.\n- **Broadcast** (difusión): a todos los de esta red. «¿Quién tiene esta dirección?» IPv6 se las arregla sin él.\n- **Multicast** (multidifusión): a todos los que lo han pedido, como un vídeo para cuarenta pantallas.\n- **Anycast**: al más cercano de muchos que comparten la misma dirección. Cuando preguntas a 8.8.8.8, contesta una máquina de tu parte del mundo."
 },
 "n-ports-match": {
  "title": "¿Qué número hay en la puerta?",
  "body": "Sin mirarlo. Aquí te puedes equivocar. Mejor aquí que allí.",
  "key": "Pregunta en el 161, grita en el 162.",
  "ask": "Puerto",
  "rows": [
   [
    "LDAP con cifrado",
    "636"
   ],
   [
    "Un dispositivo envía una alarma por SNMP",
    "162"
   ],
   [
    "Un switch escribe sus mensajes en un servidor de registros",
    "514"
   ],
   [
    "El reloj pregunta la hora",
    "123"
   ],
   [
    "El teléfono quiere sonar",
    "5060"
   ],
   [
    "Microsoft SQL Server",
    "1433"
   ],
   [
    "Un teléfono trae su software sin contraseña",
    "69"
   ],
   [
    "Se entrega el correo con cifrado",
    "587"
   ],
   [
    "Los archivos viajan dentro de SSH",
    "22"
   ]
  ]
 },
 "n-nmap": {
  "title": "Llama a todas las puertas",
  "body": "¿Qué puertas tiene abiertas un dispositivo? Puedes preguntar una por una con `Test-NetConnection`, o enviar a alguien que llame a todas: **Nmap**. No es parte de Windows, pero está instalado en `ADM01`. `nmap 10.20.10.60` prueba los puertos habituales.\n\nLa respuesta tiene tres palabras. **open**: ahí vive alguien. **closed**: el dispositivo contesta que no hay nadie en casa. **filtered**: ninguna respuesta, así que hay un firewall que se traga la pregunta.\n\n**Escanea solo lo que es tuyo.** Para el otro lado, un escaneo parece exactamente la primera hora de un ataque, porque lo es. En tu propia empresa, avisa a la gente de las alarmas antes de empezar.",
  "task": "La impresora `PRT-HQ` debería escuchar solo en el 80 y el 9100. Escanéala desde `ADM01`, encuentra la puerta que no tendría por qué estar abierta, y escribe su número en `C:\\Reports\\door.txt`.",
  "key": "Open, closed, filtered: sí, no y silencio.",
  "linux": "La misma herramienta con las mismas opciones. Nació allí.",
  "anatomy": [
   "llamar",
   "solo a estas puertas",
   "de este dispositivo"
  ]
 },
 "n-cables": {
  "title": "Cobre, vidrio y aire",
  "body": "Todo plan hermoso termina en un conector que no encaja. Esta página es la que vas a usar subido a una escalera.\n\n## Cobre\n\nEthernet es el estándar **802.3**, y su cable habitual es el **par trenzado**: ocho hilos finos, trenzados contra las interferencias, con un conector **RJ45**. El pequeño de los teléfonos antiguos es **RJ11**. La categoría 5e lleva 1 gigabit. La categoría 6 lleva 10 gigabits hasta unos 55 metros, y la **6a** a lo largo de los **100 metros** completos. La categoría 8 llega a 40 gigabits, pero solo 30 metros, dentro de un centro de datos.\n\nEl cable **coaxial** tiene un hilo grueso en el centro y una malla alrededor. Es el cable de la televisión, con un conector **tipo F** que se enrosca, o un conector **BNC** que se gira, que encontrarás en cámaras antiguas. El cable **twinaxial** tiene dos hilos en el centro. Como **DAC** (direct attach copper) viene con un módulo fijo en cada extremo, conecta dos aparatos en racks vecinos, y cuesta poco.\n\nEn el espacio sobre el techo por donde circula el aire, el **plenum**, un cable ardiendo enviaría su humo a todas las habitaciones. Allí necesitas cable **con clasificación plenum**. Cuesta más, y el inspector de incendios pregunta por él. En todos los demás sitios vale el que no es plenum.\n\n## Vidrio\n\nLa fibra **monomodo** (single-mode) tiene un núcleo muy fino, usa un láser, y llega a muchos kilómetros. La cubierta suele ser amarilla. La **multimodo** tiene un núcleo más grueso, una luz más barata, y llega a unos cientos de metros, dentro de un edificio. La cubierta es naranja, aguamarina o verde. Las dos no se mezclan.\n\nLos conectores: **SC** es cuadrado y hace clic cuando lo empujas. **LC** es pequeño, dos de ellos uno al lado del otro, y hoy el habitual. **ST** es redondo y gira como una bayoneta. **MPO** es ancho y lleva 8, 12 o más fibras a la vez.\n\n## El módulo de en medio\n\nUn **transceptor** es la pequeña pieza de metal que metes en el switch, y que convierte la electricidad en luz. **SFP** es 1 gigabit, SFP+ son 10. **QSFP** tiene cuatro carriles a la vez, y por tanto 40 o 100. La mayoría habla Ethernet, algunos hablan **Fibre Channel**, el idioma del almacenamiento SAN, y los dos tienen el mismo aspecto. Lee la etiqueta.\n\n## Aire\n\n**802.11** es el wifi. La red **celular** es la de los teléfonos, una buena segunda línea cuando la excavadora ha encontrado la primera. El **satélite** llega al barco y a la granja. Pero un satélite clásico está tan lejos que cada respuesta necesita más de medio segundo. Los que vuelan bajo son mucho más rápidos."
 },
 "n-plugs-match": {
  "title": "¿Qué necesito de la caja?",
  "body": "Estás en la escalera, y alguien abajo te va pasando cosas.",
  "key": "Mono es lejos, multi es cerca.",
  "ask": "Pieza",
  "rows": [
   [
    "Dos racks uno al lado del otro, 10 gigabits, lo más barato posible",
    "DAC"
   ],
   [
    "Doce fibras en un conector",
    "MPO"
   ],
   [
    "Un pequeño conector doble para fibra, hoy el habitual",
    "LC"
   ],
   [
    "Un conector de fibra redondo que se gira",
    "ST"
   ],
   [
    "Cuatro kilómetros hasta el edificio siguiente",
    "Fibra monomodo"
   ],
   [
    "La televisión por cable",
    "Tipo F"
   ],
   [
    "Cable en el techo por donde circula el aire",
    "Cable con clasificación plenum"
   ],
   [
    "Un módulo con cuatro carriles para 40 gigabits",
    "QSFP"
   ],
   [
    "Un teléfono antiguo",
    "RJ11"
   ]
  ]
 },
 "n-subnets": {
  "title": "Cortar la tarta",
  "body": "Una dirección IPv4 es un número de 32 bits, y la escribimos como cuatro números solo porque la gente no sabe leer 32 bits. La máscara dice dónde acaba la calle y dónde empieza el número de la casa. `/24` significa: los primeros 24 bits son la calle.\n\n## Quién puede usar qué\n\nLas **direcciones públicas** existen una sola vez en el mundo, y alguien las alquila. Las **direcciones privadas** las puede usar cualquiera, y ningún router de internet las reenvía. El documento **RFC 1918** nombra tres: `10.0.0.0/8`, `172.16.0.0/12` (o sea, de 172.16 a 172.31), y `192.168.0.0/16`.\n\n**APIPA**, 169.254.x.x, es lo que se da un ordenador a sí mismo cuando no contesta ningún servidor DHCP. **Loopback** o **localhost**, 127.0.0.1, es el ordenador mismo.\n\n## Clases: historia con un sitio en el examen\n\nAntes, solo el primer número decidía lo grande que era una red. **Clase A**: de 1 a 126, máscara /8. **Clase B**: de 128 a 191, /16. **Clase C**: de 192 a 223, /24. **Clase D**: de 224 a 239, para multicast. **Clase E**: de 240 a 255, para experimentos. Falta el 127 porque es el loopback. Nadie construye así hoy, y la gente sigue diciendo «una clase C» cuando quiere decir un /24.\n\n## La manera moderna\n\n**CIDR** tiró las clases a la basura: la máscara puede ser cualquiera, escrita con una barra. Y **VLSM** significa que los trozos de una red pueden tener tamaños distintos. Un trozo grande para la oficina, y uno diminuto para la línea entre dos routers.\n\n| Máscara | Con puntos | Direcciones | Utilizables |\n| --- | --- | --- | --- |\n| /24 | 255.255.255.0 | 256 | 254 |\n| /25 | 255.255.255.128 | 128 | 126 |\n| /26 | 255.255.255.192 | 64 | 62 |\n| /27 | 255.255.255.224 | 32 | 30 |\n| /28 | 255.255.255.240 | 16 | 14 |\n| /29 | 255.255.255.248 | 8 | 6 |\n| /30 | 255.255.255.252 | 4 | 2 |\n\n## El truco para el examen\n\nResta a 256 el número interesante de la máscara. Ese es el **paso**. Ejemplo: `10.20.0.77/27`. La máscara termina en 224, y 256 − 224 = 32. Así que las redes empiezan en 0, 32, 64, 96. El 77 vive entre 64 y 96. La red es `10.20.0.64`, el broadcast es la última antes de la red siguiente, `10.20.0.95`, y todo lo de en medio es de los dispositivos: de `.65` a `.94`.\n\nEscribe la tabla en el papel que te dan, antes de mirar la primera pregunta. Son dos minutos, y se pagan solos cinco veces."
 },
 "n-step": {
  "title": "El paso",
  "body": "Ahora tú. Un ordenador tiene la dirección `10.20.0.200/28`, y alguien quiere saber quiénes son sus vecinos. Necesitas cuatro números: la red, la primera dirección utilizable, la última dirección utilizable, y el broadcast.\n\nLa máscara `/28` termina en 240. Así que el paso es 256 − 240 = 16. Cuenta hacia arriba de 16 en 16 hasta pasar de 200. El último antes de eso es tu red. El broadcast es uno antes de la red siguiente.\n\nPowerShell puede contar por ti, pero hazlo una vez de cabeza. En el examen no hay PowerShell.",
  "task": "Calcula las cuatro direcciones de `10.20.0.200/28`, y escríbelas en `C:\\Reports\\subnet.txt`, una por línea: `Network: ...`, `First: ...`, `Last: ...`, `Broadcast: ...`.",
  "key": "256 menos la máscara es el paso.",
  "linux": "`ipcalc 10.20.0.200/28` da la respuesta, y no enseña nada.",
  "anatomy": [
   "el paso: 16",
   "192, el último comienzo antes de 200",
   "207, el broadcast"
  ]
 },
 "n-vlsm": {
  "title": "Cuatro invitados, una tarta",
  "body": "La central recibe una red nueva, `10.20.40.0/24`, y cuatro grupos quieren un trozo. La oficina tiene 100 dispositivos, el almacén 50, las cámaras 20, y la línea entre dos routers necesita exactamente 2.\n\nCon trozos iguales no funciona: cuatro veces `/26` da 62 a cada uno, y la oficina no cabe. Así que cortas trozos de **distinto tamaño**, y eso es VLSM. La regla que te salva: **empieza por el más grande**. Entonces cada trozo empieza solo en un número correcto, y nada se solapa.\n\nPara cada grupo, toma la máscara más pequeña que sea lo bastante grande. Cuenta las direcciones utilizables: siempre se pierden dos, una para la red y otra para el broadcast. Así que 100 dispositivos necesitan un `/25`, que tiene 126.",
  "task": "Escribe el plan en `C:\\Reports\\plan.txt`, una línea para cada grupo: `Office: 10.20.40.0/25`, y de la misma forma `Warehouse`, `Cameras` y `Line`. Cada trozo tiene que ser lo más pequeño posible, estar dentro de `10.20.40.0/24`, y no solaparse con ninguno de los otros.",
  "key": "El trozo más grande primero.",
  "linux": "`ipcalc` con `--split` hace el mismo trabajo.",
  "anatomy": [
   "126 sitios, para los 100",
   "empieza donde termina el primero",
   "exactamente dos sitios, para una línea"
  ]
 },
 "n-kind-match": {
  "title": "¿Qué clase de dirección es esta?",
  "body": "Una mirada a los primeros números, y ya sabes mucho de una dirección.",
  "key": "De 172.16 a 172.31, y ni uno más.",
  "ask": "Clase",
  "rows": [
   [
    "172.20.4.9",
    "Privada (RFC 1918)"
   ],
   [
    "169.254.18.200",
    "APIPA, no contestó ningún servidor DHCP"
   ],
   [
    "127.0.0.1",
    "Loopback, el ordenador mismo"
   ],
   [
    "172.33.0.5",
    "Pública"
   ],
   [
    "239.1.1.10",
    "Clase D, multicast"
   ],
   [
    "10.20.0.64/27",
    "La red misma, no un dispositivo"
   ],
   [
    "10.20.0.95/27",
    "Broadcast"
   ]
  ],
  "after": "`172.33.0.5` es la trampa. El rango privado de 172 termina en 31, y todo lo que está por encima es una dirección pública corriente que pertenece a alguien."
 },
 "n-modern": {
  "title": "La red como archivo de texto",
  "body": "Durante treinta años, cambiar una red significaba: iniciar sesión en cuarenta dispositivos, uno tras otro, y escribir lo mismo. En el número 23 te equivocas al teclear. Todas las palabras modernas de esta página son respuestas distintas a este único dolor.\n\n**SDN**, redes definidas por software, separa el pensar del transportar. Un controlador conoce la red entera y decide. Los dispositivos solo hacen lo que se les dice.\n\n**SD-WAN** hace esto para las líneas entre tus oficinas. **Conoce las aplicaciones** (application-aware): la videollamada toma la línea buena, la copia de seguridad la barata. Es **independiente del transporte** (transport-agnostic): fibra, cable o red celular, le da igual. Tiene **administración central de directivas**. Y con el **aprovisionamiento sin intervención** (zero-touch provisioning), alguien en la sucursal enchufa una caja, se toma un café, y la caja trae su configuración ella sola.\n\n**VXLAN** empaqueta las tramas de una VLAN en paquetes normales, para que una red pueda extenderse por dos centros de datos (**interconexión de centros de datos**). Esto se llama **encapsulación de capa 2**. También resuelve un problema de cuentas: solo hay 4094 VLAN, y 16 millones de VXLAN.\n\n## No te fíes de nadie, con educación\n\nEn una red de **confianza cero** (zero trust), «ya está dentro del edificio» no es un argumento. Se comprueba cada acceso: ¿quién eres, con qué dispositivo, y lo permiten tus reglas? Eso es **autenticación basada en directivas**, después **autorización**, después **mínimo privilegio**: recibes exactamente lo que necesitas. **SASE** lleva la red y su seguridad juntas a la nube, para que quien está en casa pase por delante del mismo guardia que quien está en la oficina. **SSE** es solo la mitad de la seguridad.\n\n## Infraestructura como código\n\nCon **IaC**, la configuración no está en los dispositivos. Está en archivos, y un programa lleva los dispositivos al estado que describen los archivos. Un **playbook** describe los pasos, una **plantilla** el formulario con campos vacíos, y los dos son **tareas reutilizables**. Un **inventario dinámico** le pregunta a la propia red qué dispositivos existen. Las actualizaciones van igual, en todos los dispositivos, en el mismo orden.\n\nLa ventaja silenciosa es el **cumplimiento**: puedes comparar. Si un dispositivo es distinto de su archivo, alguien lo cambió a mano. Eso es la **deriva de configuración**, y siempre ocurrió un viernes.\n\nLos archivos viven en el **control de código fuente**, como Git: un **repositorio central** con **control de versiones**, para que veas quién cambió qué, y por qué. Pruebas algo en una **rama** propia. Si dos personas cambiaron la misma línea, el sistema avisa de un **conflicto**, en vez de dejar que gane en silencio el último."
 },
 "n-v6": {
  "title": "Más direcciones que arena",
  "body": "IPv4 tiene unos cuatro mil millones de direcciones, y se han acabado. Por este **agotamiento de direcciones** se esconde tu oficina detrás de una sola dirección pública. **IPv6** tiene 128 bits, tantas direcciones que nadie tiene que volver a contar. Lo conociste en el curso básico. Aquí está lo que añade el examen: ¿cómo viven juntos el mundo viejo y el nuevo?\n\n- **Pila doble** (dual stack): cada dispositivo tiene los dos, y usa IPv6 si el otro lado sabe. La manera más sencilla, y la más frecuente.\n- **Tunelización**: los paquetes IPv6 viajan dentro de paquetes IPv4 por una parte de la red que no conoce IPv6.\n- **NAT64**: un traductor entre los dos. Un dispositivo que solo tiene IPv6 puede llegar a un servidor que solo tiene IPv4.\n\nCómo se lee una: `2001:db8:20::30`. Ocho grupos de cuatro caracteres cada uno. Los ceros al principio de un grupo se omiten, y **una sola vez** una fila de grupos de ceros puede convertirse en `::`. Dos veces sería un acertijo.\n\nLo que te vas a encontrar: `fe80::` es la dirección **de enlace local** que tiene todo dispositivo IPv6, incluso sin una red a su alrededor. `2000::/3` son las públicas, `fd00::/8` las privadas, `::1` es el loopback, y `ff02::1` habla a todos los de esta línea, ya que no hay broadcast.\n\nY una advertencia de la práctica. Windows tiene IPv6 encendido. Si solo proteges y supervisas IPv4, hay una segunda red en tu edificio, y es la que nadie está mirando."
 },
 "n-template": {
  "title": "Doce puertos, una frase",
  "body": "El lunes llega un switch nuevo, y alguien te ha enviado una lista con sus doce puertos. Podrías teclear 36 líneas. O escribes la frase una vez, con huecos, y dejas que la lista rellene los huecos. Eso es una **plantilla**, y es la idea entera de la infraestructura como código en su forma más pequeña.\n\n`Import-Csv` lee la lista. Para cada fila, un texto con `$($_.Port)` y compañía se convierte en tres líneas de configuración. En un texto con comillas dobles, el acento grave seguido de la letra n empieza una línea nueva.\n\nSi mañana alguien quiere otra VLAN para las cámaras, cambias **la lista**, no el switch, y lo ejecutas otra vez. Y el archivo va al control de versiones, junto a la persona que sabe explicarlo.",
  "task": "Mira `C:\\Reports\\ports.csv`. Crea a partir de él `C:\\Reports\\switch.cfg`: para cada fila, las tres líneas `interface Gi1/0/<Port>`, ` description <Name>` y ` switchport access vlan <Vlan>`.",
  "key": "Cambia la lista, no el dispositivo.",
  "linux": "Ansible con una plantilla Jinja2 es la versión para mayores.",
  "anatomy": [
   "la lista",
   "la frase con huecos",
   "un hueco",
   "la configuración terminada"
  ]
 },
 "n-modern-match": {
  "title": "Palabras del folleto de ventas",
  "body": "Un vendedor usa todas estas en una sola frase. Tú sabes lo que quiere decir.",
  "key": "SSE es SASE sin la red.",
  "ask": "Palabra",
  "rows": [
   [
    "Una caja en la sucursal que se configura sola cuando la enchufas",
    "Aprovisionamiento sin intervención"
   ],
   [
    "Una VLAN que llega a dos centros de datos",
    "VXLAN"
   ],
   [
    "Red y seguridad juntas, desde la nube",
    "SASE"
   ],
   [
    "Alguien cambió un dispositivo a mano, y ya no encaja con su archivo",
    "Deriva de configuración"
   ],
   [
    "IPv4 e IPv6 al mismo tiempo en cada dispositivo",
    "Pila doble"
   ],
   [
    "Un dispositivo que solo tiene IPv6 llega a un viejo servidor IPv4",
    "NAT64"
   ],
   [
    "El programa le pregunta a la red qué dispositivos existen",
    "Inventario dinámico"
   ],
   [
    "Un cerebro decide, los dispositivos solo transportan",
    "SDN"
   ]
  ]
 },
 "n2-check": {
  "title": "Prueba de conocimientos: puertas, cables y direcciones",
  "q": [
   [
    "¿Qué puerto usa un dispositivo para enviar por su cuenta una alarma SNMP?",
    [
     "162",
     "161",
     "514",
     "123"
    ],
    "El 161 es para las preguntas, el 162 para las traps."
   ],
   [
    "Un switch viejo se administra por el puerto 23. ¿Por qué tiene que cambiar eso?",
    [
     "Telnet envía la contraseña sin cifrar",
     "Telnet solo permite un usuario a la vez",
     "El puerto 23 está reservado a servidores de correo",
     "Todos los switches bloquean Telnet"
    ],
    "SSH en el puerto 22 hace lo mismo, con cifrado."
   ],
   [
    "¿Qué parte de IPsec cifra el contenido?",
    [
     "ESP",
     "AH",
     "IKE",
     "GRE"
    ],
    "AH solo demuestra que no se ha cambiado nada, e IKE negocia las claves."
   ],
   [
    "Muchos servidores de todo el mundo comparten la dirección 8.8.8.8, y contesta el más cercano. ¿Qué es esto?",
    [
     "Anycast",
     "Multicast",
     "Broadcast",
     "Unicast"
    ],
    "A cualquiera de ellos, normalmente el más cercano."
   ],
   [
    "¿Qué protocolo encaja MEJOR con una llamada de voz en directo?",
    [
     "UDP",
     "TCP",
     "FTP",
     "SMB"
    ],
    "Una palabra que llega dos segundos tarde no vale nada. Así que no la envíes otra vez."
   ],
   [
    "Un escaneo da el puerto 3389 como «filtered». ¿Qué significa?",
    [
     "No llegó respuesta, probablemente un firewall",
     "El servicio contestó y está sano",
     "El ordenador rechazó la conexión",
     "Ese número de puerto no existe"
    ],
    "Closed sería un no claro. Filtered es silencio."
   ],
   [
    "Necesitas 10 gigabits por cobre y los 100 metros completos. ¿Cuál es el cable correcto más barato?",
    [
     "Categoría 6a",
     "Categoría 5e",
     "Categoría 6",
     "Categoría 8"
    ],
    "La categoría 6 solo llega a unos 55 metros a esta velocidad, y la categoría 8 solo a 30."
   ],
   [
    "Dos edificios están a cuatro kilómetros. ¿Qué tiendes?",
    [
     "Fibra monomodo",
     "Fibra multimodo",
     "Cobre de categoría 8",
     "Cable twinaxial"
    ],
    "La multimodo llega a unos cientos de metros."
   ],
   [
    "¿Por qué quiere el inspector del edificio cable plenum sobre el techo?",
    [
     "Suelta menos humo y veneno en un incendio",
     "Lleva los datos más deprisa por el aire caliente",
     "Está mejor protegido contra ratones y polvo",
     "No molesta a la radio de las lámparas"
    ],
    "El aire de allí llega a todas las habitaciones, y el humo también llegaría."
   ],
   [
    "¿Qué conector lleva doce fibras a la vez?",
    [
     "MPO",
     "LC",
     "SC",
     "ST"
    ],
    "La M es de multi-fiber."
   ],
   [
    "¿A qué red pertenece 10.20.0.77/27?",
    [
     "10.20.0.64",
     "10.20.0.32",
     "10.20.0.72",
     "10.20.0.96"
    ],
    "256 − 224 = 32. Las redes empiezan en 0, 32, 64, 96."
   ],
   [
    "Necesitas una red para 50 dispositivos y quieres desperdiciar lo menos posible. ¿Qué máscara?",
    [
     "/26",
     "/25",
     "/27",
     "/28"
    ],
    "/27 tiene 30 direcciones utilizables, /26 tiene 62."
   ],
   [
    "¿Cuál de estas es una dirección privada?",
    [
     "172.31.4.2",
     "172.32.4.2",
     "192.169.1.1",
     "11.0.0.5"
    ],
    "El rango privado de 172 termina en 31."
   ],
   [
    "¿Cuántas direcciones utilizables tiene un /29?",
    [
     "6",
     "8",
     "14",
     "2"
    ],
    "Ocho menos la red y el broadcast."
   ],
   [
    "Un ordenador muestra 169.254.7.12. ¿Qué ha pasado?",
    [
     "No contestó ningún servidor DHCP",
     "El servidor DNS está caído",
     "La puerta de enlace ha cambiado",
     "La dirección está usada dos veces"
    ],
    "APIPA: el ordenador se dio una dirección a sí mismo."
   ],
   [
    "¿Qué permite VLSM?",
    [
     "Subredes de distinto tamaño en una red",
     "La misma dirección en dos ordenadores a la vez",
     "VLAN con más de 4094 números",
     "Direcciones sin ninguna máscara de subred"
    ],
    "El trozo grande para la oficina, el diminuto para la línea."
   ],
   [
    "¿Qué significa independiente del transporte (transport-agnostic) en SD-WAN?",
    [
     "Funciona sobre cualquier tipo de línea",
     "Lleva solo el tráfico de voz",
     "No necesita router en la sucursal",
     "No cifra nada por el camino"
    ],
    "Fibra, cable, red celular: le da igual."
   ],
   [
    "Un dispositivo es distinto de la configuración del repositorio porque alguien lo cambió a mano. ¿Cómo se llama esto?",
    [
     "Deriva de configuración",
     "Agotamiento de direcciones",
     "Conflicto de versiones",
     "Inventario dinámico"
    ],
    "Un conflicto son dos cambios de la misma línea en los archivos."
   ],
   [
    "¿Qué problema resuelve VXLAN con su número de 24 bits?",
    [
     "Solo hay 4094 VLAN normales",
     "Hay muy pocas direcciones MAC",
     "Una trama está limitada a 1500 bytes",
     "Las direcciones IPv4 están agotadas"
    ],
    "Con 24 bits hay unos 16 millones."
   ],
   [
    "Un dispositivo que solo tiene IPv6 tiene que llegar a un servidor que solo tiene IPv4. ¿Qué hace falta?",
    [
     "NAT64",
     "Pila doble",
     "APIPA",
     "SSE"
    ],
    "Pila doble significaría que el dispositivo tiene los dos."
   ],
   [
    "¿Cuál de estas es una forma corta correcta de 2001:0db8:0000:0000:0000:0000:0020:0030?",
    [
     "2001:db8::20:30",
     "2001:db8::2:3",
     "2001:db8:::20:30",
     "21:db8::20:30"
    ],
    "Solo se pueden quitar los ceros al principio de un grupo, y los dos puntos dobles pueden aparecer una vez."
   ],
   [
    "¿Qué significa confianza cero para un portátil dentro de la oficina?",
    [
     "Se comprueba como uno de fuera",
     "Puede abrirlo todo",
     "Está bloqueado hasta el día siguiente",
     "No necesita contraseña en la oficina"
    ],
    "El edificio no es un argumento."
   ]
  ]
 }
};
