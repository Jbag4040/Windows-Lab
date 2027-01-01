/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter p1, es. The fields are explained at fill() in js/i18n.js.
export default {
 "p-holiday": {
  "from": [
   "Priya Nair, Ventas",
   "Teléfono, 08:06"
  ],
  "title": "De vuelta de vacaciones",
  "body": "«Dos semanas en Portugal, y he olvidado qué signo de exclamación va al final. He probado cinco. Ahora dice que mi cuenta está bloqueada. Ya me acuerdo de la contraseña, de verdad. ¿Podría dejarme entrar sin más?».\n\nReconoces su voz, y le has devuelto la llamada al número de la lista de teléfonos.",
  "key": "Desbloquear es una cosa, una contraseña nueva es otra. Haz la más pequeña.",
  "expect": [
   [
    "Priya puede volver a iniciar sesión.",
    "Su cuenta (`p.nair`) sigue bloqueada."
   ],
   [
    "Conserva su contraseña. Se ha acordado de ella, y no pidió una nueva.",
    "Se cambió su contraseña. Una cuenta bloqueada solo hay que desbloquearla."
   ],
   [
    "La directiva de contraseñas de la empresa sigue como estaba.",
    "Se cambió una regla para todo el mundo por culpa de una persona."
   ]
  ],
  "direction": "La cuenta vive en Active Directory. Mírala primero, y después haz lo más pequeño que ayude.",
  "debrief": "Bloqueada no es lo mismo que olvidada. Tras cinco intentos fallidos, el dominio cierra la cuenta un rato, para frenar a quien adivina. La contraseña sigue siendo válida. Una nueva le habría dado más trabajo, en el teléfono, en la tableta y en cada conexión guardada, y cada una de ellas puede volver a bloquearla mañana."
 },
 "p-forgot": {
  "from": [
   "Sofia Brandt, jefa de Finanzas",
   "En tu puerta, 08:20"
  ],
  "title": "La nota está en casa",
  "body": "Sofia cambió su contraseña el viernes, la escribió en una nota, y metió la nota en el bolsillo de un abrigo. El abrigo está en casa. Está delante de ti con su tarjeta de la empresa, así que no hay duda de quién es.\n\nSu reunión empieza dentro de diez minutos.",
  "key": "Un restablecimiento tiene dos pasos: una contraseña provisional, y la obligación de cambiarla.",
  "expect": [
   [
    "Sofia tiene una contraseña nueva que puedes decirle.",
    "Su cuenta (`s.brandt`) sigue teniendo la contraseña antigua."
   ],
   [
    "No conocerás su contraseña más allá de un inicio de sesión: debe elegir la suya.",
    "La cuenta no le pide cambiar la contraseña en el próximo inicio de sesión."
   ],
   [
    "Su cuenta funciona, y la contraseña sigue caducando como la de todos.",
    "La cuenta está deshabilitada o bloqueada, o ahora su contraseña no caduca nunca."
   ]
  ],
  "direction": "Restablecer y desbloquear son cmdlets distintos. Después de restablecer, importa una propiedad más de la cuenta.",
  "debrief": "El segundo paso es el que se olvida: `-ChangePasswordAtLogon $true`. Sin él, un administrador conoce desde ese momento la contraseña de la jefa de finanzas, y nadie puede demostrar quién hizo qué con ella.\n\nLa tarjeta también importa. Si la misma petición llega por teléfono o por chat, devuelve la llamada a un número que ya tengas. Pedir al servicio de asistencia una contraseña nueva es una de las maneras más sencillas de entrar en una empresa."
 },
 "p-printall": {
  "from": [
   "Recepción",
   "Teléfono, 08:12, y después seis llamadas más"
  ],
  "title": "Nadie puede imprimir",
  "body": "Desde las ocho no reacciona ninguna impresora del edificio. Todos los documentos pasan por el servidor de impresión `PRN01`. Un compañero ya ha reiniciado allí el servicio dos veces. «Funciona un segundo, y después vuelve a desaparecer».\n\nDos documentos de la cola son de personas que han entrado en una reunión y esperan encontrarlos impresos.",
  "key": "Un servicio que muere en cada arranque se atraganta con algo. Encuentra esa única cosa.",
  "expect": [
   [
    "El servicio de impresión de `PRN01` está en marcha, y sigue en marcha.",
    "El servicio de impresión de `PRN01` no está en marcha."
   ],
   [
    "Los dos documentos sanos siguen en la cola.",
    "Ha desaparecido al menos uno de los documentos sanos."
   ],
   [
    "El servicio sigue iniciándose solo tras un reinicio.",
    "Se cambió el tipo de inicio del servicio."
   ]
  ],
  "direction": "Si un servicio vuelve a morir justo después de arrancar, pregunta al registro de eventos en qué estaba trabajando.",
  "debrief": "Un solo documento dañado bastó para parar un edificio. La cola de impresión lee su carpeta al arrancar, se encuentra con el archivo roto y muere. Muchas guías te dicen que elimines todo lo que hay en esa carpeta. Funciona, y también tira a la basura el trabajo de todos los demás. El registro de eventos nombraba el archivo, así que pudiste quitar solo ese."
 },
 "p-locked": {
  "from": [
   "Sofia Brandt, jefa de Finanzas",
   "Chat, 17:20"
  ],
  "title": "Bloqueado para edición",
  "body": "«`budget-2027.xlsx` dice que está bloqueado para edición por Daniel Okafor. Daniel está en un avión hasta mañana. Antes de irse me dijo que está todo guardado, y que su ordenador simplemente sigue encendido. Necesito el archivo esta noche».\n\nEl archivo está en el recurso compartido `Finance`, en el servidor `FS01`. En ese servidor trabajan también otras personas.",
  "key": "Cierra el único archivo abierto, no el servidor.",
  "expect": [
   [
    "Nadie tiene ya abierto el presupuesto.",
    "El archivo sigue abierto a nombre de Daniel."
   ],
   [
    "Los archivos de otras personas siguen abiertos.",
    "También cerraste el archivo de alguien que está trabajando ahora mismo."
   ],
   [
    "El servidor no se reinició, y el presupuesto sigue ahí.",
    "Se interrumpió el servidor o su servicio de archivos, o el archivo ha desaparecido."
   ]
  ],
  "direction": "El servidor sabe quién tiene abierto qué archivo. El bloqueo pertenece a un archivo abierto, no a una persona.",
  "debrief": "El bloqueo no está en el documento. Existe porque un ordenador todavía mantiene el archivo abierto en el servidor. `Close-SmbOpenFile` corta exactamente esa conexión. Lo que Daniel no hubiera guardado se perdería, y por eso la frase «me dijo que está todo guardado» era la parte más importante del ticket."
 },
 "p-dns": {
  "from": [
   "Priya Nair, Ventas",
   "Teléfono, 09:15"
  ],
  "title": "Internet funciona, la empresa no",
  "body": "«En la web va todo bien, y hasta va rápido. Pero el portal ha desaparecido, mis unidades han desaparecido, y Outlook quiere una contraseña que no acepta. Mi sobrino hizo más rápido el internet de este ordenador el fin de semana. Se le dan muy bien los ordenadores».\n\nSu ordenador es `WS-033`.",
  "key": "Los ordenadores de un dominio preguntan a los servidores DNS del dominio, y solo a esos.",
  "expect": [
   [
    "`WS-033` pregunta a los servidores DNS de la empresa, y solo a esos.",
    "El ordenador sigue usando un servidor DNS que no conoce la empresa."
   ],
   [
    "El portal se abre en su ordenador por su nombre.",
    "Desde `WS-033`, `portal.harborpine.example` no se abre."
   ],
   [
    "El ordenador sigue recibiendo su dirección automáticamente.",
    "La dirección está puesta ahora a mano. Ese será el próximo ticket."
   ]
  ],
  "direction": "Los nombres públicos funcionan y los internos no. ¿Quién responde a las preguntas de este ordenador?",
  "debrief": "Un ordenador de un dominio debe preguntar a los servidores DNS del dominio, y a nadie más. Un servidor público es rápido y amable, y nunca ha oído hablar de `portal.harborpine.example`. Entonces falla todo lo que necesita el dominio: inicio de sesión, unidades, impresoras, directivas. Añadir el servidor público como segunda entrada tampoco ayuda, porque Windows puede preguntarle en cualquier momento."
 },
 "p-full": {
  "from": [
   "Sofia Brandt, jefa de Finanzas",
   "Correo, 10:02"
  ],
  "title": "Ya no queda sitio",
  "body": "«Mi ordenador dice que la unidad C: está llena. Outlook ya no envía, y Excel no puede guardar. Por favor, no elimine nada que yo necesite».\n\nSu ordenador es `WS-047`. Está trabajando en él mientras tú lo miras.",
  "key": "Ordena por tamaño, decide por lugar.",
  "expect": [
   [
    "Hay al menos 50 GB libres en la unidad C: de `WS-047`.",
    "Sigue habiendo muy poco espacio libre en la unidad C:."
   ],
   [
    "Los documentos de Sofia están completos, también el gran archivo de correo.",
    "Ha desaparecido algo de sus documentos. Era lo único que pidió."
   ],
   [
    "Pudo seguir trabajando: sin reinicio, y a nadie se le cerró la sesión.",
    "Se reinició su ordenador, o se le cerró la sesión, mientras trabajaba."
   ]
  ],
  "direction": "No adivines. Ordena los archivos por tamaño, y mira dónde vive cada uno antes de decidir.",
  "debrief": "El archivo más grande del disco era su archivo de correo, y era el equivocado para eliminar. Los dos siguientes eran archivos temporales de un programa que había fallado. El tamaño te dice dónde mirar. El lugar y la fecha te dicen si puedes."
 },
 "p-uptime": {
  "from": [
   "Daniel Okafor, Finanzas",
   "Chat, 11:40"
  ],
  "title": "Setenta y un días",
  "body": "«Hoy está todo un poco raro. La búsqueda no encuentra nada, no hay sonido, y quiere instalar actualizaciones y luego no lo hace. ¿Puede arreglarlo? Pero estoy en pleno cierre mensual, con unas nueve ventanas abiertas. Puedo parar cinco minutos cuando lo haya guardado todo. Solo **avíseme en la pantalla** antes de hacer nada».\n\nSu ordenador es `WS-021`. Averiguas rápido que lleva 71 días en marcha.",
  "key": "Los servidores reciben una ventana. Las personas reciben un aviso.",
  "expect": [
   [
    "Hay un reinicio de `WS-021` en camino.",
    "No hay ningún reinicio planificado para este ordenador."
   ],
   [
    "Daniel tiene al menos diez minutos para guardar su trabajo.",
    "Tiene menos de diez minutos, o el ordenador ya se ha reiniciado entre sus manos."
   ],
   [
    "Puede leer en su pantalla lo que va a pasar.",
    "No hubo ningún mensaje en su pantalla."
   ]
  ],
  "direction": "Un viejo comando puede hacer las tres cosas en una línea: reiniciar, esperar, y decir por qué.",
  "debrief": "Tras 71 días con seis actualizaciones a medio instalar, la reparación honesta es un reinicio. La parte profesional es todo lo que lo rodea: una hora, un motivo, y un número al que llamar. `shutdown /a` lo cancelaría si pide clemencia."
 },
 "p-rdp": {
  "from": [
   "Sofia Brandt, jefa de Finanzas",
   "Solicitud aprobada, 13:05"
  ],
  "title": "Desde casa, a partir de mañana",
  "body": "Sofia trabajará desde casa durante un mes, y quiere usar su ordenador de la oficina, `WS-047`, con Escritorio remoto a través de la VPN. La solicitud está aprobada. De momento nadie puede conectarse a ese ordenador de esta manera.\n\nLos auditores fueron muy claros el año pasado sobre quién puede ser administrador. Ella no puede.",
  "key": "Ajuste, cortafuegos, grupo. Y nunca los administradores.",
  "expect": [
   [
    "`WS-047` acepta conexiones de Escritorio remoto desde la red.",
    "El puerto 3389 de `WS-047` no responde."
   ],
   [
    "Sofia puede iniciar sesión de esta manera.",
    "Sofia no está en el grupo que puede conectarse."
   ],
   [
    "No es administradora, el cortafuegos está encendido, y la autenticación a nivel de red sigue siendo obligatoria.",
    "El ordenador está peor protegido que antes: comprueba administradores, cortafuegos y autenticación a nivel de red."
   ]
  ],
  "direction": "Hay tres puertas cerradas: el servicio rechaza, el cortafuegos bloquea, y la persona no está en la lista.",
  "debrief": "Escritorio remoto necesita tres cosas a la vez, y la mayoría de los tickets sobre él terminan después de dos. La vía rápida es hacer a la usuaria administradora local, porque los administradores siempre pueden conectarse. Funciona al instante, y se queda para siempre. El grupo `Remote Desktop Users` existe exactamente para este fin."
 },
 "p-drive": {
  "from": [
   "Mara Lindqvist, TI",
   "De mesa a mesa, 08:30"
  ],
  "title": "La unidad que apunta al año pasado",
  "body": "«Por cierto, el viernes apagamos `FS-OLD`. El recurso compartido `Public` vive ahora en `FS01`. Todo el mundo ha recibido la unidad nueva por directiva, menos nosotros dos, porque estamos en el grupo equivocado. ¿Puedes mirar la tuya?».\n\nEstás en tu propia estación de trabajo. Tu unidad `P:` muestra una cruz roja, y en ella está la lista de teléfonos que necesitas.",
  "key": "Una letra de unidad es un atajo. Cuando el servidor se muda, dibújalo de nuevo.",
  "expect": [
   [
    "La unidad `P:` lleva al recurso compartido `Public` del servidor nuevo.",
    "La unidad `P:` no lleva al recurso compartido de `FS01`."
   ],
   [
    "La lista de teléfonos se abre en ella.",
    "El archivo `P:\\phone-list.txt` no se puede abrir."
   ],
   [
    "Ya nada apunta al servidor antiguo.",
    "Una de tus unidades sigue llevando a `FS-OLD`."
   ]
  ],
  "direction": "Una letra de unidad es solo un atajo a un recurso compartido. Mira adónde lleva, y después dibuja uno nuevo.",
  "debrief": "Una unidad asignada es un nombre en tu ordenador para un lugar en otro. Cuando el lugar se muda, hay que decírselo al nombre. En las empresas esto se hace con una directiva, y siempre hay alguien a quien la directiva no llega. Por eso también muchos administradores no usan en absoluto el nombre del servidor, sino un alias neutro como `files.harborpine.example`."
 },
 "p-excel": {
  "from": [
   "Daniel Okafor, Finanzas",
   "Teléfono, 14:10"
  ],
  "title": "Excel no responde",
  "body": "«Excel se ha quedado congelado. La ventana está en blanco, y el circulito lleva un cuarto de hora girando. La tabla no es problema, puedo volver a hacerla. Pero en Word tengo una carta al banco que todavía no he guardado. **Por favor, no toque Word.** Ni siquiera puedo llegar hasta él con el ratón».\n\nSu ordenador es `WS-021`.",
  "key": "Detén el que está colgado. Pregunta qué debe sobrevivir.",
  "expect": [
   [
    "El Excel congelado ha desaparecido.",
    "El proceso congelado de Excel sigue en marcha."
   ],
   [
    "Word sigue abierto, con la carta.",
    "También se cerró Word. La carta al banco se ha perdido."
   ],
   [
    "Daniel sigue con la sesión iniciada, y su ordenador no se reinició.",
    "Se le cerró la sesión, o se reinició el ordenador."
   ]
  ],
  "direction": "Lista sus procesos con los títulos de sus ventanas. Uno de ellos no responde.",
  "debrief": "Un proceso, por nombre o por número, y nada más. Un reinicio también habría arreglado Excel, y habría costado la carta. Cuando alguien te dice qué debe sobrevivir, eso pasa a ser parte de la tarea."
 },
 "p-vpn": {
  "from": [
   "Priya Nair, Ventas",
   "Teléfono desde el aparcamiento de un cliente, 15:30"
  ],
  "title": "La VPN dice que no",
  "body": "«La VPN acepta mi contraseña, se lo piensa, y después dice que no estoy autorizada. El correo funciona. Sofia usa la misma VPN desde casa todas las semanas, y a ella le va bien. Mi jefa lo ha aprobado, hasta hay un ticket».\n\nEl ticket existe, aprobado por la jefa de ventas. Se cerró hace dos semanas con el comentario «done».",
  "key": "A una le funciona, a la otra no: compara a las dos.",
  "expect": [
   [
    "Priya puede conectarse por la VPN.",
    "Priya no está en el grupo que puede usar la VPN."
   ],
   [
    "Recibió este permiso y ningún otro.",
    "Sus grupos no están bien: debería estar en `GG-Sales` y `GG-VPN-Users`, y en ningún sitio más."
   ],
   [
    "Nadie perdió el acceso.",
    "Alguien que antes podía usar la VPN ya no puede."
   ]
  ],
  "direction": "A Sofia le funciona y a Priya no. Compara a las dos.",
  "debrief": "Cuando algo le funciona a una persona y a otra no, compara a las dos personas antes de examinar la técnica. La diferencia era un grupo. «No autorizada» es una frase distinta de «contraseña incorrecta»: el sistema sabía quién era, y en su lista no tenía nada sobre ella.\n\nDespués del cambio debe conectarse otra vez, porque los grupos se leen al iniciar sesión."
 },
 "p-clock": {
  "from": [
   "Priya Nair, Ventas",
   "Teléfono, 08:45"
  ],
  "title": "Nueve minutos adelantado",
  "body": "«Desde esta mañana, el portal me pide la contraseña una y otra vez, y las unidades compartidas dicen que no hay ningún servidor de inicio de sesión disponible. La contraseña está bien, en el ordenador de Daniel funciona. Ah, y mi ordenador cree que mi reunión de las nueve ya ha empezado».\n\nSu ordenador es `WS-033`.",
  "key": "Contraseña correcta, rechazada en todas partes: mira el reloj.",
  "expect": [
   [
    "El reloj de `WS-033` coincide con el dominio.",
    "El reloj del ordenador sigue mal."
   ],
   [
    "El servicio de hora está en marcha, y también lo estará tras un reinicio.",
    "El servicio de hora está detenido, o la próxima vez no se iniciará solo."
   ],
   [
    "El ordenador toma la hora del dominio.",
    "El ordenador pregunta la hora a otro, y no al dominio."
   ]
  ],
  "direction": "La última frase de la llamada no es charla.",
  "debrief": "Kerberos acepta un vale solo cuando los dos relojes difieren en menos de cinco minutos. Si no, un vale robado serviría para siempre. Por eso un reloj mal puesto se ve exactamente igual que una contraseña incorrecta. Poner el reloj a mano habría ayudado hasta mañana. La causa era el servicio deshabilitado."
 },
 "p-readonly": {
  "from": [
   "Daniel Okafor, Finanzas",
   "Chat, 09:10"
  ],
  "title": "Un archivo que nadie puede guardar",
  "body": "«Puedo abrir `travel-costs.xlsx`, pero no puedo guardarlo. Dice *solo lectura*. Todos los demás archivos de la carpeta están bien, y este lo he cambiado cien veces».\n\nEl archivo está en `FS01`, en `D:\\Shares\\Finance`.",
  "key": "Un archivo es diferente: mira sus marcas antes de tocar los permisos.",
  "expect": [
   [
    "Daniel puede volver a guardar el archivo.",
    "El archivo sigue marcado como de solo lectura."
   ],
   [
    "Los permisos de la carpeta y del archivo están como estaban.",
    "Has cambiado permisos. Nunca fueron el problema."
   ]
  ],
  "direction": "Si en una carpeta solo un archivo se comporta de otra manera, los permisos de la carpeta son inocentes. ¿Qué más puede tener un archivo?",
  "debrief": "Solo lectura es una de las marcas más antiguas de Windows, una simple nota en el propio archivo: por favor, no me cambies. No tiene nada que ver con los permisos. Viene de un CD copiado, de una copia de seguridad antigua, o de un clic apresurado en las propiedades.\n\nVale la pena preguntar quién la puso. A veces fue a propósito."
 },
 "p-updates": {
  "from": [
   "Informe de seguridad",
   "Lunes, automático"
  ],
  "title": "Sin actualizaciones desde junio",
  "body": "«`WS-047`: la actualización más reciente tiene 160 días. Todas las demás estaciones de trabajo: 3 días».\n\nSofia, que trabaja en este ordenador, recuerda: «En junio quería reiniciarse en mitad de una presentación. Un amigo me apagó algo. Dijo que sería solo hasta el lunes».",
  "key": "Compara los servicios con los de una máquina sana, y repara todas las diferencias.",
  "expect": [
   [
    "El servicio Windows Update puede volver a iniciarse (se inicia cuando hace falta, así que `Manual` es correcto).",
    "El servicio `wuauserv` sigue deshabilitado."
   ],
   [
    "El servicio que transporta las descargas también puede iniciarse.",
    "Las actualizaciones se encuentran, pero no se descargan: sigue deshabilitado un segundo servicio."
   ],
   [
    "No se interrumpió a Sofia.",
    "Se reinició el ordenador mientras trabajaba, o hay un reinicio en camino sin decirle una palabra."
   ]
  ],
  "direction": "Un servicio busca las actualizaciones, y otro las trae. Compara los dos con un ordenador que funcione.",
  "debrief": "Con «solo hasta el lunes» empiezan la mayoría de los problemas de seguridad. El amigo había sido concienzudo y apagó dos servicios. Si reparas solo el primero, la búsqueda funciona, la descarga se queda en el cero por ciento, y el próximo ticket se llama «Windows Update está roto».\n\nCompara con una máquina sana. Te enseña en una línea qué aspecto tiene lo normal."
 },
 "p-install": {
  "from": [
   "Tomas Weber, Sucursal 2",
   "Correo, 10:30"
  ],
  "title": "Dos estaciones de etiquetas nuevas",
  "body": "«Nuestros dos ordenadores, `BR2-WS03` y `BR2-WS07`, necesitan el programa de etiquetas. En la central se llama `label-tool.msi`. Ahora mismo estamos los dos trabajando en ellos, así que, por favor, sin ventanas que salten».\n\nEl paquete está en el recurso compartido `\\\\FS01\\Software`. Desde dentro de una sesión remota no llegas a ese recurso, así que el archivo tiene que estar antes en el ordenador.",
  "key": "Copiar, instalar en silencio, comprobar en la lista.",
  "expect": [
   [
    "El programa de etiquetas está instalado en los dos ordenadores.",
    "En al menos uno de los dos ordenadores no está instalado el programa de etiquetas."
   ],
   [
    "Nadie fue interrumpido por un reinicio.",
    "Se reinició un ordenador, o a alguien se le cerró la sesión."
   ]
  ],
  "direction": "Primero lleva el paquete a los ordenadores, y después inicia allí la instalación, sin hacer ruido.",
  "debrief": "`/qn` significa ninguna ventana, `/norestart` significa lo que dice, y `-Wait` se encarga de que no compruebes hasta que haya terminado. La copia al recurso administrativo `C$` evitó el segundo salto.\n\nY después la lista de programas instalados. «El comando se ejecutó sin errores» y «está instalado» son dos frases distintas."
 },
 "p-newhire": {
  "from": [
   "Recursos Humanos",
   "Formulario, aprobado"
  ],
  "title": "Lunes, un compañero nuevo",
  "body": "«Nuevo empleado: **Omar Haddad**, Accountant, departamento `Finance`, empieza mañana. Nombre de inicio de sesión `o.haddad`. Necesita lo que tienen los demás contables».\n\nLas cuentas de Finanzas están en `OU=Finance,OU=Staff,DC=harborpine,DC=example`. Si no sabes qué tienen «los demás», mira a uno de ellos.",
  "key": "Mira a un compañero, copia el puesto, y no a la persona.",
  "expect": [
   [
    "La cuenta `o.haddad` existe en el lugar correcto, está habilitada, y tiene el nombre, el departamento y el cargo.",
    "La cuenta falta, está deshabilitada, en la unidad equivocada, o no se ha rellenado su nombre, departamento o cargo."
   ],
   [
    "Tiene el mismo grupo que los demás contables, y ninguno más.",
    "Sus grupos no son los que tienen los demás en Finanzas."
   ],
   [
    "Tiene que elegir su propia contraseña cuando inicie sesión por primera vez.",
    "Conoces su contraseña, y no tiene que cambiarla."
   ]
  ],
  "direction": "Mira a Daniel, que también es contable. Después crea uno como él, paso a paso.",
  "debrief": "El formulario dice «lo que tienen los demás», y esa es la calidad normal de estos formularios. Mirar a un compañero es la idea correcta. **Copiarlo** no siempre lo es: Daniel puede haber acumulado con los años permisos que un contable nuevo no necesita. Aquí era un solo grupo, y lo has comprobado."
 },
 "p-namechange": {
  "from": [
   "Priya Nair, Ventas",
   "Correo con una foto, 08:30"
  ],
  "title": "Enhorabuena, señora Sharma",
  "body": "«¡Me he casado! Desde hoy me llamo **Priya Sharma**. ¿Podría cambiarlo, para que esté bien en la libreta de direcciones y en mis correos? La dirección nueva debería ser `p.sharma@harborpine.example`».\n\nEn Harborpine, el nombre de inicio de sesión `p.nair` se queda como está. Cambiarlo también significaría un perfil nuevo y una tarde larga, y en eso se puso de acuerdo todo el mundo el año pasado.",
  "key": "Los nombres son etiquetas. Cambia las etiquetas, y conserva la cuenta.",
  "expect": [
   [
    "Su apellido, su nombre para mostrar y su dirección de correo son nuevos.",
    "El apellido, el nombre para mostrar o la dirección de correo siguen mostrando el nombre antiguo."
   ],
   [
    "Sigue siendo la misma cuenta, con el mismo nombre de inicio de sesión y los mismos grupos.",
    "Se sustituyó o se cambió la cuenta antigua. Perdería sus archivos y permisos."
   ],
   [
    "Su contraseña sigue funcionando.",
    "Se cambió su contraseña, aunque nadie lo pidió."
   ]
  ],
  "direction": "Una persona tiene varios nombres en el directorio. Míralos todos antes de cambiar el primero.",
  "debrief": "Una cuenta tiene un apellido, un nombre para mostrar, una dirección de correo, un nombre en el árbol y un nombre de inicio de sesión, y todos pueden ser distintos. Los permisos no cuelgan de ninguno de ellos, sino del SID que hay detrás. Por eso puedes cambiar nombres, y por eso nunca debes crear una cuenta nueva para esto.\n\nEn la vida real hay algo más: la dirección de correo antigua se conserva como segunda dirección, para que no se pierda ningún correo."
 },
 "p-guest": {
  "from": [
   "Sofia Brandt, jefa de Finanzas",
   "Solicitud aprobada, 14:00"
  ],
  "title": "Tres semanas, y ni un día más",
  "body": "«La auditora Hanna Lind está con nosotros **hasta el 4 de diciembre de 2026**. Su cuenta `h.lind` ya existe. Necesita el grupo `GG-Audit`. Y, por favor, asegúrese de que la cuenta termine de verdad ese día. El último auditor estuvo aquí en 2024, y este verano todavía podía iniciar sesión».\n\nEl 4 de diciembre es su último día de trabajo.",
  "key": "Las cuentas temporales reciben su fecha de fin el mismo día en que se crean.",
  "expect": [
   [
    "Hanna está en el grupo `GG-Audit`, y solo ahí.",
    "Sus grupos no están bien."
   ],
   [
    "Su cuenta termina sola, no antes del 4 de diciembre y como mucho dos días después.",
    "La cuenta no tiene fecha de fin, o tiene una equivocada."
   ],
   [
    "Puede trabajar hasta entonces.",
    "La cuenta está deshabilitada."
   ]
  ],
  "direction": "Una cuenta puede tener una fecha de fin. Piensa si ese mismo día todavía cuenta.",
  "debrief": "La fecha de fin es el momento **a partir del cual** la cuenta deja de funcionar. Con el 4 de diciembre a medianoche, estaría ante una puerta cerrada en su último día. Así que tomas el 5. Detalles así son la diferencia entre un ticket cerrado y uno que vuelve.\n\nA las personas se les olvida apagar cosas. A las fechas no."
 },
 "p-reminder": {
  "from": [
   "Mara Lindqvist, TI",
   "Jueves, 11:00"
  ],
  "title": "Antes del fin de semana",
  "body": "«Todos los lunes tenemos las mismas tres llamadas: mi contraseña caducó el fin de semana. Seamos más rápidos esta vez. Aquí las contraseñas viven 90 días. ¿Me haces una lista de todos los que tienen una contraseña **de más de 80 días**? Así les escribo hoy».\n\nQuiere un archivo `C:\\Reports\\expiring.csv` con las columnas `Name`, `EmailAddress` y `PasswordLastSet`. Ninguna cuenta deshabilitada, y ninguna cuenta de servicio cuya contraseña no caduca nunca.",
  "key": "El mejor ticket es el que nadie tiene que abrir.",
  "expect": [
   [
    "La lista contiene a Daniel, Priya y Lucia.",
    "En `C:\\Reports\\expiring.csv` falta alguien cuya contraseña está a punto de caducar."
   ],
   [
    "No hay nadie más en ella: ninguna cuenta deshabilitada, ninguna cuenta de servicio, nadie con una contraseña reciente.",
    "La lista contiene cuentas que no deberían estar ahí."
   ],
   [
    "Tiene las tres columnas que Mara necesita para su correo.",
    "Las columnas no son las tres que pidió."
   ]
  ],
  "direction": "Active Directory te da solo unas pocas propiedades si no pides más. Después filtra por antigüedad, y deja fuera lo que no pertenece a una persona.",
  "debrief": "Tres llamadas del lunes por la mañana son ahora un correo del jueves. Así se ve desde fuera el buen soporte: no pasa nada.\n\nLa línea que has escrito se puede poner en una tarea programada. Entonces trabaja todos los jueves, también cuando estás de vacaciones."
 },
 "p-warranty": {
  "from": [
   "Compras",
   "Correo, 09:45"
  ],
  "title": "La lista para el proveedor",
  "body": "«Para el nuevo contrato de garantía, el proveedor necesita el **nombre, modelo y número de serie** de nuestros ordenadores. El año pasado, alguien fue de mesa en mesa con una linterna. ¿Hay una manera mejor?».\n\nLa hay. Se trata de `WS-021`, `WS-033`, `WS-047`, `BR2-WS03` y `BR2-WS07`. Compras quiere una tabla que Excel pueda abrir: `C:\\Reports\\warranty.csv`, con las columnas `Name`, `Model` y `Serial`.",
  "key": "Una pregunta, todas las máquinas, una tabla.",
  "expect": [
   [
    "La tabla contiene los cinco ordenadores.",
    "En `C:\\Reports\\warranty.csv` falta un ordenador o aparece dos veces."
   ],
   [
    "El modelo y el número de serie son los reales.",
    "Al menos un modelo o un número de serie está mal o vacío."
   ],
   [
    "Tiene solo las tres columnas que se pidieron.",
    "La tabla tiene columnas distintas de las que pidió Compras."
   ]
  ],
  "direction": "Lo saben dos clases: una conoce el ordenador, la otra la BIOS. Pregunta a las dos en cada máquina, y haz un objeto con las respuestas.",
  "debrief": "Veinte segundos en lugar de un día con una linterna, y ningún error al teclear números de serie que nadie puede leer en voz alta.\n\nEl último `Select-Object` quitó las columnas adicionales que añade la comunicación remota. Da a la gente exactamente lo que pidió. Volverá a pedirte cosas."
 }
};
