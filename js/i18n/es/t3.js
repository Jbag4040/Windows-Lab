/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t3, es. The fields are explained at fill() in js/i18n.js.
export default {
 "r-token": {
  "title": "Eres una lista de números",
  "body": "Cuando inicias sesión, Windows comprueba tu contraseña una vez y no vuelve a pensar nunca más en tu nombre. En su lugar te entrega una credencial, llamada **token de acceso** (access token). En la credencial hay números, llamados SID: uno para ti y uno para cada grupo al que perteneces. Cada vez que abres un archivo, inicias un programa o detienes un servicio, Windows compara tu credencial con una lista que lleva el objeto y busca una coincidencia. Ese es todo el modelo de seguridad, y es rápido porque compara números, no nombres.\n\nDe ahí salen tres consecuencias, y cada una explica un misterio con el que hay gente que convive durante años.\n\n- **Cambiar el nombre de una cuenta no cambia nada.** El nombre es una etiqueta para humanos. El número se queda, y con él todos los permisos.\n- **Eliminar una cuenta y crearla otra vez con el mismo nombre no le devuelve el acceso.** La cuenta nueva tiene un número nuevo. Para las cerraduras es un extraño que casualmente resulta familiar.\n- **Los cambios de grupo necesitan un nuevo inicio de sesión.** La credencial se imprime al iniciar sesión. Si Mara te añade a un grupo a las diez, tu credencial de las ocho no lo sabe. Cierra la sesión, iníciala, y funciona. Esta sola frase cierra una cantidad notable de tickets de soporte.\n\nHay un truco más en la credencial. Si eres administrador, Windows imprime **dos** al iniciar sesión: una completa y una débil. Tú llevas la débil. La fuerte se queda en el cajón hasta que la pides, y esa petición es la ventana que todo el mundo cierra con un clic sin leerla. Nosotros la leeremos."
 },
 "t3-whoami": {
  "title": "Lee tu propia credencial",
  "body": "`whoami` imprime tu cuenta como DOMINIO\\nombre. `whoami /groups` imprime los grupos de tu credencial, y `whoami /priv` tus privilegios, los derechos a hacer cosas especiales como apagar la máquina.\n\nMira con atención la línea `BUILTIN\\Administrators` de la lista de grupos. Su atributo dice **Group used for deny only**. Significa: eres administrador, pero esta ventana lleva tu credencial débil, y el grupo solo cuenta en tu contra. La última línea, el **Mandatory Level**, lo dice más claro. `Medium` es una ventana normal y `High` es una con privilegios elevados. Cuando un comando falla con «Access is denied» aunque seas administrador, este es el primer sitio donde mirar.",
  "task": "Imprime el nombre de tu cuenta, después los grupos de tu credencial, después tus privilegios.",
  "key": "Deny only significa: la llave es tuya, pero está en el cajón.",
  "linux": "`whoami /groups` es `id`. La diferencia entre Medium y High es la diferencia entre tú y `sudo`."
 },
 "t3-elevate": {
  "title": "Ejecutar como administrador",
  "body": "Cambiar el sistema requiere la credencial fuerte, y una ventana que ya está abierta no se puede ascender. En su lugar abres una **ventana nueva con privilegios elevados**. Desde PowerShell, el comando es `Start-Process pwsh -Verb RunAs`. Windows pide confirmación (es el Control de cuentas de usuario, UAC), y el título de la ventana nueva empieza por la palabra **Administrator**.\n\nTrabaja con privilegios elevados solo mientras los necesites, y cierra después la ventana con `exit`. El motivo no es la cortesía. Todo lo que inicias desde una ventana elevada queda también elevado, incluido lo que no querías iniciar. En esta lección, mira primero cómo falla el comando. Un error que has provocado a propósito se reconoce fácilmente más adelante.",
  "task": "Intenta reiniciar el servicio `Spooler` en tu ventana normal y lee el error. Después abre una ventana con privilegios elevados, reinicia allí el servicio y sal de la ventana con `exit`.",
  "key": "Mira la barra de título: ¿dice Administrator?",
  "linux": "Linux eleva un comando con `sudo`. Windows, por tradición, eleva una ventana entera. Windows 11 tiene ya su propio `sudo`, pero viene desactivado.",
  "anatomy": [
   "inicia un programa",
   "un PowerShell nuevo",
   "como administrador: esto provoca la pregunta de UAC"
  ]
 },
 "t3-users": {
  "title": "Cuentas locales",
  "body": "Cada ordenador con Windows tiene su propia pequeña lista de cuentas, incluso cuando pertenece a un dominio. `Get-LocalUser` la muestra. Casi siempre verás `Administrator` y `Guest`, las dos deshabilitadas en una estación de trabajo, y así debe ser.\n\n`New-LocalUser` crea una cuenta. Rechaza una contraseña escrita en texto plano, porque quiere un **SecureString**. En la vida real la escribes cuando te la piden: `$pw = Read-Host -AsSecureString`. En los scripts de un laboratorio verás `ConvertTo-SecureString 'text' -AsPlainText -Force`, y la palabra **Force** está ahí para que te sientas un poco culpable. Una cuenta nueva no es miembro de ningún grupo, así que no puede hacer gran cosa. Para quien se va, **primero deshabilitar y más tarde eliminar**: una cuenta deshabilitada puede volver con todo lo que tenía, una eliminada no.",
  "task": "Crea el usuario local `kiosk` con una contraseña de al menos 8 caracteres y la descripción `Front desk`. Después asegúrate de que la cuenta `labtech` está habilitada, y lista todos los usuarios locales.",
  "key": "Primero deshabilitar, más tarde eliminar.",
  "linux": "`Get-LocalUser` lee lo que guarda `/etc/passwd`, `New-LocalUser` es `useradd`, y `Disable-LocalUser` es `usermod -L`.",
  "anatomy": [
   "empaqueta la contraseña",
   "crea la cuenta con ella",
   "y di para qué existe"
  ]
 },
 "t3-groups": {
  "title": "Los grupos llevan los derechos",
  "body": "Los derechos pertenecen a los grupos, y las personas pertenecen a grupos. Si das un permiso directamente a una persona, tendrás que acordarte cuando cambie de puesto, y no te acordarás. Los grupos integrados cubren casi todo: `Users` para el trabajo normal, `Remote Desktop Users` para iniciar sesión desde lejos, `Event Log Readers` para quienes solo miran.\n\nEl grupo `Administrators` merece una inspección regular, porque ahí es donde se esconde la comodidad. Alguien tuvo que instalar una vez un controlador de impresora, y tres años después la recepción sigue siendo dueña de la máquina. `Get-LocalGroupMember Administrators` tarda dos segundos. El principio que hay detrás tiene nombre, **mínimo privilegio** (least privilege): cada cuenta recibe lo que su trabajo necesita, y nada más.",
  "task": "Mira los miembros de `Administrators`. La cuenta `kiosk` no debe estar ahí: quítala. Después añádela a `Remote Desktop Users`, para que el servicio de asistencia pueda ayudar desde lejos.",
  "key": "Mira primero en Administrators. Ahí viven los favores antiguos.",
  "linux": "`Administrators` es lo que `sudo` o `wheel` es en Linux. `Add-LocalGroupMember` es `usermod -aG`."
 },
 "r-acl": {
  "title": "La lista que hay en cada puerta",
  "body": "Cada archivo y cada carpeta de un disco de Windows lleva una lista. Su nombre correcto es **lista de control de acceso** (access control list) o ACL, y cada línea tiene tres partes: quién, qué, y permitir o denegar. Cuando abres la puerta, Windows compara los números de tu credencial con las líneas de la lista. Eso es todo. No hay criterio, no hay contexto y no hay «pero es que es urgente».\n\nCompáralo con los permisos clásicos de Linux, donde un archivo tiene un dueño, un grupo y todos los demás, nueve bits en total. Una lista de Windows puede ser tan larga como quieras. Puedes escribir que Finanzas puede cambiar los archivos, que los auditores pueden leerlos y que un contratista concreto no puede ninguna de las dos cosas. El precio de esa libertad es que las listas se alargan, y las listas largas no las lee nadie.\n\nDos reglas las mantienen cortas. La primera es la **herencia**: un archivo nuevo copia la lista de la carpeta en la que nace, así que los permisos se ponen en las carpetas, arriba del todo, y los archivos sueltos se dejan en paz. En la salida de `icacls` reconoces las líneas heredadas por la marca `(I)`. La segunda regla es conceder a grupos, nunca a personas.\n\nY luego está **denegar**. Una línea que deniega gana siempre a una que permite. Parece una herramienta cómoda y casi siempre es una trampa, porque se aplica a todos aquellos cuya credencial coincide, y uno de tus grupos puede coincidir de una forma en la que no habías pensado. Ha habido administradores que se han cerrado sus propias carpetas con un solo `Deny Everyone`. Si alguien no debe tener acceso, la solución limpia casi nunca es prohibirlo. Es dejar de permitirlo.\n\n## Las letras\n\n- `F` acceso total, incluido cambiar la propia lista\n- `M` modificar: leer, escribir, eliminar\n- `RX` leer y ejecutar\n- `R` solo leer\n- `W` solo escribir\n- `(OI)(CI)` la línea se transmite a los archivos (object inherit) y a las carpetas (container inherit) de debajo"
 },
 "t3-icacls": {
  "title": "Lee la lista",
  "body": "`icacls` seguido de una ruta imprime la lista de acceso, una línea por entrada: la cuenta, dos puntos y los derechos entre paréntesis. `HARBORPINE\\GG-Sales:(OI)(CI)(M)` significa que el grupo GG-Sales puede modificar todo lo que hay aquí, y que los archivos y carpetas de debajo lo heredan. Una línea con `(I)` viene heredada de arriba, así que no puedes cambiarla aquí, solo donde se puso.\n\nEn PowerShell la misma información llega como objetos: `(Get-Acl C:\\Data\\Projects).Access`. Es más para leer y mejor para filtrar, por ejemplo cuando buscas todas las carpetas que conceden algo a `Everyone`. Para un vistazo rápido, quienes administran siguen recurriendo a `icacls`, porque imprime mucha verdad en cuatro líneas.",
  "task": "Lee la lista de `C:\\Data\\Projects` con `icacls`, después la lista del archivo `plan.txt` que hay dentro, y encuentra las líneas heredadas. Después lee la carpeta con `(Get-Acl ...).Access`.",
  "key": "(I) significa: no lo arregles aquí, arréglalo arriba.",
  "linux": "`icacls` solo es `ls -l` y `getfacl` en uno. No hay nueve bits, solo la lista."
 },
 "t3-grant": {
  "title": "Cambia la lista",
  "body": "`icacls PATH /grant ACCOUNT:RIGHTS` añade una línea, y `/remove ACCOUNT` quita todas las líneas de una cuenta. En una carpeta, escribe las marcas de herencia delante de la letra, o los archivos nuevos no recibirán el permiso: `/grant \"HARBORPINE\\GG-Sales:(OI)(CI)M\"`.\n\nLas comillas importan en PowerShell. Sin ellas intenta **ejecutar** lo que hay entre los paréntesis, y el mensaje de error que aparece no tiene nada que ver con permisos. Da `M` a quien trabaja con los archivos. `F` no es «un poco más». Incluye el derecho a cambiar la lista, y con él el derecho a dejarte fuera.",
  "task": "En `C:\\Data\\Projects`, Priya (`p.nair`) tiene acceso total como persona. Quita su entrada, y da al grupo `HARBORPINE\\GG-Sales` el derecho a modificar, heredado por todo lo de debajo.",
  "key": "Da M a los grupos. El acceso total es una llave maestra, no un favor.",
  "linux": "`/grant` es `setfacl -m`, y `(OI)(CI)` es lo que hace `setfacl -d`: el valor por defecto para todo lo nuevo.",
  "anatomy": [
   "en esta carpeta",
   "añade una entrada",
   "para este grupo",
   "los archivos y carpetas de debajo la heredan",
   "modificar"
  ]
 },
 "r-secrets": {
  "title": "Por qué a nadie le gustan las contraseñas",
  "body": "Una contraseña es un invento extraño. Pide a las personas que hagan bien justo lo que hacen mal, recordar algo sin sentido, y las castiga si lo apuntan. Así que hacen lo que hace todo el mundo. Toman el nombre del perro, le ponen una mayúscula delante y un signo de exclamación detrás, y lo usan en once sitios.\n\nDurante mucho tiempo, la respuesta de los expertos fue ponerlo más difícil: caracteres especiales, una nueva cada treinta días. No sirvió. La gente escribía `Summer2026!` en junio y `Autumn2026!` en septiembre, y los atacantes también lo sabían. Hoy el consejo del instituto de normas estadounidense NIST y de muchos otros se ha dado la vuelta. **La longitud gana a la complejidad.** No obligues a nadie a cambiar una contraseña sin motivo. Y compara las contraseñas nuevas con las listas de las robadas.\n\nUna frase de cuatro palabras al azar es fácil de recordar y muy larga de adivinar. Mejor aún, deja que un **gestor de contraseñas** las invente y las recuerde, una para cada sitio. Entonces una contraseña robada abre una puerta y no once.\n\nEl paso más grande es la segunda prueba. Algo que sabes te lo pueden robar sin que te des cuenta. Algo que **tienes**, un teléfono o una llavecita en el llavero, lo echas de menos enseguida. Y la generación más nueva, las **passkeys**, prescinde del secreto por completo: tu dispositivo demuestra quién es, y no queda nada que puedas escribir en la página equivocada.\n\nQuien administra tiene un deber más. Eres la persona a la que le piden contraseñas y la que pone las primeras. No le pidas nunca a nadie la suya, para que nadie se acostumbre a que se la pidan. No pongas nunca una en un ticket, un correo o un script. Y ten tú dos cuentas: una para leer el correo y otra para las llaves del edificio."
 },
 "t3-owner": {
  "title": "El archivo que no es de nadie",
  "body": "Cada archivo tiene un **propietario**. Normalmente es la persona que lo creó, y el propietario tiene siempre un derecho especial: cambiar la lista de permisos, aunque la lista no diga nada de él. Cuando se elimina la cuenta del propietario, queda un número, `S-1-5-21-...`, y una carpeta que nadie puede abrir. Ni siquiera hay un administrador en la lista.\n\nUn administrador no puede mirar dentro sin más, pero sí puede **tomar posesión**. Es un acto deliberado, y queda escrito en el registro. `takeown /f PATH /r` toma la carpeta y todo lo que contiene. Después, como propietario, puedes escribir una lista nueva con `icacls`. Dos pasos, siempre en este orden: primero poseer, luego abrir.",
  "task": "La carpeta `C:\\Data\\Handover` pertenece a una cuenta que ya no existe. Intenta listarla. Después toma posesión, da a `BUILTIN\\Administrators` acceso total (heredado por todo lo de debajo), y lee `supplier-list.txt`.",
  "key": "Cerrado por una cuenta eliminada: primero takeown, después icacls.",
  "linux": "`chown -R`, con la diferencia de que root no lo necesita para leer. Un administrador de Windows tiene que pedirlo, y deja huella.",
  "anatomy": [
   "hazte propietario de esta carpeta",
   "y de todo lo que contiene",
   "después cambia la lista",
   "y deja entrar a los administradores"
  ]
 },
 "t3-sid": {
  "title": "El número detrás del nombre",
  "body": "Windows no conoce a nadie por su nombre. Cuando se crea una cuenta, recibe un **SID**, un identificador de seguridad, y ese número es lo que figura en todas las listas de permisos. El nombre es solo una etiqueta encima. Por eso puedes cambiar el nombre de una cuenta sin perder nada, y por eso una cuenta eliminada no vuelve si creas otra con el mismo nombre. Para Windows es un extraño que casualmente se llama igual.\n\nAlgunos números son iguales en todas partes. Un SID que termina en `-500` es siempre el administrador integrado, aunque alguien lo haya rebautizado como `Gandalf`. `S-1-5-18` es el propio sistema, y `S-1-1-0` es todo el mundo. `whoami /user` muestra tu propio número, y `Get-LocalUser` tiene una propiedad `SID`.",
  "task": "Muestra tu propio SID con `whoami`. Después lista las cuentas locales con sus SID, y escribe el **nombre** de la cuenta cuyo número termina en `-500` en `C:\\Logs\\admin-500.txt`.",
  "key": "Los nombres son etiquetas. -500 es el administrador, se llame hoy como se llame.",
  "linux": "El identificador de usuario, `uid`, cumple la misma función, y `0` es tan famoso como `-500`. El SID es más largo porque tiene que ser único en toda la empresa.",
  "anatomy": [
   "las cuentas de este ordenador",
   "con su identidad real"
  ]
 },
 "t3-copyacl": {
  "title": "Una cerradura para dos puertas",
  "body": "El año nuevo necesita una carpeta nueva, y debe tener exactamente los permisos de la antigua. Podrías leer la lista antigua y escribirla otra vez. O dejar que una carpeta se lo cuente a la otra.\n\n`Get-Acl` devuelve la lista completa de permisos como un objeto. `Set-Acl` toma un objeto así y lo escribe en algún sitio. Con una tubería en medio, copias la cerradura de una puerta a otra. Es también la copia de seguridad más sencilla de una lista: antes de un cambio arriesgado, guárdala en una variable, `$before = Get-Acl PATH`, y si te arrepientes del cambio, devuélvela.",
  "task": "Copia los permisos de `C:\\Data\\Offers-2026` a `C:\\Data\\Offers-2027`, y demuestra con `icacls` que las dos listas son iguales.",
  "key": "Get-Acl | Set-Acl copia una cerradura. Guarda la antigua en una variable antes de cambiarla.",
  "linux": "`getfacl old | setfacl --set-file=- new`. La misma idea, con textos.",
  "anatomy": [
   "lee la lista de esta carpeta",
   "y escríbela en aquella"
  ]
 },
 "t3-sc-newdesk": {
  "title": "Escenario: Un ordenador compartido para la recepción",
  "body": "La recepción recibe esta estación de trabajo durante una semana. Tres compañeras se turnarán, así que Mara quiere una cuenta local llamada `frontdesk`. «Escriben la lista de visitas en `C:\\Data\\Visitors`», dice. «No instalan software, y no leen nada más de ahí. Y por favor, crea primero el grupo. El mes que viene habrá una segunda cuenta, y no quiero hacer esto otra vez».",
  "key": "Los derechos al grupo, las personas al grupo. La segunda persona es entonces un solo comando.",
  "hint": "Grupo, usuario, pertenencia, carpeta, permiso. En ese orden no hay que hacer nada dos veces.",
  "goals": [
   "Crea el grupo local `Visitors-Edit`.",
   "Crea el usuario local habilitado `frontdesk` y ponlo en el grupo.",
   "Crea la carpeta `C:\\Data\\Visitors` y deja que el grupo la modifique, incluido todo lo que se cree allí más adelante.",
   "`frontdesk` no debe ser administrador."
  ]
 },
 "t3-sc-denied": {
  "title": "Escenario: Acceso denegado",
  "body": "Daniel trabaja en Finanzas, y Finanzas puede modificar `C:\\Data\\Payroll`. Todos los demás de su departamento pueden abrir la carpeta. Él no. «Llevo cuatro años en el grupo», dice, y tiene razón.\n\nYa que estás ahí, mira también el resto de la lista. Esta carpeta contiene sueldos.",
  "key": "Cuando un miembro del grupo es el único que se queda fuera, busca una denegación.",
  "hint": "Busca la palabra DENY. Una línea de la lista gana a todas las demás.",
  "goals": [
   "Encuentra la entrada que deja fuera a Daniel y quítala.",
   "Daniel puede modificar los archivos otra vez, a través de su grupo y sin una entrada propia.",
   "Quita el acceso a todos los que no pertenecen a Finanzas ni a los administradores."
  ]
 },
 "t3-sc-intern": {
  "title": "Escenario: El becario se ha ido",
  "body": "En verano, un becario trabajó seis semanas en este ordenador, con una cuenta local llamada `intern`. Se fue en septiembre. La cuenta no. «Era muy bueno», dice Mara, «y fue administrador un día, en julio, por culpa de una impresora».\n\nSu carpeta `C:\\Data\\Intern` contiene un plan que el equipo quiere seguir usando.",
  "key": "Deshabilitar, sacar de los grupos, entregar los archivos. En este orden, y las tres cosas.",
  "hint": "Hay tres sitios que lo conocen: la lista de cuentas, los grupos y la lista de la carpeta.",
  "goals": [
   "La cuenta `intern` ya no se puede usar, pero sigue existiendo.",
   "No es miembro de ningún grupo que dé derechos: `Administrators` y `Remote Desktop Users`.",
   "El grupo `HARBORPINE\\GG-IT` puede cambiar los archivos de `C:\\Data\\Intern`, también los que se creen más adelante.",
   "La entrada del propio becario se ha quitado de la carpeta."
  ]
 },
 "t3-check": {
  "title": "Prueba de conocimientos: Usuarios y permisos",
  "q": [
   [
    "Eres administrador, pero `Stop-Service` dice «Access is denied». ¿Cuál es el motivo más probable?",
    [
     "La ventana no tiene privilegios elevados",
     "El servicio está dañado",
     "Tu contraseña ha caducado",
     "El servicio pertenece a otro usuario"
    ],
    "Una ventana normal lleva el token débil. `whoami /groups` muestra Administrators como «used for deny only»."
   ],
   [
    "Mara ha añadido a un usuario a un grupo, pero sigue sin tener acceso. ¿Qué hace primero el usuario?",
    [
     "Cerrar la sesión y volver a iniciarla",
     "Reiniciar el servidor",
     "Cambiar la contraseña",
     "Esperar 24 horas"
    ],
    "Los grupos se escriben en el token al iniciar sesión. El token antiguo no conoce el grupo nuevo."
   ],
   [
    "¿Qué significa la marca `(I)` en la salida de `icacls`?",
    [
     "La entrada se hereda de una carpeta superior",
     "La entrada está inactiva",
     "La entrada se aplica a Internet",
     "La entrada no es válida"
    ],
    "Las entradas heredadas se cambian donde se pusieron, no aquí."
   ],
   [
    "Un usuario tiene una entrada que permite, a través de un grupo, y otra que deniega, como persona. ¿Qué pasa?",
    [
     "El acceso se rechaza, porque denegar gana",
     "El acceso se concede, porque el grupo es más grande",
     "Gana la entrada más reciente",
     "Windows pregunta a un administrador"
    ],
    "Denegar gana a permitir. Por eso esas entradas rara vez son la solución limpia."
   ],
   [
    "Un departamento debe poder escribir en una carpeta. ¿Qué entrada es correcta?",
    [
     "`\"HARBORPINE\\GG-Sales:(OI)(CI)M\"`",
     "`\"HARBORPINE\\GG-Sales:F\"`",
     "`\"Everyone:(OI)(CI)M\"`",
     "`\"HARBORPINE\\GG-Sales:R\"`"
    ],
    "Modificar basta para el trabajo diario, el grupo es el titular adecuado, y `(OI)(CI)` hace que los archivos nuevos lo hereden."
   ],
   [
    "Una persona deja la empresa el viernes. ¿Qué haces el viernes con la cuenta?",
    [
     "Deshabilitarla",
     "Eliminarla",
     "Cambiarle el nombre",
     "Dársela a quien la sustituya"
    ],
    "Con una cuenta deshabilitada no se puede iniciar sesión, y conserva su número y su acceso por si hay que recuperar algo."
   ],
   [
    "Una carpeta pertenece a una cuenta eliminada, y ni siquiera un administrador puede abrirla. ¿Cuál es el orden correcto?",
    [
     "Primero `takeown`, después `icacls /grant`",
     "Primero `icacls /grant`, después `takeown`",
     "Primero `del`, después `md`",
     "Primero reiniciar, después `dir`"
    ],
    "Solo el propietario puede escribir una lista nueva. Así que primero hazte propietario."
   ],
   [
    "Eliminas la cuenta local `kiosk` y creas otra con el mismo nombre. ¿Tiene los permisos antiguos?",
    [
     "No, porque tiene un SID nuevo",
     "Sí, porque el nombre es el mismo",
     "Sí, pero solo después de reiniciar",
     "No, porque los nombres solo se pueden usar una vez"
    ],
    "Los permisos se dan al número, y no al nombre."
   ],
   [
    "¿Cuál es un primer paso sensato antes de cambiar una lista de permisos complicada?",
    [
     "Guardar la antigua: `$before = Get-Acl PATH`",
     "Dar a `Everyone` acceso total de momento",
     "Reiniciar el ordenador",
     "Eliminar todas las entradas"
    ],
    "Así `Set-Acl` puede devolverla si algo sale mal."
   ]
  ]
 }
};
