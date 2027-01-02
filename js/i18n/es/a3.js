/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a3, es. The fields are explained at fill() in js/i18n.js.
export default {
 "a-mac": {
  "title": "Un Mac en tu escritorio",
  "body": "Tarde o temprano alguien te pone un Mac en el escritorio y dice: «Tú eres de informática, ¿no?» No digas que no sabes nada de eso. Bajo la superficie hay un Unix, la línea de comandos se llama **Terminal**, y casi todo tiene un equivalente que conoces.\n\n- **Finder**: el Explorador de archivos\n- **Dock**: la barra de tareas\n- **Spotlight** (`Command + Space`): la búsqueda, y el camino más rápido a cualquier programa\n- **Mission Control**: todas las ventanas abiertas de un vistazo, y **varios escritorios**, llamados Spaces\n- **Llavero**: el almacén de contraseñas y certificados\n- **Forzar salida** (`Option + Command + Esc`): el final para un programa que se cuelga\n- **Utilidad de Discos**: comprobar, formatear y dividir unidades\n- **FileVault**: el BitLocker del Mac. Y la misma pregunta el primer día: ¿quién tiene la clave de recuperación?\n- **Time Machine**: copias de seguridad en una unidad externa o en la red, cada hora, con una mirada atrás en el tiempo\n- **Ajustes del Sistema**, en inglés System Settings, hasta 2022 **System Preferences**: **Pantallas**, **Red**, **Impresoras y escáneres**, **Privacidad y seguridad**, **Accesibilidad**\n\nLos **gestos** en el trackpad hacen la mitad del trabajo: con dos dedos te desplazas, con tres o cuatro cambias de escritorio.\n\n## Programas\n\nUna `.app` es un programa, aunque parece un archivo. En realidad es una carpeta que lo disimula. Un `.dmg` es una imagen de disco: ábrela, y arrastra el programa a `/Applications`. Un `.pkg` es un instalador con preguntas, como los de Windows. La fuente más limpia es la **App Store**. **Desinstalar** significa: arrastrar la aplicación a la papelera. Los programas más grandes traen su propio desinstalador, y quedan pequeños restos en `~/Library`.\n\n## Carpetas\n\n`/Applications` para los programas, `/Users` para las carpetas de las personas, `/Library` para los ajustes de todos los usuarios, `/System` para el propio macOS, que nadie puede cambiar. Y en la carpeta de cada persona hay otra Library (`/Users/NAME/Library`), que está oculta, porque a la gente le gusta ordenar.\n\n## Apple y la empresa\n\nTodo lo de Apple está unido por una sola cuenta, el **Apple ID**, ahora llamado Cuenta de Apple. Trae **iCloud** con iCloud **Drive**, **iMessage** y **FaceTime**, y **Continuidad**: empiezas un correo en el teléfono y lo terminas en el Mac. En una empresa, aquí empiezan los problemas. Si una compañera se va y el Mac sigue unido a *su cuenta privada*, el **Bloqueo de activación** lo convierte en un precioso pisapapeles. Por eso las empresas usan cuentas administradas y un **MDM**, y limitan lo que se puede mezclar.\n\n## Cuidados\n\nSí, los Mac también necesitan **actualizaciones**, **copias de seguridad** y protección contra el malware. macOS lleva algo incorporado, y las empresas añaden un **antivirus**. Entre las actualizaciones grandes, Apple reparte parches de seguridad pequeños y urgentes. El examen los llama **Rapid Security Response** (RSR). Desde la versión 26.1 de sus sistemas, Apple los llama *Background Security Improvements*, y se instalan solos. Aprende el primer nombre para el examen, y el segundo para el teléfono."
 },
 "a-mac-match": {
  "title": "¿Y cómo se llama en un Mac?",
  "body": "Conoces la cosa de Windows. ¿Cómo la llama la persona del Mac?",
  "key": "Sabes más de un Mac de lo que crees. Solo que lo conoces con otros nombres.",
  "ask": "En el Mac",
  "rows": [
   [
    "BitLocker",
    "FileVault"
   ],
   [
    "Explorador de archivos",
    "Finder"
   ],
   [
    "Administrador de tareas, para terminar un programa colgado",
    "Forzar salida"
   ],
   [
    "El almacén de las contraseñas guardadas",
    "Llavero"
   ],
   [
    "Historial de archivos y restauración",
    "Time Machine"
   ],
   [
    "La barra de tareas",
    "Dock"
   ],
   [
    "La búsqueda del menú Inicio",
    "Spotlight"
   ],
   [
    "Administración de discos",
    "Utilidad de Discos"
   ]
  ],
  "after": "Y `ls`, `cd`, `ping`, `ssh` y `traceroute` funcionan en el Terminal exactamente igual que en Linux."
 },
 "a-linux": {
  "title": "Linux para gente que administra Windows",
  "body": "El examen espera que puedas ponerte delante de un ordenador con Linux sin pánico. No tienes que administrarlo. Tienes que reconocer estos comandos, y saber qué harían. Si quieres más: la hermana de este laboratorio se llama **Linux Lab**, y allí se puede escribir todo lo que viene ahora.\n\n## Archivos\n\n`ls` listar, `pwd` dónde estoy, `mv` mover o cambiar de nombre, `cp` copiar, `rm` eliminar (no hay papelera), `grep` buscar en el texto, `find` buscar archivos. `chmod` cambia los derechos y `chown` el propietario.\n\nLos derechos son tres cifras: propietario, grupo, todos los demás. Leer es 4, escribir es 2, ejecutar es 1. Así que `chmod 754 report.sh` le da todo al propietario (4+2+1), leer y ejecutar al grupo (4+1), y solo leer al resto.\n\n## Discos\n\n`fsck` comprueba un sistema de archivos, y solo uno que no esté en uso. `mount` une una unidad con una carpeta, porque Linux no tiene letras de unidad. `df` muestra lo llenas que están las unidades, `du` muestra qué carpeta tiene la culpa.\n\n## Poder\n\nEl administrador se llama **root** y puede hacerlo todo, también cosas terribles. Nadie trabaja como root. `sudo COMMAND` toma prestado el poder para un solo comando, y lo escribe en un registro. `su` cambia de usuario por completo.\n\n## Programas\n\n`apt` en Debian y Ubuntu, `dnf` en Fedora, Red Hat y Rocky. `sudo apt update` refresca la lista, `sudo apt upgrade` instala lo que hay nuevo.\n\n## Red e información\n\n`ip` (direcciones, como ipconfig), `ping`, `curl` (traer una página web), `dig` (preguntar a DNS), `traceroute` (el camino). `man ls` abre el manual de `ls`, `cat` muestra un archivo, `top` los procesos en marcha en directo, `ps` una fotografía de ellos. `nano` es un editor de texto que enseña sus teclas abajo, y por eso merece cariño.\n\n## Archivos cuyo nombre deberías conocer\n\n- `/etc/passwd`: las cuentas. A pesar del nombre, sin contraseñas\n- `/etc/shadow`: las contraseñas cifradas, legibles solo para root\n- `/etc/hosts`: nombres y direcciones, antes de que nadie pregunte a DNS\n- `/etc/fstab`: qué unidades se montan al arrancar\n- `/etc/resolv.conf`: a qué servidor DNS se pregunta\n\n## Qué arranca y cuándo\n\nEl **cargador de arranque** (casi siempre GRUB) carga el **kernel**, el corazón del sistema que habla con el hardware. El kernel arranca **systemd**, y systemd arranca todos los servicios. En ese mismo orden se busca el fallo."
 },
 "a-linux-match": {
  "title": "Un comando, dos dialectos",
  "body": "A la izquierda está la tarea. ¿Qué comando de Linux la hace?",
  "key": "Las preguntas son las mismas. Solo que las palabras son más cortas.",
  "ask": "Linux",
  "rows": [
   [
    "ipconfig",
    "ip"
   ],
   [
    "findstr, buscar texto en archivos",
    "grep"
   ],
   [
    "dir",
    "ls"
   ],
   [
    "tasklist, en directo y ordenado por carga",
    "top"
   ],
   [
    "nslookup, con muchos detalles",
    "dig"
   ],
   [
    "Ejecutar un comando como administrador",
    "sudo"
   ],
   [
    "chkdsk",
    "fsck"
   ],
   [
    "Cambiar de quién es un archivo",
    "chown"
   ],
   [
    "¿Cómo de llenas están las unidades?",
    "df"
   ]
  ],
  "after": "La guía de campo de este laboratorio tiene una tabla con más de cien tareas en los tres idiomas."
 },
 "a-cloud": {
  "title": "La oficina en la nube",
  "body": "Hace diez años, el servidor de correo estaba en el sótano y estaba caliente. Hoy el correo, los archivos y las reuniones de la mayoría de las empresas están en la nube, en Microsoft 365 o Google Workspace. Tu trabajo no ha desaparecido. Se ha mudado.\n\n- **Correo**: el buzón vive en casa del proveedor. Necesitas las entradas correctas en DNS para que el correo llegue (MX) y se crea (SPF, DKIM, DMARC), y después conectas Outlook o el teléfono.\n- **Almacenamiento**: OneDrive, SharePoint, Google Drive, iCloud Drive. La palabra más importante es **sincronizar**. Una carpeta del ordenador y una carpeta de la nube se mantienen iguales, e «iguales» significa también: lo que se borra aquí se borra allí. Elige qué carpetas se sincronizan, o un portátil de 256 GB intentará tragarse la empresa entera.\n- **Hojas de cálculo, procesador de textos, presentaciones**: varias personas trabajan a la vez en el mismo archivo. El historial de versiones sustituye a `report_final_2_really_final.docx`.\n- **Mensajería instantánea y videoconferencia**: Teams, Slack, Zoom, Google Meet. Los tickets sobre ellos tratan casi siempre del micrófono, la cámara, los permisos o la red, en ese orden.\n\n## ¿Quién eres?\n\nNadie quiere una segunda contraseña para la nube. La **sincronización de identidades** copia las cuentas de Active Directory a la nube, para que un solo inicio de sesión sirva para las dos. Eso tiene una consecuencia que deberías recordar: cambia a las personas en el sitio *de donde vienen*. Si corriges un nombre en la nube y la cuenta viene del directorio local, tu corrección desaparece en la siguiente pasada.\n\n## ¿Quién paga?\n\nUna cuenta sin **licencia** puede iniciar sesión y no hacer nada. La **asignación** de licencias es lo primero que hay que comprobar cuando alguien nuevo «no tiene Outlook». Lo mejor es hacerla por grupos: quien está en el grupo Sales recibe la licencia de Sales. Y cuando alguien se va, recupera la licencia. Cuesta dinero todos los meses, por una persona que hace tiempo que surfea en otra playa.\n\nTodo esto lo puedes practicar: el capítulo **Microsoft 365** de la Parte 2 tiene un inquilino simulado completo."
 },
 "a3-check": {
  "title": "Prueba de conocimientos: Mac, Linux y la nube",
  "q": [
   [
    "Un programa de un Mac ya no responde. ¿Qué pulsa el usuario?",
    [
     "Option + Command + Esc",
     "Ctrl + Alt + Delete",
     "Command + Espacio",
     "Tecla Windows + R"
    ],
    "Esto abre Forzar salida."
   ],
   [
    "En un Mac se ha descargado un archivo llamado `Tool.dmg`. ¿Qué es?",
    [
     "Una imagen de disco que contiene el programa",
     "Un programa que se ejecuta directamente desde Downloads",
     "Una copia de seguridad hecha por Time Machine",
     "Un certificado que va en el Llavero"
    ],
    "Abre la imagen y arrastra la aplicación a Applications."
   ],
   [
    "¿Qué función cifra toda la unidad de un Mac?",
    [
     "FileVault",
     "Llavero",
     "Utilidad de Discos",
     "Mission Control"
    ],
    "Y alguien tiene que saber dónde está la clave de recuperación."
   ],
   [
    "Una antigua empleada devuelve su Mac. Pide la cuenta de Apple privada de ella y no se puede usar. ¿Qué lo habría evitado?",
    [
     "Administrar el dispositivo con un MDM y cuentas de empresa",
     "Una contraseña más larga para su cuenta privada de Apple",
     "Una copia de Time Machine en la semana antes de irse",
     "Cifrar la unidad del Mac con FileVault"
    ],
    "El Bloqueo de activación ata un dispositivo a una cuenta. Un dispositivo administrado lo puede liberar la empresa."
   ],
   [
    "¿Qué es un Rapid Security Response?",
    [
     "Un parche de seguridad pequeño y urgente de Apple entre las actualizaciones grandes",
     "Un servicio telefónico de Apple para empresas después de un ataque",
     "Un análisis rápido del antivirus después de cada arranque de un Mac",
     "Un mensaje que aparece cuando alguien inicia sesión en tu cuenta"
    ],
    "El nombre más nuevo es Background Security Improvements."
   ],
   [
    "¿Dónde guarda macOS los ajustes de un solo usuario?",
    [
     "/Users/NAME/Library",
     "/System/Users/Settings",
     "/Applications/Settings",
     "/Library/Users/NAME"
    ],
    "La carpeta está oculta en el Finder."
   ],
   [
    "¿Qué significa `chmod 640 plan.txt` para «todos los demás»?",
    [
     "Ningún acceso",
     "Solo leer",
     "Leer y escribir",
     "Solo ejecutar"
    ],
    "La última cifra es 0. El propietario puede leer y escribir (6), el grupo puede leer (4)."
   ],
   [
    "¿Qué archivo contiene las contraseñas cifradas de un sistema Linux?",
    [
     "/etc/shadow",
     "/etc/passwd",
     "/etc/hosts",
     "/etc/fstab"
    ],
    "/etc/passwd contiene las cuentas, y todos pueden leerlo."
   ],
   [
    "Un servidor Linux dice «No space left on device». ¿Qué comando muestra qué unidad está llena?",
    [
     "df",
     "ps",
     "dig",
     "pwd"
    ],
    "df para las unidades, du para las carpetas."
   ],
   [
    "¿Qué comando instala actualizaciones en Rocky Linux o Fedora?",
    [
     "dnf",
     "apt",
     "nano",
     "su"
    ],
    "apt es de Debian y Ubuntu."
   ],
   [
    "¿Por qué los administradores usan `sudo` en vez de trabajar como root?",
    [
     "Cada comando es una decisión, y queda escrito en un registro",
     "Los comandos van más rápido, porque se comprueban menos derechos",
     "La cuenta root no tiene permitido usar la red",
     "Con sudo, nadie tiene que escribir nunca una contraseña"
    ],
    "Mínimo privilegio, comando a comando."
   ],
   [
    "¿En qué orden arranca un ordenador con Linux?",
    [
     "Cargador de arranque, kernel, systemd",
     "systemd, kernel, cargador de arranque",
     "Kernel, cargador de arranque, systemd",
     "Cargador de arranque, systemd, kernel"
    ],
    "El cargador de arranque carga el kernel, y el kernel arranca systemd."
   ],
   [
    "Una empleada nueva puede iniciar sesión en Microsoft 365, pero no tiene buzón ni Word. ¿Qué compruebas primero?",
    [
     "Si tiene una licencia asignada",
     "Si el cortafuegos está activado",
     "Si el ordenador tiene un TPM",
     "Si FileVault está activo"
    ],
    "Una cuenta sin licencia puede iniciar sesión y no hacer nada."
   ],
   [
    "Corriges el apellido de una usuaria en la nube. A la mañana siguiente ha vuelto el nombre viejo. ¿Por qué?",
    [
     "La cuenta se sincroniza desde el directorio local",
     "La nube solo permite un cambio de nombre al día",
     "La licencia de la usuaria caducó durante la noche",
     "La usuaria lo ha vuelto a cambiar en su propio perfil"
    ],
    "Cambia a las personas en el sitio de donde vienen."
   ],
   [
    "Una usuaria borra una carpeta grande de su portátil «para hacer sitio». Sus compañeros ya no la encuentran. ¿Qué ha pasado?",
    [
     "La carpeta estaba sincronizada, y el borrado también",
     "El servidor de archivos falló en el mismo momento",
     "Los compañeros han perdido su licencia de almacenamiento",
     "Un malware del portátil ha cifrado la carpeta"
    ],
    "Sincronizar no es una copia de seguridad. La papelera de la nube ayuda durante unas semanas."
   ]
  ]
 }
};
