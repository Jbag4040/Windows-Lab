/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a6, es. The fields are explained at fill() in js/i18n.js.
export default {
 "a-phones": {
  "title": "El ordenador más pequeño es el que más sabe",
  "body": "Un teléfono sabe dónde duermes, a quién quieres y la contraseña de tu banco. Lo roban en cafeterías, lo olvidan en taxis y lo prestan a los niños. Así que merece al menos tanta protección como un portátil.\n\n## En el dispositivo\n\n- **Cifrado del dispositivo**: activado de fábrica en los iPhone y Android modernos, pero solo vale algo junto con un bloqueo de pantalla.\n- **Bloqueo de pantalla**: el **reconocimiento facial** y la **huella** son buenos, un **código PIN** de seis cifras es bueno, un **patrón** se ve en una pantalla con grasa, y **deslizar** no es ningún bloqueo.\n- **Intentos fallidos**: después de varios códigos erróneos el teléfono espera cada vez más. También se puede ajustar para que se borre solo a los diez.\n- **Actualizaciones** del sistema *y* de las aplicaciones.\n- **Antivirus**, **antimalware** y **filtros de contenido**: sobre todo en Android y en dispositivos de la empresa.\n\n## Cuando ya no está\n\nLas **aplicaciones de localización** (*Find My*, *Find Hub*) lo muestran en un mapa y lo hacen sonar. Primero va el **bloqueo remoto**, después el **borrado remoto**. Borrar suena terrible y no lo es, si hay una **copia de seguridad remota** en la nube. Sin copia, alguien tiene que elegir entre las fotos de los niños y los datos de los clientes. Así que prepara la copia antes del viaje.\n\n## En la empresa\n\nEl **MDM**, administración de dispositivos móviles, envía **perfiles de configuración** a los teléfonos: wifi, correo, una longitud mínima para el PIN, aplicaciones prohibidas. Y sabe borrar.\n\nImporta de quién es el teléfono. Un dispositivo **propiedad de la empresa** es de la empresa, y se puede borrar entero. Con **BYOD** es del empleado. Ahí la empresa recibe su propio rincón cerrado, un perfil de trabajo, y solo puede borrar ese rincón. Escribe *antes* del primer caso lo que puede pasar, y haz que la gente lo firme. Si no, un día tendrás que explicarle a alguien por qué han desaparecido las fotos de una boda."
 },
 "a-t-lostphone": {
  "title": "El teléfono está en el taxi",
  "body": "18:20. Priya llama desde el teléfono de un desconocido. El suyo está en un taxi, y el taxi se ha ido. Es su teléfono privado, y lleva el correo de la empresa en un perfil de trabajo.",
  "key": "Bloquear, localizar, cerrar las sesiones, y borrar solo lo que es de la empresa.",
  "who": "Priya Nair",
  "talk": [
   [
    "¡Mi teléfono ha desaparecido! ¡Lo tengo todo ahí, mi vida entera! ¿Puedes encontrarlo?",
    [
     [
      "Lo hacemos juntos. Ahora lo bloqueo desde aquí, y luego miramos dónde está. ¿Cuándo lo tuviste por última vez?",
      "Hace diez minutos. Ah, bien. ¡Bloquéalo, por favor!",
      "Primero bloquear, después buscar. No cuesta nada, y se puede deshacer."
     ],
     [
      "Lo borro ahora mismo, para estar seguros. La seguridad es lo primero.",
      "¿QUÉ? ¡No! ¡Ahí están las fotos de mi hija!",
      "Es su teléfono, y hay un paso más suave e igual de rápido. Lo que se borra tampoco se puede encontrar ya en el mapa."
     ],
     [
      "Es tu teléfono privado, así que tendrías que preguntar a tu operador.",
      "¡Pero hay correos de la empresa!",
      "El operador tiene que bloquear la SIM, es verdad. Pero los datos de la empresa son tu trabajo."
     ]
    ]
   ],
   [
    "¡Lo veo en el mapa! Va circulando por la ciudad. ¿Tengo que cambiar mis contraseñas?",
    [
     [
      "No, está bloqueado. Nadie puede hacer nada con él.",
      "¿De verdad? Entonces me quedo tranquila.",
      "Probablemente sea cierto, y «probablemente» no basta. Las pantallas de bloqueo muestran mensajes, y alguien puede haber visto el PIN."
     ],
     [
      "Sí: primero el correo, después el banco. Yo cierro tu sesión en todas las aplicaciones de la empresa, para que pidan iniciar sesión de nuevo.",
      "De acuerdo. Correo, y luego banco.",
      "Primero el buzón, porque abre todos los demás. Y tu parte la haces tú."
     ],
     [
      "Cámbialas cuando tengas tiempo. Lo más importante es recuperar el teléfono.",
      "De acuerdo, mañana entonces.",
      "Amable. Pero una noche es larga."
     ]
    ]
   ],
   [
    "El taxista no contesta. ¿Qué pasa ahora con los datos de la empresa?",
    [
     [
      "Tenemos que borrar el teléfono entero. Eso dicen las reglas de BYOD que firmaste.",
      "¿Yo firmé ESO?",
      "Si de verdad lo dicen, las reglas son malas. Un perfil de trabajo se puede quitar por separado."
     ],
     [
      "Quito solo el perfil de trabajo. Tus fotos y tus aplicaciones se quedan como están, y si el teléfono vuelve, lo preparamos otra vez en cinco minutos.",
      "¿Solo eso? Ay, menos mal.",
      "Justo para esto los teléfonos privados tienen un rincón aparte. La empresa está segura, y su vida sigue ahí."
     ],
     [
      "Esperemos hasta mañana. Quizá llame el taxista.",
      "Ojalá...",
      "Puede que el taxista sea honrado. Pero quitar el perfil no hace daño a nadie, y esperar podría hacerlo."
     ]
    ]
   ]
  ],
  "after": "El orden es el mismo para cualquier dispositivo perdido: bloquearlo, localizarlo, cerrar las cuentas, quitar los datos, y bloquear la SIM. Y al día siguiente llega la pregunta que no le gusta a nadie: ¿tenía copia de seguridad?"
 },
 "a-destroy": {
  "title": "Que no esté no es lo mismo que borrado",
  "body": "Si vacías la papelera, Windows quita la entrada del índice. Las páginas siguen en el libro. Cualquiera puede leerlas con un programa gratuito. Cada año se venden en internet ordenadores usados con los historiales de los pacientes de una consulta, y siempre hubo alguien que creía que estaban vacíos.\n\n## Conservar la unidad, quitar los datos\n\n- **Formato estándar**, sobre todo el rápido: escribe un índice nuevo. Basta si el ordenador se queda en casa.\n- **Formato de bajo nivel**: en su origen se hacía en la fábrica. Hoy la gente quiere decir con ello que se sobrescribe cada punto.\n- **Borrado por sobrescritura** (wiping): se sobrescribe cada punto. `cipher /w:C:\\` sobrescribe el espacio *libre*, y `clean all` en diskpart el disco entero. En una **SSD**, sobrescribir no es fiable, porque ella misma reparte los datos. Usa el *secure erase* del fabricante. O cífrala desde el primer día, y tira la clave.\n\n## Destruir la unidad\n\n- **Trituración**: trozos pequeños. El camino más seguro para grandes cantidades.\n- **Perforación**: varios agujeros a través de los platos, o a través de cada chip de una SSD. ¡Gafas de protección!\n- **Desmagnetización** (degaussing): un imán muy fuerte. Bueno para discos duros y cintas, inútil para una SSD, porque no guarda nada magnéticamente.\n- **Incineración**: quemar, en una planta hecha para ello. No en el patio.\n\n## Lo hace otro\n\nLa mayoría de las empresas le da el trabajo a un **proveedor externo**. Pide un **certificado de destrucción** (o de reciclaje) con los números de serie, y guárdalo. Sin ese papel, solo lo *crees*.\n\nY luego está la ley. La electrónica no va a la basura. Las baterías, el plomo y el mercurio tampoco. Los **requisitos legales y medioambientales** cambian de un lugar a otro. El ayuntamiento o el proveedor los conoce, y «yo no lo sabía» no es un método de eliminación."
 },
 "a-destroy-match": {
  "title": "¿Qué pasa con esta unidad?",
  "body": "Hay seis unidades sobre tu mesa. Elige lo que encaja.",
  "key": "Los imanes no impresionan a una SSD. Y sin certificado, la destrucción es solo un rumor.",
  "ask": "Método",
  "rows": [
   [
    "El portátil pasa de un compañero de contabilidad a otro",
    "Formato estándar"
   ],
   [
    "Cuatrocientos discos duros con datos de pacientes, y un auditor que quiere pruebas",
    "Trituración por un proveedor, con certificado"
   ],
   [
    "Cintas viejas de copias de seguridad, y hay un imán muy fuerte disponible",
    "Desmagnetización"
   ],
   [
    "Una SSD que se venderá de segunda mano",
    "Secure erase con la herramienta del fabricante"
   ],
   [
    "Una SSD rota con secretos, y solo tienes un taller",
    "Perforar cada chip"
   ],
   [
    "Un disco duro que funciona se regalará a un colegio",
    "Sobrescribir cada punto (wiping)"
   ]
  ]
 },
 "a-wipe": {
  "title": "Una memoria para el colegio",
  "body": "Harborpine regala memorias USB viejas a un colegio. En esta estaban las nóminas. Alguien ya lo ha «borrado todo».\n\nPrimero, un formato normal le da a la memoria un índice nuevo. Después `cipher /w:E:\\` escribe encima de todo lo que no está en uso: primero ceros, luego unos, luego números al azar. Después de un formato, *todo* está sin usar. En una unidad grande, esto tarda horas. En una memoria es un café.\n\nLas memorias están hechas como las SSD, así que puede quedar un pequeño resto en celdas que ya no se usan. Para un colegio está bien. Para datos secretos, está el martillo.",
  "task": "Formatea la unidad `E:` con exFAT y el nombre `SCHOOL`, y después sobrescribe su espacio libre.",
  "key": "Borrar arranca el índice. El wiping pinta encima de las páginas.",
  "linux": "`shred -v /dev/sdb`, o `blkdiscard` para una SSD.",
  "anatomy": [
   "un índice nuevo; las páginas viejas siguen ahí",
   "escribir encima de todo el espacio libre"
  ]
 },
 "a-router": {
  "title": "La caja gris del pasillo",
  "body": "En una red **SOHO**, una oficina pequeña o en casa, una sola caja gris lo hace todo: router, switch, punto de acceso y cortafuegos. La instalaron en 2019, la contraseña está en su parte de abajo, y desde entonces nadie la ha mirado. Salvo quizá alguien desde muy lejos.\n\n## El primer día\n\n- **Cambia la contraseña predeterminada** del administrador. Antes que todo lo demás.\n- **Actualiza el firmware**, y activa las actualizaciones automáticas si sabe hacerlo.\n- **Protege el acceso de administración**: solo con HTTPS, solo desde dentro, nunca desde internet.\n- **Colócala bien**: en el centro de las habitaciones, en alto, y no donde cualquier visitante pueda pulsar el botón de restablecer.\n- **Desactiva UPnP**, Universal Plug and Play. Con él, cualquier aparato de la casa puede abrir puertos en el cortafuegos por su cuenta, también la cámara barata.\n\n## La wifi\n\n- **Cambia el SSID**, el nombre. No por *Familia García, 3.º*, ni por el modelo del router.\n- **Cifrado**: WPA3, o WPA2 con AES.\n- **Acceso de invitados**: una red propia, que solo lleva a internet. También el lugar correcto para la tele y la aspiradora.\n- **Desactivar la difusión del SSID**: el nombre queda oculto. El examen lo conoce como opción. En la práctica apenas protege, porque todo teléfono que busca la red dice su nombre en voz alta.\n\n## El cortafuegos\n\n- **Desactiva los puertos que no se usan**, en el cortafuegos y también las tomas de la pared de la sala de espera.\n- **Reenvío de puertos** (o asignación): el tráfico de un puerto se pasa a *un* ordenador de dentro. Cada puerto reenviado es una puerta a la calle. Nunca reenvíes Escritorio remoto (3389). Usa una VPN.\n- **Subred filtrada**, antes llamada DMZ: una red aparte entre fuera y dentro, para servidores a los que hay que poder llegar. Si cae el servidor web, la oficina sigue en pie.\n- El **filtrado de IP** permite o bloquea direcciones, y el **filtrado de contenido** bloquea categorías de sitios web."
 },
 "a-router-match": {
  "title": "¿Qué interruptor de la caja gris?",
  "body": "Te ha llamado una clínica dental. Aquí está la lista de deseos. ¿Qué ajuste cumple cada uno?",
  "key": "El router es un ordenador con una cerradura a la calle. Trátalo como tal.",
  "ask": "Ajuste",
  "rows": [
   [
    "Los pacientes de la sala de espera deben tener internet, pero no ver los ordenadores de la clínica",
    "Red de invitados"
   ],
   [
    "Nadie debe poder entrar en el router con la contraseña de su etiqueta",
    "Cambiar la contraseña predeterminada"
   ],
   [
    "La cámara nueva no debe abrir el cortafuegos por su cuenta",
    "Desactivar UPnP"
   ],
   [
    "La web de reservas en un servidor del sótano debe ser accesible, y la clínica debe estar segura aunque la ataquen",
    "Subred filtrada"
   ],
   [
    "Una empresa de mantenimiento necesita llegar a un solo puerto de un solo dispositivo",
    "Reenvío de puertos"
   ],
   [
    "Las páginas de apuestas no deben abrirse",
    "Filtrado de contenido"
   ],
   [
    "Hay que cerrar un agujero conocido del propio router",
    "Actualización del firmware"
   ],
   [
    "Solo la dirección de la sede central puede llegar a la página de administración",
    "Filtrado de IP"
   ]
  ]
 },
 "a-browser": {
  "title": "El programa con más enemigos",
  "body": "Para mucha gente, el navegador es el ordenador. Abre programas ajenos de servidores ajenos todo el día. Lo hace sorprendentemente bien, mientras lo ayudes un poco.\n\n## Antes de la primera página\n\nDescarga navegadores y programas solo de **fuentes de confianza**: el fabricante, o la tienda. No de la primera línea de una búsqueda, porque esa línea puede ser un anuncio. Muchos fabricantes publican junto a la descarga un **hash**, una especie de huella dactilar del archivo. Si el tuyo es distinto, alguien lo ha cambiado por el camino. Lo comprobarás dentro de un momento.\n\nLuego, los **parches**: los navegadores se actualizan solos, pero solo después de reiniciar el navegador. Alguien con 140 pestañas abiertas, que no lo ha cerrado desde marzo, navega con un navegador de marzo.\n\n## Extensiones y complementos\n\nUna **extensión** puede leer y cambiar *cada página que ves*, también la del banco. La misma regla que para los programas: fuente de confianza, pocas, y fuera lo que nadie usa. Las extensiones buenas a veces se venden, y el nuevo dueño tiene otros planes. En las empresas, una directiva decide qué está permitido.\n\n## Los ajustes que conoce el examen\n\n- **Bloqueador de ventanas emergentes**, y **bloqueador de anuncios** como extensión\n- **Borrar los datos de navegación** y **vaciar la caché**: los primeros auxilios si una página se ve rara. La caché es un almacén de copias viejas. Borrar las *cookies* cierra la sesión del usuario en todas partes, así que dilo antes\n- **Navegación privada**: en *este* ordenador no queda nada. La empresa, el proveedor y el sitio web lo ven todo igual. También es una prueba excelente: si la página funciona en la ventana privada, la culpa es de una cookie, de la caché o de una extensión\n- **Inicio de sesión y sincronización**: marcadores y contraseñas en todos los dispositivos. En una empresa, solo con la cuenta de la empresa\n- **Gestor de contraseñas**, incorporado o como extensión. Tiene un efecto secundario maravilloso: en una página falsa *no* rellena la contraseña\n- **Proxy** y **DNS seguro** (DNS sobre HTTPS): quién ve qué páginas buscas\n\n## El candado de la barra de direcciones\n\nUn **certificado válido** dice dos cosas: la conexión está cifrada, y lleva al nombre que pone ahí. No dice que el nombre sea de una persona honrada. Los delincuentes también tienen certificados. Si aparece una **advertencia de certificado**, mira primero el reloj del ordenador, después el nombre, y después no pulses «continuar de todos modos»."
 },
 "a-hash": {
  "title": "La huella de una descarga",
  "body": "Has descargado dos veces el mismo programa: una del fabricante, y otra de «free-downloads-fast». Los dos archivos tienen en la página el mismo nombre y la misma imagen. Solo uno es auténtico.\n\nUn **hash** es un número que se calcula a partir de todo el contenido de un archivo. Cambia un solo carácter, y sale un número completamente distinto. El fabricante ha escrito el correcto en su página, y `Get-FileHash` calcula el tuyo. No tienes que comparar los 64 caracteres con los ojos: deja que lo haga PowerShell con `-eq`.",
  "task": "En `C:\\Users\\{user}\\Downloads` están `viewer-setup-A.exe` y `viewer-setup-B.exe`. El archivo `manufacturer.txt` contiene el hash correcto. Borra el archivo que **no** es auténtico.",
  "key": "El mismo nombre no demuestra nada. El mismo hash demuestra que es el mismo archivo.",
  "linux": "`sha256sum file`, o `sha256sum -c` con una lista.",
  "anatomy": [
   "la huella, SHA256 de forma predeterminada",
   "True si las dos son iguales"
  ]
 },
 "a-proxy": {
  "title": "Hay alguien en medio",
  "body": "Ayer limpiaron el ordenador de Sofia. El adware ya no está, y aun así cada búsqueda lleva a una página rara. El navegador es inocente: alguien ha puesto un **proxy**, un intermediario, y todo el tráfico web pasa por sus manos. Quitar el programa no quitó el ajuste.\n\nWindows tiene un ajuste así para los servicios y para muchos programas, y `netsh winhttp show proxy` lo muestra. En Harborpine no hay ningún proxy. Así que cualquier entrada que haya ahí es de un extraño. `reset` lo echa.",
  "task": "Mira el proxy y quítalo. Mira después también los otros dos escondites populares: los servidores DNS (`Get-DnsClientServerAddress`) y el archivo `C:\\Windows\\System32\\drivers\\etc\\hosts`.",
  "key": "Después de cada limpieza, mira el proxy, los servidores DNS y el archivo hosts. Ahí es donde el invitado se ha dejado el abrigo.",
  "anatomy": [
   "¿hay un intermediario?",
   "de vuelta a una conexión directa"
  ]
 },
 "a6-check": {
  "title": "Prueba de conocimientos: Teléfonos, routers y navegadores",
  "q": [
   [
    "¿Cuál de estos no protege un teléfono en absoluto?",
    [
     "Deslizar para desbloquear",
     "Un PIN de seis cifras",
     "El reconocimiento facial",
     "Una huella dactilar"
    ],
    "Solo evita llamadas desde el bolsillo del pantalón."
   ],
   [
    "Roban un teléfono de la empresa con datos de clientes, y no va a volver. Hay copia de seguridad. ¿Qué haces?",
    [
     "Borrarlo a distancia",
     "Esperar a que lo enciendan otra vez",
     "Llamarlo cada hora",
     "Cambiar el fondo de pantalla por MDM"
    ],
    "Es de la empresa, y hay copia de seguridad."
   ],
   [
    "Los empleados usan teléfonos privados para el correo de la empresa. ¿Qué puede borrar la empresa cuando alguien se va?",
    [
     "Solo el perfil de trabajo con los datos de la empresa",
     "El teléfono entero, porque llevaba correo de la empresa",
     "Nada en absoluto, porque el teléfono es privado",
     "Las aplicaciones y las fotos, pero no los contactos"
    ],
    "Para eso los dispositivos BYOD tienen una zona aparte. Y tiene que estar escrito de antemano."
   ],
   [
    "¿Cómo reciben 200 teléfonos los ajustes de la wifi y una longitud mínima para el PIN, sin que nadie los toque?",
    [
     "Con perfiles de configuración de un MDM",
     "Con un SMS que contiene la contraseña",
     "Con un script de inicio de sesión del dominio",
     "Con una directiva de grupo para usuarios móviles"
    ],
    "Mobile device management, administración de dispositivos móviles."
   ],
   [
    "¿Qué método es inútil para una SSD?",
    [
     "La desmagnetización",
     "La trituración",
     "El secure erase",
     "Perforar cada chip"
    ],
    "Una SSD no guarda nada magnéticamente."
   ],
   [
    "Un proveedor destruye vuestros discos viejos. ¿Qué pides?",
    [
     "Un certificado de destrucción con los números de serie",
     "Una foto del edificio donde se hizo",
     "El número de teléfono del conductor del camión",
     "Un recibo con el peso total de los discos"
    ],
    "Es tu prueba si alguien pregunta dentro de tres años."
   ],
   [
    "¿Qué hace un formato rápido con los datos?",
    [
     "Los deja en el disco y escribe un índice nuevo",
     "Sobrescribe una vez con ceros cada punto del disco",
     "Los cifra con una clave que después se tira",
     "Los mueve a la papelera de reciclaje treinta días más"
    ],
    "Un programa gratuito de recuperación puede leerlos."
   ],
   [
    "¿Qué es lo primero que haces con un router nuevo?",
    [
     "Cambiar la contraseña predeterminada del administrador",
     "Ocultar el SSID a los vecinos",
     "Reenviar el puerto 3389 a tu ordenador",
     "Activar UPnP para todos los aparatos"
    ],
    "Las contraseñas predeterminadas de todos los modelos son públicas."
   ],
   [
    "¿Por qué hay que desactivar UPnP?",
    [
     "Los aparatos pueden abrir puertos en el cortafuegos por su cuenta",
     "Hace la wifi más lenta para todos los demás aparatos",
     "Borra cada noche los registros del router",
     "Enseña el SSID a todo el mundo en la calle"
    ],
    "Práctico para las consolas, y para el malware."
   ],
   [
    "Una empleada quiere llegar desde casa a su ordenador de la oficina con Escritorio remoto. ¿Qué recomiendas?",
    [
     "Una VPN, y Escritorio remoto a través de ella",
     "Reenvío de puertos para el 3389",
     "Una subred filtrada para su ordenador",
     "Administración remota del router desde internet"
    ],
    "Los atacantes encuentran un puerto 3389 abierto en cuestión de horas."
   ],
   [
    "¿Qué es una subred filtrada?",
    [
     "Una red aparte para servidores a los que hay que poder llegar desde fuera",
     "Una wifi con el nombre oculto para los empleados de la empresa",
     "Una parte de la red en la que un monitor muestra todo el tráfico",
     "Una copia de la configuración del router para el caso de una avería"
    ],
    "Antes se llamaba DMZ."
   ],
   [
    "¿Qué se gana ocultando el SSID?",
    [
     "Casi ninguna seguridad, porque los aparatos revelan el nombre al buscarlo",
     "Mucha seguridad, porque nadie puede unirse a una red sin saber su nombre",
     "Cifrado de los datos, mientras el nombre siga siendo secreto en la empresa",
     "Una conexión más rápida, porque menos aparatos intentan unirse a la red"
    ],
    "Una opción para el examen, y no un sustituto de una buena contraseña."
   ],
   [
    "El hash de tu descarga es distinto del que pone en la página del fabricante. ¿Qué significa?",
    [
     "El archivo no es el que publicó el fabricante",
     "Tu ordenador fue demasiado lento para calcularlo bien",
     "El archivo es una versión más nueva y por tanto mejor",
     "La licencia del programa todavía no está pagada"
    ],
    "Está dañado o lo han cambiado. Bórralo, y descárgalo otra vez de la página auténtica."
   ],
   [
    "Una página web se ve rota solo para un usuario. En una ventana privada funciona. ¿Cuál es la causa probable?",
    [
     "La caché, una cookie o una extensión",
     "El servidor",
     "El cable de red",
     "El servidor DNS del proveedor"
    ],
    "Una ventana privada arranca sin ninguna de las tres."
   ],
   [
    "¿Qué NO hace la navegación privada?",
    [
     "Ocultar las páginas visitadas a la empresa y al proveedor",
     "Olvidar el historial cuando se cierra la última ventana privada",
     "Arrancar sin las cookies de las ventanas normales",
     "Dejar las páginas visitadas fuera del historial del navegador"
    ],
    "Solo limpia en este ordenador."
   ],
   [
    "Después de quitar un adware, todas las búsquedas siguen llevando a una página ajena, en todos los navegadores. ¿Qué compruebas?",
    [
     "Los ajustes de proxy de Windows",
     "La resolución de la pantalla",
     "El plan de energía activo",
     "La impresora predeterminada"
    ],
    "También los servidores DNS y el archivo hosts."
   ]
  ]
 }
};
