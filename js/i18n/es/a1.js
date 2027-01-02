/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a1, es. The fields are explained at fill() in js/i18n.js.
export default {
 "a-os": {
  "title": "Un zoo con siete animales",
  "body": "Tu empresa funciona con Windows. Entonces la diseñadora llama desde su ordenador con **macOS**, el almacén tiene lectores con **Android**, el director lee su correo en un iPad, y el servidor web habla **Linux**. Nadie te va a preguntar cuáles de ellos has estudiado. Así que aquí está el zoo, y quién vive en él.\n\n- **Windows**: la oficina. La mayoría de los programas de empresa existen primero para él, y un dominio puede administrarlo hasta el último ajuste.\n- **macOS**: solo en ordenadores de Apple. Fuerte en imagen, sonido y cine.\n- **Linux**: gratuito, en cientos de sabores llamados distribuciones. Servidores, desarrolladores y ordenadores viejos que merecen una segunda vida.\n- **Chrome OS**: un navegador con un portátil alrededor. Barato, rápido de sustituir, popular en los colegios. Sin una cuenta de Google, es una bandeja.\n- **iOS** en el iPhone e **iPadOS** en el iPad: sistemas cerrados. Las aplicaciones vienen de una sola tienda, y cada una vive en su propia celda.\n- **Android**: teléfonos, tabletas y lectores de muchos fabricantes. Más abierto, y cada fabricante decide durante cuánto tiempo hay actualizaciones.\n\n## La tierra en la que crecen\n\nUn **sistema de archivos** es el orden en que una unidad guarda sus archivos. Al examen le encantan, y en la práctica deciden si una memoria funciona en los dos ordenadores.\n\n- **NTFS**: Windows. Permisos, cifrado, compresión, un diario. Tu unidad C:.\n- **ReFS**: servidores Windows con muchos datos. Nota los archivos dañados y los cura, si hay una segunda copia. No está pensado para la unidad que arranca el ordenador.\n- **FAT32**: muy viejo, y legible para todo, desde la radio del coche hasta la cámara. Pero ningún archivo puede pasar de 4 GB, y no tiene permisos.\n- **exFAT**: FAT32 sin el límite de 4 GB. La elección correcta para una memoria que viaja entre Windows y un Mac.\n- **ext4**: el habitual en Linux. **XFS**: también Linux, hecho para archivos muy grandes y servidores.\n- **APFS**: todo lo nuevo de Apple.\n\nWindows no puede leer ext4 ni APFS sin software adicional. Cuando Windows ofrece formatear una unidad así porque «no se puede leer», quiere decir: no la puedo leer *yo*. Mucha gente ha perdido sus fotos con un clic muy educado en Sí.\n\n## Todo se acaba\n\nCada sistema tiene un último día. Después del **fin de vida** (EOL) ya no hay actualizaciones, y cada agujero nuevo queda abierto para siempre. Windows 10 llegó a ese punto el 14 de octubre de 2025, y después solo siguieron actualizaciones extendidas, de pago o especiales. Un programa de 2009 también puede negarse a funcionar en un sistema nuevo: eso es la **compatibilidad**, y es la razón de que siempre haya en un rincón un ordenador viejo que nadie puede apagar. Averigua cuál es antes de que él te encuentre a ti."
 },
 "a-os-match": {
  "title": "¿Qué tierra para qué planta?",
  "body": "Tienes delante a seis personas con una unidad en la mano. Dale a cada una el sistema de archivos correcto.",
  "key": "FAT32 encaja en todas partes y se para en 4 GB. exFAT no se para.",
  "ask": "Sistema de archivos",
  "rows": [
   [
    "Una memoria que lleva vídeos de 12 GB entre un ordenador con Windows y un Mac",
    "exFAT"
   ],
   [
    "La unidad C: de un ordenador de oficina con permisos y cifrado",
    "NTFS"
   ],
   [
    "Una memoria pequeña para la radio de un coche de 2011 que solo pone música",
    "FAT32"
   ],
   [
    "La unidad interna de un MacBook nuevo",
    "APFS"
   ],
   [
    "La unidad del sistema de un portátil corriente con Linux",
    "ext4"
   ],
   [
    "Un servidor de archivos Windows cuyos datos deben curarse solos",
    "ReFS"
   ]
  ],
  "after": "Puedes comprobarlo de verdad en cualquier ordenador con Windows: `Get-Volume` muestra el sistema de archivos de cada unidad."
 },
 "a-stick": {
  "title": "Una memoria para dos mundos",
  "body": "Priya ha filmado el almacén nuevo. Una de las películas ocupa 9 GB, y quiere llevarla en una memoria desde su portátil con Windows hasta el Mac de la agencia. «Dice que el archivo es demasiado grande. ¡Pero si hay 56 GB libres!» Las dos frases son verdad. La memoria está formateada con FAT32, y FAT32 no acepta un archivo de más de 4 GB, por mucho espacio que haya.\n\nEl comando `format` escribe un sistema de archivos nuevo. `/fs:` dice cuál, `/v:` le da un nombre a la unidad, y `/q` lo convierte en un formato **rápido**: solo se escribe de nuevo el índice. Sin `/q`, Windows también comprueba cada punto de la unidad, y en una grande eso tarda horas. Si la pregunta es si una unidad está sana, tómate tu tiempo. Para una memoria que ayer funcionaba, basta con `/q`.\n\nFormatear vacía la unidad. Así que mira primero qué hay en ella, todas las veces, aunque alguien te diga que está vacía.",
  "task": "Mira qué hay en la unidad `E:`. Después formatéala con **exFAT** y el nombre `FILM`.",
  "key": "FAT32 se para en 4 GB por archivo. Para una memoria entre dos mundos, usa exFAT.",
  "linux": "`mkfs.exfat -n FILM /dev/sdb1` hace lo mismo.",
  "anatomy": [
   "esta unidad, y por favor lee la letra dos veces",
   "el sistema de archivos que Windows y el Mac saben escribir",
   "su nombre",
   "rápido: un índice nuevo"
  ]
 },
 "a-install": {
  "title": "Cómo llega Windows a un ordenador",
  "body": "Hay tres preguntas, y las respuestas suenan como una carta de restaurante: **desde dónde** arranca el ordenador, **qué tipo** de instalación es, y **cómo** se divide la unidad.\n\n## Desde dónde\n\n- Desde una **memoria USB**, que es lo habitual, o desde otra unidad de **estado sólido** o **externa e intercambiable en caliente**: una que se puede conectar con el ordenador en marcha.\n- Desde la **red**: el ordenador llama a un servidor antes de tener sistema. Esto se llama **PXE**, y así se instalan sesenta ordenadores en una tarde.\n- **Por internet**: la recuperación descarga un Windows nuevo de internet. Los Mac saben hacer lo mismo.\n- Desde una **partición interna**: el fabricante ha escondido en la unidad una **partición de recuperación**, con todo lo necesario para un restablecimiento.\n- **Arranque múltiple**: dos sistemas en un ordenador, y un menú que pregunta al arrancar cuál quieres.\n\n## Qué tipo\n\n- **Instalación limpia**: la unidad se vacía. El mejor resultado, y el mayor trabajo después.\n- **Actualización**: una versión nueva encima de la vieja. Los programas, los archivos y los ajustes se quedan, y algunos de los problemas viejos también.\n- **Implementación de imágenes**: se prepara un ordenador a la perfección, se le hace una foto, y la foto se copia a todos los demás.\n- **Instalación remota por red**: lo mismo, iniciado desde tu silla.\n- **Implementación sin intervención**: el portátil va directamente del fabricante a la empleada. Ella inicia sesión, y todo lo demás llega solo. En Microsoft esto se llama Autopilot.\n- **Instalación de reparación**: Windows se instala encima de sí mismo. Los archivos del sistema son nuevos, y todo lo demás se queda.\n\nA veces el instalador no ve ninguna unidad. Pocas veces es una unidad muerta. Casi siempre falta un **controlador de otro fabricante** para la controladora de almacenamiento: descárgalo, ponlo en la memoria, y elige *Cargar controlador*.\n\n## Cómo se divide la unidad\n\n**MBR** es la forma vieja: como mucho cuatro particiones primarias y como mucho 2 TB. **GPT** es la nueva: hasta 128 particiones en Windows, unidades enormes, y una segunda copia de la tabla al final del disco. Windows 11 arranca con UEFI, y UEFI quiere GPT.\n\n## Antes de empezar\n\n- **Haz copia de seguridad de los archivos y los ajustes** del usuario. Después abre la copia y mira si de verdad hay algo dentro.\n- Comprueba la **compatibilidad del hardware**, los controladores, y si los programas importantes funcionan en el sistema nuevo. La **compatibilidad hacia atrás** es buena en Windows, y nunca ha sido completa.\n- Conoce el **ciclo de vida del producto**. Windows recibe una gran **actualización de características** al año. Cada versión tiene soporte por un tiempo limitado: 24 meses para Home y Pro, 36 meses para Enterprise."
 },
 "a-diskpart": {
  "title": "Una unidad nueva, dividida por un script",
  "body": "`diskpart` es el cuchillo más viejo y más afilado de Windows. Lo encuentras en todos los entornos de recuperación, también donde no hay PowerShell ni ventanas. Trabaja como una conversación: eliges un disco, y cada comando que viene después va para **ese** disco. Nadie te pregunta si estás seguro.\n\nPor eso la gente escribe los comandos en un archivo, lo lee otra vez, y luego lo ejecuta: `diskpart /s file.txt`. `clean` quita todas las particiones. `convert gpt` elige la tabla moderna. Después se crea una partición, se formatea, y recibe su letra.\n\nLa frase que más datos ha salvado en la historia de nuestra profesión es `list disk`. Compara los tamaños. La unidad nueva tiene 931 GB. La de 476 GB es el propio ordenador.",
  "task": "Escribe un script `C:\\Users\\{user}\\Documents\\new-drive.txt` que convierta el **disco 1** en un disco **GPT** con una partición **NTFS**, la etiqueta `Projects` y la letra `P`. Ejecútalo con `diskpart /s`. El disco 0 tiene que quedarse como está.",
  "key": "Primero list disk, y compara los tamaños. diskpart nunca pregunta si estás seguro.",
  "linux": "`parted` y `mkfs` hacen esto, y preguntan igual de poco.",
  "anatomy": [
   "desde ahora, todo le pasa a este disco",
   "todas las particiones desaparecen, sin preguntar",
   "la tabla de particiones moderna",
   "una partición con todo el espacio",
   "el sistema de archivos y el nombre",
   "la letra de la unidad"
  ]
 },
 "a-editions": {
  "title": "El mismo Windows, y otro precio",
  "body": "Alguien compra veinte portátiles en un supermercado porque estaban baratos. El lunes tienes que unirlos al dominio, y no funciona. No hay ningún error. Simplemente no hay botón. Llevan **Windows Home**.\n\n- **Home**: para la mesa de la cocina. No puede unirse a un dominio, no tiene editor de directivas de grupo (`gpedit.msc`), y nadie puede conectarse *a él* con Escritorio remoto. Usa como mucho 128 GB de RAM. En lugar del BitLocker completo solo tiene el cifrado de dispositivo sencillo.\n- **Pro**: para una empresa. Dominio, directiva de grupo, BitLocker, Escritorio remoto, hasta 2 TB de RAM.\n- **Pro for Workstations**: para el ordenador que calcula puentes. Hasta 6 TB de RAM y cuatro procesadores, y puede crear unidades ReFS.\n- **Enterprise**: para una empresa grande con contrato. Todo lo de Pro, hasta 6 TB de RAM, y más herramientas de seguridad y control. No se puede comprar en una tienda.\n\nEstán también las **versiones N**. Se hicieron para Europa y no llevan reproductor ni funciones multimedia. Si en un ordenador nuevo no se ven los vídeos, o una videollamada no tiene imagen, busca una N pequeña detrás del nombre. El **Media Feature Pack** devuelve esas funciones.\n\n## Grupo de trabajo o dominio\n\nEn un **grupo de trabajo**, cada ordenador tiene sus propias cuentas, y diez ordenadores tienen diez listas. Está bien para una familia o una oficina pequeña. En un **dominio**, un servidor conoce todas las cuentas, y a quien se va se le desactiva una sola vez. Home solo conoce el grupo de trabajo.\n\n## Cómo pasar de una a otra\n\nDe Home a Pro es una **actualización en el sitio**: escribes una clave, reinicias, y todos los archivos siguen ahí. De Pro hacia abajo, a Home, no existe ese camino, solo una **instalación limpia**. Y de una versión a la siguiente, por ejemplo de Windows 10 a Windows 11, inicias el instalador dentro del Windows en marcha.\n\nWindows 11 también es exigente con el ordenador: un procesador compatible de 64 bits con dos núcleos, 4 GB de RAM, 64 GB de espacio, **UEFI** con Secure Boot, y un **TPM** de versión 2.0. El TPM es un chip pequeño que guarda claves, por ejemplo la de BitLocker. Muy a menudo está ahí y solo está apagado en el firmware. Así que mira ahí antes de pedir ordenadores nuevos.\n\nY la diferencia que los usuarios notan primero, la **interfaz de usuario**: el menú Inicio de Windows 11 está en el centro. En *Configuración, Personalización, Barra de tareas*, vuelve a la izquierda, y para algunas personas eso es lo mejor que harás por ellas este año."
 },
 "a-ready": {
  "title": "¿Puede este ordenador tener Windows 11?",
  "body": "El departamento de compras pregunta: «¿Necesitamos ordenadores nuevos, o Windows 11 funciona en los viejos?» Podrías adivinar. O le preguntas al ordenador, y tarda un minuto.\n\n`winver` abre la ventanita que todo el mundo encuentra por teléfono: «Pulse la tecla Windows y la R, escriba winver, y léamelo.» Dice la versión y la compilación. `Get-Tpm` te dice si el chip de seguridad está ahí y listo, `Confirm-SecureBootUEFI` contesta True si el ordenador arranca con UEFI y Secure Boot, y `Get-Disk` muestra en `PartitionStyle` si el disco es GPT.",
  "task": "Examina este ordenador y escribe el resultado en `C:\\Users\\{user}\\Documents\\ready.txt`, una línea para cada cosa: `TPM: yes` o `no`, `Secure Boot: yes` o `no`, `Disk:` con el estilo de partición, y `Edition:`.",
  "key": "TPM 2.0, UEFI con Secure Boot, y GPT. Pregúntale al ordenador antes de pedir uno nuevo.",
  "anatomy": [
   "versión y compilación en una ventana pequeña",
   "TpmPresent y TpmReady tienen que ser True",
   "True: firmware moderno, y Secure Boot está activado",
   "PartitionStyle: GPT o MBR"
  ]
 },
 "a-apps": {
  "title": "¿Funcionará, y debería?",
  "body": "«¿Me instalas esto en un momento?» es una pregunta con dos mitades. La primera mitad es técnica, y la segunda es la razón por la que las empresas tienen reglas.\n\n## ¿Funcionará?\n\n- **32 bits o 64 bits.** Un Windows de 64 bits ejecuta los dos tipos, y pone los viejos en `C:\\Program Files (x86)`. Un Windows de 32 bits solo ejecuta programas de 32 bits y usa como mucho 4 GB de memoria. Windows 11 solo existe en 64 bits. Los controladores son estrictos: tienen que coincidir exactamente con el sistema.\n- **Gráficos.** Un procesador gráfico **integrado** está dentro de la CPU y toma prestada la memoria del ordenador. Basta para una oficina. Una tarjeta **dedicada** tiene memoria propia, la **VRAM**. Los programas de construcción, cine y 3D la piden, y dicen una cifra.\n- **CPU, RAM, almacenamiento.** «Mínimo» en la caja significa: arranca. «Recomendado» significa: se puede trabajar con él. Compra lo segundo.\n- **Tokens de hardware.** Algunos programas caros solo arrancan si hay conectada una pequeña llave USB. Vale tanto como la licencia. Que no pase por la lavadora.\n- **Sistema operativo.** Un programa para macOS no funciona en Windows, y no todos los programas para Windows 7 funcionan en Windows 11.\n\n## ¿Cómo llega?\n\nEn un **soporte físico**, como un disco o una memoria. Como **archivo ISO**, la copia exacta de un disco en un solo archivo: haz doble clic, y Windows lo **monta** como si el disco estuviera en la unidad. Como **paquete descargable** del fabricante. O como parte de una **imagen** que ya contiene todos los programas.\n\n## ¿Debería?\n\nCada programa nuevo tiene un **impacto**, y tu trabajo es preguntar cuál antes de instalarlo.\n\n- El **dispositivo**: ¿se vuelve más lento? ¿Trae un servicio que siempre está en marcha, o un agujero que nadie cierra?\n- La **red**: ¿descarga diez gigabytes cada mañana a las nueve, en sesenta ordenadores?\n- El **funcionamiento**: ¿quién ayuda a los usuarios con él? ¿Quién lo actualiza?\n- El **negocio**: ¿quién paga la licencia? ¿Adónde van los datos? ¿Qué pasa si el fabricante desaparece?\n\nEscribe las respuestas, aunque el programa sea gratis. Los programas gratuitos solo son gratis el día en que los instalas."
 },
 "a1-check": {
  "title": "Prueba de conocimientos: Sistemas e instalaciones",
  "q": [
   [
    "Un vídeo de 6 GB no se puede copiar a una memoria USB con 40 GB libres. ¿Cuál es la razón más probable?",
    [
     "La memoria está formateada con FAT32",
     "La memoria está formateada con exFAT",
     "La memoria tiene una tabla de particiones GPT",
     "El vídeo pertenece a otro usuario"
    ],
    "FAT32 permite como mucho 4 GB por archivo, por mucho espacio que quede libre."
   ],
   [
    "¿Qué sistema de archivos encaja mejor en una unidad externa que se usa en Windows y en macOS con archivos muy grandes?",
    [
     "exFAT",
     "NTFS",
     "APFS",
     "ext4"
    ],
    "Los dos sistemas pueden leer y escribir exFAT, y no tiene el límite de 4 GB. macOS puede leer NTFS, pero no escribir en él."
   ],
   [
    "¿Qué sistema de archivos es el habitual en la unidad del sistema de un Mac moderno?",
    [
     "APFS",
     "ReFS",
     "XFS",
     "exFAT"
    ],
    "El Apple File System sustituyó al viejo HFS+."
   ],
   [
    "Un fabricante dice que un sistema operativo ha llegado al fin de su vida. ¿Qué significa para ti?",
    [
     "Los agujeros de seguridad nuevos ya no se cerrarán",
     "Los ordenadores dejan de funcionar ese día",
     "Todas las licencias pasan a ser gratuitas",
     "Solo cambia el color de la interfaz"
    ],
    "El sistema sigue funcionando, y eso es lo peligroso. Parece sano y ya no está protegido."
   ],
   [
    "Hay que instalar sesenta ordenadores nuevos desde un servidor, sin memoria USB. ¿Qué tienen que hacer primero?",
    [
     "Arrancar desde la red con PXE",
     "Arrancar desde la partición de recuperación",
     "Arrancar en modo seguro",
     "Unirse al dominio"
    ],
    "Con PXE, un ordenador sin sistema le pide uno a la red."
   ],
   [
    "El instalador de Windows en una estación de trabajo nueva no encuentra ninguna unidad. En el firmware la unidad se ve. ¿Qué haces primero?",
    [
     "Cargar el controlador de la controladora de almacenamiento durante la instalación",
     "Cambiar la unidad, porque probablemente está defectuosa",
     "Convertir la unidad de GPT a MBR en el firmware",
     "Instalar en su lugar la versión de 32 bits de Windows"
    ],
    "Los controladores de otros fabricantes para el almacenamiento son la causa clásica."
   ],
   [
    "Los portátiles van directamente del fabricante a los empleados. Inician sesión, y todos los programas y ajustes llegan solos. ¿Cómo se llama esto?",
    [
     "Implementación sin intervención",
     "Instalación de reparación",
     "Arranque múltiple",
     "Prueba en un espacio aislado"
    ],
    "Nadie de informática toca el dispositivo. En Microsoft el servicio se llama Autopilot."
   ],
   [
    "Windows está dañado, y el usuario tiene muchos programas que nadie quiere instalar otra vez. ¿Qué instalación pruebas?",
    [
     "Una instalación de reparación (en el sitio)",
     "Una instalación limpia",
     "Una implementación de imágenes",
     "Una instalación remota por red"
    ],
    "Sustituye los archivos del sistema y conserva programas, archivos y ajustes."
   ],
   [
    "Una unidad de datos tiene 8 TB. ¿Qué tabla de particiones necesita para usarla entera?",
    [
     "GPT",
     "MBR",
     "FAT32",
     "Cualquiera de las dos"
    ],
    "MBR se acaba en 2 TB."
   ],
   [
    "Diez portátiles nuevos con Windows 11 Home tienen que unirse al dominio. ¿Cuál es la manera correcta más barata?",
    [
     "Una actualización en el sitio a Pro con una clave de licencia",
     "Una instalación limpia de Windows Server en cada portátil",
     "Nada, porque Home también puede unirse a un dominio",
     "Cambiar a la versión N de Windows 11 Home"
    ],
    "Home no puede unirse a un dominio. La actualización a Pro conserva todos los archivos."
   ],
   [
    "¿Cuánta memoria puede usar como mucho Windows 11 Home?",
    [
     "128 GB",
     "16 GB",
     "2 TB",
     "6 TB"
    ],
    "Home 128 GB, Pro 2 TB, Pro for Workstations y Enterprise 6 TB."
   ],
   [
    "Un ordenador nuevo de un proveedor europeo no reproduce vídeos, y la cámara no da imagen en las reuniones. Todo lo demás funciona. ¿Qué sospechas?",
    [
     "Lleva una versión N sin funciones multimedia",
     "Lleva Windows Enterprise sin licencia",
     "BitLocker bloquea el controlador gráfico",
     "Está en un grupo de trabajo en vez de en un dominio"
    ],
    "El Media Feature Pack devuelve esas funciones."
   ],
   [
    "La actualización a Windows 11 se rechaza por culpa del TPM. El ordenador tiene dos años. ¿Qué compruebas primero?",
    [
     "Si el TPM está apagado en el firmware",
     "Si el disco duro es lo bastante grande",
     "Si el usuario es administrador",
     "Si hay un controlador gráfico más nuevo"
    ],
    "Muy a menudo el chip está ahí y solo está apagado."
   ],
   [
    "Un programa está instalado en `C:\\Program Files (x86)`. ¿Qué te dice eso?",
    [
     "Es un programa de 32 bits en un Windows de 64 bits",
     "Es un programa de 64 bits",
     "Se instaló sin derechos de administrador",
     "Es malware"
    ],
    "Windows separa los dos tipos para que no tomen las bibliotecas equivocadas."
   ],
   [
    "Un programa de construcción en 3D exige 8 GB de VRAM. ¿Qué necesita el ordenador?",
    [
     "Una tarjeta gráfica dedicada",
     "8 GB más de RAM normal",
     "Un disco duro más rápido",
     "Un token de hardware"
    ],
    "La VRAM es la memoria propia de una tarjeta gráfica."
   ],
   [
    "El fabricante envía la instalación como un solo archivo que termina en `.iso`. ¿Cuál es la manera más sencilla de usarlo en Windows 11?",
    [
     "Hacer doble clic, y Windows lo monta como unidad",
     "Cambiarle el nombre a .exe y ejecutarlo como administrador",
     "Abrirlo con Notepad y leer las instrucciones",
     "Grabarlo en un disco, porque nada más funciona"
    ],
    "Un archivo ISO es la copia exacta de un disco."
   ]
  ]
 }
};
