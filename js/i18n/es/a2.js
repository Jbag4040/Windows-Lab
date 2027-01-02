/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a2, es. The fields are explained at fill() in js/i18n.js.
export default {
 "a-tools": {
  "title": "Las ventanas detrás de la línea de comandos",
  "body": "Has aprendido a preguntarle a Windows con comandos. A tus usuarios, a tus compañeros y al examen les gusta hacer clic. Cada una de estas ventanas tiene un nombre corto, y ese nombre es el camino más rápido hasta ella: pulsa la **tecla Windows y la R**, escribe el nombre, pulsa Intro. Por teléfono esto vale oro, porque nadie tiene que buscar nada.\n\n## Administrador de tareas\n\n`Ctrl+Shift+Esc`. **Procesos**: quién está usando el ordenador ahora mismo, y el botón para terminarlo. **Rendimiento**: curvas de CPU, memoria, disco y red. **Inicio**: lo que arranca al iniciar sesión, y el lugar donde un arranque lento se vuelve rápido. **Usuarios**: quién más tiene la sesión iniciada. **Servicios**: una lista corta, con clic derecho para iniciar y detener.\n\n## Las consolas del administrador\n\nTodas viven en el mismo marco, la **Microsoft Management Console** (`mmc`), y dentro puedes construir tu propia colección.\n\n- `eventvwr.msc`: Visor de eventos, el diario del ordenador\n- `diskmgmt.msc`: Administración de discos, para particiones y letras de unidad\n- `taskschd.msc`: Programador de tareas\n- `devmgmt.msc`: Administrador de dispositivos. Una señal amarilla significa: falta el controlador o es el equivocado\n- `certmgr.msc`: los certificados del usuario\n- `lusrmgr.msc`: Usuarios y grupos locales. No está en Home\n- `perfmon.msc`: Monitor de rendimiento, que registra valores durante horas\n- `gpedit.msc`: el editor de directivas de grupo local. No está en Home\n\n## Las otras herramientas\n\n- `msinfo32.exe`: Información del sistema. Todo sobre el ordenador en una página, buena para exportar\n- `resmon.exe`: Monitor de recursos. ¿Qué programa está leyendo qué archivo en este momento?\n- `msconfig.exe`: Configuración del sistema. Modo seguro en el próximo arranque, y un «arranque limpio» sin servicios ajenos\n- `cleanmgr.exe`: Liberador de espacio en disco\n- `dfrgui.exe`: Desfragmentar y optimizar. Solo se desfragmentan los discos duros con un plato que gira. Una SSD recibe en su lugar un TRIM, y Windows conoce la diferencia\n- `regedit.exe`: el Editor del Registro. Sin deshacer, sin preguntas. Exporta la clave antes de cambiarla\n\n¿Qué es mejor, la ventana o el comando? Para un ordenador y un vistazo: la ventana. Para diez ordenadores, para una nota en un ticket, o para algo que harás otra vez la semana que viene: el comando. Los profesionales usan los dos, y conocen los dos nombres."
 },
 "a-tools-match": {
  "title": "Tecla Windows, R, ¿y luego?",
  "body": "Alguien describe un problema. ¿Qué nombre escribes en el recuadro pequeño?",
  "key": "Tecla Windows, R, nombre, Intro. El camino más rápido para ti, y el más fácil de explicar por teléfono.",
  "ask": "Herramienta",
  "rows": [
   [
    "Un escáner nuevo tiene una señal amarilla, y falta su controlador",
    "devmgmt.msc"
   ],
   [
    "El ordenador se reinició anoche, y quieres saber por qué",
    "eventvwr.msc"
   ],
   [
    "Hay una segunda unidad instalada, pero no tiene letra",
    "diskmgmt.msc"
   ],
   [
    "Un programa viejo debe ejecutarse cada noche a las dos",
    "taskschd.msc"
   ],
   [
    "El ordenador debe arrancar una vez sin ningún servicio ajeno",
    "msconfig.exe"
   ],
   [
    "Necesitas una lista completa del hardware en un archivo",
    "msinfo32.exe"
   ],
   [
    "Una cuenta local debe pasar a ser miembro de un grupo",
    "lusrmgr.msc"
   ],
   [
    "Quieres ver qué programa está escribiendo en el disco ahora mismo, archivo por archivo",
    "resmon.exe"
   ]
  ],
  "after": "En el laboratorio, la mayoría de estos nombres contestan con el comando que hace el mismo trabajo. Prueba `eventvwr.msc` en cualquier lección."
 },
 "a-commands": {
  "title": "Veintitrés comandos que el examen quiere ver",
  "body": "La mayoría los has usado en la Parte 1. Aquí están juntos, ordenados según la pregunta que contestan. Si alguno te resulta extraño, vuelve a su lección. En el examen verás la salida de un comando y tendrás que decir qué está mal.\n\n- **¿Dónde estoy, y qué hay aquí?** `cd`, `dir`\n- **¿Funciona la red?** `ipconfig` (mi dirección), `ping` (contesta el otro), `tracert` (por qué camino), `pathping` (en qué punto del camino se pierden paquetes), `nslookup` (quién está detrás de un nombre), `netstat` (quién está conectado conmigo)\n- **¿Cómo conecto una unidad?** `net use Z: \\\\FS01\\Public`\n- **¿Está sano el disco?** `chkdsk` mira, `chkdsk /f` repara, `chkdsk /r` busca además sectores defectuosos y tarda horas\n- **¿Cómo preparo un disco?** `diskpart`, `format`\n- **Archivos y carpetas:** `md` crea una carpeta, `rmdir` quita una (`/s` con todo lo que lleva dentro), `robocopy` copia árboles enteros y sigue donde se interrumpió\n- **¿Quién y qué es este ordenador?** `hostname`, `whoami`, `winver`, `net user`\n- **¿Está en orden el sistema?** `sfc /scannow` repara archivos del sistema, `gpupdate /force` vuelve a traer las directivas, `gpresult /r` muestra cuáles se aplican\n\nY el que ayuda con todos los demás: **el nombre, seguido de `/?`**. Funciona sin internet, sin compañeros y sin vergüenza. Nadie se sabe todos los modificadores de `robocopy`. Los profesionales saben que existe uno, y dónde está escrito.\n\n## Tres trampas\n\n`sfc` y `chkdsk` necesitan una ventana con permisos elevados. `ping` demuestra menos de lo que parece: muchos cortafuegos no le contestan, y el servicio que hay detrás funciona perfectamente. Y `ipconfig /release` en una sesión remota es el ruido de la sierra en la rama sobre la que estás sentado."
 },
 "a-netuse": {
  "title": "Una letra de unidad, y adónde lleva",
  "body": "La carpeta pública está en el servidor, y su nombre verdadero es largo. `net use` le da una letra, y desde entonces parece una unidad propia. La mayoría de los usuarios creen que `Z:` es un disco dentro de su ordenador. Es un acceso directo con una letra en la espalda.\n\nSin nada detrás, `net use` muestra la lista: qué letra lleva adónde, y si la conexión está viva. Es el primer comando cuando alguien dice «mi unidad Z ha desaparecido». `/persistent:yes` trae la unidad de vuelta en el próximo inicio de sesión, y `/delete` la quita.",
  "task": "Conecta la letra `P:` con el recurso compartido `\\\\FS01\\Public`, de modo que vuelva en el próximo inicio de sesión. Muestra la lista, y mira qué hay dentro.",
  "key": "Una unidad de red es un acceso directo con una letra. net use muestra adónde lleva.",
  "linux": "`mount -t cifs //fs01/public /mnt/public`, o una línea en `/etc/fstab`.",
  "anatomy": [
   "mostrar todas las conexiones",
   "la letra",
   "servidor y recurso compartido",
   "otra vez en el próximo inicio de sesión"
  ]
 },
 "a-settings": {
  "title": "Dos casas para los mismos ajustes",
  "body": "Windows tiene dos lugares para los ajustes, porque nadie se ha atrevido nunca a derribar la casa vieja. El **Panel de control** es de 1985 y sigue en pie. **Configuración** es la nueva. El examen pregunta por las dos, y tus usuarios las confundirán durante el resto de tu carrera.\n\n## El Panel de control\n\nÁbrelo con `control`.\n\n- **Opciones de internet**: proxy, certificados, y restos del navegador viejo que algunos programas todavía leen\n- **Dispositivos e impresoras**, **Programas y características** (desinstalar), **Centro de redes y recursos compartidos** (adaptadores, y quién puede ver este ordenador)\n- **Sistema**, **Administrador de dispositivos**, **Firewall de Windows Defender**, **Cuentas de usuario**\n- **Mail**: los perfiles de Outlook. Solo aparece si está instalado el Outlook clásico, y es la cura mejor escondida para «Outlook no se abre»\n- **Sonido**: qué micrófono, qué altavoz. La mitad de los «nadie me oye» acaba aquí\n- **Opciones de indexación**: si la búsqueda no encuentra nada, vuelve a construir el índice\n- **Herramientas administrativas**, ahora llamadas **Herramientas de Windows**: todas las consolas en una carpeta\n- **Facilidad de acceso**: texto grande, lector de pantalla, contraste. En Configuración se llama **Accesibilidad**\n\nLas **opciones del Explorador de archivos** merecen una visita en cada ordenador nuevo de un técnico. Muestra los **archivos ocultos**, y desactiva *Ocultar las extensiones de archivo para tipos de archivo conocidos*. Si no, `invoice.pdf.exe` parece `invoice.pdf`, y eso es justo lo que espera su autor. La pestaña *General* decide dónde se abre el Explorador y si un archivo se abre con un clic o con dos, y *Ver* tiene la lista larga.\n\n**Opciones de energía**: un **plan de energía** es un equilibrio entre velocidad y batería.\n\n- **Suspender**, también llamado **Standby** o espera: todo se queda en la memoria, que necesita un poco de corriente. Despierto en un segundo.\n- **Hibernar**: la memoria se escribe en el disco, y el ordenador está apagado de verdad. Más lento, y seguro para una semana en una bolsa.\n- **Elegir el comportamiento al cerrar la tapa**: la primera pregunta en cualquier portátil con segundo monitor.\n- **Activar inicio rápido**: media hibernación al apagar. Por eso «lo he apagado y encendido» a veces no cambia nada. *Reiniciar* es el verdadero comienzo nuevo.\n- **Suspensión selectiva de USB**: manda a dormir los dispositivos USB que están callados. Algunos no vuelven a despertar nunca, y entonces la desactivas.\n\n## Configuración\n\n`Windows key + I`. Las habitaciones son: **Sistema**, **Dispositivos** (Bluetooth, impresoras, ratón), **Red e internet**, **Personalización** (colores, fondo, pantalla de bloqueo), **Aplicaciones**, **Cuentas**, **Hora e idioma**, **Juegos**, **Accesibilidad**, **Privacidad** y, en Windows 10, **Actualización y seguridad**. Windows 11 ha partido la última: *Windows Update* va sola, y *Privacidad y seguridad* van juntas.\n\nEn **Privacidad** está la respuesta a un ticket frecuente: la cámara está a oscuras en la reunión, el programa está bien, el controlador está bien, y Windows simplemente no deja que esa aplicación use la cámara."
 },
 "a-power": {
  "title": "El portátil que nunca está apagado del todo",
  "body": "El portátil de Jordan pasa todos los viernes por la noche en la bolsa con la batería caliente. Lo apaga, dice. Y lo hace. Pero Windows tiene el **inicio rápido**: al apagarse, escribe el corazón del sistema en el disco para arrancar antes al día siguiente. A algunos dispositivos no les gusta, y otros se despiertan dentro de la bolsa.\n\n`powercfg` es el comando que hay detrás de las opciones de energía. `/list` muestra los planes con una estrella en el activo, `/setactive` elige otro, y `/a` te dice qué tipos de sueño conoce este ordenador. El inicio rápido necesita la hibernación. Si desactivas la **hibernación**, el inicio rápido también desaparece, y con él un archivo de varios gigabytes, `hiberfil.sys`.\n\nEsto no se hace en todos los portátiles. A quien cierra la tapa durante tres días le encanta la hibernación. Pregunta primero cómo trabaja la persona, y después cambia una sola cosa.",
  "task": "Mira qué estados de suspensión tiene este portátil. Desactiva la hibernación, y con ella el inicio rápido. Comprueba el resultado.",
  "key": "Apagar es dormir a medias, por culpa del inicio rápido. Reiniciar es el verdadero comienzo nuevo.",
  "anatomy": [
   "todos los planes, la estrella es el activo",
   "qué tipos de suspensión hay disponibles",
   "sin hibernación, y por tanto sin inicio rápido",
   "elegir un plan; SCHEME_MIN es alto rendimiento (ahorro mínimo)"
  ]
 },
 "a-network": {
  "title": "La red por la ventana",
  "body": "Todo lo del capítulo *Redes* también se encuentra con el ratón, y el examen pregunta por las dos cosas. Aquí está el mapa.\n\n## Quién es de quién\n\nUn ordenador en un **grupo de trabajo** comparte carpetas e impresoras directamente con sus vecinos, y cada ordenador tiene su propia lista de personas. En un **dominio** lo hacen un **servidor de archivos** y un servidor de impresión, y el inicio de sesión abre las puertas. Las **unidades asignadas** le dan una letra a un recurso compartido. En el Explorador de archivos siempre puedes escribir la **ruta de red** misma en la barra de direcciones: `\\\\FS01\\Public`. Es la prueba más rápida de si lo que falla es el recurso compartido o solo la letra.\n\n## La dirección\n\n*Configuración, Red e internet, el adaptador, Asignación de IP.* **Dinámica** significa que DHCP reparte la dirección, la **máscara de subred**, la **puerta de enlace** y el servidor **DNS**. **Estática** significa que escribes tú las cuatro, y que las apuntas en una lista, para que nadie más use la misma dirección. Estaciones de trabajo: dinámica. Servidores, impresoras y routers: estática, o una reserva.\n\n## Maneras de entrar en una red\n\n- **Cableada**: un cable. Si algo es raro, prueba siempre esto primero.\n- **Inalámbrica**: wifi, y *Configuración* guarda todas las redes a las que te has unido alguna vez.\n- **WWAN**, la red móvil: una SIM en el portátil, o el teléfono como punto de acceso.\n- **VPN**: un túnel por internet hasta la empresa. Windows puede construir los sencillos él mismo, en *Red e internet, VPN*.\n\nUna **conexión de uso medido** es aquella en la que cada megabyte cuesta algo. Si la marcas como de uso medido, Windows aplaza las actualizaciones grandes y OneDrive espera. Bueno para el punto de acceso del teléfono. Terrible si alguien ha marcado por error la wifi de la oficina, y el ordenador lleva siete meses sin una actualización.\n\n## Pública o privada\n\nCuando Windows ve una red nueva, quiere saber cuánto puede fiarse de ella. **Privada**: en casa, en la oficina pequeña. Otros dispositivos pueden ver este ordenador. **Pública**: en la cafetería, en el aeropuerto. El cortafuegos cierra casi todo. En un dominio, Windows decide solo. Una respuesta equivocada aquí es la causa de «la impresora de casa ha desaparecido», y también de «un desconocido del hotel puede ver mis carpetas».\n\n## Cortafuegos y proxy\n\nEl cortafuegos de Windows conoce **excepciones** para programas («Permitir una aplicación a través del firewall») y reglas para puertos en la vista avanzada. Haz una excepción para el programa, nunca apagues el cortafuegos «un momento». Un **proxy** es un intermediario para el tráfico web. Si una página funciona y otra no, o si no funciona *ninguna* página mientras `ping` va bien, mira si alguien ha puesto un proxy, y quién fue."
 },
 "a-public": {
  "title": "La cafetería no es tu salón",
  "body": "Priya trabaja hoy en una cafetería. Cuando su portátil se unió a la wifi, Windows preguntó si otros dispositivos podían ver su ordenador. Ella quería tomarse el café, y pulsó Sí. Ahora Windows trata a cuarenta desconocidos como si fueran su familia.\n\n`Get-NetConnectionProfile` muestra lo que Windows piensa de la red. `NetworkCategory` es *Private*, *Public* o, en la empresa, *DomainAuthenticated*. Cada una tiene su propio perfil de cortafuegos, y el público es el más estricto.",
  "task": "Averigua qué piensa Windows de esta red, y ponla como **Public**. Después compruébalo, y comprueba que el perfil público del cortafuegos está activado.",
  "key": "Public es la respuesta correcta para cualquier red que no sea tuya.",
  "anatomy": [
   "nombre y categoría de la red actual",
   "trátala como un lugar ajeno"
  ]
 },
 "a2-check": {
  "title": "Prueba de conocimientos: Windows a mano",
  "q": [
   [
    "Una usuaria dice que su ordenador tarda cinco minutos después de iniciar sesión en poder usarse. ¿Qué pestaña del Administrador de tareas abres primero?",
    [
     "Inicio",
     "Usuarios",
     "Servicios",
     "Detalles"
    ],
    "Ahí ves cada programa que arranca al iniciar sesión, con su impacto, y puedes deshabilitarlo."
   ],
   [
    "¿Qué comando abre el Administrador de dispositivos?",
    [
     "devmgmt.msc",
     "diskmgmt.msc",
     "msinfo32.exe",
     "certmgr.msc"
    ],
    "dev de device (dispositivo), mgmt de management (administración)."
   ],
   [
    "Se sospecha que una aplicación lee miles de archivos pequeños. ¿Qué herramienta muestra la actividad archivo por archivo?",
    [
     "Monitor de recursos (resmon.exe)",
     "Liberador de espacio en disco (cleanmgr.exe)",
     "Información del sistema (msinfo32.exe)",
     "Programador de tareas (taskschd.msc)"
    ],
    "La pestaña Disco del Monitor de recursos lista procesos y archivos."
   ],
   [
    "Quieres arrancar Windows sin servicios de otros fabricantes, para encontrar un conflicto. ¿Dónde?",
    [
     "En Configuración del sistema (msconfig.exe)",
     "En el Editor del Registro (regedit.exe)",
     "En el Administrador de certificados (certmgr.msc)",
     "En Administración de discos (diskmgmt.msc)"
    ],
    "Ahí puedes ocultar todos los servicios de Microsoft y deshabilitar el resto. Esto se llama arranque limpio."
   ],
   [
    "No se encuentra `gpedit.msc` en un ordenador. ¿Cuál es la razón más probable?",
    [
     "Tiene Windows Home",
     "El usuario no es administrador",
     "El ordenador está en un dominio",
     "El disco usa MBR"
    ],
    "Home no tiene editor de directivas de grupo local."
   ],
   [
    "Hay archivos del sistema dañados. ¿Qué comando los comprueba y los repara?",
    [
     "sfc /scannow",
     "chkdsk /r",
     "gpupdate /force",
     "format C: /q"
    ],
    "sfc es el System File Checker. Necesita una ventana con permisos elevados."
   ],
   [
    "Quieres saber en qué router entre dos oficinas se pierden paquetes. ¿Qué comando lo mide?",
    [
     "pathping",
     "ipconfig",
     "nslookup",
     "netstat"
    ],
    "pathping combina ping y tracert y mide la pérdida en cada estación."
   ],
   [
    "¿Qué comando muestra qué directivas de grupo se aplican de verdad a este usuario y a este ordenador?",
    [
     "gpresult /r",
     "gpupdate /force",
     "net user",
     "whoami /all"
    ],
    "gpupdate las trae, gpresult las muestra."
   ],
   [
    "¿Qué hace `net use Z: \\\\FS01\\Sales`?",
    [
     "Conecta la letra Z: con un recurso compartido de un servidor",
     "Copia la carpeta Sales del servidor a Z:",
     "Crea en el servidor un recurso compartido nuevo llamado Sales",
     "Formatea la unidad Z: con la etiqueta Sales"
    ],
    "Una unidad asignada es un acceso directo con una letra."
   ],
   [
    "Tienes que copiar 400 GB entre dos servidores, y la conexión se corta a veces. ¿Qué comando está hecho para esto?",
    [
     "robocopy",
     "md",
     "dir",
     "diskpart"
    ],
    "Repite los archivos que fallan y, en una segunda pasada, copia solo lo que falta."
   ],
   [
    "Un usuario recibe archivos como `invoice.pdf.exe`, pero solo ve `invoice.pdf`. ¿Qué ajuste deberías cambiar?",
    [
     "Ocultar las extensiones de archivo conocidas, en las opciones del Explorador de archivos",
     "Mostrar archivos y carpetas ocultos, en las opciones del Explorador de archivos",
     "Activar inicio rápido, en las opciones de energía del Panel de control",
     "Los tipos de archivo que se indexan, en las opciones de indexación"
    ],
    "La extensión te dice lo que un archivo es de verdad."
   ],
   [
    "Un portátil debe conservar sus programas abiertos una semana sin gastar batería. ¿Qué estado es el correcto?",
    [
     "Hibernar",
     "Suspender",
     "Standby",
     "Bloqueado"
    ],
    "Hibernar escribe la memoria en el disco. Suspender y standby la dejan en la RAM y necesitan corriente."
   ],
   [
    "Un usuario «apaga y enciende el ordenador» todos los días, pero el tiempo de actividad dice 23 días. ¿Por qué?",
    [
     "El inicio rápido conserva el corazón del sistema al apagar",
     "El reloj del ordenador está mal por varias semanas",
     "El ordenador nunca se suspende durante la noche",
     "BitLocker impide que el disco se apague por completo"
    ],
    "Solo un reinicio es un comienzo nuevo del todo."
   ],
   [
    "La cámara funciona en un programa y en otro no. El controlador está bien. ¿Dónde miras?",
    [
     "En Configuración, en Privacidad, si la aplicación puede usar la cámara",
     "En las opciones de energía, si la cámara puede suspenderse",
     "En el Administrador de dispositivos, si la cámara tiene controlador",
     "En Programas y características, si la aplicación está instalada"
    ],
    "Windows decide para cada aplicación si puede usar la cámara y el micrófono."
   ],
   [
    "Un portátil lleva meses sin descargar actualizaciones grandes, aunque está conectado todos los días en la oficina. ¿Qué puede estar mal ajustado?",
    [
     "La red de la oficina está marcada como conexión de uso medido",
     "La red de la oficina está marcada como red privada",
     "El ordenador tiene una dirección estática y un DNS propio",
     "El cortafuegos está activado en los tres perfiles"
    ],
    "Windows aplaza las descargas grandes en conexiones de uso medido."
   ],
   [
    "Alguien trabaja en un hotel. ¿Qué perfil de red es el correcto?",
    [
     "Pública",
     "Privada",
     "Dominio",
     "Grupo de trabajo"
    ],
    "El perfil público cierra casi todo lo que viene de fuera."
   ],
   [
    "Las páginas web no se abren, pero `ping` a una dirección de internet funciona, y DNS también. ¿Qué compruebas en Windows?",
    [
     "Los ajustes del proxy",
     "La máscara de subred",
     "El plan de energía",
     "La resolución de la pantalla"
    ],
    "Los navegadores usan el proxy, y ping no."
   ]
  ]
 }
};
