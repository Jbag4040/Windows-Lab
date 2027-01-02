/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n4, es. The fields are explained at fill() in js/i18n.js.
export default {
 "n-wifi": {
  "title": "Compartir el aire",
  "body": "En un cable estás solo. En el aire todos oyen a todos, y solo puede hablar uno a la vez. Esta única frase explica la mayoría de las quejas sobre el wifi.\n\n## Tres bandas\n\n**2,4 GHz** llega lejos y atraviesa paredes, y está abarrotada: vecinos, microondas, vigilabebés. Solo hay tres canales que no se solapan: **1, 6 y 11**. Apréndetelos como tu cumpleaños. **5 GHz** tiene muchos más **canales que no se solapan**, es más rápida, y no le gustan las paredes. **6 GHz** es nueva, está vacía y es muy rápida. Exige WPA3, y aparatos que no sean demasiado viejos.\n\nEl **ancho de canal** es el número de carriles: 20, 40, 80, 160 MHz. Ancho es rápido, y ancho gasta los canales. En una oficina con muchos puntos de acceso, estrecho es mejor para todos.\n\nEl **band steering** empuja suavemente fuera de los 2,4 a los aparatos que saben usar 5 GHz. Y cada país decide qué canales y cuánta potencia están permitidos. Este lado **normativo** importa en la práctica: **802.11h** hace que un punto de acceso deje enseguida un canal de 5 GHz cuando oye un radar meteorológico. Si tu wifi salta cerca de un aeropuerto, no es un fantasma.\n\n## Nombres\n\nEl **SSID** es el nombre que ve la gente. El **BSSID** es la dirección MAC de la radio de un solo punto de acceso. Si varios puntos de acceso comparten un nombre, todos juntos son un **ESSID**, y puedes caminar de uno al siguiente.\n\n## Formas\n\nLo habitual es el modo **infraestructura**: todos hablan con un punto de acceso. **Ad hoc** son dos aparatos sin ninguno. En una **malla** (mesh), los puntos de acceso se pasan el tráfico por radio, bueno donde no llega ningún cable, y más lento con cada salto. **Punto a punto** es una línea de radio entre dos edificios.\n\nUna antena **omnidireccional** brilla como una bombilla, en todas las direcciones. Una **direccional** es una linterna: para el pasillo largo, o el edificio de enfrente.\n\nUn punto de acceso **autónomo** tiene su propia configuración, bueno para uno o dos. Uno **ligero** (lightweight) lo recibe todo de un controlador, y sin él sabe hacer poco.\n\n## La cerradura\n\nCon **WPA2** o **WPA3** hay dos maneras de entrar. Una **clave precompartida** (PSK) es una sola contraseña para todos, y cuando se va un empleado tendrías que cambiarla para todos. **Enterprise** pide a cada persona su propia cuenta, a través de 802.1X y un servidor RADIUS. Para las visitas está la **red de invitados**, separada de todo, a menudo con un **portal cautivo**: la página en la que aceptas las normas antes de salir a internet."
 },
 "n-air": {
  "title": "¿Quién grita en qué canal?",
  "body": "En un rincón de la oficina el wifi va lento, aunque la señal es fuerte. Fuerte no es la cuestión. La cuestión es: ¿quién más habla en el mismo canal?\n\n`netsh wlan show networks mode=bssid` enumera cada radio que hay a tu alrededor, con su señal y su canal. Cuenta, para cada uno de los tres canales 1, 6 y 11, quién está ahí, y con qué volumen. El mejor canal es aquel en el que los demás hablan bajito.\n\nNo elijas el canal 3 porque parece libre. Está entre el 1 y el 6, y molesta a los dos. Es la persona que se queda en la puerta y habla con las dos habitaciones.",
  "task": "Mira las redes que hay alrededor de `WS-014`. ¿Cuál de los tres canales es el mejor para un punto de acceso nuevo en 2,4 GHz? Escribe solo el número en `C:\\Users\\Public\\channel.txt`.",
  "key": "1, 6, 11. Y después el más silencioso.",
  "linux": "`nmcli dev wifi list` o `iw dev wlan0 scan`.",
  "anatomy": [
   "quién hay alrededor",
   "cada radio, con señal y canal"
  ]
 },
 "n-wifi-match": {
  "title": "Palabras en el aire",
  "body": "¿Qué palabra corresponde a qué frase?",
  "key": "B es una caja, E son todos.",
  "ask": "Palabra",
  "rows": [
   [
    "El nombre que la gente ve en la lista",
    "SSID"
   ],
   [
    "La dirección MAC de una radio",
    "BSSID"
   ],
   [
    "Todos los puntos de acceso con el mismo nombre, juntos",
    "ESSID"
   ],
   [
    "La página en la que un invitado acepta las normas",
    "Portal cautivo"
   ],
   [
    "El punto de acceso deja el canal por un radar",
    "802.11h"
   ],
   [
    "Pasar el teléfono de 2,4 a 5 GHz",
    "Band steering"
   ],
   [
    "Una antena para el edificio de enfrente",
    "Direccional"
   ],
   [
    "Un punto de acceso que lo recibe todo del controlador",
    "Ligero (lightweight)"
   ],
   [
    "Cada persona inicia sesión con su propia cuenta",
    "WPA3 Enterprise"
   ]
  ]
 },
 "n-room": {
  "title": "El cuarto donde está el ruido",
  "body": "Toda red tiene un cuarto que nadie quiere limpiar. El cable de tu proveedor termina en el **MDF**, el distribuidor principal (main distribution frame). Desde ahí salen líneas hacia los **IDF**, los armarios más pequeños de cada planta. Recuerda: M es el principal, I es el intermedio.\n\n## El rack\n\nLos aparatos se miden en **unidades de rack**: una **U** son 1,75 pulgadas, y un **tamaño de rack** normal son 42 U. Antes de pedir nada, mide también el fondo. Es un momento triste cuando la puerta no cierra.\n\nEn un **panel de parcheo**, los cables de la pared terminan para siempre. No vuelves a tocarlos, y solo enchufas cables cortos del panel al switch. Para fibra, lo mismo se llama **panel de distribución de fibra**. Etiqueta los dos extremos. Te lo agradecerás a ti mismo, y todos los que vengan después también.\n\nQue **se cierre con llave** no es un detalle. Quien puede abrir el armario puede enchufar un aparatito, y para eso no necesita contraseña.\n\n## Aire\n\nUn switch aspira aire por un lado y lo expulsa por el otro. Con **port-side intake**, el aire frío entra por donde están los puertos. Con **port-side exhaust** sale por ahí. En un centro de datos todos los aparatos tienen que soplar en la misma dirección, con aire frío delante y caliente detrás. Uno que está al revés respira lo que expulsan sus vecinos, y muere pronto.\n\n## Electricidad\n\nUn **SAI** (UPS) es la batería que cubre los primeros minutos. Una **PDU** es la regleta para mayores, a menudo una que puedes medir y encender por la red. Suma la **carga eléctrica** antes de enchufar algo: un interruptor automático no discute. Y comprueba el **voltaje**: 120, 208 o 230 voltios, según el aparato y el país. Los aparatos con dos fuentes de alimentación van en dos circuitos distintos. Las dos en la misma regleta es decoración.\n\n## El clima\n\n**Temperatura** de unos 64 a 81 grados Fahrenheit (18 a 27 Celsius). **Humedad** de un 40 a un 60 por ciento: demasiado seco significa electricidad estática, demasiado húmedo significa óxido. Para la **extinción de incendios** hay gas o un sistema especial en vez de rociadores corrientes, porque el agua salva el edificio y mata todo lo que hay en el rack. Si un sistema de gas da la alarma, sal primero del cuarto, y piensa después."
 },
 "n-room-match": {
  "title": "La visita a la sala de servidores",
  "body": "Una compañera nueva va señalando cosas. ¿Qué contestas?",
  "key": "Principal, e intermedio.",
  "ask": "Es",
  "rows": [
   [
    "«¿Por dónde entra la línea del proveedor?»",
    "MDF"
   ],
   [
    "«¿Y el armarito de la tercera planta?»",
    "IDF"
   ],
   [
    "«¿Todos los cables de las paredes terminan aquí?»",
    "Panel de parcheo"
   ],
   [
    "«¿La caja pesada con las baterías?»",
    "SAI (UPS)"
   ],
   [
    "«¿La regleta con un cable de red?»",
    "PDU"
   ],
   [
    "«¿El aire frío entra por donde están los cables?»",
    "Port-side intake"
   ],
   [
    "«¿Lo mismo que este panel, pero para vidrio?»",
    "Panel de distribución de fibra"
   ]
  ]
 },
 "n4-check": {
  "title": "Prueba de conocimientos: el wifi y el cuarto detrás de la puerta",
  "q": [
   [
    "¿Qué canales no se solapan en 2,4 GHz?",
    [
     "1, 6, 11",
     "1, 5, 9",
     "2, 7, 12",
     "3, 6, 9"
    ],
    "Apréndetelos como tu cumpleaños."
   ],
   [
    "Una oficina tiene 30 puntos de acceso muy juntos, todos con canales de 160 MHz. La gente se queja. ¿Qué cambias?",
    [
     "Usar canales más estrechos",
     "Usar más potencia de emisión",
     "Usar un solo canal para todos",
     "Usar un SSID distinto en cada uno"
    ],
    "Los canales anchos gastan el espectro, y los puntos de acceso se molestan entre sí."
   ],
   [
    "Cerca de un aeropuerto, los puntos de acceso de 5 GHz cambian de canal por su cuenta. ¿Por qué?",
    [
     "802.11h les hace evitar un radar",
     "Band steering los empuja fuera",
     "El controlador ha perdido su licencia",
     "El portal cautivo ha caducado"
    ],
    "Es una norma de las autoridades, no un fallo."
   ],
   [
    "¿Qué te dice un BSSID?",
    [
     "A qué punto de acceso estás conectado",
     "Qué contraseña usa la red",
     "A qué VLAN pertenecen los invitados",
     "Qué ancho de canal está puesto"
    ],
    "Es la dirección MAC de una radio."
   ],
   [
    "Se va un empleado. ¿Con qué configuración solo tienes que bloquear UNA cuenta?",
    [
     "WPA3 Enterprise",
     "WPA3 con una PSK",
     "WPA2 con una PSK",
     "Una red de invitados abierta"
    ],
    "Con una clave compartida tendrías que cambiarla para todos."
   ],
   [
    "Tienes que conectar por radio un edificio del otro lado de la calle. ¿Qué antena?",
    [
     "Una direccional",
     "Una omnidireccional",
     "Una malla de bombillas",
     "Una ligera (lightweight)"
    ],
    "Una linterna, no una bombilla."
   ],
   [
    "Administras 80 puntos de acceso. ¿De qué tipo los compras?",
    [
     "Ligeros, con un controlador",
     "Autónomos, cada uno con sus ajustes",
     "Ad hoc, sin ningún punto de acceso",
     "Autónomos, con una PSK para cada uno"
    ],
    "Autónomo es bueno para uno o dos."
   ],
   [
    "La señal es fuerte, y el wifi va lento. ¿Qué miras primero?",
    [
     "Quién más usa el mismo canal",
     "Si el SSID es demasiado largo",
     "Si la antena está limpia",
     "Qué número de VLAN está configurado"
    ],
    "Fuerte no es la cuestión. ¿Quién más está hablando?"
   ],
   [
    "¿Por qué se conoce la banda de 6 GHz?",
    [
     "Pocas interferencias, y hace falta WPA3",
     "El mayor alcance a través de paredes gruesas",
     "Funciona enseguida con todos los aparatos viejos",
     "Solo tres canales sin solaparse"
    ],
    "Nueva, vacía, rápida, y no para todos."
   ],
   [
    "¿Dónde termina normalmente la línea del proveedor de internet?",
    [
     "En el MDF",
     "En el IDF",
     "En la PDU",
     "En la SVI"
    ],
    "M de main. Desde ahí salen líneas hacia los IDF."
   ],
   [
    "Un servidor tiene dos fuentes de alimentación. ¿Cómo las conectas?",
    [
     "A dos circuitos distintos",
     "A la misma regleta del SAI",
     "Una a la corriente, otra de reserva",
     "Las dos al enchufe más cercano"
    ],
    "Si no, un solo fusible se lleva las dos."
   ],
   [
    "¿Por qué todos los aparatos de un rack tienen que soplar en la misma dirección?",
    [
     "Para que ninguno respire aire caliente",
     "Para que los ventiladores hagan menos ruido",
     "Para que el polvo se quede fuera",
     "Para que los puertos estén delante"
    ],
    "Pasillo frío delante, pasillo caliente detrás."
   ],
   [
    "El aire de la sala de servidores es demasiado seco. ¿Cuál es el peligro?",
    [
     "La electricidad estática",
     "Óxido en los contactos",
     "Un voltaje más bajo",
     "Moho en el rack"
    ],
    "Demasiado húmedo significaría óxido."
   ],
   [
    "¿Por qué los cables de la pared terminan en un panel de parcheo y no en el switch?",
    [
     "Para que no se muevan nunca más",
     "Para que la señal sea más fuerte",
     "Para que cada uno tenga su propia VLAN",
     "Para que el switch gaste menos energía"
    ],
    "Solo mueves los cables cortos de delante."
   ]
  ]
 }
};
