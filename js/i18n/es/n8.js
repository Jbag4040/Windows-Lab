/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n8, es. The fields are explained at fill() in js/i18n.js.
export default {
 "n-method": {
  "title": "Siete pasos, en este orden",
  "body": "Cuando se rompe algo, todos quieren hacer algo enseguida. El método te protege de ti mismo. En el examen les encanta preguntar «¿cuál es el SIGUIENTE paso?», así que aprende el orden, y no solo la idea.\n\n**1. Identificar el problema.** Reúne información, y **pregunta a los usuarios**: ¿qué exactamente, desde cuándo, quién más? Busca **síntomas**. Averigua **qué ha cambiado**, si es que ha cambiado algo. Si puedes, **reproduce el problema**. Y si hay **varios problemas**, tómalos de uno en uno.\n\n**2. Establecer una teoría** de la causa probable. **Cuestiona lo evidente**: ¿está enchufado? Después elige una dirección. **De arriba abajo**: empieza por el programa y baja los pisos OSI. **De abajo arriba**: empieza por el cable. O **divide y vencerás**: empieza por el medio con un ping. Si funciona, todo lo de abajo está bien, y te has ahorrado medio edificio.\n\n**3. Probar la teoría.** ¿Se confirma? Sigue. Si no, piensa otra, o **escala** a alguien que sepa más.\n\n**4. Establecer un plan de acción**, y pensar en sus efectos secundarios *antes* de hacerlo.\n\n**5. Aplicar la solución**, o escalarla si no tienes permiso.\n\n**6. Verificar que todo el sistema funciona.** No solo esa cosa. Y cuida de que no vuelva a pasar.\n\n**7. Documentar** los hallazgos, las acciones, el resultado, y lo que has aprendido, durante todo el proceso.\n\nEl paso que la gente se salta de noche es el cuarto. El paso que más le gusta al examen es el sexto. Y el paso por el que te van a querer tus compañeros es el séptimo."
 },
 "n-method-order": {
  "title": "¿Qué viene después?",
  "body": "Pon los siete pasos en el orden correcto. En el examen son puntos regalados, si te lo sabes.",
  "key": "Primero entender, después pensar, después probar, después planear, después actuar.",
  "ask": "Paso",
  "rows": [
   "Identificar el problema | 1",
   "Establecer una teoría de la causa probable | 2",
   "Probar la teoría | 3",
   "Establecer un plan de acción e identificar sus efectos secundarios | 4",
   "Aplicar la solución, o escalar | 5",
   "Verificar que todo funciona, e impedir que vuelva | 6",
   "Documentar lo que has encontrado y hecho | 7"
  ]
 },
 "n-t-sometimes": {
  "title": "A veces no funciona",
  "body": "Tomas Weber llama desde el almacén. «La red» está rota otra vez. A veces. Tienes que llegar de esta frase al paso 2, y él tiene poca paciencia.",
  "key": "¿Qué ha cambiado? Pregúntalo siempre.",
  "who": "Tomas Weber",
  "talk": [
   [
    "La red de aquí es una basura. Funciona, luego no funciona, luego vuelve a funcionar. ¡Desde hace días! Arréglela.",
    [
     [
      "Qué fastidio. ¿Qué ve cuando ocurre, y en qué aparato? ¿Es siempre el mismo?",
      "En los escáneres. La lista se para, y a medio minuto sigue.",
      "Reunir información, preguntar al usuario, buscar síntomas. Todo en una frase."
     ],
     [
      "Le reinicio ahora los puntos de acceso. Casi siempre ayuda, y después ya veremos.",
      "¿Que hace qué? ¡Tenemos aquí seis camiones! ¡Ahora no funciona nada!",
      "El paso 5 sin los pasos 1 a 4. Y ahora hay dos problemas."
     ],
     [
      "¿Desde hace días? Debería haber llamado antes. ¿Me lo puede describir con algo más de detalle, por favor?",
      "Estoy llamando AHORA. Los escáneres se paran. ¿Qué más quiere saber?",
      "La pregunta es buena. El reproche de delante te cuesta su paciencia."
     ]
    ]
   ],
   [
    "Es siempre cuando estamos al fondo, en la puerta 9. Delante va todo bien.",
    [
     [
      "Entonces es el punto de acceso del fondo. Pido hoy uno nuevo, y el viernes está aquí.",
      "Bien. ¿Y si no es el punto de acceso?",
      "Una teoría, y ya una compra. Te has saltado la prueba."
     ],
     [
      "Eso ayuda mucho. ¿Ha cambiado algo en la puerta 9 en los últimos días? ¿Estanterías nuevas, una máquina, una mesa movida?",
      "¡Estanterías nuevas, sí! De metal, hasta el techo, desde el martes.",
      "¿Qué ha cambiado? La pregunta más valiosa del paso 1."
     ],
     [
      "En la puerta 9. Bien, lo he apuntado. Miraré los valores cuando tenga un momento.",
      "Cuando tenga un momento. Estupendo. ¿Y qué les digo a los conductores?",
      "Tienes una pista, y la dejas ahí tirada."
     ]
    ]
   ],
   [
    "¿Cree que son las estanterías? ¡No podemos volver a desmontarlas!",
    [
     [
      "Nadie va a desmontar nada. Primero mido la señal en la puerta 9. Si tengo razón, movemos la antena.",
      "Eso suena a un plan. Nos vemos allí.",
      "Una prueba de la teoría, un plan, y sabe que sus estanterías están a salvo."
     ],
     [
      "Son las estanterías, seguro. El metal se lo traga todo, y alguien debería habernos preguntado antes.",
      "¿Así que ahora la culpa es mía, o qué?",
      "Probablemente cierto, sin probar todavía, y con culpable incluido."
     ],
     [
      "Entonces tendrá que vivir con ello, o escanear delante. La física es la física, eso no lo puedo cambiar.",
      "Voy a llamar a su jefe. ¡La física!",
      "Hay antenas, canales, y un segundo punto de acceso. Te has parado en el paso 2."
     ]
    ]
   ]
  ],
  "after": "Alguien monta estanterías de metal, y nadie piensa en la radio. Es la razón más frecuente de «desde el martes» en cualquier almacén. Después va a la documentación, y un nuevo **estudio inalámbrico** va al calendario."
 },
 "n-wires": {
  "title": "Problemas en la planta baja",
  "body": "La mayoría de los fallos raros viven en la capa 1. Se esconden detrás de palabras como «lento» y «a veces», y nadie mira ahí, porque la luz está verde.\n\n## El cable equivocado\n\nFibra **monomodo** con un módulo **multimodo**, o al revés: sin luz, o con una mala. **Categoría 5** donde hacía falta categoría 6: lento. Cable sin blindar (**UTP**) junto a un motor grande: aquí necesitas cable blindado (**STP**). Cuidado, las mismas tres letras significan también spanning tree.\n\n## Degradación de la señal\n\n- **Atenuación**: la señal se debilita con la longitud. Después de 100 metros de cobre, se acabó.\n- **Diafonía** (crosstalk): un par de hilos escucha a su vecino, muchas veces porque en el conector se destrenzó demasiado.\n- **Interferencias**: motores, fluorescentes viejos, líneas eléctricas junto al cable.\n- **Terminación incorrecta**: un conector mal hecho.\n- **TX/RX cambiados**: yo envío por la misma fibra por la que envías tú. Con dos fibras, simplemente dale la vuelta al conector.\n\n## Lo que dicen los contadores\n\n- **Errores CRC**: la trama llegó, pero dañada. Cable, conector o módulo.\n- **Runts**: tramas demasiado pequeñas, normalmente por colisiones. **Giants**: demasiado grandes, a menudo una MTU equivocada.\n- **Drops**: la trama estaba bien, pero el puerto no tenía sitio. Eso no es un cable, es un atasco.\n\n## Lo que dice el puerto\n\n- **administratively down**: alguien escribió `shutdown`. A propósito.\n- **down / notconnect**: no hay nada enchufado, o no hay nada vivo en el otro lado.\n- **err-disabled** (error disabled): el switch lo ha apagado él mismo, para protegerte. Encuentra el motivo **antes** de volver a despertarlo.\n- **suspended**: no encaja con los otros de su grupo.\n\n## Corriente por el cable\n\n**PoE** alimenta teléfonos, cámaras y puntos de acceso. El switch tiene un **presupuesto de potencia** (power budget), y cuando se supera, el último aparato no recibe nada. Un **estándar incorrecto** es el otro motivo: 802.3af da 15 vatios por puerto, 802.3at da 30, y 802.3bt hasta 90. Un punto de acceso moderno en un switch viejo arranca, y luego vuelve a arrancar, y otra vez.\n\n## Los módulos\n\nUn **transceptor que no coincide** (transceiver mismatch): dos módulos con distinta velocidad o con otro color de luz. Y la **intensidad de la señal**: cada módulo puede decirte cuánta luz llega. Demasiado poca significa suciedad, un doblez o demasiada distancia. Demasiada también existe, y hace daño a un módulo en una línea corta. No mires nunca dentro de una fibra para comprobar si hay luz. Tú no puedes verla, pero ella a ti sí."
 },
 "n-wires-match": {
  "title": "Síntoma y causa",
  "body": "Ocho síntomas de armarios de verdad. ¿Qué hay detrás de cada uno?",
  "key": "CRC es daño, drops es un atasco.",
  "ask": "Causa",
  "rows": [
   [
    "Los errores CRC suben cada minuto en un puerto",
    "Cable o conector dañado"
   ],
   [
    "Suben los output drops, CRC está en cero",
    "Congestión en el puerto"
   ],
   [
    "El puerto dice err-disabled",
    "El switch lo ha apagado para proteger"
   ],
   [
    "El puerto dice administratively down",
    "Alguien escribió shutdown"
   ],
   [
    "El punto de acceso se reinicia una y otra vez",
    "Poca potencia PoE"
   ],
   [
    "Línea de fibra nueva, los dos módulos bien, ningún enlace",
    "TX y RX cambiados"
   ],
   [
    "140 metros de cobre, el enlace va y viene",
    "Atenuación"
   ],
   [
    "Errores solo cuando se mueve el ascensor",
    "Interferencias"
   ]
  ]
 },
 "n-sc-dark": {
  "title": "El puerto que se protegió a sí mismo",
  "body": "Daniel Okafor ha recibido esta mañana un teléfono de mesa. Su ordenador está enchufado en él, como dice el manual. Desde las 8:14 no funciona ninguno de los dos, y no hay luz en la toma. Es el puerto `Gi1/0/6` de `SW-CORE`.\n\nDespertar el puerto cuesta dos palabras. Pero si no entiendes por qué se durmió, se volverá a dormir.",
  "key": "Primero el motivo, después el despertador.",
  "hint": "El registro dice el motivo. Después cambia el número de direcciones, y luego `shutdown` y `no shutdown`.",
  "goals": [
   "Has mirado el motivo: el registro o la seguridad de puertos",
   "El puerto Gi1/0/6 permite el teléfono y el ordenador, y la seguridad de puertos sigue encendida",
   "El puerto vuelve a estar activo",
   "La configuración está guardada, y has salido del switch"
  ]
 },
 "n-sc-power": {
  "title": "El último no recibe nada",
  "body": "Desde ayer, la cámara del muelle de carga (puerto `Gi1/0/10` de `SW-CORE`) está a oscuras. El cable se comprobó, la cámara funciona en tu mesa con una fuente de alimentación. Ayer alguien conectó en el vestíbulo un teléfono viejo, «solo de momento», y desde entonces no lo ha descolgado nadie.\n\nYa está pedido un switch nuevo con más potencia. Hasta entonces, uno de ellos tiene que irse.",
  "key": "El presupuesto es para todos juntos.",
  "hint": "`show power inline` enseña quién recibe cuánto, y quién no recibe nada. El teléfono viejo del vestíbulo es el que nadie echa de menos.",
  "goals": [
   "Has mirado el presupuesto de potencia",
   "La cámara recibe su corriente",
   "El punto de acceso, el teléfono de recepción y la cámara siguen encendidos",
   "La configuración está guardada, y has salido del switch"
  ]
 },
 "n-wrong": {
  "title": "Cuando la culpa es de los ajustes",
  "body": "Todos los cables están bien, todas las luces están verdes, y no funciona nada. Ahora es la configuración. Aquí están los sospechosos habituales, cada uno con la pregunta que lo delata.\n\n## Switching\n\n- **Un bucle de red**: todo el edificio está muerto en el mismo momento, y todas las luces parpadean como en una discoteca. Alguien conectó dos tomas entre sí, o apagó spanning tree. Saca el cable que se enchufó el último.\n- **Puente raíz**: todo funciona, pero da un rodeo por el switch más viejo.\n- **Roles de puerto**: *root* es el camino al jefe, *designated* se aleja de él, *alternate* es la reserva. **Estados de puerto**: *discarding* (antes: blocking), *learning*, *forwarding*. Si un ordenador espera medio minuto después de enchufarlo, y luego recibe su dirección, el puerto pasó por todos los estados. Para los puertos hacia ordenadores existe PortFast.\n- **Asignación de VLAN equivocada**: un ordenador tiene una dirección de una red ajena, o ninguna.\n- **El troncal no permite la VLAN**: en un switch funciona, en el siguiente no.\n\n## Enrutamiento\n\n- **Tabla de rutas**: ¿hay una entrada para esta red? ¿En el camino de ida *y* en el de vuelta?\n- **Ruta predeterminada**: por dentro funciona todo, internet no.\n- **Una ACL**: una cosa funciona, otra no, entre los mismos dos ordenadores. Los cables no hacen eso.\n\n## Direcciones\n\n- **Conjunto de direcciones agotado**: a todos los que llegaron pronto les funciona, quien llega tarde recibe 169.254.\n- **Puerta de enlace predeterminada incorrecta**: la red propia funciona, nada más.\n- **Máscara de subred incorrecta**: a algunos vecinos se llega, a otros no. Es la más traicionera de la lista, porque parece magia.\n- **Dirección IP duplicada**: funciona, no funciona, funciona. En la tabla ARP cambia la dirección MAC de esta IP.\n- **Dirección IP incorrecta**: tecleada a mano, y nadie recuerda por qué.\n\nLee esta lista otra vez, y solo las segundas mitades de las frases. En la práctica te dan el síntoma y tú buscas la palabra."
 },
 "n-wrong-match": {
  "title": "Solo el síntoma",
  "body": "Nadie te dice la causa. Solo oyes esto.",
  "key": "Vecinos sí, mundo no: la puerta de enlace.",
  "ask": "Causa",
  "rows": [
   [
    "«Llego a mis vecinos, pero a nada de fuera»",
    "Puerta de enlace predeterminada incorrecta"
   ],
   [
    "«A algunos vecinos llego, a otros no»",
    "Máscara de subred incorrecta"
   ],
   [
    "«A los madrugadores les funciona, los que llegan tarde reciben 169.254»",
    "Conjunto de direcciones agotado"
   ],
   [
    "«Funciona un minuto, luego no, luego otra vez, siempre con esta dirección»",
    "Dirección IP duplicada"
   ],
   [
    "«Todo el edificio murió en el mismo segundo, y las luces parpadean»",
    "Bucle de red"
   ],
   [
    "«En este servidor puedo abrir la página, pero no la carpeta compartida»",
    "Una lista de acceso"
   ],
   [
    "«Después de enchufarlo espero 30 segundos a la red»",
    "Estados de puerto de spanning tree"
   ],
   [
    "«Por dentro funciona todo, solo internet no»",
    "Falta la ruta predeterminada"
   ]
  ]
 },
 "n-sc-trunk": {
  "title": "En este switch sí, en aquel no",
  "body": "Las cámaras de la VLAN 30 no reciben direcciones. El ámbito del servidor DHCP es correcto, el helper del router es correcto, y un portátil enchufado directamente al router recibe una dirección enseguida. Así que está en algún sitio de `SW-CORE`.\n\nHay dos cámaras conectadas a él: `CAM-DOCK` y `CAM-GATE`. La línea al router `RTR-HQ` es el puerto `Gi1/0/1`. Hay dos errores, y son independientes entre sí.",
  "key": "Un troncal solo lleva lo que está en su lista.",
  "hint": "`show vlan brief` enseña quién vive dónde. `show interfaces trunk` enseña qué VLAN pueden pasar. Y cuidado: `switchport trunk allowed vlan 30` sustituye la lista entera.",
  "goals": [
   "Las dos cámaras están en la VLAN 30",
   "El troncal al router lleva la VLAN 30, y todavía todas las demás",
   "La configuración está guardada, y has salido del switch"
  ]
 },
 "n-sc-exit": {
  "title": "El mundo se acaba en el router",
  "body": "Anoche alguien «hizo limpieza» en `RTR-HQ`. Desde entonces, el router no llega ni a internet (dirección de prueba `198.51.100.20`) ni a la sucursal (`10.22.10.103`). Los servidores de su propia red siguen contestando.\n\nEl router del proveedor tiene la dirección `203.0.113.9`. La sucursal se aprende del vecino `172.16.0.2` por OSPF, y eso sigue funcionando. Al menos funcionaría, si nadie hubiera escrito algo mejor a mano.",
  "key": "Lo estático gana a OSPF, incluso cuando lo estático está mal.",
  "hint": "Lee `show ip route` despacio. ¿Quién es el gateway of last resort? ¿Y por qué hay una S delante de la sucursal, si OSPF la conoce? `no ip route ...` quita una entrada.",
  "goals": [
   "Internet vuelve a contestar",
   "La sucursal vuelve a contestar, y el camino viene de OSPF",
   "La ruta predeterminada equivocada ya no está",
   "Has probado las dos cosas con un ping desde el router",
   "La configuración está guardada, y has salido del router"
  ]
 },
 "n-slow": {
  "title": "Va lento",
  "body": "«Roto» es fácil. «Lento» es una novela de misterio. Y el primer capítulo es siempre el mismo: **¿lento comparado con qué?**\n\n- **Ancho de banda** es lo ancha que es la carretera. **Rendimiento** (throughput) es cuántos coches pasan de verdad. Entre los dos está todo lo que va mal.\n- **Latencia** es cuánto tarda un coche. Un satélite tiene una carretera ancha, y una larguísima.\n- **Jitter** es cuando los coches llegan a intervalos irregulares. A una descarga le da igual. En una llamada, la gente suena como robots.\n- **Pérdida de paquetes** es cuando desaparecen coches. Incluso un uno por ciento hace dudar a TCP, y el rendimiento se hunde.\n- **Congestión**: más coches que carretera. **Contención**: demasiada gente quiere el mismo carril, por ejemplo el mismo canal de radio.\n- **Cuello de botella**: decide el sitio más estrecho. Doce carriles antes y después del puente no ayudan si el puente tiene uno.\n\nAsí que no midas de punta a punta para luego adivinar. Mide **trozo a trozo**, y busca el sitio donde se vuelve lento.\n\n## Un clásico: el dúplex\n\nUn lado está puesto a mano en dúplex completo, el otro adivina medio. Lo pequeño funciona. Los archivos grandes se arrastran. En el lado medio suben los `late collision`, en el lado completo, los errores CRC. Los dos lados en automático, y se acabó.\n\n## En el aire\n\n- **Interferencias**: el microondas, el vecino, una cámara inalámbrica.\n- **Solapamiento de canales**: tus propios puntos de acceso se gritan unos a otros.\n- **Degradación o pérdida de señal**: paredes, estanterías de metal, distancia.\n- **Cobertura insuficiente**: simplemente hay un agujero en el mapa.\n- **Desasociación de clientes**: los aparatos son expulsados una y otra vez. Señal débil, o alguien lo hace a propósito.\n- **Roaming mal configurado**: caminas por el edificio, y el teléfono se agarra al primer punto de acceso como un niño a la pierna de su madre. Nombres distintos, contraseñas distintas, o demasiada potencia de emisión."
 },
 "n-slow-match": {
  "title": "¿Qué clase de lento?",
  "body": "Los ocho llaman y dicen «lento». ¿Qué quieren decir?",
  "key": "¿Lento comparado con qué?",
  "ask": "Causa",
  "rows": [
   [
    "«En las llamadas la gente suena como robots, las descargas van bien»",
    "Jitter"
   ],
   [
    "«Cada clic tarda dos segundos, pero después es rápido» (satélite)",
    "Latencia"
   ],
   [
    "«A las 9, cuando empiezan todos, todo se arrastra»",
    "Congestión"
   ],
   [
    "«Diez gigabits en todas partes, salvo un switch viejo en medio»",
    "Cuello de botella"
   ],
   [
    "«El correo funciona, copiar archivos grandes se arrastra, un puerto está en half»",
    "Dúplex que no coincide"
   ],
   [
    "«En la sala de reuniones, 40 personas comparten un punto de acceso»",
    "Contención"
   ],
   [
    "«En la última sala no hay nada de wifi»",
    "Cobertura insuficiente"
   ],
   [
    "«Cuando camino por la nave, se corta la llamada»",
    "Roaming mal configurado"
   ]
  ]
 },
 "n-sc-half": {
  "title": "Cuatro horas para una copia",
  "body": "La copia nocturna desde `WEB01` tarda cuatro horas desde la semana pasada. Antes eran veinte minutos. `FS01` es tan rápido como siempre. Los dos cuelgan de `SW-CORE`: `FS01` en el puerto `Gi1/0/2`, y `WEB01` en el puerto `Gi1/0/3`.\n\nEl puerto está activo, la luz está verde, y un ping tarda menos de un milisegundo.",
  "key": "Colisiones tardías: alguien está puesto en half.",
  "hint": "Compara `show interfaces Gi1/0/2` con `show interfaces Gi1/0/3`. Mira la palabra que hay delante de «duplex», y la velocidad.",
  "goals": [
   "Has mirado los contadores de los dos puertos",
   "El puerto de WEB01 va en dúplex completo y negocia su velocidad",
   "La configuración está guardada, y has salido del switch"
  ]
 },
 "n-tools": {
  "title": "La bolsa",
  "body": "Algunas de estas herramientas las tecleas, otras las tienes en la mano. En el examen describen un problema y preguntan cuál sacas de la bolsa.\n\n## Para teclear\n\n- `ping`: ¿contesta, y a qué velocidad?\n- `tracert` (Windows) y `traceroute` (Linux): ¿por qué camino va, y dónde termina?\n- `nslookup` y `dig`: ¿qué dice DNS?\n- `ipconfig` (Windows), `ip` e `ifconfig` (Linux): ¿quién soy yo?\n- `arp`: ¿quiénes son mis vecinos?\n- `netstat`: ¿quién habla, y quién escucha?\n- `tcpdump`: grabar paquetes en la ventana de texto. Con una ventana alrededor es un **analizador de protocolos** como Wireshark.\n- `nmap`: ¿qué puertas están abiertas?\n- **LLDP** y **CDP**: ¿quién está al otro extremo del cable?\n- **Medidor de velocidad**: ¿cómo de rápida es de verdad la línea a internet?\n\n## Para tener en la mano\n\n- **Generador de tonos y sonda** (toner and probe): una parte canta en el cable, la otra lo encuentra entre doscientos.\n- **Comprobador de cables**: ¿están conectados los ocho hilos, y en el orden correcto?\n- **Tap**: un aparatito que se pone en la línea y te da una copia de todo.\n- **Analizador de wifi**: ¿qué canales se usan, y con qué fuerza?\n- **Localizador visual de fallos**: una luz roja para fibra. Donde brilla por el lado, el vidrio está roto.\n\n## Para preguntar al aparato\n\n| Comando | La pregunta |\n| --- | --- |\n| `show mac-address-table` | ¿Detrás de qué puerto está este aparato? |\n| `show route` | ¿Qué camino toma el paquete? |\n| `show interface` | ¿Está sano el puerto? |\n| `show config` | ¿Cómo está configurado? |\n| `show arp` | ¿Qué dirección MAC es de esta IP? |\n| `show vlan` | ¿Qué puerto está en qué VLAN? |\n| `show power` | ¿Quién recibe cuánta potencia? |\n\nEstos son los nombres de los objetivos. Cada fabricante los escribe un poco distinto. Cisco dice `show ip route` y `show running-config`, y los switches más nuevos `show mac address-table` con espacios. Si conoces la pregunta, encontrarás el comando."
 },
 "n-tools-match": {
  "title": "¿Qué sacas de la bolsa?",
  "body": "Un problema, una herramienta.",
  "key": "Conoce la pregunta, y encontrarás el comando.",
  "ask": "Herramienta",
  "rows": [
   [
    "Doscientos cables grises, y necesitas el de la sala 212",
    "Generador de tonos y sonda"
   ],
   [
    "¿Están bien conectados los ocho hilos de este cable nuevo?",
    "Comprobador de cables"
   ],
   [
    "En algún punto de esta fibra, el vidrio está roto",
    "Localizador visual de fallos"
   ],
   [
    "¿Qué canales usan los vecinos?",
    "Analizador de wifi"
   ],
   [
    "¿Qué se dicen exactamente el cliente y el servidor?",
    "Analizador de protocolos"
   ],
   [
    "¿Qué puertas tiene abiertas este servidor?",
    "nmap"
   ],
   [
    "¿En qué router termina el camino?",
    "tracert"
   ],
   [
    "¿Detrás de qué puerto del switch está esta dirección MAC?",
    "show mac-address-table"
   ],
   [
    "¿Por qué no recibe corriente la cámara?",
    "show power"
   ]
  ]
 },
 "n-sc-three": {
  "title": "El último ticket antes del examen",
  "body": "La cámara `CAM-DOCK` debe guardar sus grabaciones en `FS01` (`10.20.0.20`, puerto 445). No lo hace. Ya lo han mirado tres compañeros, y cada uno estaba seguro de que la culpa era de los otros.\n\nEmpiezas por abajo. La cámara cuelga de `SW-CORE`, puerto `Gi1/0/10`. Su puerta de enlace es `RTR-HQ`, interfaz `Gi0/0.30`, y ahí cuelga la lista de acceso 130. Las cámaras deben llegar al puerto 445 de `FS01`, y a internet, y a **nada más** de la empresa.\n\nCuando termines, escribe una nota corta en `C:\\Reports\\camera.txt` con las dos líneas `Cause:` y `Solution:`. A tus tres compañeros les gustaría leerla.",
  "key": "De abajo arriba, y no te pares en el primer fallo.",
  "hint": "Primero el puerto: ¿qué dice `show interfaces status`? Después la lista: decide la primera regla que encaja. Las reglas nuevas se añaden al final, así que borra la lista con `no access-list 130` y escríbela otra vez en el orden correcto.",
  "goals": [
   "El puerto de la cámara está encendido",
   "La cámara puede llegar a FS01 en el puerto 445",
   "Sigue sin llegar a nada más de la empresa, pero sí a internet",
   "Los dos aparatos están guardados",
   "La nota tiene una causa y una solución"
  ]
 },
 "n8-check": {
  "title": "Prueba de conocimientos: encontrar fallos",
  "q": [
   [
    "Tienes una teoría, y tu prueba la ha confirmado. ¿Cuál es el SIGUIENTE paso?",
    [
     "Establecer un plan de acción",
     "Documentar tus hallazgos",
     "Verificar que todo funciona",
     "Volver a preguntar al usuario"
    ],
    "Antes de tocar nada, piensa en los efectos secundarios."
   ],
   [
    "La reparación funciona. ¿Qué haces ANTES de escribir la documentación?",
    [
     "Verificar que todo el sistema funciona",
     "Establecer una teoría nueva",
     "Escalar al nivel siguiente",
     "Identificar los síntomas"
    ],
    "Y cuidar de que no vuelva a pasar."
   ],
   [
    "Empiezas con un ping, en medio del modelo OSI, y decides entonces si subes o bajas. ¿Qué es esto?",
    [
     "Divide y vencerás",
     "De arriba abajo",
     "De abajo arriba",
     "Cuestionar lo evidente"
    ],
    "El resultado te ahorra medio edificio."
   ],
   [
    "Un usuario dice «desde esta mañana no funciona nada». ¿Qué pregunta es la más útil?",
    [
     "¿Qué ha cambiado desde ayer?",
     "¿Ya ha llamado antes por esto?",
     "¿De qué marca es su ordenador?",
     "¿Quién le ha dicho que nos llame?"
    ],
    "Casi todos los fallos empiezan con un cambio."
   ],
   [
    "El contador de errores CRC sube en un puerto. ¿Dónde miras?",
    [
     "En el cable y los conectores",
     "En la tabla de rutas",
     "En el ámbito DHCP",
     "En la base de datos de VLAN"
    ],
    "La trama llega dañada."
   ],
   [
    "Suben los output drops, y no hay errores CRC. ¿Cuál es el problema?",
    [
     "Demasiado tráfico para el puerto",
     "Un cable dañado en el puerto",
     "Una VLAN equivocada en el puerto",
     "Un conector sin terminar"
    ],
    "Las tramas están bien, no hay sitio para ellas."
   ],
   [
    "Un puerto muestra «err-disabled». ¿Qué haces PRIMERO?",
    [
     "Buscar el motivo en el registro",
     "Escribir no shutdown enseguida",
     "Cambiar hoy mismo el switch",
     "Pasar el cable a otro puerto"
    ],
    "Si no, vuelve a caer en un minuto."
   ],
   [
    "Un puerto muestra «administratively down». ¿Qué significa?",
    [
     "Alguien lo ha apagado",
     "El cable está roto",
     "El switch se protege a sí mismo",
     "El grupo lo ha rechazado"
    ],
    "La palabra de la autoprotección es err-disabled."
   ],
   [
    "Una línea de fibra nueva no tiene enlace, y los dos módulos están bien. ¿Cuál es la prueba más rápida?",
    [
     "Cambiar las dos fibras entre sí en un lado",
     "Sustituir la fibra por una línea de cobre",
     "Aumentar la MTU en los dos lados",
     "Reiniciar los dos switches"
    ],
    "Quizá los dos envían por la misma fibra."
   ],
   [
    "Un punto de acceso nuevo en un switch PoE viejo se reinicia todo el tiempo. ¿Cuál es la causa MÁS probable?",
    [
     "El puerto da muy poca potencia",
     "El SSID del punto de acceso está oculto",
     "El punto de acceso tiene una VLAN equivocada",
     "Al cable le faltan diez metros"
    ],
    "802.3af tiene 15 vatios, y muchos nuevos quieren 30."
   ],
   [
    "Una línea de cobre mide 140 metros, y el enlace va y viene. ¿Cuál es el motivo?",
    [
     "Atenuación",
     "Diafonía",
     "Jitter",
     "Contención"
    ],
    "Después de 100 metros, se acabó."
   ],
   [
    "Alguien destrenzó cinco centímetros de los pares para hacer un conector. ¿Cuál es la consecuencia?",
    [
     "Diafonía",
     "Latencia",
     "Un bucle",
     "Un giant"
    ],
    "El trenzado es la protección."
   ],
   [
    "¿Qué peligro hay en mirar dentro de una fibra para ver si hay luz?",
    [
     "Una luz invisible puede dañar el ojo",
     "Tu aliento rompe el vidrio fino",
     "El switch ve un enlace y se reinicia",
     "El conector se calienta demasiado"
    ],
    "Tú no puedes verla, pero ella a ti sí."
   ],
   [
    "Todas las redes del edificio fallan en el mismo segundo, y todas las luces de los puertos parpadean. ¿Qué sospechas?",
    [
     "Un bucle de switching",
     "Una concesión caducada",
     "Una puerta de enlace equivocada",
     "Una señal débil"
    ],
    "Saca lo que se enchufó el último."
   ],
   [
    "Un ordenador llega a sus vecinos, pero a ninguna otra red. ¿Qué es lo MÁS probable que esté mal?",
    [
     "La puerta de enlace predeterminada",
     "El servidor DNS",
     "La VLAN nativa",
     "El presupuesto PoE"
    ],
    "La red propia no necesita puerta de enlace."
   ],
   [
    "Un ordenador con 10.20.10.14 llega a 10.20.10.20 pero no a 10.20.10.200. ¿Qué ajuste compruebas?",
    [
     "La máscara de subred",
     "La duración de la concesión",
     "El sufijo DNS",
     "El ajuste de dúplex"
    ],
    "Con /25 cree que .200 vive en otra red."
   ],
   [
    "En la tabla ARP, la dirección MAC de una IP cambia cada pocos minutos. ¿Qué indica esto?",
    [
     "Una dirección IP duplicada",
     "Falta la ruta predeterminada",
     "Un conjunto de direcciones agotado",
     "Un troncal roto"
    ],
    "Dos aparatos se pelean por la misma dirección. O uno de ellos es un atacante."
   ],
   [
    "Una VLAN nueva funciona en el primer switch, pero no en el segundo. ¿Qué compruebas?",
    [
     "Las VLAN permitidas en el troncal",
     "La concesión del ámbito",
     "El nombre del segundo switch",
     "La zona DNS de la VLAN"
    ],
    "Un troncal solo lleva lo que está en su lista."
   ],
   [
    "Alguien escribe «switchport trunk allowed vlan 30» en un troncal que funciona. ¿Qué pasa?",
    [
     "Ya solo pasa la VLAN 30",
     "Pasa también la VLAN 30",
     "Nada, hasta el reinicio",
     "El puerto se convierte en puerto de acceso"
    ],
    "El comando sustituye la lista. Con «add» se añadiría."
   ],
   [
    "Los ordenadores esperan 30 segundos a la red después de enchufarlos. ¿Qué ayuda en estos puertos?",
    [
     "PortFast",
     "Tramas jumbo",
     "LACP",
     "Un relé"
    ],
    "Un ordenador no puede formar un bucle, así que el puerto puede saltarse la espera."
   ],
   [
    "OSPF conoce el camino correcto, pero el router usa una ruta estática equivocada. ¿Por qué?",
    [
     "La estática tiene la distancia menor",
     "La estática tiene el prefijo más largo",
     "OSPF no se guardó en el router",
     "OSPF solo trabaja de noche"
    ],
    "1 contra 110."
   ],
   [
    "El router llega a todas las redes de dentro, pero a nada de internet. ¿Qué buscas?",
    [
     "La ruta predeterminada",
     "El puente raíz",
     "La VLAN de voz",
     "El registro PTR"
    ],
    "Gateway of last resort."
   ],
   [
    "Las llamadas suenan entrecortadas, mientras las descargas son rápidas. ¿Qué valor mides?",
    [
     "Jitter",
     "Ancho de banda",
     "MTBF",
     "Atenuación"
    ],
    "Los paquetes llegan de forma irregular."
   ],
   [
    "Una línea de satélite tiene 200 Mbit/s, y aun así cada clic parece lento. ¿Por qué?",
    [
     "La latencia es alta",
     "El ancho de banda es bajo",
     "La MTU es demasiado grande",
     "El dúplex es medio"
    ],
    "Una carretera ancha, y una larguísima."
   ],
   [
    "Un puerto muestra half duplex y muchas colisiones tardías. ¿Qué ha pasado?",
    [
     "Un lado está puesto a mano, el otro adivina",
     "El cable mide más de cien metros",
     "La VLAN no está permitida en el troncal",
     "El switch ha gastado su presupuesto de potencia"
    ],
    "Pon los dos en automático."
   ],
   [
    "Un usuario camina por la nave, y el teléfono sigue en el punto de acceso lejano aunque hay uno cerca. ¿Qué es esto?",
    [
     "Un problema de roaming",
     "Un problema de DHCP",
     "Un bucle de enrutamiento",
     "Un portal cautivo"
    ],
    "Muchas veces la potencia de emisión es demasiado alta."
   ],
   [
    "En un rincón de un edificio nuevo no hay nada de señal. ¿Qué se olvidó?",
    [
     "Un estudio inalámbrico",
     "Una zona inversa",
     "Un jump box",
     "Un puerto troncal"
    ],
    "El mapa de calor habría enseñado el agujero."
   ],
   [
    "Tienes que encontrar un cable entre doscientos sin etiquetar. ¿Qué coges?",
    [
     "Un generador de tonos y sonda",
     "Un localizador visual de fallos",
     "Un analizador de protocolos",
     "Un analizador de wifi"
    ],
    "Una parte canta, la otra escucha."
   ],
   [
    "¿Qué comando enseña detrás de qué puerto del switch está un aparato?",
    [
     "show mac-address-table",
     "show route",
     "show power",
     "show arp"
    ],
    "show arp relaciona una IP con una MAC. Dónde está enchufada lo sabe el switch."
   ],
   [
    "Una fibra está rota en algún punto del rack. ¿Qué herramienta te enseña el sitio?",
    [
     "Un localizador visual de fallos",
     "Un generador de tonos y sonda",
     "Un medidor de velocidad",
     "Un tap"
    ],
    "La luz roja sale por donde está roto el vidrio."
   ],
   [
    "Quieres ver en un servidor Linux, en la ventana de texto, qué paquetes llegan. ¿Qué herramienta?",
    [
     "tcpdump",
     "nslookup",
     "ifconfig",
     "traceroute"
    ],
    "En Windows, pktmon hace un trabajo parecido."
   ],
   [
    "¿Qué comando te dice qué servidor DNS dio la respuesta, y qué dijo?",
    [
     "nslookup",
     "netstat",
     "arp",
     "ipconfig"
    ],
    "En Linux, dig te dice todavía más."
   ]
  ]
 }
};
