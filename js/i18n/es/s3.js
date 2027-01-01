/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s3, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s3-tree": {
  "title": "Doscientas personas, una lista",
  "body": "Imagina Harborpine sin dominio. Doscientas personas, sesenta ordenadores, y cada ordenador tiene su propia lista de cuentas. Alguien cambia una contraseña, y tú caminas hasta sesenta mesas. Alguien se va, y esperas no haber olvidado la mesa cuarenta y uno. En los noventa muchas empresas trabajaban realmente así, y sus administradores estaban en una forma física excelente.\n\n**Active Directory** llegó con Windows 2000 y sustituyó las sesenta listas por una. Es una base de datos con cada persona, cada ordenador y cada grupo, y vive en servidores especiales, los **controladores de dominio**. Cuando inicias sesión en cualquier sitio, no decide el ordenador que tienes delante. Pregunta a un controlador de dominio, y cree la respuesta.\n\nLa base de datos tiene aspecto de árbol, y cada objeto tiene una dirección completa que se lee de derecha a izquierda. `CN=Daniel Okafor,OU=Finance,OU=Staff,DC=harborpine,DC=example` significa: en el dominio harborpine.example, en la unidad Staff, en la unidad Finance, el objeto Daniel Okafor. Las **unidades organizativas** (OU) son carpetas. No están para los permisos. Están para que puedas repartir ajustes, y esa es la tarea de la **directiva de grupo**.\n\nDos palabras se confunden continuamente, así que separémoslas ahora. Un **grupo** responde a la pregunta «¿a qué puedes acceder?». Una **OU** responde a la pregunta «¿qué ajustes recibes?». Una persona está en exactamente una OU y en tantos grupos como haga falta.\n\nY siempre hay al menos dos controladores de dominio. Se copian cada cambio el uno al otro en unos minutos. Si falla uno, nadie lo nota, salvo tú. Si fallan los dos, lo nota todo el mundo, porque entonces nadie puede iniciar sesión, los nombres no se pueden traducir, y el teléfono no para de sonar. Por eso lo más importante de este capítulo viene al final: cómo ver que están sanos."
 },
 "s3-find": {
  "title": "Encontrar a una persona",
  "body": "`Get-ADUser d.okafor` encuentra una cuenta por su nombre de inicio de sesión. La respuesta contiene solo diez propiedades, porque el directorio no envía más si no preguntas. `-Properties LockedOut, LastLogonDate, PasswordLastSet` añade lo que necesitas. `-Properties *` lo muestra todo y es bueno para descubrir nombres, pero no para scripts.\n\nPara buscar, usa `-Filter`: `Get-ADUser -Filter \"Department -eq 'Finance'\"`. El filtro viaja al controlador de dominio, y solo vuelven las coincidencias. Parece PowerShell, pero es un pequeño idioma propio, con `-eq`, `-like`, `-and` y `-lt`. Recuerda **filtrar a la izquierda**. Con `-Filter *` pides la guía telefónica entera para encontrar un número.",
  "task": "Muestra a Daniel (`d.okafor`) con `LastLogonDate` y `LockedOut`. Después encuentra con un `-Filter` a todas las personas del departamento `Warehouse`, y exporta `Name` y `Title` a `C:\\Reports\\warehouse.csv`.",
  "key": "El directorio responde lo que preguntas, y ni una palabra más. Nombra las propiedades.",
  "linux": "`getent passwd` y `ldapsearch`, sin el dialecto de LDAP.",
  "anatomy": [
   "usuarios del directorio",
   "el servidor busca",
   "y envía también estas dos"
  ]
 },
 "s3-unlock": {
  "title": "Bloqueada, y olvidada",
  "body": "Estos dos son los tickets más frecuentes del planeta. **Bloqueada** significa que la contraseña fue incorrecta cinco veces, y la cuenta se protege durante media hora. `Search-ADAccount -LockedOut` lista las víctimas, y `Unlock-ADAccount p.nair` libera una. La contraseña sigue siendo la misma.\n\n**Olvidada** necesita una contraseña nueva. `Set-ADAccountPassword -Reset -NewPassword $pw` la pone, y `Set-ADUser -ChangePasswordAtLogon $true` se encarga de que no la conozcas más de cinco minutos. Antes de cualquiera de las dos hay un paso sin comando: **asegúrate de quién llama**. «Soy Priya, tengo prisa, dígame la contraseña nueva y ya está» es el ataque más antiguo y todavía el de más éxito contra cualquier empresa. Devuelve la llamada al número que figura en el directorio.",
  "task": "Encuentra la cuenta bloqueada y desbloquéala. Además Priya ha olvidado su contraseña: restablécela a una nueva (al menos 12 caracteres), y obliga a cambiarla en el próximo inicio de sesión.",
  "key": "Primero comprueba a la persona, después desbloquea la cuenta.",
  "linux": "`passwd -u`, `passwd` y `chage -d 0`.",
  "anatomy": [
   "para esta cuenta",
   "sin conocer la contraseña antigua",
   "pon esta (como SecureString)"
  ]
 },
 "s3-new": {
  "title": "Una compañera nueva",
  "body": "`New-ADUser` crea una cuenta. Sin contraseña la cuenta queda deshabilitada, y sin `-Path` aterriza en el contenedor `Users`, donde no llega ninguna directiva de departamento. Así que un comando completo nombra a la persona, el nombre de inicio de sesión, el sitio en el árbol, la contraseña, y `-Enabled $true`.\n\nLa cuenta por sí sola no puede hacer nada. Lo que Ida puede abrir depende de sus **grupos**. La forma más rápida de hacerlo bien no es copiarlo todo de un compañero, aunque todo el mundo lo pide («necesita lo mismo que Daniel»). Daniel lleva aquí cuatro años, y ha acumulado permisos como un barco acumula percebes. Da el grupo del departamento, y añade el resto cuando alguien pueda decir por qué.",
  "task": "Crea `Ida Berg` con el nombre de inicio de sesión `i.berg` en `OU=Finance,OU=Staff,DC=harborpine,DC=example`, departamento `Finance`, habilitada, y con una contraseña que tenga que cambiar. Añádela al grupo `GG-Finance`.",
  "key": "Nombre, sitio, contraseña, grupo. Nunca copies los permisos de un veterano.",
  "linux": "`useradd -m -G finance i.berg`, para toda la empresa a la vez.",
  "anatomy": [
   "persona y nombre de inicio de sesión",
   "el sitio en el árbol",
   "lista para usar",
   "y solo ella conoce la contraseña"
  ]
 },
 "s3-bulk": {
  "title": "Catorce compañeros nuevos",
  "body": "Recursos Humanos envía una hoja de cálculo, y ya sabes lo que es una hoja de cálculo: una lista de objetos dormidos. `Import-Csv` los despierta, `foreach` los recorre, y las columnas se convierten en valores: `$p.First`, `$p.Department`.\n\nConstruye las partes variables con las columnas. La OU es `\"OU=$($p.Department),OU=Staff,DC=harborpine,DC=example\"`, y el grupo es `\"GG-$($p.Department)\"`. Esto funciona porque alguien fue constante con los nombres. Es la recompensa silenciosa de una convención de nombres: tus scripts se vuelven cortos. Ejecútalo primero para una persona, mira el resultado, y después para todas. Y en la vida real no le des a todo el mundo la misma contraseña inicial.",
  "task": "Escribe `C:\\Scripts\\new-staff.ps1`, que crea a todas las personas de `C:\\Scripts\\new-staff.csv` en la OU de su departamento, habilitadas, con una contraseña que haya que cambiar, y añade a cada una a `GG-<Department>`. Ejecútalo.",
  "key": "Los buenos nombres hacen scripts cortos.",
  "linux": "El bucle es el mismo que `while IFS=, read -r ...`, pero nadie tiene que saber qué es IFS.",
  "anatomy": [
   "para cada línea de la tabla",
   "crea a esta persona",
   "y añade el grupo del departamento",
   ""
  ]
 },
 "s3-leave": {
  "title": "Alguien se va",
  "body": "Una cuenta que nadie usa es una puerta que nadie vigila. Cuando una persona se va, hay cuatro pasos que van juntos. **Deshabilita** la cuenta, para que nadie pueda iniciar sesión. **Quita los grupos**, para que no pueda hacer nada si alguien la habilita por error. **Muévela** a `OU=Disabled`, para que todo el mundo vea qué es. **Escribe en la descripción** cuándo y por qué.\n\nNo la elimines todavía. Le pertenecen archivos, le pertenece un buzón, y en la tercera semana alguien preguntará por un documento. La mayoría de las empresas elimina después de 90 días. `Search-ADAccount -AccountInactive -TimeSpan 90 -UsersOnly` encuentra las cuentas que nadie ha usado durante ese tiempo. La lista es siempre más larga de lo esperado, y siempre contiene una sorpresa.",
  "task": "Encuentra las cuentas de usuario que llevan 90 días inactivas. Jordan Hale (`j.hale`) ha dejado la empresa: deshabilita la cuenta, quítala de `GG-Sales` y `GG-VPN-Users`, muévela a `OU=Disabled,DC=harborpine,DC=example`, y pon una nota en su `Description`.",
  "key": "Deshabilitar, vaciar, mover, describir. Eliminar a los noventa días.",
  "linux": "`usermod -L -G \"\" j.hale`. La diferencia es que aquí un solo comando vale para todo el edificio.",
  "anatomy": [
   "toma la cuenta",
   "y muévela",
   "a la unidad de las cuentas antiguas"
  ]
 },
 "s3-trust": {
  "title": "El ordenador que perdió su confianza",
  "body": "«The trust relationship between this workstation and the primary domain failed.» Ves esta frase cuando alguien intenta iniciar sesión. Suena a drama y es un detalle. Cada ordenador de un dominio tiene una cuenta con contraseña, igual que una persona, y cambia esa contraseña por su cuenta cada 30 días. Si alguien restaura el ordenador desde una imagen antigua, recuerda la contraseña antigua. El dominio tiene la nueva.\n\nLas guías antiguas te dicen que saques el ordenador del dominio y lo vuelvas a unir, con dos reinicios y un perfil de usuario nuevo si tienes mala suerte. No hace falta. `Test-ComputerSecureChannel` te dice si la confianza funciona, y con `-Repair` y una credencial administrativa los dos acuerdan una contraseña nueva en un segundo.",
  "task": "Has iniciado sesión en `WS-021`. Comprueba el canal seguro, repáralo con la credencial de `HARBORPINE\\adm-{user}`, y compruébalo otra vez.",
  "key": "Los ordenadores también tienen contraseñas. Repara el canal, no vuelvas a unirlo al dominio.",
  "linux": "Con `sssd` y `realmd` es un nuevo `adcli update`, y el mismo alivio.",
  "anatomy": [
   "¿seguimos confiando el uno en el otro?",
   "si no, acordad una contraseña nueva",
   "con la autoridad de un administrador del dominio"
  ]
 },
 "s3-policy": {
  "title": "Reglas que viajan de noche",
  "body": "Podrías habilitar la comunicación remota de PowerShell en sesenta estaciones de trabajo con sesenta comandos. El mes que viene serían sesenta y tres, y tres de ellas no la tendrían. La **directiva de grupo** lo resuelve al revés. Escribes la regla una vez y la cuelgas de una rama del árbol. Cada ordenador que pertenece a esa rama recoge la regla por su cuenta, al arrancar y después cada 90 minutos más o menos.\n\nUn **objeto de directiva de grupo** (GPO) es una colección de ajustes con nombre. Por sí solo no hace nada. Solo cuando lo **vinculas** a un dominio o a una OU se aplica a todo lo que hay debajo. Así que un solo GPO llamado «Workstation Baseline», vinculado a la OU Workstations, llega a cada ordenador presente y futuro que haya en ella.\n\nCuando un ajuste no llega, hay cuatro sospechosos habituales, y puedes comprobarlos en este orden:\n\n- El ordenador o el usuario **no está en la OU** a la que está vinculado el GPO.\n- La directiva **todavía no se ha recogido**. `gpupdate /force` le mete prisa.\n- **Gana otro GPO.** El más cercano al objeto se aplica el último, y el último gana.\n- El ordenador **no puede llegar a un controlador de dominio**, y entonces es un problema de red con un disfraz extraño.\n\n`gpresult /r` muestra qué directivas aplicó de verdad un ordenador, y cuáles rechazó y por qué. Es uno de los comandos más útiles y menos queridos de Windows. Aprende a quererlo, y ganarás muchas discusiones que empiezan por «pero si lo he configurado»."
 },
 "s3-gpo": {
  "title": "Colgar una regla de una rama",
  "body": "`Get-GPO -All` lista las directivas. `Get-GPInheritance -Target 'OU=Workstations,DC=harborpine,DC=example'` muestra cuáles llegan a esta rama. `New-GPLink` cuelga una.\n\nDespués de vincularla, las estaciones de trabajo recogerán la directiva nueva en los próximos 90 minutos. Si no quieres esperar, `Invoke-GPUpdate -Computer WS-021 -Force` pide a una máquina que lo haga ahora. Después demuéstralo en el destino: `Invoke-Command WS-021 { gpresult /r }`. La palabra «vinculada» en tu consola significa que has escrito la regla. La palabra «aplicada» en `gpresult` significa que alguien la ha leído.",
  "task": "La directiva `Remote Support` existe, pero no está vinculada en ninguna parte. Vincúlala a `OU=Workstations,DC=harborpine,DC=example`, haz que `WS-021` la recoja ahora, y demuestra con `gpresult /r` en `WS-021` que se ha aplicado.",
  "key": "Vinculada es lo que escribiste. Aplicada es lo que leyeron. Comprueba con gpresult.",
  "linux": "Puppet y Ansible Pull trabajan con la misma idea: las máquinas recogen su propia configuración.",
  "anatomy": [
   "cuelga esta directiva",
   "de esta rama del árbol"
  ]
 },
 "s3-health": {
  "title": "¿Están sanos los controladores?",
  "body": "Si los controladores de dominio están enfermos, todo está enfermo, y no lo dice. Hay tres comandos que pertenecen a tu ronda semanal. `dcdiag /s:DC01` ejecuta una docena de pruebas en un controlador e imprime `passed` o `failed`. `repadmin /replsummary` muestra si los controladores se copian los cambios el uno al otro, y qué antigüedad tiene la última copia. `nltest /dsgetdc:harborpine.example` muestra qué controlador está usando ahora un ordenador.\n\nLa hora también cuenta. Kerberos acepta tickets solo si los relojes se diferencian en menos de **cinco minutos**, porque un ticket antiguo podría ser robado. Cuando «nadie puede iniciar sesión en la sucursal» y todos los servicios funcionan, mira el reloj: `w32tm /query /status`.",
  "task": "Ejecuta `dcdiag` para `DC01` y para `DC02`. Uno de ellos tiene un servicio detenido. Inicia ese servicio en esa máquina, ejecuta `dcdiag` otra vez, y comprueba la replicación con `repadmin /replsummary`.",
  "key": "dcdiag para el cuerpo, repadmin para la conversación, w32tm para el reloj.",
  "linux": "Para Samba: `samba-tool drs showrepl`. Para los relojes: `chronyc tracking`.",
  "anatomy": [
   "examina",
   "este controlador de dominio"
  ]
 },
 "s3-groups": {
  "title": "Por qué nadie recibe nunca un permiso",
  "body": "Todo el que administra aprende esta regla en la primera semana y la rompe en la segunda: **las personas no reciben permisos. Los grupos reciben permisos, y las personas están en grupos.**\n\nParece un rodeo. Daniel necesita una carpeta. Podrías inscribir a Daniel en la carpeta, y estaría contento en diez segundos. En lugar de eso buscas un grupo, o haces uno, inscribes el grupo en la carpeta y metes a Daniel dentro. Tarda dos minutos.\n\nDespués pasa un año. Daniel cambia de departamento. ¿En qué carpetas sigue entrando? Si está en grupos, un comando te muestra la lista. Si está inscrito en carpetas, alguien tiene que mirar cada carpeta de cada servidor, y nadie lo hará. Cuando se va, queda en las carpetas un número donde antes estaba su nombre, uno largo que empieza por `S-1-5-21`. Todos los servidores de archivos viejos están llenos de esos números. Son las lápidas de las soluciones de diez segundos.\n\nLas empresas más grandes llevan la idea un paso más allá. Usan dos clases de grupos: una dice **quién es alguien**, como *Contabilidad*, y la otra dice **qué se puede hacer**, como *Carpeta Finanzas, modificar*. La primera se mete en la segunda. Así puedes responder a las dos preguntas en cualquier momento: ¿qué puede hacer Contabilidad? ¿Y quién puede modificar esta carpeta?\n\nEl arte está en los nombres. `GG-Finance` te dirá algo dentro de cinco años. `Test2new` no. Elige un patrón, escríbelo, y mantenlo, incluso un viernes a las 16:55. Sobre todo entonces."
 },
 "s3-ageing": {
  "title": "Cuentas que nadie usa",
  "body": "Todo directorio acumula polvo. Las personas en prácticas vienen y van, los proyectos terminan, los portátiles se sustituyen, y las cuentas se quedan. Cada una es una llave que alguien podría encontrar.\n\n`Search-ADAccount` lleva incorporadas las preguntas correctas. `-AccountInactive -TimeSpan 90` encuentra todo lo que no ha iniciado sesión en noventa días. `-PasswordNeverExpires`, `-AccountDisabled`, `-LockedOut` y `-AccountExpired` hacen lo que dicen. Con `-UsersOnly` o `-ComputersOnly` separas las personas de las máquinas.\n\nNo elimines nada el primer día. Deshabilítalo, muévelo a su propia unidad organizativa, y escribe la fecha en la descripción. Si nadie ha llamado después de noventa días, elimínalo. Por cierto, la fecha del último inicio de sesión puede llevar hasta dos semanas de retraso, porque los controladores no se la cuentan el uno al otro cada vez.",
  "task": "Encuentra los **usuarios** que llevan 90 días inactivos, y las cuentas cuya contraseña no caduca nunca. Guarda los nombres de los **ordenadores** inactivos (`Name`, `LastLogonDate`) en `C:\\Reports\\inactive-computers.csv`. No cambies nada.",
  "key": "90 días en silencio: deshabilitar, anotar la fecha, esperar, y eliminar más tarde.",
  "linux": "`lastlog -b 90`, para una empresa entera.",
  "anatomy": [
   "cuentas que han estado en silencio",
   "durante noventa días",
   "personas, no ordenadores"
  ]
 },
 "s3-ends": {
  "title": "Una cuenta con final",
  "body": "Algunas cuentas son temporales desde el principio: personas en prácticas, consultores, auditores. Su final se conoce el primer día, y el último nadie piensa en él. Así que escríbelo donde funcione solo.\n\n`Set-ADAccountExpiration` le da un final a una cuenta. Desde ese momento ya no puede iniciar sesión, esté quien esté de vacaciones. La fecha es el momento **a partir del cual** se ha acabado. Si el 30 es el último día de trabajo, pon el 31, o el primero del mes siguiente.\n\nUna cuenta caducada no está deshabilitada ni eliminada. Espera. Si el proyecto se amplía, pones una fecha nueva, y todo queda como estaba. `Clear-ADAccountExpiration` quita el final, y para eso deberías necesitar un buen motivo.",
  "task": "La consultora Kim Moreau (`k.moreau`) trabaja con vosotros hasta el **31 de diciembre de 2026**, y ese es el último día de trabajo. Pon el final de la cuenta de modo que ese día todavía cuente. Después compruébalo con `Get-ADUser`.",
  "key": "Si conoces el final el primer día, ponlo el primer día.",
  "linux": "`chage -E 2027-01-01 name`.",
  "anatomy": [
   "esta cuenta",
   "termina al empezar este día"
  ]
 },
 "s3-sc-lockout": {
  "title": "Escenario: Bloqueado otra vez, y otra",
  "body": "Daniel cambió su contraseña el viernes. Desde entonces su cuenta se bloquea cada hora, aunque él lo escribe todo bien. El servicio de asistencia lo ha desbloqueado cuatro veces. «Me siento como un criminal», dice.\n\nEn algún sitio, una máquina sigue usando su contraseña antigua, con cortesía y sin cansarse. El controlador de dominio anota cada bloqueo como evento `4740`, y en él figura el nombre del ordenador que lo causó.",
  "key": "Desbloquear no es reparar. El evento 4740 nombra la máquina que tiene la contraseña antigua.",
  "hint": "Tareas, servicios, unidades conectadas, teléfonos: en esos sitios sobreviven las contraseñas antiguas. El evento te dice en qué máquina buscar.",
  "goals": [
   "Encuentra en el registro Security de `DC01` (evento 4740) el ordenador que deja fuera a Daniel.",
   "En ese ordenador, encuentra la tarea programada que se ejecuta con la contraseña antigua de Daniel, y deshabilítala.",
   "Desbloquea la cuenta, **después** de haber eliminado la causa.",
   "Escribe en `C:\\Reports\\lockout.txt` qué ordenador y qué tarea eran."
  ]
 },
 "s3-sc-monday": {
  "title": "Escenario: Primer día, 07:45",
  "body": "Rafael Costa empieza hoy como jefe de turno en el almacén. Un compañero preparó la cuenta el viernes a las cinco. La encuentras, y descubres qué significa «preparada» un viernes a las cinco: está deshabilitada, está en el sitio equivocado, no tiene departamento ni grupos.\n\nEstará en la puerta dentro de quince minutos. También necesita acceso desde casa, para lo que hay un grupo llamado `GG-VPN-Users`.",
  "key": "Habilita al final. Una cuenta debería estar terminada antes de estar viva.",
  "hint": "Atributo, sitio, grupos, contraseña, habilitar. Habilita al final, para que la cuenta esté completa cuando se despierte.",
  "goals": [
   "Pon el departamento `Warehouse` en su cuenta (`r.costa`).",
   "Muévela a `OU=Warehouse,OU=Staff,DC=harborpine,DC=example`.",
   "Añádela a `GG-Warehouse` y `GG-VPN-Users`, y a nada más.",
   "Pon una contraseña nueva que tenga que cambiar, y habilita la cuenta."
  ]
 },
 "s3-sc-rename": {
  "title": "Escenario: El departamento cambia de nombre",
  "body": "Desde hoy, el almacén se llama **Logistics**. Lo ha decidido el consejo, habrá tarta, y la libreta de direcciones tiene que estar bien antes de las diez.\n\nCambia el departamento de todas las personas que trabajan allí. El grupo `GG-Warehouse` conserva su nombre, porque de él dependen permisos. Y Recursos Humanos quiere una lista de quienes se cambiaron: `C:\\Reports\\logistics.csv` con `Name` y `Department`. Las cuentas deshabilitadas también se cambian, pero no van en la lista.",
  "key": "Primero la lista, después el cambio, los dos con el mismo filtro.",
  "hint": "Mira primero con el filtro. Si la lista es correcta, envía la misma lista al siguiente comando.",
  "goals": [
   "Ya nadie trabaja en el departamento `Warehouse`. Todas las personas que estaban en él están ahora en `Logistics`.",
   "Los demás departamentos no se han tocado, y el grupo conserva sus miembros.",
   "La lista para Recursos Humanos contiene exactamente a las tres personas activas."
  ]
 },
 "s3-check": {
  "title": "Prueba de conocimientos: Active Directory",
  "q": [
   [
    "¿Cuál es la diferencia entre un grupo y una OU?",
    [
     "Un grupo da acceso, una OU recibe ajustes",
     "Un grupo contiene ordenadores, una OU contiene personas",
     "No hay ninguna",
     "Una OU es un grupo para administradores"
    ],
    "Una persona está en una OU y en tantos grupos como haga falta."
   ],
   [
    "Una cuenta se bloquea cada hora. ¿Qué evento del controlador de dominio nombra el ordenador que lo causa?",
    [
     "`4740`",
     "`4625`",
     "`1074`",
     "`7036`"
    ],
    "El 4740 contiene el campo Caller Computer Name."
   ],
   [
    "Un ajuste de un GPO nuevo no llega a un ordenador. ¿Qué miras primero?",
    [
     "`gpresult /r` en ese ordenador",
     "El registro de eventos del servidor de archivos",
     "La versión de PowerShell",
     "El servidor DHCP"
    ],
    "Muestra qué directivas se aplicaron y cuáles se filtraron, y por qué."
   ],
   [
    "¿Por qué es `Get-ADUser -Filter * | Where-Object Department -eq Finance` una mala costumbre?",
    [
     "El servidor envía todas las cuentas, y tú tiras la mayoría",
     "Devuelve resultados incorrectos",
     "Bloquea las cuentas",
     "Necesita más permisos"
    ],
    "Pon la condición en `-Filter`, para que busque el controlador de dominio."
   ],
   [
    "Alguien llama, dice que es el jefe, y quiere una contraseña nueva ya mismo. ¿Qué haces?",
    [
     "Comprobar quién es, por ejemplo devolviendo la llamada al número conocido",
     "Restablecerla, porque es el jefe",
     "Enviarla por correo",
     "Colgar"
    ],
    "La presión y la autoridad son las herramientas de la ingeniería social."
   ],
   [
    "Los relojes de la sucursal van ocho minutos atrasados. ¿Qué pasa?",
    [
     "Kerberos rechaza los inicios de sesión",
     "Nada",
     "Solo los correos tienen una hora incorrecta",
     "El DNS deja de funcionar"
    ],
    "Por defecto, Kerberos acepta una diferencia de cinco minutos como máximo."
   ],
   [
    "Daniel necesita acceso a una carpeta. ¿Cuál es la forma limpia?",
    [
     "Meterlo en un grupo que tenga el permiso",
     "Inscribirlo en la carpeta",
     "Darle la contraseña de un compañero",
     "Meterlo en `Domain Admins`"
    ],
    "Los permisos pertenecen a los grupos. Así, dentro de cinco años todavía sabrás por qué."
   ],
   [
    "El último día de trabajo de una consultora es el 30 de junio. ¿Qué fecha de fin pones?",
    [
     "1 de julio",
     "29 de junio",
     "30 de junio",
     "31 de diciembre"
    ],
    "La cuenta termina al empezar el día que nombras."
   ],
   [
    "Encuentras 14 cuentas que llevan 90 días inactivas. ¿Y ahora?",
    [
     "Deshabilitarlas, anotar la fecha, eliminarlas más tarde",
     "Eliminarlas enseguida",
     "Darles contraseñas nuevas",
     "Ignorarlas"
    ],
    "Puede que alguien esté de permiso parental. Deshabilitar se puede deshacer en diez segundos."
   ]
  ]
 }
};
