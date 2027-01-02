/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n1, es. The fields are explained at fill() in js/i18n.js.
export default {
 "n-osi": {
  "title": "Siete pisos",
  "body": "Dos ordenadores quieren intercambiar una frase. Entre ellos hay conectores, electricidad, direcciones, rodeos alrededor de una línea rota, idiomas y programas. Nadie puede pensar en todo eso a la vez. Así que alguien repartió el trabajo en siete pisos, y cada piso habla solo con el de arriba y el de abajo. Este es el **modelo OSI**. Ninguna red está construida exactamente así, y todos los ingenieros de redes del mundo piensan con él.\n\n- **7 Aplicación** (Application): lo que quiere decir el programa. HTTP, DNS, SMTP.\n- **6 Presentación** (Presentation): en qué forma. Codificación, compresión, cifrado.\n- **5 Sesión** (Session): ¿quién conversa con quién, y sigue en marcha?\n- **4 Transporte** (Transport): ¿a qué programa, y ha llegado todo? **TCP** y **UDP**, con sus números de puerto.\n- **3 Red** (Network): ¿a qué red, y por qué camino? Direcciones IP, **routers**, ICMP.\n- **2 Enlace de datos** (Data Link): ¿a qué dispositivo de esta línea? Direcciones MAC, **switches**, VLAN, tramas.\n- **1 Física** (Physical): ¿cómo se convierte un uno en luz, voltaje o radio? Cables, conectores, hubs.\n\n## La carta en el sobre en el saco\n\nTu frase empieza arriba del todo. Cada piso mete lo que le llega de arriba en un sobre propio, y escribe en él lo que necesita saber el mismo piso del otro lado. Esto es la **encapsulación**. Las piezas cambian de nombre al bajar: **datos** arriba, un **segmento** en la capa 4 (con UDP, un **datagrama**), un **paquete** en la capa 3, una **trama** en la capa 2, y **bits** en el cable. En el otro lado, cada piso abre su propio sobre y pasa el resto hacia arriba.\n\nUn router abre el paquete, mira la dirección IP, y lo mete en una **trama nueva** para la línea siguiente. Así que las direcciones MAC cambian en cada router, y las direcciones IP siguen siendo las mismas desde el primer ordenador hasta el último, a no ser que alguien las traduzca. Esta frase contesta más preguntas de examen que ninguna otra.\n\n## Para qué sirve\n\n«Es un problema de capa 1» significa: levántate y mira el cable. «Eso es capa 7» significa: la red está bien, llama a la gente del programa. Y hay una **capa 8** no oficial, la que está delante del teclado. Ten cuidado con este chiste. La mitad de las veces, la capa 8 tenía razón."
 },
 "n-osi-order": {
  "title": "Construye los siete pisos",
  "body": "Pon las capas en orden, del cable hacia arriba. El número 1 es la planta baja.",
  "key": "Please Do Not Throw Sausage Pizza Away.",
  "ask": "Capa",
  "rows": [
   "Física (Physical) | 1",
   "Enlace de datos (Data Link) | 2",
   "Red (Network) | 3",
   "Transporte (Transport) | 4",
   "Sesión (Session) | 5",
   "Presentación (Presentation) | 6",
   "Aplicación (Application) | 7"
  ],
  "after": "La frase de la pizza («Por favor, no tires la pizza de salchicha») ha llevado a generaciones de técnicos a través de este examen: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way. Al revés es «All People Seem To Need Data Processing»."
 },
 "n-osi-match": {
  "title": "¿En qué piso vive?",
  "body": "Cada una de estas cosas pertenece a una capa. ¿A cuál?",
  "key": "MAC es dos, IP es tres, puerto es cuatro.",
  "ask": "Capa",
  "rows": [
   [
    "Un switch que busca una dirección MAC",
    "2 Enlace de datos"
   ],
   [
    "Un router que elige un camino por la dirección IP",
    "3 Red"
   ],
   [
    "El número de puerto 443",
    "4 Transporte"
   ],
   [
    "Un conector de fibra con polvo",
    "1 Física"
   ],
   [
    "La petición «GET /index.html»",
    "7 Aplicación"
   ],
   [
    "Convertir un texto en una forma cifrada, en teoría",
    "6 Presentación"
   ],
   [
    "Mantener separadas dos conversaciones del mismo programa",
    "5 Sesión"
   ]
  ],
  "after": "En la práctica, las capas 5 a 7 se funden en una, y una conexión web cifrada (TLS) está en algún lugar entre la 4 y la 7, según a quién preguntes. En el examen, el cifrado y el formato son de la capa 6."
 },
 "n-osi-walk": {
  "title": "Sube por la escalera",
  "body": "Puedes subir los pisos en cualquier ordenador con Windows, con un comando para cada uno. `Get-NetAdapter` pregunta a las capas 1 y 2: ¿hay enlace, y a qué velocidad? `arp -a` enseña la capa 2: ¿qué dirección MAC es de qué vecino? `ping` pregunta a la capa 3: ¿contesta la dirección?\n\n`Test-NetConnection WEB01 -Port 443` pregunta a la capa 4: ¿abre alguien esta puerta? E `Invoke-WebRequest` pregunta a la capa 7: ¿dice algo sensato el programa que hay detrás de la puerta?\n\n**Cada piso se apoya en el de abajo.** Cuando funciona una prueba más alta, todas las de abajo están bien, y te ahorras el tiempo. Si la página web carga, nadie tiene que comprobar el cable.",
  "task": "Sube del cable a la página web: mira el adaptador, mira los vecinos, haz ping a `WEB01`, prueba su puerto 443, y carga la página `http://portal`. En este orden.",
  "key": "Si contesta un piso más alto, los de abajo están bien.",
  "linux": "`ip link`, `ip neigh`, `ping`, `nc -zv web01 443`, `curl`.",
  "anatomy": [
   "capas 1 y 2: la línea",
   "capa 2: los vecinos",
   "capa 3: la dirección",
   "capa 4: la puerta",
   "capa 7: el programa"
  ]
 },
 "n-boxes": {
  "title": "Las cajas del armario",
  "body": "Abres un armario de red y ves una pared de metal gris con luces. Todo parece igual. Por dentro, cada caja tiene una tarea, y después de esta página podrás distinguirlas preguntando en qué se fijan.\n\n- Un **switch** conecta los dispositivos de una red. Se fija en las direcciones MAC, y envía una trama solo al puerto donde vive el destino.\n- Un **router** conecta redes. Se fija en las direcciones IP, y conoce caminos.\n- Un **firewall** decide qué puede pasar. Uno sencillo se fija en direcciones y puertos. Uno «de nueva generación» mira dentro, y sabe qué programa está hablando.\n- Un **IDS** (sistema de detección de intrusiones) observa y grita. Un **IPS** (sistema de prevención de intrusiones) está en medio y detiene. El IDS no puede romper nunca nada. El IPS puede, y algún día lo hará.\n- Un **balanceador de carga** está delante de varios servidores iguales y reparte a los visitantes. Si muere un servidor, nadie se da cuenta.\n- Un **proxy** hace peticiones en nombre de otro. Puede filtrar, registrar y guardar copias de lo que pide mucha gente. Un **proxy inverso** hace lo mismo en el lado del servidor.\n- Un **NAS** es una caja con discos que ofrece **archivos** por la red normal. Una **SAN** es una red propia que ofrece **bloques**: para el servidor parece un disco interno.\n- Un **punto de acceso** es el puente entre la radio y el cable. Cuando hay más de un puñado, un **controlador** los configura todos, y pasa a la gente de uno a otro.\n\nCualquiera de ellos puede ser una caja de metal (**físico**) o un programa en un servidor (**virtual**). La tarea es la misma. El virtual se copia en un minuto, y comparte su ordenador con otros.\n\n## Tres tareas sin caja\n\n- Una **CDN** (red de distribución de contenido) guarda copias de tu sitio web por todo el mundo, y cada cual las recibe de la vuelta de la esquina.\n- Una **VPN** es un túnel privado a través de una red ajena.\n- **QoS** (calidad de servicio) es el carril bus. Cuando la línea está llena, la llamada de teléfono pasa primero y la copia de seguridad espera. No hace más ancha la carretera. Solo decide quién espera.\n\nY un número: **TTL**, tiempo de vida. Cada paquete empieza con uno, 128 en Windows, 64 en Linux, y cada router le quita uno. Al llegar a cero, el paquete se tira. Sin eso, un paquete perdido en un círculo daría vueltas para siempre, junto con todos los demás. En DNS, las mismas tres letras significan otra cosa: cuántos segundos puedes recordar una respuesta."
 },
 "n-boxes-match": {
  "title": "¿A quién llamas?",
  "body": "Cada uno de estos deseos es la tarea de un dispositivo. ¿De cuál?",
  "key": "La detección grita, la prevención detiene. NAS tiene archivos, SAN tiene bloques.",
  "ask": "Dispositivo",
  "rows": [
   [
    "«Reparte a los visitantes entre tres servidores web»",
    "Balanceador de carga"
   ],
   [
    "«Avísanos cuando alguien ataque, pero no bloquees nunca nada»",
    "IDS"
   ],
   [
    "«Detén el ataque enseguida, aunque de vez en cuando te equivoques»",
    "IPS"
   ],
   [
    "«Dale al servidor de bases de datos un disco por la red»",
    "SAN"
   ],
   [
    "«Dale a la oficina un sitio para archivos compartidos»",
    "NAS"
   ],
   [
    "«Trae páginas web para todos, fíltralas y apúntalo»",
    "Proxy"
   ],
   [
    "«Conecta nuestras dos redes de oficina»",
    "Router"
   ],
   [
    "«Dales a 60 puntos de acceso los mismos ajustes»",
    "Controlador inalámbrico"
   ]
  ]
 },
 "n-cloud": {
  "title": "Una red que nunca tocas",
  "body": "En la nube también tienes redes, routers y firewalls. Pero nadie carga con nada. Describes lo que quieres, y un minuto después existe. Es posible porque las tareas de las cajas se han convertido en programas, y eso tiene un nombre: **NFV**, virtualización de funciones de red.\n\nTu rincón en el edificio del proveedor de la nube es la **VPC**, la nube privada virtual. Dentro eliges tus propias direcciones privadas. Al principio es una habitación sin puertas. Después las vas añadiendo una a una.\n\n- Una **puerta de enlace de internet** es la puerta principal. Lo que está conectado a ella es accesible desde fuera, si tiene una dirección pública.\n- Una **puerta de enlace NAT** es la puerta sin picaporte por fuera. Tus servidores pueden traer actualizaciones, y nadie puede entrar.\n- Un **grupo de seguridad de red** (network security group) es una lista de reglas alrededor de una máquina, como un pequeño firewall. Una **lista de seguridad de red** (network security list) es una lista de reglas alrededor de toda una parte de la red. Pregunta con cada una: ¿se aplica a la máquina o a la subred?\n- A tu propio edificio lleva o bien una **VPN** a través de internet, barata y lista esta tarde, o bien una línea privada como **Direct Connect**, que es cara, tarda semanas, y siempre tiene la misma velocidad.\n\n## ¿De quién es?\n\n**Pública**: un proveedor para todos. **Privada**: solo para ti. **Híbrida**: las dos, conectadas. ¿Y qué alquilas? **IaaS** es una máquina vacía, y el sistema operativo es problema tuyo. **PaaS** es un sitio para tu programa, y todo lo de abajo no es problema tuyo. **SaaS** es el programa terminado, como un buzón en el navegador.\n\n## Tres palabras que se parecen\n\n**Escalabilidad**: puede crecer cuando tú quieras. **Elasticidad**: crece *y encoge* sola, el Black Friday y el sábado siguiente. **Multiinquilino** (multitenancy): muchos clientes viven en el mismo edificio, y nadie oye a los vecinos. Esa es la teoría, y los proveedores gastan mucho dinero para que siga siendo verdad.\n\nLa dirección de una red en la nube se elige en diez segundos, y se lamenta durante años. Si es la misma que la de tu oficina, las dos nunca se podrán conectar sin dolor. Así que antes de hacer clic: abre el plan de direcciones."
 },
 "n-cloud-match": {
  "title": "Encuentra la palabra",
  "body": "Alguien lo explica con palabras normales. ¿Cómo se llama?",
  "key": "Elástico significa que también se hace más pequeño.",
  "ask": "Palabra de la nube",
  "rows": [
   [
    "Nuestros servidores pueden traer actualizaciones, pero nadie de fuera puede llegar a ellos",
    "Puerta de enlace NAT"
   ],
   [
    "El servidor web tiene que ser accesible desde todo el mundo",
    "Puerta de enlace de internet"
   ],
   [
    "Nuestra propia red vallada en casa del proveedor",
    "VPC"
   ],
   [
    "El viernes se convirtió sola en 40 máquinas, y el domingo otra vez en dos",
    "Elasticidad"
   ],
   [
    "Usamos el programa terminado en el navegador y no nos ocupamos de nada",
    "SaaS"
   ],
   [
    "Nos dan una máquina virtual vacía e instalamos el sistema nosotros mismos",
    "IaaS"
   ],
   [
    "Un router y un firewall que solo existen como software",
    "NFV"
   ],
   [
    "Una línea privada de nuestra oficina al proveedor, sin pasar por internet",
    "Direct Connect"
   ]
  ]
 },
 "n-shapes": {
  "title": "La forma de una red",
  "body": "Dibuja los dispositivos como puntos y las conexiones como líneas. El dibujo que te sale es la **topología**, y te dice qué pasa cuando se rompe una línea. Haz siempre esta pregunta: *¿y si falta esta?*\n\n- **Estrella**, también llamada **hub and spoke**: todo cuelga de un punto en el centro. Sencilla y barata. Una línea rota afecta a un dispositivo. El centro roto afecta a todos.\n- **Malla** (mesh): todos están conectados con todos (completa), o con varios (parcial). Casi nada puede romperla. Con 5 sedes, una malla completa necesita 10 líneas, con 10 sedes necesita 45, y entonces llega la factura. La fórmula es n × (n − 1) ÷ 2.\n- **Punto a punto**: exactamente dos extremos, como la línea entre dos edificios.\n- **Híbrida**: una mezcla. Es lo que te vas a encontrar en toda empresa de verdad, porque nadie lo planeó todo en un solo día.\n\n## La oficina: tres niveles\n\nLas redes grandes se construyen en tres pisos. La capa de **acceso** es donde se enchufa la gente. La capa de **distribución** reúne los switches de acceso, enruta entre las VLAN, y guarda las reglas. El **núcleo** (core) es la autopista: rápido, redundante y sin opiniones. En un edificio mediano, distribución y núcleo suelen ser la misma pareja de aparatos. Esto es un **núcleo colapsado** (collapsed core).\n\n## El centro de datos: spine y leaf\n\nLos servidores hablan sobre todo con otros servidores. Así que cada rack recibe un switch **leaf**, y cada leaf está conectado a todos los switches **spine**, y nunca a otro leaf. De cualquier servidor a cualquier otro hay siempre el mismo camino corto: leaf, spine, leaf. Si necesitas más capacidad, añades un spine.\n\nLo que nos lleva a las direcciones del viento. **Norte-sur** es el tráfico que entra en el centro de datos o sale de él: un cliente abre el sitio web. **Este-oeste** es el tráfico entre los servidores de dentro. El viejo firewall de la entrada solo ve norte-sur. Un atacante que ya está dentro se mueve de este a oeste, y por eso las redes modernas ponen guardias también entre las habitaciones."
 },
 "n-shapes-match": {
  "title": "Di la forma",
  "body": "Seis descripciones, seis formas.",
  "key": "¿Qué pasa si falta esta línea?",
  "ask": "Topología",
  "rows": [
   [
    "Cuarenta tiendas están conectadas con la central, y no entre ellas",
    "Hub and spoke"
   ],
   [
    "Cuatro centros de datos, cada uno con una línea a cada uno de los otros",
    "Malla completa"
   ],
   [
    "Cada switch de rack está conectado a todos los switches de arriba, y nunca a otro switch de rack",
    "Spine y leaf"
   ],
   [
    "Un enlace de radio entre la oficina y el almacén del otro lado de la calle",
    "Punto a punto"
   ],
   [
    "Una pareja de switches hace el trabajo de núcleo y distribución",
    "Núcleo colapsado"
   ],
   [
    "Acceso, distribución y núcleo, cada uno con sus propios aparatos",
    "Tres niveles"
   ]
  ]
 },
 "n1-check": {
  "title": "Prueba de conocimientos: la forma de una red",
  "q": [
   [
    "¿En qué capa del modelo OSI trabaja un switch que solo se fija en las direcciones MAC?",
    [
     "Capa 2",
     "Capa 1",
     "Capa 3",
     "Capa 4"
    ],
    "Las direcciones MAC son de la capa de enlace de datos."
   ],
   [
    "Un paquete cruza tres routers. ¿Qué cambia por el camino?",
    [
     "Las direcciones MAC",
     "Las direcciones IP",
     "Los números de puerto",
     "El mensaje mismo"
    ],
    "Cada router lo mete en una trama nueva para la línea siguiente. Las direcciones IP solo cambian donde alguien las traduce."
   ],
   [
    "¿Cómo se llama la unidad de la capa de transporte con TCP?",
    [
     "Segmento",
     "Trama",
     "Paquete",
     "Bit"
    ],
    "Segmento en la 4, paquete en la 3, trama en la 2, bits en la 1."
   ],
   [
    "Puedes abrir una página web de un servidor por su nombre. ¿Cuál de estas pruebas sigue siendo útil para esta conexión?",
    [
     "Ninguna, todas las capas inferiores funcionan",
     "Una prueba del cable con un comprobador",
     "Un ping a la puerta de enlace predeterminada",
     "Un vistazo a las luces del switch"
    ],
    "Si contesta la capa 7, todo lo de abajo acaba de demostrarse solo."
   ],
   [
    "¿Qué pasa durante la encapsulación?",
    [
     "Cada capa añade su propia cabecera a los datos",
     "Cada capa vuelve a cifrar los datos una vez más",
     "Los datos se reparten entre varios cables",
     "El router quita todas las direcciones"
    ],
    "Cada piso mete la pieza de arriba en su propio sobre."
   ],
   [
    "La empresa quiere enterarse de los ataques, pero una falsa alarma no puede interrumpir nunca la producción. ¿Qué encaja MEJOR?",
    [
     "Un IDS",
     "Un IPS",
     "Un proxy",
     "Un NAS"
    ],
    "La detección solo mira. La prevención está en medio, con todas las consecuencias."
   ],
   [
    "Un servidor de bases de datos necesita almacenamiento por bloques a través de una red rápida propia. ¿Qué es esto?",
    [
     "Una SAN",
     "Un NAS",
     "Una CDN",
     "Una VPN"
    ],
    "Los bloques son SAN, los archivos son NAS."
   ],
   [
    "Las llamadas se entrecortan en cuanto la copia nocturna empieza antes de tiempo. La línea no se puede hacer más rápida. ¿Qué ayuda?",
    [
     "QoS que dé preferencia al tráfico de voz",
     "Una CDN para las grabaciones de las llamadas",
     "Un TTL más alto para los paquetes de voz",
     "Un segundo servidor DNS en la oficina"
    ],
    "QoS decide quién espera cuando la carretera está llena."
   ],
   [
    "¿Para qué sirve el campo TTL de un paquete IP?",
    [
     "Evita que los paquetes den vueltas para siempre",
     "Cifra el paquete durante unos segundos",
     "Dice lo grande que puede hacerse el paquete",
     "Indica el orden de los paquetes"
    ],
    "Cada router resta uno, y al llegar a cero el paquete se descarta."
   ],
   [
    "Los servidores de una subred privada en la nube tienen que descargar actualizaciones, pero no deben ser accesibles desde internet. ¿Qué necesitas?",
    [
     "Una puerta de enlace NAT",
     "Una puerta de enlace de internet",
     "Una dirección pública",
     "Una CDN"
    ],
    "Salir, sí. Entrar, no."
   ],
   [
    "Una tienda web crece a veinte servidores por la tarde y encoge a tres por la noche, sin que nadie haga nada. ¿Cómo se llama esto?",
    [
     "Elasticidad",
     "Multiinquilino",
     "Redundancia",
     "Nube híbrida"
    ],
    "Escalabilidad es que puede crecer. Elasticidad es que sigue la carga por sí sola, en las dos direcciones."
   ],
   [
    "Tus desarrolladores quieren traer solo su propio programa, y no ocuparse del sistema operativo. ¿Qué modelo es?",
    [
     "PaaS",
     "IaaS",
     "SaaS",
     "VPC"
    ],
    "La plataforma es alquilada, el programa es tuyo."
   ],
   [
    "¿Qué te da una nube privada virtual (VPC)?",
    [
     "Tu propia red aislada en el proveedor",
     "Tu propio edificio en el proveedor",
     "Un ordenador privado debajo de tu mesa",
     "Una línea gratuita entre dos proveedores"
    ],
    "Tus propias direcciones y tus propias puertas, en un edificio que compartes."
   ],
   [
    "Seis sedes están conectadas en una malla completa. ¿Cuántas líneas hacen falta?",
    [
     "15",
     "6",
     "12",
     "36"
    ],
    "6 × 5 ÷ 2."
   ],
   [
    "Dos servidores virtuales del mismo centro de datos intercambian datos. ¿Qué dirección es esta?",
    [
     "Este-oeste",
     "Norte-sur",
     "Hub and spoke",
     "Punto a multipunto"
    ],
    "Norte-sur entra en el centro de datos o sale de él."
   ],
   [
    "En una red spine y leaf, ¿a qué está conectado un switch leaf?",
    [
     "A todos los switches spine",
     "A todos los demás leaf",
     "A un solo switch spine",
     "Solo al router del núcleo"
    ],
    "Por eso el camino es siempre igual de corto."
   ],
   [
    "Una oficina mediana usa una pareja de switches como núcleo y distribución. ¿Cómo se llama este diseño?",
    [
     "Núcleo colapsado",
     "Malla parcial",
     "Tres niveles",
     "Spine y leaf"
    ],
    "Dos de los tres pisos se juntan."
   ],
   [
    "Se sustituye un switch por un programa en un servidor que hace la misma tarea. ¿Cómo se llama esta idea?",
    [
     "Virtualización de funciones de red",
     "Multiinquilino de la capa de red",
     "Calidad de servicio para funciones",
     "Encapsulación de dispositivos de red"
    ],
    "NFV: la tarea se queda, la caja se va."
   ]
  ]
 }
};
