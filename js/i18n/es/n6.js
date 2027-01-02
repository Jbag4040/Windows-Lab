/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n6, es. The fields are explained at fill() in js/i18n.js.
export default {
 "n-dhcp": {
  "title": "Direcciones para todos",
  "body": "En el segundo curso ya llevaste un servidor DHCP. Así que esta página solo reúne las palabras, y añade las dos cosas que allí no te hicieron falta.\n\n- **Ámbito** (scope): el rango del que el servidor reparte direcciones.\n- **Exclusión**: una parte de él que no se toca, por ejemplo para impresoras con direcciones fijas.\n- **Reserva**: esta dirección MAC recibe siempre esta dirección.\n- **Duración de la concesión** (lease time): cuánto tiempo puede quedársela alguien. Ocho días en la oficina, dos horas en el wifi de invitados.\n- **Opciones**: lo que se envía con ella, como la puerta de enlace (3) y los servidores DNS (6).\n\n## La pregunta que se queda en casa\n\nUn ordenador nuevo no tiene dirección, así que grita a todos: «¿Hay algún servidor DHCP?» Eso es un **broadcast**, y un router no reenvía nunca los broadcasts. Así que cada red necesitaría su propio servidor DHCP. O ayuda el router. Un **relé DHCP** (DHCP relay), que Cisco llama **IP helper**, está atento al grito y lo lleva como una carta normal al servidor de la otra red. La carta dice de qué red vino el grito, y así el servidor elige el ámbito correcto.\n\nAsí que si una VLAN nueva no recibe direcciones, aunque el ámbito es perfecto, pregunta: ¿tiene el router el helper?\n\n## IPv6 sabe hacerlo solo\n\nCon **SLAAC** (autoconfiguración de direcciones sin estado), el router anuncia: «Esta red se llama 2001:db8:30::/64». El aparato se inventa la segunda mitad, comprueba que no la tiene nadie más, y ha terminado. Sin servidor, sin lista. Y tampoco hay lista para ti, si quieres saber quién era."
 },
 "n-relay": {
  "title": "El grito que nadie oye",
  "body": "Las cámaras tienen ahora su propia red, `10.20.30.0/24`, con la puerta de enlace `10.20.30.1`. Pero no reciben direcciones. El servidor DHCP `DC01` está en otra red, y nunca ha oído hablar de esta.\n\nFaltan dos cosas. **En el servidor**: un ámbito, con un rango y la puerta de enlace como opción. Deja libres las diez primeras direcciones del rango con una exclusión, porque el instalador quiere dar direcciones fijas a los grabadores.\n\n**En el router**: el helper. `ip helper-address 10.20.0.10` está en la interfaz donde se **grita**, o sea en `Gi0/0.30`, y nombra el servidor. A la gente le gusta ponerlo en el otro lado, y ahí no ayuda a nadie.",
  "task": "En `DC01`, crea el ámbito `Cameras` de `10.20.30.50` a `10.20.30.99` con la máscara `255.255.255.0`, excluye de `.50` a `.59`, y pon el router `10.20.30.1`. En `RTR-HQ`, pon el helper `10.20.0.10` en `Gi0/0.30`, y guarda.",
  "key": "El helper está donde se grita.",
  "linux": "`dhcrelay -4 -i eth0.30 10.20.0.10`",
  "anatomy": [
   "el rango",
   "y lo que queda libre",
   "la puerta de enlace",
   "lleva los gritos a este servidor"
  ]
 },
 "n-dns-time": {
  "title": "Los nombres y la hora exacta",
  "body": "Conoces DNS de dos cursos. Aquí están los registros para el examen en un solo sitio:\n\n| Registro | Contesta la pregunta | Ejemplo |\n| --- | --- | --- |\n| A | de nombre a dirección IPv4 | web01 es 10.20.0.30 |\n| AAAA | de nombre a dirección IPv6 | web01 es 2001:db8::30 |\n| CNAME | otro nombre para un nombre | portal es web01 |\n| MX | ¿quién recoge el correo? | mail, preferencia 10 |\n| TXT | texto libre, a menudo para demostrar algo | v=spf1 mx -all |\n| NS | ¿qué servidores conocen esta zona? | dc01, dc02 |\n| PTR | de dirección a nombre, al revés | 10.20.0.30 es web01 |\n\nUna zona **directa** (forward) convierte nombres en direcciones, una zona **inversa** (reverse) convierte direcciones en nombres. El servidor **principal** guarda la zona y puede cambiarla. El **secundario** tiene una copia que solo puede leer. Una respuesta **autoritativa** viene de un servidor que guarda la zona él mismo. Una **no autoritativa** viene de alguien que preguntó y se acordó. Y un servidor **recursivo** toma tu pregunta, recorre el mundo entero por ti, y vuelve con la respuesta.\n\nEl **archivo hosts** es más viejo que todo esto. Todos los ordenadores siguen leyéndolo primero, y es la explicación de más o menos uno de cada diez misterios de DNS.\n\n## DNS con un sello, y DNS en un sobre\n\nEstos tres se confunden fácilmente. **DNSSEC** es una *firma*: puedes comprobar que nadie ha cambiado la respuesta. Todos pueden seguir leyéndola. **DNS over HTTPS** (DoH) y **DNS over TLS** (DoT) son un *sobre*: nadie por el camino puede leerla. DoH usa el puerto 443, y parece una página web cualquiera. DoT usa el puerto 853, y se puede reconocer y bloquear.\n\n## La hora\n\nSi los relojes no coinciden, los registros no valen nada, los certificados fallan, y en un dominio nadie puede iniciar sesión. **NTP** los mantiene juntos, con unos pocos milisegundos. El **estrato** (stratum) dice a qué distancia está alguien del reloj de verdad: 1 está justo al lado. **PTP** es mucho más fino, por debajo de una millonésima de segundo, para bolsas, redes eléctricas y estudios de televisión. **NTS** le da a NTP una firma, para que nadie pueda enviarte una hora falsa. Porque quien puede atrasar tu reloj puede volver a hacer válido un certificado caducado."
 },
 "n-records": {
  "title": "Tres preguntas para la guía telefónica",
  "body": "Un cliente dice que vuestros correos acaban en la carpeta de spam. Antes de llamar a nadie, mira lo que tu propio dominio le cuenta al mundo. `Resolve-DnsName` pide cualquier tipo de registro con `-Type`, y `nslookup -type=txt` hace lo mismo.\n\nEl registro **TXT** con `v=spf1` enumera quién puede enviar correo en nombre de tu dominio. El registro **MX** dice quién lo recibe. Y el registro **PTR** vuelve a convertir una dirección en un nombre: simplemente pregunta por la dirección en vez de por el nombre. A los servidores de correo les gusta comprobar si coinciden las dos direcciones.",
  "task": "Escribe tres líneas en `C:\\Reports\\dns.txt`: `Mail: <the server that receives mail>` (el servidor que recibe el correo), `Sender: <the address that may send, from the SPF text>` (la dirección que puede enviar, del texto SPF), y `Name: <which name belongs to 10.20.0.11>` (qué nombre corresponde a 10.20.0.11).",
  "key": "TXT demuestra, MX recibe, PTR va al revés.",
  "linux": "`dig harborpine.example TXT` y `dig -x 10.20.0.11`",
  "anatomy": [
   "sobre nuestro dominio",
   "los textos libres",
   "al revés, de la dirección al nombre"
  ]
 },
 "n-records-match": {
  "title": "¿Qué registro, qué palabra?",
  "body": "DHCP, DNS y la hora, todo mezclado, como en el examen.",
  "key": "DNSSEC es un sello, DoH es un sobre.",
  "ask": "Palabra",
  "rows": [
   [
    "¿Adónde va el correo de nuestro dominio?",
    "MX"
   ],
   [
    "¿Qué nombre corresponde a esta dirección?",
    "PTR"
   ],
   [
    "¿Qué dirección del protocolo nuevo tiene este nombre?",
    "AAAA"
   ],
   [
    "Nadie puede cambiar la respuesta por el camino",
    "DNSSEC"
   ],
   [
    "Nadie puede leer la pregunta por el camino, por el puerto 443",
    "DoH"
   ],
   [
    "Relojes que coinciden hasta una millonésima de segundo",
    "PTP"
   ],
   [
    "Una firma para la hora",
    "NTS"
   ],
   [
    "El servidor DHCP está en otra red",
    "Relé (relay)"
   ],
   [
    "Esta impresora recibe siempre la misma dirección",
    "Reserva"
   ],
   [
    "Una dirección IPv6 sin ningún servidor",
    "SLAAC"
   ]
  ]
 },
 "n-access": {
  "title": "Maneras de entrar en el edificio",
  "body": "Estás en casa, y el router está en un armario a 200 millas. ¿Cómo llegas a él? ¿Y cómo llegas a él cuando lo que está roto es justo ese router?\n\n## VPN\n\n- **De sitio a sitio** (site-to-site): dos oficinas, conectadas todo el tiempo. La gente no nota nada, los routers se arreglan entre ellos.\n- **De cliente a sitio** (client-to-site): una persona con un programa en el portátil.\n- **Sin cliente** (clientless): una persona con nada más que un navegador. Bueno para un ordenador ajeno, y limitado a lo que sabe hacer una página web.\n\nCon un **túnel dividido** (split tunnel), solo el tráfico de la empresa va por la VPN, y el vídeo va directo a internet. Rápido, pero la empresa no ve el resto. Con un **túnel completo** (full tunnel), todo pasa por la empresa. Más seguro, más lento, y el vídeo lo paga la línea de la empresa.\n\n## Hasta el aparato\n\n- **SSH**: texto, cifrado. Tu manera habitual.\n- **GUI**: una página web, para gente a la que le gusta hacer clic, y para firewalls con mil reglas.\n- **API**: para programas. Un script no hace clic.\n- **Consola**: un cable directo al aparato. Funciona incluso cuando no funciona nada más, porque no necesita red.\n\n## El portero\n\nUn **jump box** (o jump host) es un ordenador bien protegido por el que tiene que pasar todo administrador. Los aparatos solo aceptan conexiones desde él. Así hay una sola puerta que vigilar, y un solo sitio donde queda todo registrado. `ADM01` es el jump box de esta empresa.\n\n## El segundo camino\n\n**En banda** (in-band): administras la red a través de la propia red. Cómodo, y se acaba justo cuando más lo necesitas. **Fuera de banda** (out-of-band): un camino aparte, por ejemplo un servidor de consolas con un módem celular. Cuesta un poco cada mes. El día en que te hayas dejado fuera a ti mismo con una línea equivocada, te ahorra un viaje de 200 millas."
 },
 "n-access-match": {
  "title": "¿Por dónde entras?",
  "body": "Para cada situación hay una manera que encaja mejor.",
  "key": "En banda se acaba justo cuando lo necesitas.",
  "ask": "Entrada",
  "rows": [
   [
    "Sucursal y central, conectadas día y noche",
    "VPN de sitio a sitio"
   ],
   [
    "Una consultora con un portátil ajeno, y solo un navegador",
    "VPN sin cliente"
   ],
   [
    "Todo el tráfico del portátil tiene que pasar por nuestro firewall",
    "Túnel completo"
   ],
   [
    "La videollamada no debe pasar por la empresa",
    "Túnel dividido"
   ],
   [
    "El router ya no contesta en ninguna dirección, y estás a su lado",
    "Cable de consola"
   ],
   [
    "Un script pregunta a 300 aparatos por su versión",
    "API"
   ],
   [
    "Todos los administradores tienen que pasar por un ordenador vigilado",
    "Jump box"
   ],
   [
    "Un módem celular para el día en que muera la línea principal",
    "Administración fuera de banda"
   ]
  ]
 },
 "n6-check": {
  "title": "Prueba de conocimientos: servicios y maneras de entrar",
  "q": [
   [
    "Una VLAN nueva no recibe direcciones. El servidor DHCP está en otra red, y su ámbito es correcto. ¿Qué falta?",
    [
     "Un relé en el router",
     "Una reserva para el router",
     "Un segundo ámbito para el servidor",
     "Una concesión más larga"
    ],
    "Los broadcasts no cruzan un router."
   ],
   [
    "¿Dónde configuras el IP helper?",
    [
     "En la interfaz hacia los clientes",
     "En la interfaz hacia el servidor",
     "En el propio servidor DHCP",
     "En cada cliente de la VLAN"
    ],
    "El helper está donde se grita."
   ],
   [
    "Una red de invitados tiene 250 direcciones, y cada día pasan mil personas. ¿Qué cambias primero?",
    [
     "Acortar la concesión",
     "Alargar la concesión",
     "Borrar la opción de DNS",
     "Añadir una reserva para cada uno"
    ],
    "Quien se ha ido debería devolver pronto su dirección."
   ],
   [
    "¿Cómo obtiene un aparato una dirección IPv6 con SLAAC?",
    [
     "El router anuncia la red, el aparato añade el resto",
     "El servidor elige una dirección libre y la apunta",
     "El administrador teclea la dirección en el aparato",
     "El servidor DNS saca la dirección del nombre"
    ],
    "Sin servidor, y sin lista."
   ],
   [
    "Diez direcciones en medio de un ámbito son de máquinas con direcciones fijas. ¿Qué configuras?",
    [
     "Una exclusión",
     "Un relé",
     "Un superámbito",
     "Un registro PTR"
    ],
    "El servidor las deja en paz."
   ],
   [
    "¿Qué registro vuelve a convertir 10.20.0.30 en un nombre?",
    [
     "PTR",
     "CNAME",
     "TXT",
     "NS"
    ],
    "Vive en la zona inversa."
   ],
   [
    "nslookup dice «Non-authoritative answer». ¿Qué significa?",
    [
     "La respuesta viene de una memoria",
     "La respuesta es probablemente falsa",
     "El servidor no tiene permiso para contestar",
     "El nombre no tiene ninguna dirección"
    ],
    "Alguien preguntó antes, y el servidor se acordó."
   ],
   [
    "¿De qué protege DNSSEC?",
    [
     "De una respuesta cambiada",
     "De un lector curioso",
     "De un servidor DNS lento",
     "De un dominio caducado"
    ],
    "Es un sello, no un sobre."
   ],
   [
    "Quieres bloquear el DNS cifrado en la oficina. ¿Por qué es más fácil bloquear DoT que DoH?",
    [
     "Tiene su propio puerto, el 853",
     "No tiene ningún cifrado",
     "Solo funciona con IPv6",
     "Necesita iniciar sesión cada vez"
    ],
    "DoH parece una página web cualquiera en el 443."
   ],
   [
    "Una compañía eléctrica necesita relojes que coincidan en menos de un microsegundo. ¿Qué protocolo?",
    [
     "PTP",
     "NTP",
     "NTS",
     "SNTP"
    ],
    "NTP llega a milisegundos."
   ],
   [
    "Los correos de tu dominio se tratan como spam. ¿Qué registro enumera quién puede enviar?",
    [
     "TXT",
     "MX",
     "PTR",
     "AAAA"
    ],
    "El texto SPF. MX dice quién recibe."
   ],
   [
    "El portátil de casa envía por la VPN solo el tráfico de la empresa. ¿Cómo se llama esto?",
    [
     "Túnel dividido",
     "Túnel completo",
     "Túnel sin cliente",
     "Túnel de sitio a sitio"
    ],
    "El resto va directo a internet."
   ],
   [
    "Has cambiado el firewall, y ahora no funciona ninguna conexión de red con él. ¿Qué sigue funcionando?",
    [
     "El puerto de consola",
     "La sesión SSH",
     "La interfaz web",
     "La API"
    ],
    "No necesita red."
   ],
   [
    "¿Por qué usan las empresas un jump box?",
    [
     "Una puerta vigilada, y un solo sitio para registrar",
     "Hace las conexiones mucho más rápidas",
     "Sustituye las contraseñas de los aparatos",
     "Funciona cuando la red está caída"
    ],
    "Los aparatos no aceptan a nadie más."
   ],
   [
    "¿Cuál es la ventaja de la administración fuera de banda?",
    [
     "Funciona cuando la red principal está caída",
     "Es más barata que la manera habitual",
     "No necesita ni inicio de sesión ni contraseña",
     "Hace más rápida la red principal"
    ],
    "En banda se acaba justo cuando lo necesitas."
   ]
  ]
 }
};
