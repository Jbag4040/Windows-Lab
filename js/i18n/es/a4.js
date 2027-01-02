/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a4, es. The fields are explained at fill() in js/i18n.js.
export default {
 "a-locks": {
  "title": "Cinco puertas antes del teclado",
  "body": "La mejor contraseña del mundo no sirve de nada si alguien saca el servidor del edificio bajo el brazo. La seguridad empieza en el aparcamiento, y desde allí camina hacia dentro. Caminemos con ella.\n\n## Alrededor del edificio\n\nLos **bolardos** son los postes cortos que paran un coche. Las **vallas**, la **iluminación**, la **videovigilancia**, los **sensores de movimiento** y los **sistemas de alarma** procuran que nadie llegue sin ser visto. Los **guardias de seguridad** saben hacer lo que ningún sensor: que algo les parezca raro.\n\n## Dentro del edificio\n\nUn **lector de tarjetas** abre la puerta, y la puerta apunta quién fue. Un **vestíbulo de control de acceso** es un cuarto pequeño con dos puertas. La segunda solo se abre cuando la primera está cerrada, y solo para una persona. Es la respuesta al señor amable con dos cafés en las manos que entra detrás de ti. Los **magnetómetros** encuentran metal. Las **cerraduras de las puertas** protegen las salas, y los **candados para equipos** atan el portátil a la mesa.\n\nLo que *tienes* abre puertas: **llaves**, **llaveros electrónicos**, **tarjetas inteligentes**, y la **llave digital móvil** de tu teléfono. Lo que *eres* también las abre: la **biometría**, con un **lector de huellas**, un **escáner de la palma**, un **escáner de retina**, **reconocimiento facial** (FRT) o **reconocimiento de voz**. Una contraseña robada se puede cambiar. Una huella robada no, y por eso la biometría es una buena primera llave y una mala llave única.\n\n## Dentro del sistema\n\n- **Mínimo privilegio**: cada uno recibe lo que el trabajo necesita, y nada por comodidad.\n- **Zero Trust**: estar dentro del edificio o de la red no demuestra nada. Cada acceso se comprueba, todas las veces.\n- **Lista de control de acceso** (ACL): la lista de invitados de un archivo, un recurso compartido o un router. Quien no está en ella se queda fuera.\n- **MFA**, autenticación multifactor: dos tipos *distintos* de prueba. Contraseña más PIN no es MFA, porque las dos son algo que sabes.\n- **SSO**, inicio de sesión único: inicias sesión una vez, y se abren todas las puertas. **SAML** es un idioma en el que una empresa le dice a otra: «Conozco a esta persona, déjala entrar».\n- **Acceso Just-in-Time** y **PAM**, administración de accesos con privilegios: derechos de administrador durante dos horas, con un motivo, y después desaparecen.\n- **IAM**, administración de identidades y accesos: el orden detrás de todas las cuentas, del primer día al último. Los **servicios de directorio** como Active Directory son su libreta de direcciones.\n- El **MDM** administra teléfonos y portátiles a distancia. La **DLP**, prevención de pérdida de datos, detiene el correo con cuatrocientos números de tarjetas de crédito antes de que salga de la empresa.\n\n## El segundo factor, de bueno a débil\n\nUn **token de hardware**, o una passkey en una llave de seguridad: lo mejor, porque en una web falsa ni siquiera funciona. Luego una **aplicación de autenticación** con un **TOTP**, una contraseña de un solo uso basada en el tiempo que cambia cada 30 segundos. Luego la **contraseña de un solo uso** (OTP) por **SMS** o **llamada de voz**: mejor que nada, pero los números de teléfono se pueden robar. Y al final, un código por **correo electrónico**, que ayuda poco si lo robado es justamente el buzón."
 },
 "a-factor-match": {
  "title": "¿Qué tipo de prueba es esa?",
  "body": "MFA necesita dos tipos distintos. Así que tienes que saber distinguirlos, y deprisa.",
  "key": "Dos contraseñas son un solo factor. La segunda prueba tiene que ser de otro tipo.",
  "ask": "Tipo",
  "rows": [
   [
    "Una contraseña",
    "Algo que sabes"
   ],
   [
    "Una huella dactilar",
    "Algo que eres"
   ],
   [
    "Una tarjeta inteligente",
    "Algo que tienes"
   ],
   [
    "Un PIN",
    "Algo que sabes"
   ],
   [
    "El código de una aplicación de autenticación",
    "Algo que tienes"
   ],
   [
    "Un escáner de la retina",
    "Algo que eres"
   ],
   [
    "Una llave de seguridad USB",
    "Algo que tienes"
   ],
   [
    "El nombre de tu primer perro",
    "Algo que sabes"
   ]
  ],
  "after": "El código de la aplicación cuenta como algo que *tienes*, porque demuestra que tienes el teléfono en la mano. Y el nombre de tu primer perro lo conoce cualquiera que lea tu perfil."
 },
 "a-winsec": {
  "title": "Windows, y quién puede hacer qué en él",
  "body": "La Parte 1 y la Parte 2 de este laboratorio te han enseñado permisos, grupos, BitLocker, Defender y Active Directory con comandos. El examen pregunta por lo mismo en el idioma de las ventanas. Aquí están las piezas que todavía faltan.\n\n## Cuentas\n\n- Una **cuenta local** existe en un solo ordenador. Una **cuenta de Microsoft** une varios, y trae consigo OneDrive, la tienda y una clave de recuperación.\n- **Usuario estándar**: trabaja, y cambia solo lo suyo. **Administrador**: puede cambiarlo todo. **Invitado**: desactivado, y así debe seguir. **Usuario avanzado**: un grupo de la época de Windows XP, que hoy apenas tiene más derechos que un usuario estándar.\n- Trabajas como usuario estándar, y cuando algo necesita más, pregunta el **Control de cuentas de usuario** (UAC). **Ejecutar como administrador** hace la misma pregunta a propósito.\n\n## Iniciar sesión\n\n**Windows Hello** te deja iniciar sesión con un **PIN**, una **huella** o tu **cara**. A mucha gente le extraña el PIN: ¿más corto que una contraseña, y más seguro? Sí. Solo funciona en este dispositivo, y abre una clave dentro del TPM. Quien ve tu PIN todavía necesita tu portátil. Esa es la idea de **sin contraseña**: lo que nunca se envía no se puede robar por el camino. Con **SSO**, ese único inicio de sesión abre también el correo y los recursos compartidos.\n\n## Derechos sobre los archivos\n\nLos **permisos NTFS** se aplican siempre. Los **permisos del recurso compartido** se aplican solo a quienes vienen por la red. Si los dos están de por medio, gana el más estricto. **Herencia** significa que una carpeta pasa sus derechos a todo lo que lleva dentro. Los **atributos** como *solo lectura* y *oculto* no son seguridad. Son una nota que dice «por favor, no».\n\n## Cifrado\n\n**BitLocker** cifra una unidad entera, y **BitLocker To Go** hace lo mismo con una memoria USB. **EFS**, el sistema de cifrado de archivos, cifra archivos y carpetas sueltos para un usuario. Con EFS, la clave pertenece a la *cuenta*. Si alguien restablece por la fuerza la contraseña de una cuenta local, o elimina la cuenta, los archivos se pierden para siempre. Exporta antes el certificado.\n\n## Active Directory en seis frases\n\nUn ordenador **se une al dominio** y recibe de allí sus reglas. Las cuentas viven en **unidades organizativas** (OU), y a ellas se aplica la **directiva de grupo**. **Mueves** una cuenta a otra OU, y se aplican otras reglas. Los derechos se dan a **grupos de seguridad**, nunca a personas sueltas. Un **script de inicio de sesión** se ejecuta en cada inicio, y una **carpeta particular** es una carpeta privada en el servidor con su propia letra. La **redirección de carpetas** lleva *Documentos* y *Escritorio* al servidor, para que un portátil roto sea solo un portátil roto.\n\n## Defender y el cortafuegos\n\nDefender necesita **definiciones** actuales, y si hay instalado otro antivirus, se aparta él solo. El cortafuegos se activa y se desactiva para cada perfil, y en medio está la respuesta correcta: una regla para **un puerto** o **una aplicación**."
 },
 "a-homefolder": {
  "title": "Una mesa, un cajón y un script",
  "body": "Lucia Santos pasa del almacén a ventas. En Active Directory eso son tres cosas, y la gente suele olvidar dos. La cuenta se muda a la **unidad organizativa** de su departamento nuevo, porque de ahí cuelgan las directivas de grupo. Ella pasa a ser miembro del **grupo de seguridad** de ventas, porque de ahí cuelgan las carpetas. Y recibe su **carpeta particular** y el **script de inicio de sesión** del departamento.\n\n`Move-ADObject` mueve un objeto y quiere saber su lugar exacto, así que le pasas el usuario por la tubería. `Set-ADUser` pone la carpeta particular (`-HomeDirectory`), su letra (`-HomeDrive`) y el script (`-ScriptPath`). Del script solo das el nombre, porque Windows lo busca en la carpeta *NETLOGON* de los controladores de dominio.\n\nY luego el paso que todos olvidan: el grupo viejo. Quien ha cambiado cuatro veces de departamento en diez años y lo ha conservado todo puede leer media empresa.",
  "task": "Mueve a `l.santos` a la OU `Sales`. Dale la carpeta particular `\\\\FS01\\Home\\l.santos` con la letra `H:` y el script `sales.bat`. Métela en `GG-Sales`, y sácala de `GG-Warehouse`.",
  "key": "Un traslado tiene cuatro partes: la OU, el grupo nuevo, la carpeta y el script, y el grupo viejo.",
  "anatomy": [
   "a la OU nueva, con sus directivas",
   "la carpeta privada con una letra",
   "el script de inicio de sesión",
   "el grupo nuevo, y el viejo"
  ]
 },
 "a-efs": {
  "title": "Una carpeta que solo tú puedes leer",
  "body": "Mara guarda las solicitudes para un puesto nuevo en una carpeta de un ordenador que usan dos personas. Los permisos ayudan contra la compañera curiosa. No ayudan contra alguien que saca el disco y lo mete en otro ordenador. El cifrado sí.\n\n**EFS** cifra una carpeta para una cuenta. Todo lo que se guarda en ella queda cifrado desde entonces, y Mara no nota nada. `cipher /e` lo activa, y `cipher` solo muestra una **E** (cifrado) o una **U** (sin cifrar) delante de cada nombre.\n\nLa clave cuelga de la cuenta. Exporta el certificado (`certmgr.msc`), y ponlo en un lugar seguro. Una carpeta cifrada sin clave es una manera muy ordenada de perder datos.",
  "task": "Ve a `C:\\Users\\{user}\\Documents\\` y cifra la carpeta `Applications`. Después comprueba con `cipher` si muestra una **E**.",
  "key": "BitLocker protege la unidad, EFS una carpeta de una persona. Los dos son tan seguros como la copia de su clave.",
  "anatomy": [
   "cifrar esta carpeta, y todo lo que se meta en ella",
   "E de cifrado, U de sin cifrar",
   "vuelta atrás"
  ]
 },
 "a-wifi": {
  "title": "La cerradura del aire",
  "body": "Un cable termina en la pared. La wifi termina en casa del vecino, en la cafetería de enfrente, y en el coche que lleva una hora ahí parado. Así que la cerradura importa.\n\n- **WEP**: de 1997. Roto en minutos. Si lo encuentras, cambia el aparato.\n- **WPA** con **TKIP**: una venda para los viejos aparatos WEP. Anticuado y lento.\n- **WPA2** con **AES**: durante muchos años el estándar, y todavía aceptable con una contraseña larga.\n- **WPA3**: la elección de hoy. Aunque alguien grabe la conexión, no puede llevarse la grabación a casa y probar allí un millón de contraseñas.\n\n**TKIP** y **AES** son los tipos de cifrado. Si un router ofrece *WPA2 (TKIP/AES)*, elige solo AES. En Windows, AES aparece como **CCMP**. Si un router sabe las dos generaciones, *WPA2/WPA3 transitional* mantiene con vida los aparatos viejos.\n\n## Personal o Enterprise\n\n**Personal** significa: una contraseña para todos. Está en una nota en la cocina, y el becario del verano pasado todavía la tiene. **Enterprise** significa: cada uno inicia sesión con su propia cuenta. Cuando alguien se va, se desactiva una cuenta, y nadie más nota nada.\n\nPara Enterprise, el punto de acceso tiene que preguntarle a alguien. Para eso están estos:\n\n- **RADIUS**: el portero de las redes. La wifi y la VPN le preguntan si una persona puede entrar. Por el camino solo cifra la contraseña, y usa UDP.\n- **TACACS+**: de Cisco, sobre todo para administradores que inician sesión en switches y routers. Lo cifra todo, usa TCP, y puede permitir o prohibir comandos sueltos.\n- **Kerberos**: los tickets de Active Directory. Demuestras una vez quién eres, y desde entonces enseñas un ticket, y nunca más tu contraseña.\n- **Multifactor**: se puede combinar con todos ellos.\n\nUna pregunta del examen que aparece de muchas formas: «Una empresa pequeña sin servidor quiere la mejor seguridad». La respuesta es **WPA3 Personal** con una contraseña larga. «Una empresa con doscientas personas»: **WPA3 Enterprise** con RADIUS."
 },
 "a-airlock": {
  "title": "¿A cuál de estas te unirías?",
  "body": "El portátil de Alex está en la oficina y conectado con la cafetería de enfrente. Estuvo allí una vez, la red no tiene contraseña, la señal es fuerte, y a Windows le gusta ser servicial. Ahora cada palabra viaja por el aire sin cifrar.\n\n`netsh wlan show networks mode=bssid` muestra lo que se ve, con **Authentication** (la cerradura) y **Encryption** (el tipo). `netsh wlan show interfaces` muestra a qué estás conectado en este momento. `netsh wlan delete profile` hace que Windows olvide una red, para que nunca vuelva a unirse a ella por su cuenta.",
  "task": "Mira las redes. Haz que el portátil olvide la cafetería, y conéctalo a la red que tiene la **mejor** cerradura.",
  "key": "Fuerte no es seguro. Mira la cerradura, y haz que el ordenador olvide las redes abiertas.",
  "anatomy": [
   "todas las redes al alcance, con su cerradura y su señal",
   "¿a qué estoy conectado?",
   "olvídala",
   "ve a la correcta"
  ]
 },
 "a-harden": {
  "title": "Un ordenador difícil de robar",
  "body": "Reforzar significa: quitar todo lo que ayuda a un atacante y a nadie más. La mayor parte no cuesta nada y se hace en diez minutos, una vez.\n\n- Los **datos en reposo** están cifrados: BitLocker en el portátil, FileVault en el Mac. «En reposo» quiere decir los datos que están en un disco, a diferencia de los datos en camino.\n- **Una contraseña para el BIOS o UEFI**: si no, alguien arranca el ordenador desde una memoria y rodea tu Windows.\n- **Cambia todas las contraseñas predeterminadas** y el nombre o la contraseña del administrador predeterminado. Las contraseñas de todos los routers y cámaras del mundo están en una lista pública.\n- **Desactiva AutoRun y AutoPlay**: una memoria del aparcamiento no debe iniciar nada por su cuenta.\n- **Desactiva los servicios que no se usan.** Lo que no está en marcha no se puede atacar.\n- **Desactiva la cuenta de invitado.**\n\n## Contraseñas\n\nEl examen conoce cinco propiedades: **longitud**, **tipos de caracteres**, **unicidad**, **complejidad** y **caducidad**. La longitud gana a todo lo demás. Cuatro palabras al azar son mejores que `P@ssw0rd!`, que todo programa de ataque prueba en el primer segundo.\n\nAquí el examen y el consejo más reciente no son del todo iguales. Muchas empresas todavía hacen caducar las contraseñas cada 60 o 90 días, y el examen también. El instituto de normas estadounidense NIST aconseja lo contrario desde 2017, y sus reglas de 2025 son claras: al menos 15 caracteres si la contraseña va sola, ninguna mezcla obligatoria de caracteres, y un cambio solo si hay un motivo. La gente que tiene que cambiar cada 90 días elige `Summer2026!`, y luego `Autumn2026!`. Conoce las dos respuestas, y ten claro quién pregunta.\n\n## Cuentas\n\nLimita los **permisos**. Limita las **horas de inicio de sesión**: ¿por qué tendría que iniciar sesión la cuenta del almacén un domingo a las tres de la mañana? Bloquea una cuenta después de varios **intentos fallidos**. Haz que las cuentas de becarios y externos **caduquen** en su último día, porque nadie se acordará a tiempo. Y bloquea la pantalla a los pocos minutos.\n\n## Personas\n\nBloquea la pantalla cuando te levantes (`Windows + L`). Cierra la sesión en los ordenadores compartidos. No dejes nunca el portátil en el asiento de atrás. Mantén fuera de la vista los nombres, las direcciones y los números de los clientes (**PII**, información de identificación personal). Y usa un **gestor de contraseñas**: una frase fuerte para recordar, y un monstruo distinto para cada web."
 },
 "a-hours": {
  "title": "Una cuenta con horario de apertura",
  "body": "Tomas Weber trabaja en el almacén de lunes a viernes. Una empresa de escáneres ayuda allí hasta finales de enero y usa su ordenador de turno. Mara dice: «De noche nadie necesita esa cuenta. Y la del externo tiene que terminar sola, porque el 31 de enero yo estaré en una montaña».\n\n`net user` sabe hacer las dos cosas, y es una de las raras ocasiones en que el comando viejo es más corto que PowerShell. `/times:` pone las horas en que una cuenta puede iniciar sesión, y `/expires:` pone su último día. Con `/domain`, el cambio se hace en Active Directory.",
  "task": "Permite que `t.weber` inicie sesión solo de lunes a viernes entre las 06:00 y las 18:00. Haz que la cuenta `j.hale` caduque el 31 de enero de 2027.",
  "key": "Un horario y una fecha final te protegen de las cosas de las que nadie se acordará.",
  "anatomy": [
   "esta cuenta",
   "de lunes a viernes, de seis a seis",
   "y este es el último día, con el mes primero",
   "en Active Directory, no en este ordenador"
  ]
 },
 "a-sc-harden": {
  "title": "El portátil para la feria",
  "body": "Mañana este portátil estará tres días en una feria. Cientos de personas pasarán por delante, algunas lo tocarán, y una querrá conectar una memoria «solo un momento».\n\nAlguien lo ha preparado. Funciona, es rápido, y está abierto de par en par.",
  "key": "Reforzar no es añadir algo. Es quitar lo que solo ayuda a la persona equivocada.",
  "hint": "Cuatro puertas pequeñas, cuatro comandos pequeños. Mira primero cada una: Get-LocalUser, reg query, Get-Service, Get-NetConnectionProfile.",
  "goals": [
   "La cuenta de invitado está desactivada.",
   "AutoRun está desactivado para todos los tipos de unidad: el valor `NoDriveTypeAutoRun` en `HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer` es 255.",
   "El servicio `RemoteRegistry`, que aquí no necesita nadie, está detenido y deshabilitado.",
   "Windows trata la red como pública."
  ]
 },
 "a4-check": {
  "title": "Prueba de conocimientos: Cerraduras y cuentas",
  "q": [
   [
    "A menudo la gente entra en la sala de servidores detrás de un compañero sin enseñar su propia tarjeta. ¿Qué medida impide justo eso?",
    [
     "Un vestíbulo de control de acceso",
     "Bolardos en la entrada",
     "Videovigilancia",
     "Una contraseña más larga"
    ],
    "El cuarto pequeño con dos puertas deja entrar a las personas de una en una. Una cámara solo muestra después quién fue."
   ],
   [
    "¿Cuál de estas es autenticación multifactor de verdad?",
    [
     "Una tarjeta inteligente y un PIN",
     "Una contraseña y un PIN",
     "Una huella y una cara",
     "Dos contraseñas distintas"
    ],
    "Algo que tienes, y algo que sabes. Las otras son dos veces del mismo tipo."
   ],
   [
    "¿Qué segundo factor protege mejor contra una página de inicio de sesión falsa?",
    [
     "Una llave de seguridad de hardware",
     "Un código que llega por SMS",
     "Un código que llega por correo",
     "Una llamada de voz con un código"
    ],
    "La propia llave comprueba la dirección de la web, y en la equivocada no funciona."
   ],
   [
    "Una administradora recibe sus derechos altos solo durante dos horas, después de dar un motivo. ¿Cómo se llama esto?",
    [
     "Acceso Just-in-Time",
     "Inicio de sesión único",
     "Herencia",
     "Acceso de invitado"
    ],
    "Forma parte de la administración de accesos con privilegios (PAM)."
   ],
   [
    "Un correo con una lista de números de tarjetas de crédito se detiene automáticamente antes de salir de la empresa. ¿Qué sistema lo hizo?",
    [
     "DLP",
     "MDM",
     "SSO",
     "TACACS+"
    ],
    "Data loss prevention, prevención de pérdida de datos."
   ],
   [
    "¿Cuál es la idea de Zero Trust?",
    [
     "Cada acceso se comprueba, también desde dentro de la red",
     "El acceso es libre para todos los que están dentro del edificio",
     "Solo los administradores pueden trabajar con una contraseña",
     "El cortafuegos bloquea todo lo que viene de fuera"
    ],
    "El lugar de donde viene alguien no demuestra nada."
   ],
   [
    "Una usuaria tiene Change en el recurso compartido y Read en los permisos NTFS. ¿Qué puede hacer por la red?",
    [
     "Solo leer",
     "Cambiar archivos",
     "Nada",
     "Control total"
    ],
    "Gana el más estricto de los dos."
   ],
   [
    "¿Por qué un PIN de Windows Hello es más seguro de lo que parece?",
    [
     "Solo funciona en este dispositivo y abre una clave del TPM",
     "Microsoft lo comprueba en la nube en cada inicio de sesión",
     "Windows lo cambia automáticamente cada treinta días",
     "Es más largo que la mayoría de las contraseñas que usa la gente"
    ],
    "Quien lo sabe todavía necesita el portátil."
   ],
   [
    "Una memoria USB con datos de clientes debe estar cifrada, y poder leerse con una contraseña en cualquier ordenador con Windows. ¿Qué usas?",
    [
     "BitLocker To Go",
     "EFS",
     "El atributo oculto",
     "Un permiso de recurso compartido"
    ],
    "EFS está atado a una cuenta, y la memoria viaja."
   ],
   [
    "Los archivos de un usuario están cifrados con EFS. Se elimina su cuenta local. ¿Qué pasa con los archivos?",
    [
     "Sin un certificado exportado, nadie puede leerlos ya",
     "Se descifran automáticamente cuando se elimina la cuenta",
     "Cualquier miembro del grupo Administradores puede leerlos todavía",
     "Van a la papelera de reciclaje y se quedan allí 30 días"
    ],
    "La clave pertenece a la cuenta."
   ],
   [
    "Los documentos y el escritorio de todos los usuarios deben estar en el servidor, sin que los usuarios lo noten. ¿Qué función lo hace?",
    [
     "La redirección de carpetas",
     "Una carpeta particular",
     "Un script de inicio de sesión",
     "Los atributos de archivo"
    ],
    "Se ajusta con una directiva de grupo."
   ],
   [
    "Una tienda pequeña con cinco personas y sin servidor quiere la wifi más segura. ¿Qué configuras?",
    [
     "WPA3 Personal con una contraseña larga",
     "WPA2 con TKIP y un SSID oculto",
     "WPA3 Enterprise con un servidor RADIUS",
     "Una red abierta con filtrado de MAC"
    ],
    "Enterprise necesitaría un servidor que conozca las cuentas."
   ],
   [
    "Los administradores inician sesión en los switches, y para cada comando hay que comprobar si pueden usarlo. ¿Qué protocolo encaja?",
    [
     "TACACS+",
     "RADIUS",
     "TKIP",
     "Kerberos"
    ],
    "Puede permitir comandos sueltos, usa TCP, y cifra toda la conversación."
   ],
   [
    "Un router ofrece «WPA2 TKIP» y «WPA2 AES». ¿Cuál eliges?",
    [
     "WPA2 AES",
     "WPA2 TKIP",
     "Los dos, da igual",
     "Ninguno, mejor una red abierta"
    ],
    "TKIP está anticuado y frena la red."
   ],
   [
    "Un becario se queda hasta el 31 de agosto. ¿Qué evita que la cuenta quede olvidada?",
    [
     "Una fecha de caducidad para la cuenta",
     "Una contraseña más larga",
     "Un bloqueo después de cinco intentos",
     "Un bloqueo de pantalla"
    ],
    "Ponla el primer día, y el calendario hace el resto."
   ],
   [
    "¿Por qué desactivas AutoRun?",
    [
     "Para que una memoria no inicie un programa por su cuenta",
     "Para que el ordenador tarde menos en arrancar",
     "Para que las actualizaciones no se instalen durante el trabajo",
     "Para que nadie pueda copiar archivos a una memoria"
    ],
    "Una memoria perdida en el aparcamiento es un truco viejo y con mucho éxito."
   ],
   [
    "Alguien arranca un portátil desde una memoria USB y lee el disco. ¿Qué DOS medidas juntas lo evitan mejor?",
    [
     "Una contraseña de UEFI y el cifrado de la unidad",
     "Un protector de pantalla y una cuenta de invitado",
     "Un antivirus y un proxy",
     "Un SSID oculto y una VPN"
    ],
    "La primera dificulta arrancar desde la memoria, y la segunda hace que el disco sea ilegible."
   ],
   [
    "¿Cuál es la propiedad más importante de una buena contraseña?",
    [
     "Su longitud",
     "Un carácter especial al final",
     "Que lleve una mayúscula",
     "Que cambie cada semana"
    ],
    "Cada carácter de más multiplica el trabajo del atacante."
   ]
  ]
 }
};
