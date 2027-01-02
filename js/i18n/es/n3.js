/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n3, es. The fields are explained at fill() in js/i18n.js.
export default {
 "n-routing": {
  "title": "Cómo elige un router",
  "body": "Un router es un guardia de tráfico con muy poca memoria. Mira la dirección de destino de un paquete, mira en su tabla, envía el paquete al siguiente cruce, y lo olvida. Así que todo depende de la tabla. ¿De dónde sale?\n\n**Enrutamiento estático**: una persona apunta los caminos. Nada ocurre por sorpresa, y nada se repara solo tampoco. Adecuado para una red pequeña, y para la única salida a internet.\n\n**Enrutamiento dinámico**: los routers hablan entre ellos, y encuentran un camino nuevo cuando se rompe una línea.\n\n- **OSPF**: dentro de una empresa, para routers de cualquier fabricante. Cada router conoce el mapa entero, y calcula el mejor camino a partir de la velocidad de las líneas.\n- **EIGRP**: también dentro de una empresa, de Cisco. Rápido, y se encuentra sobre todo donde todo es de Cisco.\n- **BGP**: entre empresas y proveedores. Mantiene unido internet. No pregunta por el camino más rápido, sino por el que permiten los contratos.\n\n## Tres preguntas, en este orden\n\nVarias entradas pueden encajar con una dirección. El router decide así:\n\n- **1. El prefijo más largo.** Gana la señal más exacta. Para 10.22.10.5, una entrada de `10.22.10.0/24` gana a una de `10.0.0.0/8`, diga lo que diga lo demás. La **ruta predeterminada**, `0.0.0.0/0`, es la menos exacta de todas, y por eso es la última esperanza.\n- **2. La distancia administrativa.** Para la misma red, ¿de quién te fías más? Gana el número pequeño. Conectada directamente 0, estática 1, BGP de fuera 20, EIGRP 90, OSPF 110.\n- **3. La métrica.** Si el mismo protocolo conoce dos caminos, gana el más barato.\n\nLa gente mezcla esto en el examen porque empieza por la segunda pregunta. Empieza siempre por la longitud.\n\n## Cómo se lee\n\n`show ip route` enumera la tabla. La letra del principio te dice la fuente: **C** conectada, **S** estática, **O** OSPF, **D** EIGRP, **B** BGP. En los corchetes `[110/2]` están la distancia administrativa y la métrica. Y `Gateway of last resort` es el camino para todo lo que no está en la lista. Si pone «not set», aquí se acaba internet."
 },
 "n-route-add": {
  "title": "Falta una señal",
  "body": "El equipo de redes ha puesto un router nuevo en el rack, `RTR-HQ`. Todavía no tiene tráfico, y eso es un lujo: puedes aprender con él. Llegas a él como al switch, con `ssh netadmin@RTR-HQ`.\n\nPuede llegar a la sucursal, porque aprendió ese camino de su vecino por OSPF. Pero a los clientes de la central, `10.20.10.0/24`, no los conoce. Así que envía los paquetes para ellos a internet, su último recurso, y allí nadie se siente responsable. Que falte una señal no significa «no hay camino». Significa **el camino equivocado**.\n\n`ip route` escribe una señal: la red, su máscara, y el siguiente router del camino. El siguiente router no es el destino. Es el próximo cruce.",
  "task": "En `RTR-HQ`, mira la tabla de rutas, y haz ping a `10.20.10.14`. Añade una ruta estática a `10.20.10.0/24` por `10.20.0.1`. Haz ping otra vez hasta que conteste, guarda con `write memory`, y sal.",
  "key": "Sin entrada significa: se lo lleva la ruta predeterminada.",
  "linux": "`ip route add 10.20.10.0/24 via 10.20.0.1`",
  "anatomy": [
   "escribir una señal",
   "hacia esta red",
   "con esta máscara",
   "pregunta después a este router"
  ]
 },
 "n-ad-match": {
  "title": "¿Qué camino toma el paquete?",
  "body": "Un router conoce cuatro caminos. **A**: `10.0.0.0/8`, estática. **B**: `10.22.0.0/16`, OSPF, métrica 20. **C**: `10.22.10.0/24`, OSPF, métrica 300. **D**: `0.0.0.0/0`, estática. ¿Adónde envía cada paquete?",
  "key": "Longitud, luego confianza, luego coste.",
  "ask": "Entrada",
  "rows": [
   [
    "A 10.22.10.9",
    "C, gana la señal más exacta"
   ],
   [
    "A 10.22.50.9",
    "B, el /16 es la más larga que encaja"
   ],
   [
    "A 10.99.1.1",
    "A, solo encaja el /8"
   ],
   [
    "A 198.51.100.7",
    "D, no encaja nada más"
   ],
   [
    "A 10.22.10.9, con el vecino del camino C muerto",
    "B, porque C ha salido de la tabla"
   ]
  ],
  "after": "Para el primer paquete, la entrada C tiene la peor métrica de todas, y aun así gana. La métrica solo se pregunta cuando dos entradas tienen la misma longitud y la misma fuente."
 },
 "n-nat": {
  "title": "Una dirección para todos",
  "body": "Tu oficina tiene 200 ordenadores y una dirección pública. Así que el router del borde hace algo que nadie planeó en 1981: escribe un remitente distinto en cada carta. Eso es **NAT**, traducción de direcciones de red.\n\nEn la forma sencilla, una dirección de dentro recibe una dirección de fuera. La forma que todos tienen en casa es **PAT**, traducción de direcciones por puerto: todos comparten **una** dirección, y el router los distingue por el puerto. En su cuaderno pone: el puerto 1024 es el navegador de Maria, el puerto 1025 es la impresora del señor Novak. Cuando llega la respuesta, mira a quién pertenece. Cisco llama a esto **overload**, y no significa que nada esté sobrecargado.\n\nUna consecuencia que sorprende a los principiantes: desde fuera, nadie puede empezar una conversación con un ordenador de dentro, porque no hay entrada en el cuaderno. Esto te protege un poco. No es un firewall, y no sustituye a ninguno.\n\n## Una puerta de enlace que no muere\n\nCada ordenador conoce exactamente una puerta de enlace predeterminada. Si ese router muere, un segundo en el armario no sirve de nada, porque nadie lo conoce. Un **FHRP** (protocolo de redundancia del primer salto, por ejemplo HSRP o VRRP) lo resuelve: dos routers comparten una tercera dirección que no es de ninguno de los dos, la **IP virtual** (VIP). Los ordenadores usan la VIP. Un router contesta por ella, el otro escucha si su compañero todavía respira. Si no, toma el relevo en pocos segundos.\n\n## Un cable, muchas redes\n\nUn router tiene pocos puertos, y tú tienes muchas VLAN. Con **subinterfaces** cortas un puerto en varios: `Gi0/0.30` pertenece a la VLAN 30, y tiene su propia dirección. El cable lleva todas las VLAN con sus etiquetas, como troncal. La gente lo llama «router on a stick» (router en un palo), y cuando lo has dibujado una vez, sabes por qué."
 },
 "n-stick": {
  "title": "Una red para las cámaras",
  "body": "Las cámaras están en la misma red que los ordenadores de la oficina. Una cámara tiene software de un fabricante del que nunca has oído hablar, y su última actualización fue en 2021. Recibe una habitación propia: la VLAN 30, con la red `10.20.30.0/24`.\n\nNecesitas dos cosas. En el **switch** `SW-CORE`: la VLAN existe, tiene nombre, y el puerto de la cámara pertenece a ella. En el **router** `RTR-HQ`: una **subinterfaz** `Gi0/0.30` con la etiqueta 30 y la dirección que será la puerta de enlace de las cámaras.\n\nEn el router importa el orden: primero `encapsulation dot1Q 30`, y después la dirección. Al revés se niega, porque una subinterfaz sin etiqueta no sabe a quién pertenece.",
  "task": "En `SW-CORE`, crea la VLAN 30 con el nombre `CAMERAS`, mete en ella el puerto `Gi1/0/10`, y guarda. En `RTR-HQ`, crea `Gi0/0.30` con la etiqueta 30 y la dirección `10.20.30.1/24`, compruébalo con `show ip interface brief`, y guarda.",
  "key": "Primero la etiqueta, después la dirección.",
  "linux": "`ip link add link eth0 name eth0.30 type vlan id 30`",
  "anatomy": [
   "una rebanada del puerto",
   "para tramas con esta etiqueta",
   "la puerta de enlace de esta red"
  ]
 },
 "n-pat": {
  "title": "Todos por una puerta",
  "body": "`RTR-HQ` tiene una línea a internet, `Gi0/2`, con la dirección pública `203.0.113.10`. Ahora los servidores y los clientes deben salir por ella, todos con esa única dirección. Eso es PAT, y necesita tres frases.\n\n¿**Quién** puede ser traducido? Lo dice una lista de acceso: `access-list 1 permit 10.20.0.0 0.0.255.255`. El segundo número es una **máscara wildcard**, una máscara vuelta del revés: 0 significa «tiene que ser igual», 255 significa «me da igual».\n\n¿**Dónde** está dentro, y dónde está fuera? `ip nat inside` en el puerto hacia la empresa, `ip nat outside` en el que va a internet. Si olvidas uno de ellos, no pasa nada, y ningún mensaje te lo dice. ¿**Qué** hay que hacer? `ip nat inside source list 1 interface Gi0/2 overload`: todos los de la lista 1 reciben la dirección de este puerto, y muchos a la vez.",
  "task": "Configura PAT en `RTR-HQ`: la lista 1 permite `10.20.0.0/16`, `Gi0/0` es dentro, `Gi0/2` es fuera, y todos salen con la dirección de `Gi0/2`. Mira `show ip nat translations`, y guarda.",
  "key": "Quién, dónde, qué. Y un puerto para cada lado.",
  "linux": "`nft add rule nat postrouting oif eth2 masquerade`",
  "anatomy": [
   "quién",
   "dónde",
   "traduce a los de la lista",
   "todos a esta única dirección"
  ]
 },
 "n-vip": {
  "title": "La dirección que no es de nadie",
  "body": "Un segundo router, `10.20.0.252`, está junto a `RTR-HQ` y ya espera. Ahora los dos van a compartir la dirección `10.20.0.254`. Los ordenadores la usarán como puerta de enlace, y sobrevivirá a la muerte de cualquiera de los dos routers.\n\nEn Cisco esto es HSRP, y el comando es `standby`. `standby 1 ip 10.20.0.254` nombra la dirección compartida del grupo 1. `standby 1 priority 110` dice cuánto quiere ser jefe este router: el vecino tiene 100, y gana el número más alto.\n\nY luego la palabrita que la gente olvida: `standby 1 preempt`. Sin ella, un router que estuvo fuera se queda educadamente en segunda fila cuando vuelve, incluso con la prioridad más alta. Con ella, recupera su sitio.",
  "task": "Configura el grupo HSRP 1 en `Gi0/0` de `RTR-HQ`: dirección virtual `10.20.0.254`, prioridad 110, con preempt. `show standby brief` tiene que decir que este router es Active. Guarda.",
  "key": "Los clientes conocen la VIP, y nunca los routers.",
  "linux": "`keepalived` lo hace con VRRP, el estándar abierto para la misma idea.",
  "anatomy": [
   "la dirección compartida",
   "lo quiero más que el otro",
   "y me lo vuelvo a quedar"
  ]
 },
 "n-switching": {
  "title": "Lo que un switch tiene en la cabeza",
  "body": "Ya has hablado con un switch. Aquí está lo que piensa todo el día, con las palabras del examen.\n\n**VLAN.** La lista de todas las VLAN es la **base de datos de VLAN**. Un número que no está en ella no existe, aunque un puerto le pertenezca. Un **puerto de acceso** pertenece a una VLAN. Un **troncal** (trunk) lleva muchas, y cada trama recibe una pequeña etiqueta con su número. La etiqueta es el estándar **802.1Q**. Una VLAN viaja sin etiqueta: la **VLAN nativa**. Tiene que ser la misma en los dos extremos. Si no, las tramas de una red llegan sin ruido a otra, y es uno de los fallos más extraños que verás nunca.\n\n**El teléfono de la mesa.** Una toma, dos aparatos: el teléfono, y el ordenador enchufado en él. El puerto recibe una VLAN de datos y una **VLAN de voz**. El teléfono se entera de su número por el switch, y sus llamadas tienen carril propio.\n\n**Una dirección para una VLAN.** Un puerto de switch no tiene dirección IP. Pero una **interfaz virtual de switch** (SVI) sí. `interface vlan 99` con una dirección es la manera de llegar al switch mismo. En un switch de capa 3, las SVI son las puertas de enlace de las redes, y no hace falta ningún router entre ellas.\n\n**Dos cables para una tarea.** La **agregación de enlaces** junta varias líneas en una. LACP es el protocolo con el que se ponen de acuerdo los dos lados. Ganas velocidad, y si se rompe una línea, siguen las otras. Todos los miembros tienen que tener exactamente los mismos ajustes, o el que es distinto queda suspendido.\n\n**Velocidad y dúplex.** Deja los dos lados en automático. Si un lado está fijo en dúplex completo y el otro adivina, adivina medio. Entonces la línea funciona, y es horrible.\n\n## El árbol\n\nDos líneas entre dos switches, sin agrupar, son un círculo. Un broadcast da vueltas en él para siempre, se duplica en cada vuelta, y a los pocos segundos el edificio entero está muerto. **Spanning tree** lo impide. Los switches eligen un jefe, el **puente raíz** (root bridge), y bloquean toda línea que cerraría un círculo. Si se rompe la línea activa, despierta la bloqueada. El jefe es el switch con la prioridad **más baja**, y si todos tienen la misma, el de la dirección MAC más baja. Suele ser el switch más viejo del edificio, así que elige tú al jefe.\n\n**Tamaño.** Una trama lleva hasta 1500 bytes, la **MTU**. Las **tramas jumbo** llevan unos 9000, y hacen más rápidas las redes de almacenamiento. Pero solo si todos y cada uno de los aparatos del camino saben hacerlo. Basta uno que no sepa, y entonces pasan los paquetes pequeños y desaparecen los grandes."
 },
 "n-root": {
  "title": "¿Quién manda aquí?",
  "body": "`SW-CORE` es nuevo, rápido, y está en el centro. Pero el jefe del spanning tree es `SW-OLD`, un switch de un cuarto trasero al que mantiene vivo el polvo. Nadie lo decidió. Todos tienen la prioridad 32768, y entonces gana la dirección MAC más baja. Los aparatos viejos tienen direcciones MAC bajas.\n\n`show spanning-tree vlan 10` te dice quién es. Si lees `This bridge is the root`, es el switch en el que estás. Si no, ves un **puerto raíz** (root port), el camino hacia el jefe. Y mira la última línea: uno de los dos cables a `SW-OLD` está en `Altn BLK`, bloqueado. No es un fallo. Es el árbol haciendo su trabajo.\n\n`spanning-tree vlan 10 root primary` pone una prioridad lo bastante baja para ganar. También puedes dar un número, pero solo en pasos de 4096.",
  "task": "En `SW-CORE`, averigua quién es la raíz de la VLAN 10. Haz que `SW-CORE` sea la raíz de las VLAN 10 **y** 20, compruébalo, y guarda.",
  "key": "Gana el número más bajo. Si no eliges tú, gana el más viejo.",
  "linux": "`bridge link show` e `ip link set br0 type bridge priority 24576`.",
  "anatomy": [
   "¿quién es el jefe?",
   "para esta VLAN",
   "quiero serlo yo"
  ]
 },
 "n-lag": {
  "title": "Dos cables, una línea",
  "body": "Uno de los dos cables a `SW-OLD` no hace nada, porque spanning tree lo bloquea. Pagaste dos líneas y usas una. Si las agrupas, el árbol ve **una** línea, no tiene nada que bloquear, y las dos llevan tráfico.\n\nEn cada puerto, `channel-group 1 mode active` se une al grupo 1 y habla LACP. El otro lado ya está preparado y espera. Después, `show etherchannel summary` enseña la verdad en letras pequeñas: `SU` detrás del grupo significa en uso, `P` detrás de un puerto significa que forma parte de él, y una `s` minúscula significa **suspendido**: este puerto tiene ajustes distintos de los otros, y se ha quedado fuera.",
  "task": "Agrupa `Gi1/0/23` y `Gi1/0/24` de `SW-CORE` en el grupo 1 con LACP. Los dos tienen que llevar la letra `P` en `show etherchannel summary`. Guarda.",
  "key": "Los mismos ajustes en todos los miembros, o uno se queda fuera.",
  "linux": "Un bond con `mode=802.3ad`.",
  "anatomy": [
   "el primer cable",
   "pertenece al grupo 1",
   "y negocia con LACP"
  ]
 },
 "n-voice": {
  "title": "El teléfono y el ordenador que hay detrás",
  "body": "En recepción hay un teléfono conectado al puerto `Gi1/0/9`, y el ordenador está enchufado en el teléfono. Ahora mismo los dos viven en la VLAN 10. Cuando alguien descarga algo grande, quien llama oye a un robot.\n\n`switchport voice vlan 40` le da al teléfono su propia red en el mismo cable. El ordenador sigue en la VLAN 10 y no nota nada. La VLAN 40 tiene que existir primero, o el teléfono tendrá un carril que no lleva a ninguna parte.\n\nYa que estás aquí, mira `show interfaces trunk`. En los troncales hacia los otros aparatos están permitidas todas las VLAN, y la VLAN nativa es la 1. Es el ajuste de fábrica, y en el capítulo de ataques verás por qué no es bueno.",
  "task": "En `SW-CORE`, crea la VLAN 40 con el nombre `VOICE`. Dale al puerto `Gi1/0/9` la VLAN de voz 40, y deja su VLAN de datos en 10. Compruébalo con `show running-config interface Gi1/0/9`, y guarda.",
  "key": "Una toma, dos carriles.",
  "linux": "LLDP-MED le dice al teléfono su VLAN. `lldpcli` puede mostrarlo.",
  "anatomy": [
   "la VLAN tiene que existir",
   "para el ordenador, como antes",
   "para el teléfono, con una etiqueta"
  ]
 },
 "n-mtu": {
  "title": "Los pequeños pasan, los grandes desaparecen",
  "body": "Desde la sucursal avisan: «La página se abre, y luego se queda en blanco». El ping funciona. DNS funciona. Lo pequeño pasa, y lo grande desaparece. Siempre que oigas esto, piensa en la **MTU**.\n\nLa línea a la sucursal va por un túnel. Un túnel pone su propio sobre alrededor de cada paquete, así que queda menos sitio para el contenido. En algún lugar, un paquete ya no cabe.\n\nPuedes medirlo. `ping -f` prohíbe cortar el paquete en trozos, y `-l` fija el tamaño del contenido. Suma 28 bytes por las dos cabeceras, y tienes el tamaño del paquete: un ping con 1472 es un paquete entero de 1500. Baja hasta que pase.",
  "task": "Encuentra con `ping -f -l` el contenido más grande que todavía llega a `BR2-WS07`. Escribe la MTU que resulta (contenido más 28) en `C:\\Reports\\mtu.txt`.",
  "key": "Contenido más 28 es el paquete.",
  "linux": "`ping -M do -s 1472 br2-ws07`",
  "anatomy": [
   "no lo cortes en trozos",
   "1472 bytes de contenido, más 28 son 1500",
   "al otro lado del túnel"
  ]
 },
 "n3-check": {
  "title": "Prueba de conocimientos: routers y switches",
  "q": [
   [
    "Un router tiene entradas para 10.0.0.0/8 (estática) y 10.5.5.0/24 (OSPF). ¿Adónde envía un paquete para 10.5.5.9?",
    [
     "Al siguiente salto del /24",
     "Al siguiente salto del /8",
     "A los dos por turnos",
     "A la puerta de enlace predeterminada"
    ],
    "El prefijo más largo se pregunta antes que la confianza."
   ],
   [
    "La misma red se conoce por OSPF y por una ruta estática. ¿Cuál va a la tabla?",
    [
     "La ruta estática",
     "La ruta OSPF",
     "Las dos",
     "La más nueva"
    ],
    "Distancia administrativa: estática 1, OSPF 110."
   ],
   [
    "¿Qué protocolo de enrutamiento conecta a las empresas con sus proveedores?",
    [
     "BGP",
     "OSPF",
     "EIGRP",
     "RSTP"
    ],
    "Mantiene unido internet."
   ],
   [
    "«Gateway of last resort is not set.» ¿Cuál es la consecuencia?",
    [
     "No se llega a los destinos desconocidos",
     "El router se reinicia dentro de un rato",
     "No se llega a las redes conectadas",
     "OSPF deja de hablar con sus vecinos"
    ],
    "Sin ruta predeterminada, se descarta todo lo que no está en la tabla."
   ],
   [
    "¿Qué usa PAT para distinguir los ordenadores de dentro?",
    [
     "El número de puerto",
     "La dirección MAC",
     "El número de VLAN",
     "El valor TTL"
    ],
    "Una dirección, y un cuaderno lleno de puertos."
   ],
   [
    "Dos routers comparten la dirección virtual que todos los clientes usan como puerta de enlace. ¿Cómo se llama esto?",
    [
     "Un protocolo de redundancia del primer salto",
     "Un protocolo spanning tree",
     "Un router on a stick",
     "Un grupo de agregación de enlaces"
    ],
    "HSRP y VRRP son dos de ellos."
   ],
   [
    "Un router tiene un solo puerto hacia el switch, y tiene que enrutar entre cinco VLAN. ¿Qué configuras?",
    [
     "Subinterfaces con etiquetas 802.1Q",
     "Cinco rutas estáticas a un puerto",
     "Una VLAN de voz en el puerto del router",
     "Cinco direcciones IP virtuales con HSRP"
    ],
    "Router on a stick."
   ],
   [
    "PAT está configurado, la lista de acceso es correcta, pero no aparece ninguna traducción. ¿Qué es lo MÁS probable que se haya olvidado?",
    [
     "Marcar un puerto como dentro o fuera",
     "Dar a cada cliente una dirección pública",
     "Reiniciar todos los clientes de la oficina",
     "Abrir el puerto 443 en los clientes"
    ],
    "Sin los dos lados no se traduce nada, y ningún mensaje te lo dice."
   ],
   [
    "La VLAN nativa es distinta en los dos extremos de un troncal. ¿Qué pasa?",
    [
     "Hay tramas que acaban en la VLAN equivocada",
     "El troncal va el doble de lento",
     "El switch cifra las tramas sin etiqueta",
     "Todas las VLAN reciben un número nuevo"
    ],
    "Las tramas sin etiqueta pertenecen a redes distintas en cada lado."
   ],
   [
    "¿Qué es una SVI?",
    [
     "La interfaz IP de una VLAN en un switch",
     "Un cable entre dos switches virtuales",
     "La lista de todas las VLAN de un switch",
     "Un puerto que lleva varias VLAN"
    ],
    "Switch virtual interface, como interface vlan 99."
   ],
   [
    "Todos los switches tienen la prioridad predeterminada. ¿Cuál se convierte en el puente raíz?",
    [
     "El de la dirección MAC más baja",
     "El de la dirección MAC más alta",
     "El que tiene más puertos en uso",
     "El que se encendió el último"
    ],
    "Y ese suele ser el más viejo."
   ],
   [
    "Quieres que SW-CORE sea el puente raíz. ¿Qué cambias?",
    [
     "Bajar su prioridad de puente",
     "Subir su prioridad de puente",
     "Bajar su VLAN nativa",
     "Subir su MTU a 9000"
    ],
    "Gana el valor más bajo."
   ],
   [
    "Dos switches tienen dos cables entre ellos, y solo uno lleva datos. Quieres usar los dos. ¿Qué haces?",
    [
     "Agruparlos con LACP",
     "Apagar spanning tree",
     "Ponerlos en dos VLAN",
     "Poner los dos en medio dúplex"
    ],
    "Sin el árbol tienes un bucle. Con un grupo no hay nada que bloquear."
   ],
   [
    "Un puerto de un grupo muestra el estado «suspended». ¿Cuál es la razón MÁS probable?",
    [
     "Sus ajustes son distintos de los otros",
     "Su cable es más largo que los otros",
     "El grupo ha alcanzado toda su velocidad",
     "El puerto tiene demasiada corriente"
    ],
    "Todos los miembros necesitan las mismas VLAN, la misma velocidad y el mismo dúplex."
   ],
   [
    "El teléfono y el ordenador comparten una toma de pared. ¿Cómo separas su tráfico?",
    [
     "Con una VLAN de voz en el puerto",
     "Con una segunda puerta de enlace",
     "Con tramas jumbo en el puerto",
     "Con traducción de direcciones por puerto"
    ],
    "El teléfono etiqueta sus tramas, y el ordenador no."
   ],
   [
    "El ping a una sede funciona, pero las descargas grandes se atascan, y la línea es un túnel VPN. ¿Qué sospechas?",
    [
     "La MTU",
     "El TTL",
     "La caché de DNS",
     "La VLAN nativa"
    ],
    "El túnel necesita sitio para su propia cabecera."
   ],
   [
    "¿Qué hace falta antes de activar las tramas jumbo?",
    [
     "Que las admita cada aparato del camino",
     "Que cada cliente tenga una IP pública",
     "Que antes se apague spanning tree",
     "Que la red tenga una sola VLAN"
    ],
    "Basta uno que no sepa hacerlo."
   ],
   [
    "¿Qué estándar pone el número de VLAN en la trama?",
    [
     "802.1Q",
     "802.1X",
     "802.11h",
     "802.3af"
    ],
    "Q para la etiqueta, X para el inicio de sesión en el puerto."
   ],
   [
    "¿Qué significa una máscara wildcard 0.0.0.255 en una lista de acceso?",
    [
     "El último número puede ser cualquiera",
     "Solo se compara el último número",
     "La lista vale para una sola dirección",
     "La regla vale durante 255 segundos"
    ],
    "Es una máscara vuelta del revés."
   ]
  ]
 }
};
