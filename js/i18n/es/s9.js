/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s9, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s9-inside": {
  "title": "Ordenadores dentro de ordenadores",
  "body": "La mayoría de los servidores de Harborpine no existen. Si entras en la sala de servidores y buscas `WEB01`, encuentras una caja gris con el nombre `HV01`, y `WEB01` vive dentro de ella, junto a otros cuatro. Es una **máquina virtual**: un ordenador que consiste en un archivo para el disco, algo de memoria reservada, y un programa muy convincente, el **hipervisor**, que le hace de hardware. `WEB01` cree firmemente en ese hardware. No se lo cuentes.\n\nEsta idea ha cambiado la profesión. Un servidor nuevo era antes un pedido, una entrega, dos personas y un destornillador. Ahora es un comando. Una máquina se puede copiar, mover a otro host mientras está en marcha, y devolver al estado que tenía hace diez minutos.\n\nTambién ha creado nuevas maneras de fallar. Cinco servidores en una caja significa que una fuente de alimentación puede tumbar cinco servidores, como viste en el capítulo 8. Y lleva a la **proliferación**: como un servidor nuevo no cuesta nada, todo el mundo tiene uno, y a los dos años nadie sabe para qué sirve `TEST01`. No se ha actualizado desde entonces, y está en la misma red que todo lo demás.\n\nEl hipervisor de Windows se llama **Hyper-V**. Lo controlas con una familia de cmdlets que llevan todos `VM` en el nombre. Funcionan desde tu mesa con `-ComputerName HV01`. Ten cuidado con una palabra pequeña: `Stop-VM` le pide a la máquina con educación que se apague, y `Stop-VM -TurnOff` tira del enchufe. En una lista de cinco máquinas, un `*` en el lugar equivocado apaga una empresa."
 },
 "s9-vms": {
  "title": "La casa y sus habitaciones",
  "body": "`Get-VM -ComputerName HV01` muestra las máquinas virtuales del host: estado, procesador, memoria y tiempo en marcha. `State` es `Running` u `Off`. La columna `Heartbeat` te dice más que el estado: dice si responde el sistema operativo **de dentro**. Una máquina que está `Running` con `NoContact` es como una ventana iluminada tras la que nadie abre la puerta.\n\nLa memoria de una máquina solo se puede cambiar cuando está apagada, con `Set-VM -MemoryStartupBytes 8GB`. Antes de dar más memoria a una máquina, mira el host: las habitaciones no pueden ser más grandes que la casa. Y `AutomaticStartAction` decide qué le pasa a la máquina cuando el host vuelve a arrancar. Desde el capítulo 8 sabes por qué importa.",
  "task": "Lista las máquinas de `HV01` con estado y latido. Dale a `TEST01`, que está apagada, 8 GB de memoria, iníciala, y compruébala.",
  "key": "Running dice que la máquina está encendida. Heartbeat dice que hay alguien en casa.",
  "linux": "`virsh list --all` y `virsh setmem` para KVM.",
  "anatomy": [
   "las máquinas virtuales",
   "de este host",
   "y las cuatro cosas que importan primero"
  ]
 },
 "s9-new": {
  "title": "Un servidor nuevo en un minuto",
  "body": "`New-VM` necesita un nombre, la memoria, una generación, un disco y una red. Elige la **generación 2**: arranca con UEFI y Secure Boot, y es la opción correcta para todo Windows actual. La red es un **conmutador virtual**, un switch hecho de software dentro del host, conectado a un cable de verdad.\n\nY ahora vuelve algo del capítulo 4. El conmutador virtual también conoce las VLAN. Sin ningún ajuste, la máquina nueva acaba en la red estándar del host. `Set-VMNetworkAdapterVlan -Access -VlanId 20` la pone donde le corresponde. Cuando una máquina virtual nueva no tiene red, mira tres cosas: el nombre del conmutador, la VLAN, y si alguien la ha enchufado siquiera.",
  "task": "En `HV01`, crea la máquina `APP01`: generación 2, 4 GB de memoria, el disco `D:\\VMs\\APP01.vhdx` de 80 GB, conectada a `vSwitch-LAN`. Pon su adaptador en la VLAN 20, haz que arranque automáticamente, e iníciala.",
  "key": "Nombre, memoria, generación, disco, conmutador, VLAN. Después iníciala.",
  "linux": "`virt-install --name app01 --memory 4096 --disk size=80 --network bridge=br0`.",
  "anatomy": [
   "una máquina virtual nueva",
   "su hardware",
   "un disco nuevo, como archivo",
   "enchufada a este conmutador"
  ]
 },
 "s9-checkpoint": {
  "title": "Un marcapáginas en el tiempo",
  "body": "Antes de un cambio arriesgado en una máquina virtual, pones un marcapáginas: `Checkpoint-VM WEB01 -SnapshotName 'before 5.2'`. Si el cambio sale mal, `Restore-VMSnapshot` devuelve la máquina a ese momento, con disco y ajustes. Parece magia, y como toda magia tiene un precio.\n\nDesde ese momento, cada cambio se escribe en un archivo adicional, y ese archivo crece. Un punto de control que se queda tres meses se come el disco del host, y entonces se paran **todas** las máquinas. Así que elimínalo cuando el cambio haya demostrado su valía, después de un día o dos. Y no lo confundas nunca con una copia de seguridad. Está en el mismo disco, en la misma caja. Si la caja arde, el marcapáginas arde con el libro. Para los controladores de dominio hay una advertencia especial: no hagas retroceder un controlador mientras los demás siguen adelante. Al directorio no le gustan los viajeros en el tiempo.",
  "task": "Crea un punto de control de `WEB01` con el nombre `before update`, y muéstralo. La actualización salió bien, así que quita otra vez el punto de control.",
  "key": "Un punto de control es un marcapáginas. Arde junto con el libro.",
  "linux": "`virsh snapshot-create-as`, con el mismo precio y la misma advertencia.",
  "anatomy": [
   "pon un marcapáginas a esta máquina",
   "con un nombre que entenderás dentro de una semana",
   "en este host"
  ]
 },
 "s9-ghana": {
  "title": "El servidor de Ghana",
  "body": "Un martes de junio de 2017, las pantallas de la sede de la naviera Maersk en Copenhague se quedaron en negro, una tras otra, más rápido de lo que la gente podía correr por los pasillos y arrancar los enchufes. El programa se llamaba **NotPetya**. Destruyó unos 45.000 ordenadores y 4.000 servidores solo en esta empresa, y en los puertos del mundo los camiones hacían cola delante de puertas que ya no se abrían.\n\nHabía copias de seguridad de casi todo. Entonces alguien preguntó por los controladores de dominio, las máquinas que conoces del capítulo 3. Unos 150 estaban repartidos por el mundo, y se lo copiaban todo unos a otros, así que nadie había pensado en una copia aparte. Habían desaparecido todos, porque también se habían copiado unos a otros el desastre.\n\nTodos menos uno. En una oficina de Ghana había habido un corte de luz antes del ataque. El controlador de dominio de allí estaba apagado, y por eso sobrevivió. La conexión desde Ghana era demasiado lenta para transferir los datos. Así que un compañero voló con el disco a Nigeria, se lo entregó en el aeropuerto a otro compañero, y este lo llevó a Inglaterra. La red de una empresa mundial se reconstruyó a partir de un disco en un equipaje de mano.\n\nLa regla que sale de esta historia se llama **3-2-1**. **Tres** copias de tus datos, en **dos** tipos distintos de almacenamiento, y **una** de ellas en otro lugar. Hoy se añaden dos números más: una copia que nadie pueda cambiar, ni siquiera con tu cuenta administrativa, y **cero** errores cuando pruebas la restauración.\n\nEl último es el más importante. Nadie quiere una copia de seguridad. Lo que la gente quiere es una *restauración*. Una copia de seguridad que nunca se ha restaurado es un rumor. En las próximas lecciones haces una copia de seguridad, y después haces la parte que la mayoría de las empresas se salta."
 },
 "s9-backup": {
  "title": "Haz una copia de seguridad",
  "body": "Windows Server trae su propio programa de copias de seguridad. Es una característica que se instala, `Windows-Server-Backup`, y lo controlas con `wbadmin`. No es tan cómodo como los grandes productos, pero está ahí, es gratis, y lo encontrarás en la sucursal más pequeña.\n\n`wbadmin start backup -backupTarget:E: -include:D: -quiet` guarda la unidad D en E. El programa usa una **instantánea de volumen**: una imagen congelada del disco, de modo que también se pueden guardar los archivos que están abiertos en ese momento. `wbadmin get versions` lista lo que tienes. Cada copia tiene un identificador de versión, una fecha y una hora, y lo necesitas para el camino de vuelta. En la vida real, E: sería solo la primera de las tres copias. Está en la misma máquina.",
  "task": "En `FS01`: instala la característica `Windows-Server-Backup`, haz una copia de seguridad de la unidad `D:` en `E:`, y lista las versiones.",
  "key": "Nadie quiere una copia de seguridad. Todo el mundo quiere una restauración.",
  "linux": "`restic backup` o `borg create`, y una instantánea LVM para la imagen congelada.",
  "anatomy": [
   "empieza ahora una copia de seguridad",
   "escríbela aquí",
   "guarda esta unidad",
   "sin preguntas, porque a distancia nadie puede responder"
  ]
 },
 "s9-restore": {
  "title": "Y ahora el camino de vuelta",
  "body": "Una vez al mes, elige un archivo al azar y restáuralo. **No en el lugar original**, porque el original es más reciente y alguien está trabajando con él, sino en una carpeta aparte. Después demuestra que es el mismo archivo: `Get-FileHash` calcula una huella digital del contenido. Si las dos huellas son iguales, los archivos son iguales, hasta el último bit.\n\nMide también el tiempo. Toda copia de seguridad tiene dos números, y debería decidirlos la dirección, no tú. El **RPO** es la pregunta «¿cuánto trabajo podemos perder?». Decide con qué frecuencia guardas. El **RTO** es la pregunta «¿cuánto tiempo puede tardar?». Decide cómo restauras. Si tienes que traer de vuelta 600 GB por una línea lenta, ningún discurso lo hará más rápido.",
  "task": "En `FS01`, encuentra la versión de la copia de seguridad de anoche. Restaura `D:\\Shares\\Finance\\budget-2027.xlsx` en `D:\\Restore`, y compara los hashes del original y del archivo restaurado.",
  "key": "Una copia de seguridad que nunca se ha restaurado es un rumor.",
  "linux": "`restic restore --target /restore`, y `sha256sum`.",
  "anatomy": [
   "recupera algo",
   "de esta copia de seguridad",
   "este archivo",
   "en esta carpeta, no encima del original"
  ]
 },
 "s9-cloud": {
  "title": "La sala de servidores de otra persona",
  "body": "Quizá te has preguntado cuándo hablaría este curso de la nube. La respuesta es que lo ha estado haciendo todo el tiempo. Un servidor Windows en Azure o en Amazon tiene los mismos servicios, los mismos registros de eventos, y el mismo cortafuegos por dentro. Te conectas con el mismo PowerShell. Solo la caja gris pertenece a otra persona, y no tienes que cargar con ella.\n\nLo que cambia son los nombres de unas cuantas cosas que ya conoces. **Microsoft Entra ID** es un directorio en la nube. Tiene usuarios y grupos como Active Directory, pero no tiene OU, ni Kerberos en el corazón, ni controladores de dominio que puedas reiniciar. Muchas empresas tienen los dos y los sincronizan. **Intune** hace por los portátiles lo que la directiva de grupo hace por los ordenadores de un dominio, y funciona por internet, así que el portátil nunca tiene que venir a la oficina. **Azure Arc** pone un servidor de tu sótano en la misma lista que los de la nube.\n\nAllí se vuelven más importantes tres costumbres. **Coste:** una máquina de pruebas olvidada en tu propia sala cuesta un poco de electricidad, y en la nube envía una factura cada mes. **Identidad:** ya no hay un muro alrededor del edificio, así que el muro es la cuenta. Un segundo factor para cada administrador no es una recomendación, es la cerradura. **Código:** en la nube, nadie monta cuarenta servidores a base de clics. Los describes en un archivo de texto y dejas que una herramienta los cree. Ya sabes qué se siente cuando un script hace eso por ti.\n\nY una frase para las discusiones: el proveedor de la nube garantiza que el servicio funciona. No garantiza que tus datos se puedan restaurar después de que tu compañero los haya eliminado. La regla 3-2-1 no tiene excepciones para los edificios de otros."
 },
 "s9-wake": {
  "title": "¿Quién se despierta primero?",
  "body": "Cuando un host pierde la corriente y vuelve, alguien tiene que decidir qué máquinas virtuales arrancan. El ajuste se llama `AutomaticStartAction`, y tiene tres valores. `Nothing`: se queda apagada. `StartIfRunning`: arranca si estaba en marcha antes. `Start`: arranca siempre.\n\n`StartIfRunning` es el valor por defecto, y suena inteligente. Pero piensa en una máquina que habías apagado por mantenimiento cuando se fue la luz. Se queda apagada, y nadie se da cuenta hasta el lunes. Para los servidores que la empresa necesita, `Start` es la respuesta honesta.\n\nTambién importa el orden. El controlador de dominio debería ir primero, porque todos los demás le preguntan nombres y contraseñas. `AutomaticStartDelay` hace que los demás esperen unos minutos.",
  "task": "Mira la acción de inicio de todas las máquinas de `HV01`. Los cuatro servidores `DC01`, `FS01`, `WEB01` y `PRN01` deben arrancar siempre, y `TEST01` nunca debe arrancar sola. No enciendas ni apagues nada.",
  "key": "Máquinas importantes: Start. Máquinas de prueba: Nothing.",
  "linux": "`virsh autostart name`.",
  "anatomy": [
   "¿quién hace qué?",
   "esta máquina",
   "arranca siempre",
   "en este host"
  ]
 },
 "s9-wire": {
  "title": "El cable que no puedes tocar",
  "body": "Una máquina virtual tiene una tarjeta de red, y esa tarjeta tiene un cable, y el cable está enchufado a un switch. Todo esto existe solo como un ajuste, y todo puede estar mal.\n\n`Get-VMNetworkAdapter` muestra a qué conmutador virtual está conectada una máquina. Si el campo está vacío, el cable está tirado en el suelo. `Get-VMNetworkAdapterVlan` muestra la VLAN. Una máquina en la VLAN equivocada está perfectamente sana, y sola.\n\nLo bueno: puedes cambiar el enchufe mientras la máquina está en marcha, desde tu silla. `Connect-VMNetworkAdapter` la enchufa, `Set-VMNetworkAdapterVlan -Access -VlanId` elige la VLAN. Compara con una máquina que funciona. Es más rápido que cualquier plano.",
  "task": "Compara la red de `TEST01` con la de `WEB01`. Conecta `TEST01` a `vSwitch-LAN` y ponla en la VLAN 20.",
  "key": "Running y no se llega a ella: mira el cable (conmutador) y la VLAN.",
  "linux": "Un `bridge` y un dispositivo `tap`, con nombres más amables.",
  "anatomy": [
   "enchufa el cable de esta máquina",
   "en este conmutador",
   "y elige la VLAN"
  ]
 },
 "s9-drill": {
  "title": "El simulacro",
  "body": "Toda oficina hace un simulacro de incendio una vez al año. Todo el mundo baja por la escalera, se queda en el aparcamiento, y alguien nota que la puerta del patio está cerrada con llave. Para eso sirve un simulacro. No está para demostrar que todo funciona. Está para encontrar la puerta cerrada un día sin incendio.\n\nPara la sala de servidores no lo hace casi nadie. Hay copias de seguridad, hay un plan, y hay la esperanza de que las dos cosas encajen. Entonces llega el día, y resulta que la copia está ahí, pero su contraseña está en un archivo del servidor que acaba de arder. Nadie conoce el orden. La restauración tarda diecinueve horas, y no las dos que alguien calculó una vez.\n\nEmpieza por poco. Una vez al mes, recupera **un archivo**, en otra carpeta, y compáralo con el original. Diez minutos. Una vez por trimestre, recupera un servidor entero, en un host de pruebas sin red. Anota cuánto tardó. Ese número vale más que todos los folletos.\n\nDos conceptos te ayudan a hablar con la dirección. **¿Cuánto se puede perder?** Si la copia se hace de noche, la respuesta es: hasta un día. **¿Cuánto puede tardar?** Haz esta pregunta antes de la emergencia, y házsela a los responsables del dinero. Suelen decir «nada e inmediatamente». Entonces les enseñas lo que cuesta eso, y después ya podéis hablar.\n\nE imprime el plan. En papel. Debería estar donde puedas alcanzarlo sin un ordenador, con números de teléfono, el orden, y el lugar de las contraseñas. En una emergencia, el servidor de archivos con el plan de emergencia es lo primero que desaparece."
 },
 "s9-sc-update": {
  "title": "Escenario: La actualización que no despertó",
  "body": "Anoche un compañero instaló una actualización en `WEB01` y lo reinició. No volvió. El portal está sin conexión desde las 23:10, el compañero duerme, y en sus notas está la frase del día: «he hecho antes un punto de control, por si acaso».\n\nHay dos puntos de control. Lee los nombres y las fechas antes de viajar en el tiempo. El equivocado devolvería el portal a agosto.",
  "key": "Pon a un punto de control un nombre que un desconocido pueda usar a las tres de la madrugada.",
  "hint": "Las fechas te dicen qué punto de control se hizo anoche.",
  "goals": [
   "Mira la máquina en su host: está `Running`, pero falta el latido.",
   "Lista los puntos de control y restaura el correcto.",
   "Inicia `WEB01`, y demuestra que `https://portal.harborpine.example` responde.",
   "Quita el punto de control olvidado de agosto, que se está comiendo el disco del host."
  ]
 },
 "s9-sc-deleted": {
  "title": "Escenario: Era solo una carpeta pequeña",
  "body": "08:05. Sofia Brandt llama y habla muy bajito. La carpeta `Invoices` del recurso compartido `Finance` ha desaparecido. «Creo que estaba ordenando». No está en la papelera de reciclaje, porque los archivos de un recurso de red nunca van allí. Hacienda espera esas facturas hoy.\n\nTienes dos copias de seguridad, del sábado y del domingo por la noche. Ella añade que lleva trabajando en el presupuesto desde las 07:00. No le quites también eso.",
  "key": "Restaura lo pequeño, no lo grande. Y sé amable: ya lo saben.",
  "hint": "Restaura solo la carpeta que falta, no el recurso compartido entero.",
  "goals": [
   "Encuentra las versiones de la copia de seguridad en `FS01`.",
   "Restaura la carpeta `D:\\Shares\\Finance\\Invoices` de la copia **más reciente**, con las tres facturas.",
   "El presupuesto de esta mañana no debe sobrescribirse.",
   "Escribe `C:\\Reports\\restore.txt` con `What:`, `From:`, `Result:` y `Lesson:`."
  ]
 },
 "s9-sc-drill": {
  "title": "Escenario: El simulacro de incendio",
  "body": "No ha pasado nada. Precisamente por eso hoy es un buen día. Mara pregunta: «Si ahora desapareciera la nómina, ¿podríamos recuperarla? No me lo digas. Enséñamelo».\n\nRestaura el archivo `payroll-nov.csv` de la carpeta `D:\\Shares\\Finance` de `FS01` desde la copia más reciente, pero en la carpeta `D:\\Drill`, para que nadie lo note. Compara el archivo restaurado con el original, por hash. Escribe el resultado en `C:\\Reports\\drill.txt`: la versión de la copia, y la palabra `identical` o `different`. Después recoge.",
  "key": "Una copia de seguridad es una esperanza. Un archivo restaurado es un hecho.",
  "hint": "Primero la lista de versiones. Después restaura un archivo, en otro lugar.",
  "goals": [
   "Restaura el archivo de la copia más reciente en `D:\\Drill`.",
   "Compáralo con el original por hash.",
   "`C:\\Reports\\drill.txt` contiene la versión y el resultado.",
   "El original no se tocó nunca, y `D:\\Drill` ha vuelto a desaparecer."
  ]
 },
 "s9-check": {
  "title": "Prueba de conocimientos: Máquinas virtuales y recuperación",
  "q": [
   [
    "¿Por qué un punto de control no es una copia de seguridad?",
    [
     "Está en el mismo almacenamiento que la máquina",
     "Es demasiado pequeño",
     "No tiene nombre",
     "Necesita una licencia"
    ],
    "Si falla el host o su disco, desaparecen los dos."
   ],
   [
    "¿Qué dice la regla 3-2-1?",
    [
     "Tres copias, dos tipos de almacenamiento, una en otro lugar",
     "Tres servidores, dos discos, un administrador",
     "Tres copias al día, dos a la semana, una al mes",
     "Tres contraseñas, dos factores, una cuenta"
    ],
    "La copia de otro lugar sobrevive al fuego, al robo y a la mayoría de los ataques."
   ],
   [
    "Una máquina virtual está `Running`, pero su latido dice `NoContact`. ¿Qué significa?",
    [
     "La máquina está encendida, pero el sistema de dentro no responde",
     "El host está apagado",
     "La máquina está en pausa",
     "Todo va bien"
    ],
    "El estado viene del host, el latido viene de dentro."
   ],
   [
    "¿Dónde restauras un archivo cuando pruebas una copia de seguridad?",
    [
     "En una carpeta aparte, y después comparas los hashes",
     "Encima del original",
     "En el escritorio del usuario",
     "En ningún sitio, basta con el registro"
    ],
    "El original puede ser más reciente, y quizá alguien está trabajando con él."
   ],
   [
    "¿Qué describe el RPO?",
    [
     "Cuánto trabajo se puede perder",
     "Cuánto puede tardar la reparación",
     "Qué tamaño tiene la copia",
     "Quién es el responsable"
    ],
    "Decide con qué frecuencia guardas. El tiempo de la reparación es el RTO."
   ],
   [
    "¿Qué diferencia hay entre `Stop-VM` y `Stop-VM -TurnOff`?",
    [
     "El primero apaga bien el sistema, el segundo tira del enchufe",
     "El segundo solo es más rápido",
     "El primero elimina la máquina",
     "No hay ninguna"
    ],
    "Usa `-TurnOff` solo cuando el sistema de dentro ya no responde."
   ],
   [
    "¿Qué acción de inicio le va a un servidor que la empresa necesita siempre?",
    [
     "`Start`",
     "`Nothing`",
     "`Save`",
     "`StartIfRunning`"
    ],
    "Con StartIfRunning se queda apagado si por casualidad estaba apagado cuando se fue la luz."
   ],
   [
    "Una máquina virtual está en marcha, y nadie puede llegar a ella. ¿Qué miras en el host?",
    [
     "Su conmutador virtual y su VLAN",
     "El tamaño de su disco",
     "Su nombre",
     "El número de sus puntos de control"
    ],
    "El cable de una máquina virtual es un ajuste."
   ],
   [
    "¿Cuál es la mejor prueba de que una copia de seguridad es buena?",
    [
     "Un archivo que se restauró de ella y se comparó",
     "Una marca verde en el programa",
     "Un archivo grande en el disco",
     "La factura del proveedor"
    ],
    "Hazlo un día tranquilo, en otra carpeta."
   ]
  ]
 }
};
