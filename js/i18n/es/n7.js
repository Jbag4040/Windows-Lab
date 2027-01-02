/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter n7, es. The fields are explained at fill() in js/i18n.js.
export default {
 "n-secure": {
  "title": "¿Qué protegemos exactamente?",
  "body": "La seguridad empieza con tres palabras, y caben en la sigla **CIA**. **Confidencialidad** (confidentiality): solo pueden leerlo las personas correctas. **Integridad** (integrity): nadie lo ha cambiado. **Disponibilidad** (availability): está ahí cuando lo necesitas. Todo ataque hiere al menos a una de las tres, y toda protección ayuda al menos a una.\n\nCuatro palabras más, que la gente confunde todo el tiempo. Una **vulnerabilidad** es la ventana abierta. Una **amenaza** es alguien a quien le gustaría entrar por ella. Un **exploit** es la escalera que encaja justo en esa ventana. Y el **riesgo** es lo probable que es, multiplicado por lo que dolería. Una ventana en la planta 30 es una vulnerabilidad con poco riesgo.\n\n## Datos en movimiento y en reposo\n\nLos datos **en tránsito** los protegen TLS e IPsec, los datos **en reposo** el cifrado de discos y bases de datos. Los dos necesitan claves, y alguien tiene que responder por ellas: un **certificado** dice «esta clave es de este nombre», y la **PKI** es todo el sistema de autoridades que hay detrás. Un certificado **autofirmado** responde por sí mismo. En una prueba, vale. En una página web para clientes, enseña a la gente a quitar las advertencias con un clic.\n\n## ¿Quién eres, y qué puedes hacer?\n\n**IAM**, administración de identidades y accesos, es el paraguas de todo esto. La **autenticación** demuestra quién eres, a ser posible con dos cosas (**MFA**). La **autorización** decide qué puedes hacer. **SSO** significa iniciar sesión una vez para todo.\n\n- **RADIUS**: un sitio central para los inicios de sesión en la red, como wifi y VPN. Solo cifra la contraseña.\n- **TACACS+**: lo mismo para los administradores de dispositivos de red. Lo cifra todo, y puede permitir o prohibir cada comando.\n- **LDAP**: el idioma en el que preguntas a un directorio como Active Directory.\n- **SAML**: lleva el inicio de sesión de tu empresa a un sitio web.\n- Autenticación **basada en el tiempo**: las seis cifras que cambian cada 30 segundos.\n- **Control de acceso basado en roles** (RBAC): los derechos son del puesto, no de la persona.\n- **Geovalla** (geofencing): desde este país, o desde este edificio, y desde ningún otro sitio.\n\nY por encima de todo, **mínimo privilegio**: tanto como haga falta, y no más tiempo del que haga falta.\n\n## Puertas, y una trampa\n\nLas **cámaras** ven lo que pasó, las **cerraduras** lo impiden. Necesitas las dos. Un **honeypot** es un ordenador que parece tentador y no tiene otro propósito. Nadie tiene motivo para tocarlo, así que quien lo hace es sospechoso. Una red entera de ellos es una **honeynet**.\n\n## La ley\n\n**PCI DSS**: quien acepta tarjetas de crédito. **RGPD** (GDPR): quien tiene datos personales de gente de la Unión Europea, esté donde esté la empresa. **Localización de los datos**: algunos datos no pueden salir del país, y una nube no te lo pregunta por su cuenta.\n\n## Habitaciones en vez de un salón\n\nLa medida suelta más fuerte es la **segmentación**: separa lo que no va junto. Las cosas en internet (**IoT**), como la cafetera, y sus parientes industriales (**IIoT**). Máquinas y plantas (**OT**), con sus controles (**ICS**) y el programa que las vigila (**SCADA**). Algunas tienen 25 años, y no se pueden parchear porque la planta se pararía. Así que reciben una habitación propia con una puerta vigilada. Y los **invitados**, y los teléfonos privados (**BYOD**), tampoco pintan nada en la red de servidores."
 },
 "n-secure-match": {
  "title": "La palabra correcta",
  "body": "La gente de seguridad es estricta con las palabras. Sé más estricto todavía.",
  "key": "La ventana, el ladrón, la escalera.",
  "ask": "Palabra",
  "rows": [
   [
    "Una ventana abierta",
    "Vulnerabilidad"
   ],
   [
    "Alguien que quiere entrar",
    "Amenaza"
   ],
   [
    "La escalera que encaja justo",
    "Exploit"
   ],
   [
    "Lo probable, por lo malo que sería",
    "Riesgo"
   ],
   [
    "Un ordenador solitario que solo quiere que lo ataquen",
    "Honeypot"
   ],
   [
    "Se comprueba cada comando de un administrador",
    "TACACS+"
   ],
   [
    "Los inicios de sesión del wifi se comprueban en un solo sitio",
    "RADIUS"
   ],
   [
    "El programa que vigila las máquinas de una planta",
    "SCADA"
   ],
   [
    "Quien acepta tarjetas de crédito tiene que cumplirlo",
    "PCI DSS"
   ],
   [
    "Nadie ha cambiado los datos",
    "Integridad"
   ]
  ]
 },
 "n-attacks": {
  "title": "Cómo entran",
  "body": "No tienes que atacar a nadie para entender esta página. Pero tienes que pensar un momento como alguien que quiere hacerlo. Casi todos los ataques en una red usan la misma debilidad: **los protocolos viejos se creen a todo el mundo.**\n\n## En el switch\n\n- **MAC flooding**: el atacante se inventa miles de direcciones MAC hasta que la tabla del switch está llena. Entonces este lo envía todo a todos, y él escucha.\n- **ARP spoofing**: «yo soy la puerta de enlace», dice un ordenador, y nadie pide pruebas. La entrada falsa en las tablas de los demás es **ARP poisoning**. Desde ahora todo pasa por él. Está **en la ruta** (on-path), en medio.\n- **VLAN hopping**: con un truco, una trama salta a una VLAN que no le corresponde. O el ordenador finge ser un switch y consigue un troncal, o le pone **dos** etiquetas a la trama. El segundo truco solo funciona por la VLAN nativa.\n\n## En los servicios\n\n- **DHCP no autorizado** (rogue DHCP): un servidor ajeno contesta más deprisa que el tuyo, y da a todos una puerta de enlace falsa. En los tickets cazaste uno.\n- **DNS spoofing** y **DNS poisoning**: una respuesta falsa, y en el peor caso se queda en la memoria del servidor y sale hacia todos.\n- **DoS** y **DDoS**: demasiadas peticiones, de uno o de cien mil ordenadores.\n\n## En el aire\n\n- **Punto de acceso no autorizado** (rogue access point): un aparato ajeno en *tu* red. Muchas veces fue un compañero simpático que quería mejor cobertura.\n- **Gemelo malvado** (evil twin): un aparato ajeno con *tu nombre*, fuera de tu red. Los teléfonos conocen el nombre y se conectan solos.\n\n## A través de las personas\n\nEl **phishing** llega por correo. El **dumpster diving** busca en la basura. El **shoulder surfing** te mira el teclado en el tren. El **tailgating** es la persona simpática con las dos cajas de donuts, a la que le aguantas la puerta. Y detrás de muchos de ellos espera **malware**.\n\n¿Notas lo educado que es casi todo esto? Nadie rompe una puerta. Alguien pregunta con amabilidad, y la red dice que sí."
 },
 "n-attacks-match": {
  "title": "¿Qué está pasando aquí?",
  "body": "Estás de guardia, y llegan varios avisos. Nombra el ataque.",
  "key": "El no autorizado (rogue) está dentro de tu red, el gemelo está fuera.",
  "ask": "Ataque",
  "rows": [
   [
    "La tabla MAC de un switch tiene de repente 16.000 entradas en un puerto",
    "MAC flooding"
   ],
   [
    "Dos direcciones de la tabla ARP tienen la misma MAC, y una es la puerta de enlace",
    "ARP spoofing"
   ],
   [
    "Los ordenadores nuevos reciben una puerta de enlace que nadie conoce",
    "Servidor DHCP no autorizado"
   ],
   [
    "En el aparcamiento hay un wifi con nuestro nombre que no es nuestro",
    "Gemelo malvado (evil twin)"
   ],
   [
    "Debajo de una mesa hay un router privado enchufado a nuestra toma",
    "Punto de acceso no autorizado (rogue)"
   ],
   [
    "Llega una trama con dos etiquetas de VLAN",
    "VLAN hopping"
   ],
   [
    "El servidor DNS recuerda una dirección falsa de nuestro banco",
    "DNS poisoning"
   ],
   [
    "Cien mil ordenadores piden la misma página",
    "DDoS"
   ]
  ]
 },
 "n-t-donuts": {
  "title": "Donuts",
  "body": "Estás en la entrada lateral con tu tarjeta. Detrás de ti hay un hombre con una chaqueta azul, dos cajas de donuts y una cara simpática. No lo has visto nunca.",
  "key": "Sé amable, y que la puerta la abra recepción.",
  "who": "El hombre de las cajas",
  "talk": [
   [
    "¡Ah, perfecto, llega justo a tiempo! ¿Me aguanta la puerta? Tengo las manos ocupadas.",
    [
     [
      "¡Claro! Qué buena pinta. ¿A qué departamento los lleva?",
      "Eh. ¡A todos! Es el cumpleaños de alguien.",
      "Has hecho una buena pregunta, con la puerta ya abierta."
     ],
     [
      "Con mucho gusto le llevo una caja. Vamos juntos a recepción, allí le imprimen una tarjeta.",
      "Oh. Eso tarda demasiado, los donuts están calientes.",
      "Eres servicial, y la puerta sigue cerrada. Un visitante honrado se alegra de esto."
     ],
     [
      "¡No puede entrar aquí! ¿Quién es usted, y quién lo ha mandado a esta entrada?",
      "¡Eh, tranquilo! ¿Qué clase de empresa es esta?",
      "Quizá de verdad sea de la panadería. Se puede ser estricto sin gritar."
     ]
    ]
   ],
   [
    "Mire, soy de la empresa de redes, estuve aquí el lunes. Mara me conoce. Solo tengo que mirar el switch cinco minutos.",
    [
     [
      "Si Mara lo conoce, por mí está bien. El armario está a la izquierda, y ciérrelo después, por favor.",
      "¡Es usted un tesoro!",
      "El nombre de ella se encuentra en la web en diez segundos. Y ahora él está delante del switch."
     ],
     [
      "Bien, entonces es rápido. Llamo ahora a Mara, y ella lo recoge en recepción.",
      "No, no, no la moleste. Vuelvo mañana.",
      "Lo compruebas con la persona, en un número que conoces TÚ. Y mira, ahora ya no tiene tiempo."
     ],
     [
      "¿Lleva una orden de trabajo? Si tiene nuestro logotipo, puedo dejarle entrar cinco minutos.",
      "La he dejado en el coche. Pero aquí tiene, ¡mi tarjeta de visita!",
      "La idea es buena. Pero el papel lo aguanta todo, y un logotipo se copia rápido."
     ]
    ]
   ],
   [
    "Olvídelo, me voy. Bonita empresa.",
    [
     [
      "¡Uf, por poco! Lo cuento en la comida, y nadie me va a creer.",
      "...",
      "Para la hora de la comida ya ha probado las otras dos puertas."
     ],
     [
      "¡Que tenga un buen día! (Te encoges de hombros y te vas a tu mesa. Se ha ido, así que el asunto está resuelto.)",
      "...",
      "No está resuelto. Sabía el nombre correcto, así que se había preparado."
     ],
     [
      "Que tenga un buen día. (Apuntas la hora, su aspecto y sus palabras, y lo comunicas enseguida.)",
      "...",
      "Ahora lo saben recepción y las demás entradas. Así fracasa también en la puerta siguiente."
     ]
    ]
   ]
  ],
  "after": "Esto era **tailgating**, con una buena ración de ingeniería social. Técnicamente es el ataque más sencillo de este curso. Contra una caja de donuts no hay firewall en el mundo que ayude. Tú sí."
 },
 "n-defend": {
  "title": "Cerrar las ventanas",
  "body": "Para cada truco de la página anterior hay un ajuste. La mayoría no cuesta nada más que la hora en que alguien lo hace.\n\n## El aparato mismo\n\n- **Desactiva los puertos sin usar**, y mételos en una VLAN que no lleve a ninguna parte. **Desactiva también los servicios sin usar**: nada de Telnet, nada de página web en el switch si no la usa nadie.\n- **Cambia las contraseñas predeterminadas** el mismo día en que desembalas un aparato. La lista de todas las contraseñas de fábrica está en internet.\n- **Gestión de claves**: ¿quién tiene qué clave, cuándo caduca, y qué pasa cuando alguien se va?\n\n## ¿Quién puede enchufarse?\n\n**NAC**, control de acceso a la red, pregunta antes de dejar entrar a un aparato. Tiene tres niveles:\n\n- **Seguridad de puertos** (port security): este puerto acepta solo esta dirección MAC, o como mucho dos. Ayuda contra el MAC flooding.\n- **Filtrado MAC**: una lista de invitados con direcciones. Débil, porque una dirección MAC se copia en un minuto.\n- **802.1X**: el aparato tiene que iniciar sesión de verdad, con un certificado o una cuenta, y decide un servidor RADIUS. Esta es la buena.\n\n## ¿Quién puede ir adónde?\n\nUna **lista de control de acceso** (ACL) se lee **de arriba abajo**, y decide la **primera** regla que encaja. Al final de cada lista hay una frase invisible: *todo lo demás está prohibido*. De ahí vienen los dos errores más frecuentes: una regla general está por encima de una especial, y entonces la especial no se lee nunca. O alguien escribe solo prohibiciones, y la última línea invisible prohíbe también todo lo demás.\n\nUn **filtro de URL** bloquea direcciones, un **filtro de contenido** mira lo que hay en la página.\n\n## Zonas\n\nUn firewall piensa en zonas. El interior es **de confianza** (trusted), internet **no es de confianza** (untrusted). Y lo que tienen que alcanzar los dos, como tu servidor web, está entre ellos en la **subred filtrada** (screened subnet), que la gente mayor llama DMZ. Si cae, el atacante está en el jardín de delante, y no en la sala de estar."
 },
 "n-portsec": {
  "title": "Un puerto, dos direcciones, y ni una más",
  "body": "El puerto `Gi1/0/5` lleva a una mesa en una oficina abierta por la que pasa mucha gente. Quien saque el cable y enchufe un aparatito propio está dentro de tu red. La **seguridad de puertos** (port security) lo pone más difícil.\n\nCuatro líneas en el puerto. `maximum 2` permite dos direcciones MAC, para el teléfono y el ordenador. `mac-address sticky` recuerda las que ve primero. `violation restrict` dice qué pasa con una tercera: se descartan sus tramas, y se cuenta. El ajuste de fábrica sería `shutdown`, que apaga el puerto entero.\n\nY después la línea que se olvida en la mitad de los casos: `switchport port-security`, sin nada detrás. Esa **lo enciende todo**. Sin ella has escrito unas reglas preciosas que nadie aplica.",
  "task": "En `SW-CORE`, protege el puerto `Gi1/0/5`: como mucho 2 direcciones, sticky, violation `restrict`, y encendido. `show port-security interface Gi1/0/5` tiene que decir `Enabled`. Guarda.",
  "key": "La última línea es el interruptor.",
  "linux": "`hostapd` con 802.1X es también allí la mejor manera.",
  "anatomy": [
   "dos direcciones",
   "recuerda las primeras",
   "descarta y cuenta las otras",
   "y ahora: encendido"
  ]
 },
 "n-dark-ports": {
  "title": "Aquí no vive nadie",
  "body": "Un switch nuevo sale de su caja como una casa con todas las puertas abiertas. El puerto `Gi1/0/20` lleva a una toma del pasillo que no usa nadie. Y en el switch funciona una pequeña página web que no ha abierto nunca nadie, salvo quizá alguien a quien no conoces.\n\nCierras tres cosas. El puerto sin usar: `shutdown`, y la VLAN 999 como callejón sin salida, por si alguien lo vuelve a encender. El servicio sin usar: `no ip http server`. Y la **VLAN nativa** del troncal a `SW-OLD`: el truco de las dos etiquetas solo funciona si la VLAN nativa es una en la que viven ordenadores. Así que recibe un número que no usa nadie.\n\nEn un troncal de verdad cambias la VLAN nativa en **los dos** lados. El compañero del otro lado ya lo ha hecho.",
  "task": "En `SW-CORE`, crea la VLAN 999 (`PARKING`) y la VLAN 998 (`NATIVE`). Mete `Gi1/0/20` en la VLAN 999 y apágalo. Quita el servicio `ip http server`. Pon la VLAN nativa de los troncales `Gi1/0/23` y `Gi1/0/24` en 998. Guarda.",
  "key": "Lo que nadie usa, nadie lo echa de menos. Salvo uno.",
  "linux": "`systemctl disable --now` para todo lo que no necesita nadie.",
  "anatomy": [
   "el puerto está apagado",
   "y no llevaría a ninguna parte",
   "la página web ya no está",
   "el truco cae en el vacío"
  ]
 },
 "n-acl": {
  "title": "La primera regla que encaja",
  "body": "Las cámaras necesitan dos cosas de la red de servidores: la hora y los nombres de `DC01`, y un sitio para sus grabaciones en `FS01`. Todo lo demás de la empresa no es asunto suyo. Lo escribes en una lista de acceso en `RTR-HQ`.\n\nUna lista **extendida** tiene un número a partir de 100, y se fija en el protocolo, el origen, el destino y el puerto: `access-list 130 permit udp 10.20.30.0 0.0.0.255 host 10.20.0.10 eq 53`. `host` significa exactamente una dirección.\n\nDecide el orden. Primero los dos permisos, después la prohibición para toda la red de la empresa, `10.0.0.0 0.255.255.255`, y al final `permit ip any any`, para que sigan entrando las actualizaciones de internet. Si olvidas esta última línea, la invisible lo prohíbe todo.\n\nUna lista sola no hace nada. `ip access-group 130 in` la cuelga en la interfaz. `in` significa: cuando algo **entra en el router** desde esta red.",
  "task": "Crea la lista 130 en `RTR-HQ` para la red `10.20.30.0/24`: permite DNS (UDP 53) a `10.20.0.10`, permite SMB (TCP 445) a `10.20.0.20`, prohíbe todo lo demás a `10.0.0.0/8`, y permite el resto. Cuélgala en `Gi0/0.30`, de entrada. Compruébalo con `show access-lists`, y guarda.",
  "key": "De arriba abajo. Al final hay un no silencioso.",
  "linux": "`nft` funciona igual: de arriba abajo, y la primera que encaja.",
  "anatomy": [
   "nombres de DC01",
   "archivos en FS01",
   "nada más en la empresa",
   "pero sí internet",
   "cuélgala en la puerta"
  ]
 },
 "n7-check": {
  "title": "Prueba de conocimientos: seguridad en la red",
  "q": [
   [
    "Alguien ha cambiado los importes de una lista de pagos. ¿Qué parte de la tríada CIA está herida?",
    [
     "Integridad",
     "Confidencialidad",
     "Disponibilidad",
     "Autorización"
    ],
    "Los datos siguen ahí, y siguen siendo secretos. Pero están mal."
   ],
   [
    "Un switch tiene un agujero conocido, pero nadie puede llegar al switch desde ninguna parte. ¿Qué es cierto?",
    [
     "Hay una vulnerabilidad con poco riesgo",
     "Hay un exploit con mucho riesgo",
     "Hay una amenaza pero ninguna vulnerabilidad",
     "Hay un riesgo pero ninguna vulnerabilidad"
    ],
    "Riesgo es probabilidad por daño."
   ],
   [
    "Quieres controlar qué comandos puede teclear cada administrador de redes. ¿Qué protocolo?",
    [
     "TACACS+",
     "RADIUS",
     "SAML",
     "LDAP"
    ],
    "Separa autenticación y autorización, hasta el comando suelto."
   ],
   [
    "Una página web para clientes usa un certificado autofirmado. ¿Por qué es un problema?",
    [
     "No responde por él nadie independiente",
     "La conexión no está cifrada",
     "No se puede usar más de un día",
     "Solo funciona con un navegador"
    ],
    "Cifra. Pero nadie sabe con quién está hablando."
   ],
   [
    "¿Para qué sirve un honeypot?",
    [
     "Para detectar y estudiar a los atacantes",
     "Para guardar contraseñas en un sitio seguro",
     "Para filtrar correos con enlaces malos",
     "Para acelerar el servidor web"
    ],
    "Nadie tiene motivo para tocarlo, salvo uno."
   ],
   [
    "El control de una planta tiene 20 años y no se puede parchear. ¿Cuál es la MEJOR protección?",
    [
     "Ponerlo en un segmento propio",
     "Instalar las actualizaciones por la noche",
     "Darle una dirección pública",
     "Compartirlo con la VLAN de la oficina"
    ],
    "Si no puedes reparar la ventana, vigila la habitación."
   ],
   [
    "Tu tienda acepta tarjetas de crédito. ¿Qué reglas valen en todo caso?",
    [
     "PCI DSS",
     "RGPD (GDPR)",
     "SCADA",
     "RBAC"
    ],
    "El RGPD trata de los datos personales de gente de la Unión Europea."
   ],
   [
    "Los derechos se dan al puesto «contable» y no a cada persona. ¿Cómo se llama esto?",
    [
     "Control de acceso basado en roles",
     "Autenticación basada en el tiempo",
     "Geovalla por departamento",
     "Inicio de sesión único para cuentas"
    ],
    "Quien recibe el puesto recibe los derechos."
   ],
   [
    "La tabla ARP muestra la misma dirección MAC para la puerta de enlace y para un portátil. ¿Qué sospechas?",
    [
     "ARP spoofing",
     "MAC flooding",
     "VLAN hopping",
     "DNS poisoning"
    ],
    "El portátil dice ser la puerta de enlace, y está sentado en medio."
   ],
   [
    "¿Cuál es el objetivo del MAC flooding?",
    [
     "Que el switch envíe todas las tramas a todos los puertos",
     "Que el switch se reinicie con los ajustes de fábrica",
     "Que el switch le dé una dirección al atacante",
     "Que el switch apague su spanning tree"
    ],
    "Cuando la tabla está llena, tiene que gritar."
   ],
   [
    "Una compañera ha enchufado un router wifi privado a una toma de pared. ¿Qué es esto?",
    [
     "Un punto de acceso no autorizado (rogue)",
     "Un gemelo malvado (evil twin)",
     "Un portal cautivo",
     "Un honeypot"
    ],
    "Dentro de tu red, y sin permiso."
   ],
   [
    "¿Qué hace tan eficaz a un gemelo malvado?",
    [
     "Los aparatos se conectan solos a nombres conocidos",
     "Rompe el cifrado de WPA3 en segundos",
     "Usa un canal del que no puede salir ningún teléfono",
     "Apaga los puntos de acceso de verdad"
    ],
    "El nombre es conocido, así que el teléfono se fía."
   ],
   [
    "El doble etiquetado (double tagging), una forma de VLAN hopping, ¿qué ajuste usa?",
    [
     "La VLAN nativa de un troncal",
     "La VLAN de voz de un puerto",
     "La VLAN del relé DHCP",
     "La velocidad del enlace ascendente"
    ],
    "Por eso la VLAN nativa debería ser un número sin usar."
   ],
   [
    "Alguien busca en la basura de la empresa planos de red impresos. ¿Cómo se llama esto?",
    [
     "Dumpster diving",
     "Shoulder surfing",
     "Tailgating",
     "Phishing"
    ],
    "Una trituradora de papel es un aparato de seguridad."
   ],
   [
    "Un desconocido con las manos llenas te pide que le aguantes la puerta. ¿Cuál es la MEJOR reacción?",
    [
     "Ir con él a recepción",
     "Aguantar la puerta, y preguntarle el nombre",
     "Cerrar la puerta sin decir palabra",
     "Dejarlo entrar, y vigilar su chaqueta"
    ],
    "Amable, y la puerta sigue cerrada."
   ],
   [
    "La seguridad de puertos está configurada, pero show port-security dice «Disabled». ¿Qué falta?",
    [
     "La línea que la enciende",
     "La lista de todas las direcciones MAC",
     "Un reinicio del switch entero",
     "Un servidor RADIUS en la red"
    ],
    "switchport port-security, sin nada detrás."
   ],
   [
    "¿Qué método deja entrar a un aparato en la red solo tras un inicio de sesión de verdad?",
    [
     "802.1X",
     "Filtrado MAC",
     "Seguridad de puertos",
     "Filtrado de URL"
    ],
    "Las direcciones MAC se pueden copiar. Un certificado no, al menos no tan fácilmente."
   ],
   [
    "Una lista de acceso tiene una línea: deny tcp any any eq 23. Está activa en un puerto. ¿Qué pasa allí con el tráfico web?",
    [
     "También se bloquea",
     "Pasa, solo se bloquea Telnet",
     "Pasa, pero solo despacio",
     "Se envía a otro puerto"
    ],
    "Al final está el invisible «prohibir todo»."
   ],
   [
    "La regla 10 permite la red entera, la regla 20 prohíbe un ordenador de ella. ¿Cuál es el efecto?",
    [
     "El ordenador sigue permitido",
     "El ordenador queda bloqueado enseguida",
     "Ahora está bloqueada la red entera",
     "La lista se rechaza por defectuosa"
    ],
    "Decide la primera regla que encaja. La regla 20 no se lee nunca."
   ],
   [
    "Tu servidor web tiene que ser accesible desde internet y desde dentro. ¿Dónde va?",
    [
     "En la subred filtrada (screened subnet)",
     "En la zona de confianza",
     "En la VLAN de voz",
     "En la VLAN de administración"
    ],
    "En el jardín de delante, no en la sala de estar."
   ],
   [
    "¿Qué haces PRIMERO con un switch nuevo?",
    [
     "Cambiar la contraseña predeterminada",
     "Poner nombre a cada puerto",
     "Medir la corriente que necesita",
     "Crear todas las VLAN para invitados"
    ],
    "La lista de contraseñas de fábrica es pública."
   ],
   [
    "¿Cuál es la MEJOR manera de tratar una toma de pared que no usa nadie?",
    [
     "Desactivar su puerto en el switch",
     "Poner una pegatina sobre la toma",
     "Meterla en la red de invitados",
     "Bajar su velocidad a 10 Mbit"
    ],
    "Y meterlo en una VLAN que no lleve a ninguna parte."
   ],
   [
    "¿Cuál es la diferencia entre un filtro de URL y un filtro de contenido?",
    [
     "Uno comprueba la dirección, el otro la página",
     "Uno funciona en casa, el otro en la oficina",
     "Uno bloquea virus, el otro bloquea usuarios",
     "Uno es para el correo, el otro para la web"
    ],
    "La dirección puede parecer inofensiva y la página no serlo."
   ],
   [
    "¿Qué datos se protegen al cifrar el disco de un servidor?",
    [
     "Datos en reposo",
     "Datos en tránsito",
     "Datos en el cable",
     "Datos en un túnel"
    ],
    "Para el camino necesitas TLS o IPsec."
   ]
  ]
 }
};
