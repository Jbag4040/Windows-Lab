/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s11, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s11-hybrid": {
  "title": "La otra mitad de la empresa está en otra parte",
  "body": "En algún momento de los últimos años, sacaron del edificio el servidor de correo de Harborpine. Nadie dio un discurso. Los buzones, los calendarios, Teams y los documentos compartidos viven ahora en **Microsoft 365**, en centros de datos que nunca visitarás, y sus cuentas viven en **Microsoft Entra ID**, que hasta 2023 se llamaba Azure AD. Los compañeros mayores siguen diciendo Azure AD. También la mayoría de los artículos que encontrarás.\n\nHarborpine es **híbrida**, como la mayoría de las empresas de su edad. Cada persona sigue teniendo una cuenta en Active Directory, en DC01. Un pequeño programa llamado Entra Connect copia las cuentas a la nube cada treinta minutos. La copia tiene una dirección, y esa dirección explica la mitad de los tickets raros de este capítulo: **el nombre, el departamento y la directiva de contraseñas pertenecen a Active Directory, y la nube solo los muestra**. Si intentas cambiar en la nube un nombre sincronizado, recibes un mensaje de error con las palabras «on-premises mastered». No está roto. Estás en el extremo equivocado de la tubería.\n\nAlgunas cosas, sin embargo, existen solo en la nube, y nadie puede cambiarlas en DC01: las **licencias**, los buzones, los métodos del segundo factor, y las sesiones abiertas de una persona. De ahí sale una regla práctica para los primeros diez segundos de un ticket. Quién *es* alguien: Active Directory. Qué *puede usar* alguien: la nube.\n\nPodrías hacer todo esto con el ratón, en los centros de administración, y para un solo clic está perfectamente bien. Pero los centros de administración se rediseñan más a menudo que la cocina de la oficina, y los comandos permanecen. En este capítulo usas dos módulos: **Microsoft Graph** para las cuentas, y **Exchange Online** para los buzones."
 },
 "s11-connect": {
  "title": "Pide permiso, y di cuál",
  "body": "Antes de poder preguntarle nada a la nube, inicias sesión en ella. `Connect-MgGraph` abre la sesión, y quiere saber algo que ningún otro comando de este curso te ha preguntado: **¿qué permisos necesitas?** Se llaman **ámbitos** (scopes), y tienen este aspecto: `User.Read.All`. Aunque seas el administrador más poderoso de la empresa, esta sesión solo puede hacer lo que has pedido. Eso no es burocracia. Una sesión que solo puede leer no puede eliminar a nadie por accidente.\n\n`Get-MgContext` muestra quién eres y qué ámbitos tienes. Si más tarde un comando responde «Insufficient privileges», casi siempre falta un ámbito y no un rol: conéctate otra vez y nómbralo. Los ámbitos de las dos llamadas se suman.",
  "task": "Conéctate a Graph con el único ámbito `User.Read.All`. Mira tu sesión con `Get-MgContext`, y después lista todos los usuarios.",
  "key": "Pide el ámbito más pequeño que haga el trabajo. Siempre puedes volver a pedir.",
  "linux": "El mismo módulo funciona en PowerShell sobre Linux, letra por letra.",
  "anatomy": [
   "inicia sesión en la nube",
   "esta sesión puede leer todos los usuarios, y nada más"
  ]
 },
 "s11-find": {
  "title": "Un usuario, y las columnas vacías",
  "body": "`Get-MgUser -UserId p.nair@harborpine.example` encuentra a una persona por su nombre de inicio de sesión, que en la nube parece una dirección de correo y se llama **nombre principal de usuario** (UPN). Después viene la trampa que le ha costado una tarde a todo administrador: pides `AccountEnabled`, y la columna está **vacía**. No es false. Está vacía. Graph envía por defecto solo un puñado de propiedades, y el resto queda en blanco sin ningún aviso.\n\nAsí que nombra lo que necesitas, dos veces: `-Property` se lo pide al servidor, y `Select-Object` lo muestra. Los filtros se escriben en el idioma de Graph, que no es el idioma de PowerShell: `-Filter \"department eq 'Sales'\"`, sin guion delante de `eq`, y con comillas simples dentro de las dobles.",
  "task": "Conéctate con `User.Read.All`. Muestra `DisplayName`, `AccountEnabled` y `UsageLocation` de Priya (`p.nair@harborpine.example`), y después encuentra a todas las personas del departamento `Sales` con un `-Filter`.",
  "key": "En Graph, una columna vacía suele significar que no la pediste.",
  "anatomy": [
   "el nombre de inicio de sesión",
   "pide estas al servidor",
   "y muéstralas"
  ]
 },
 "s11-licence": {
  "title": "Sin licencia, no hay buzón",
  "body": "«Outlook dice que no encuentra mi buzón». Antes de tocar Outlook, mira la licencia. En Microsoft 365, una persona sin licencia tiene una cuenta, un nombre y un cargo, y nada más. `Get-MgSubscribedSku` muestra lo que ha comprado la empresa. Cada producto es un **SKU**, y su nombre corto es un acertijo: `SPE_E3` es Microsoft 365 E3. Compara `ConsumedUnits` con `PrepaidUnits.Enabled`, porque no puedes repartir lo que no se ha comprado.\n\n`Set-MgUserLicense` da y quita en una sola llamada, e insiste en las dos listas, aunque una esté vacía: `-RemoveLicenses @()`. Y tiene una segunda trampa: Microsoft no vende todos los servicios en todos los países, así que una cuenta necesita primero una **ubicación de uso**. Las cuentas que vienen de Active Directory a menudo no la tienen. `Update-MgUser -UsageLocation US` la establece.",
  "task": "Tomas Weber (`t.weber`) no tiene buzón. Conéctate con `User.ReadWrite.All` y `Organization.Read.All`, comprueba que queda una licencia `SPE_E3`, pon su ubicación de uso en `US`, y asigna la licencia.",
  "key": "Primero la ubicación de uso, después la licencia, y entonces el buzón aparece solo.",
  "anatomy": [
   "para esta persona",
   "da esta",
   "y no quites nada (la lista vacía es obligatoria)"
  ]
 },
 "s11-mfa": {
  "title": "Un teléfono nuevo",
  "body": "El segundo factor es la mejor idea de los últimos veinte años en este campo, y produce un nuevo tipo de ticket: «Tengo un teléfono nuevo, y el código llega al antiguo. El antiguo está en un cajón. En casa de mi exmarido». La persona conoce la contraseña y aun así no puede entrar.\n\n`Get-MgUserAuthenticationMethod` lista todo lo que una cuenta puede usar para demostrar quién es. Quitas el **único** método que se ha perdido, y la persona registra el teléfono nuevo en el próximo inicio de sesión. No lo quites todo, y no apagues el segundo factor «solo por hoy». Y como esta es exactamente la llamada que haría un atacante, la regla del capítulo sobre Active Directory cuenta aquí el doble: **devuelve la llamada al número del directorio**, o mira una cara.",
  "task": "Daniel (`d.okafor`) se presentó en tu mesa con su teléfono nuevo. Conéctate con `UserAuthenticationMethod.ReadWrite.All`, lista sus métodos, y quita la antigua aplicación **Authenticator**. Su número de teléfono se queda.",
  "key": "Quien quiere que le quiten un segundo factor o tiene mala suerte o es un atacante. Averigua cuál de las dos cosas antes de teclear.",
  "anatomy": [
   "el comando más largo de este curso",
   "para esta persona",
   "este único teléfono"
  ]
 },
 "s11-signin": {
  "title": "¿Dónde estaba yo anoche?",
  "body": "Cada inicio de sesión deja una línea: quién, cuándo, con qué programa, desde qué dirección y qué país, y si funcionó. `Get-MgAuditLogSignIn` las lee, y necesita el ámbito `AuditLog.Read.All`. Un código de error `0` significa éxito, y eso es fácil de leer al revés cuando estás cansado.\n\n¿Qué buscas? No simplemente un país extranjero, porque la gente viaja. Buscas cosas que no encajan entre sí: Portland a las ocho y otro continente a las nueve. Varias contraseñas erróneas y después una correcta. Y lo miras **antes** de preguntar a la persona, para poder hacer una buena pregunta: «¿Ha estado en el extranjero esta mañana?» en lugar de «¿Ha notado algo?».\n\nAlgunos valores van empaquetados dentro de otros. El país está en `Location`, y el código está en `Status`. Una columna calculada los saca: `@{ n = 'Country'; e = { $_.Location.CountryOrRegion } }`.",
  "task": "Conéctate con `AuditLog.Read.All`. Guarda los inicios de sesión de Sofia (`s.brandt@harborpine.example`) en `C:\\Reports\\signins.csv`, con las columnas `CreatedDateTime`, `IPAddress`, `Country` y `Error`.",
  "key": "El código de error 0 es un éxito. Busca lo que no encaja.",
  "anatomy": [
   "solo sus inicios de sesión",
   "una columna con un valor de dentro"
  ]
 },
 "s11-mailbox": {
  "title": "El buzón que no es de nadie",
  "body": "`invoices@harborpine.example` no es una persona. Es un **buzón compartido**: una dirección, un buzón y ninguna contraseña, y varias personas lo abren junto al suyo. Hasta 50 GB no necesita licencia. Las empresas que no lo saben crean en su lugar una cuenta normal, dan la contraseña a cinco personas, y desde entonces tienen un segundo problema.\n\nLos comandos viven en el otro módulo, así que necesitas una segunda conexión: `Connect-ExchangeOnline`. Después hay **dos** permisos, y todo el mundo olvida el segundo. `Add-MailboxPermission … -AccessRights FullAccess` permite a alguien abrir el buzón y leer. `Add-RecipientPermission … -AccessRights SendAs` permite a alguien responder con su dirección. Si concedes solo el primero, la persona es feliz hasta la primera respuesta.",
  "task": "Priya (`p.nair`) ayuda este mes con las facturas. Conéctate a Exchange Online, mira quién puede abrir `invoices` ahora, y dale los dos permisos: abrirlo, y enviar en su nombre.",
  "key": "Abrir un buzón y enviar desde él son dos permisos distintos.",
  "anatomy": [
   "Priya puede abrirlo",
   "y leer todo lo que contiene",
   "y responder con su dirección"
  ]
 },
 "s11-trace": {
  "title": "El correo que nunca llegó",
  "body": "«Dicen que lo enviaron. Yo nunca lo recibí». Para esta frase hay un comando, y termina la discusión: `Get-MessageTraceV2` sigue un mensaje en su camino por Exchange Online. Sin fechas, mira 48 horas hacia atrás. Puede retroceder 90 días, pero nunca más de diez días en una sola pregunta.\n\nLa columna `Status` es la respuesta. `Delivered` significa: está en el buzón, así que mira las carpetas y las reglas. `FilteredAsSpam` significa: carpeta de correo no deseado. `Quarantined` significa: Exchange pensó que era peligroso, y se lo quedó. `Failed` significa: fue rechazado, y el remitente ha recibido un mensaje sobre ello. **Y si no hay ninguna línea, el correo nunca os llegó**, y el remitente tiene que mirar en su lado. `Get-MessageTraceDetailV2` cuenta la historia de un único mensaje. El comando más antiguo, `Get-MessageTrace`, está en todos los artículos de blog, y se ha jubilado.",
  "task": "Priya espera un presupuesto de `quotes@bluewater.example`. Averigua qué le pasó, mira los detalles, y escribe una línea con el estado en `C:\\Reports\\quote.txt`.",
  "key": "Ninguna línea en el seguimiento significa que el correo nunca llegó a tu empresa.",
  "anatomy": [
   "sigue los mensajes",
   "de este remitente",
   "y cuéntame la historia"
  ]
 },
 "s11-forward": {
  "title": "¿Adónde va el correo?",
  "body": "El correo puede salir por sí solo de un buzón de dos maneras, y debes conocer las dos. La primera es una **dirección de reenvío** en el buzón. La pone un administrador o el usuario, y `Get-Mailbox j.hale | Format-List Forwarding*, DeliverToMailboxAndForward` la muestra. La segunda es una **regla de bandeja de entrada**, y esa es la próxima lección.\n\nReenviar a una dirección privada no suele ser malintencionado. Alguien quería leer el correo en el tren. Aun así es un agujero en la empresa, porque desde ese momento las ofertas, las facturas y las contraseñas que nunca debieron enviarse por correo están en un servidor ajeno. Poner la dirección en `$null` la quita. Y entonces llamas a la persona, porque mañana echará algo en falta, y porque puedes ofrecerle algo mejor: la aplicación del teléfono.",
  "task": "Un buzón de Harborpine reenvía a una dirección de fuera. Encuéntralo entre todos los buzones, y quita el reenvío.",
  "key": "Dos sitios reenvían correo: el propio buzón, y las reglas de bandeja de entrada. Mira los dos.",
  "anatomy": [
   "cambia este buzón",
   "no reenvíes a nadie",
   "y vacía la segunda mitad del ajuste"
  ]
 },
 "s11-rules": {
  "title": "Una regla sin nombre",
  "body": "Cuando alguien ha robado un buzón, lo primero que hace no es leerlo. Crea una **regla**. Espera palabras como «factura» o «pago», envía esos mensajes al ladrón, y los elimina de la bandeja de entrada. El dueño no nota nada, salvo que todo se ha vuelto agradablemente tranquilo. Y un día un cliente paga una factura en la cuenta bancaria equivocada.\n\nEstas reglas tienen nombres que se pasan por alto: un punto, un espacio, o nada en absoluto. Y algunas están **ocultas**, lo que significa que no las muestran ni Outlook ni el comando sin más. Así que pregunta siempre con `-IncludeHidden`. `Format-List Name, Description` te dice con palabras qué hace una regla, y `Remove-InboxRule` la quita. Deja en paz las reglas inofensivas. Alguien ordena con ellas los boletines.",
  "task": "Los clientes dicen que Sofia (`s.brandt`) ya no responde a los correos sobre facturas. Encuentra la regla responsable y quítala. Su otra regla se queda.",
  "key": "Busca las reglas con -IncludeHidden. Las interesantes están ocultas.",
  "anatomy": [
   "las reglas de esta bandeja de entrada",
   "también las ocultas",
   "y di con palabras qué hacen"
  ]
 },
 "s11-stolen": {
  "title": "Cambiar la contraseña no basta",
  "body": "Alguien hace clic en un enlace, escribe la contraseña en una página que parece casi correcta, confirma el código en el teléfono, y tiene a un desconocido en el buzón. Restableces la contraseña. El desconocido se queda. ¿Por qué?\n\nPorque después del inicio de sesión nadie vuelve a preguntar por la contraseña. El navegador ha recibido un **token**, una especie de pulsera de festival, y se renueva una y otra vez. Quien tiene la pulsera está dentro, aunque se haya cambiado la cerradura de la puerta. `Revoke-MgUserSignInSession` hace imposible la renovación en todos los dispositivos de esta persona. Un token de acceso ya emitido puede seguir vivo un rato, por defecto cerca de una hora, y por eso importa el orden.\n\n## El orden para una cuenta robada\n\n1. **Bloquea la cuenta**: `Update-MgUser -AccountEnabled:$false`. En una empresa híbrida la bloqueas también en Active Directory, o la próxima sincronización la abre de nuevo.\n2. **Corta las sesiones**: `Revoke-MgUserSignInSession`.\n3. **Contraseña nueva**, y comprueba los métodos del segundo factor. A los ladrones les gusta añadir su propio teléfono.\n4. **Busca lo que han dejado atrás**: reenvío, reglas de bandeja de entrada con `-IncludeHidden`, permisos en el buzón.\n5. **Entonces** vuelve a abrir la cuenta, y habla con la persona.\n\nEl último paso es el que decide si te enterarás del próximo caso. Quien fue tratado como un tonto no dirá nada la próxima vez. Quien recibió las gracias llamará en un minuto. Ese minuto vale más que cualquier producto que lleven en el maletín los vendedores de seguridad."
 },
 "s11-sc-stolen": {
  "title": "Escenario: Alguien más está leyendo",
  "body": "Llama Daniel (`d.okafor`). Hace dos horas inició sesión en una página que «parecía de Microsoft, solo que la dirección era un poco larga». Le da vergüenza, y hace bien en llamar. El registro de inicios de sesión muestra uno correcto desde un país en el que Harborpine no tiene clientes.\n\nTrabaja en el orden de la última lectura. No vuelvas a abrir la cuenta todavía. La responsable de seguridad quiere mirarla primero.",
  "key": "Bloquear, cortar las sesiones, limpiar, y solo entonces abrir otra vez la puerta.",
  "hint": "Primero Graph: bloquear, revocar, y mirar los métodos de inicio de sesión. Después Exchange: reenvío y reglas ocultas. Su propio número de teléfono empieza por +1 503.",
  "goals": [
   "La cuenta de la nube de `d.okafor` está bloqueada.",
   "Su cuenta en Active Directory también está deshabilitada, o la próxima sincronización abre otra vez la puerta.",
   "Sus sesiones están revocadas.",
   "El número de teléfono ajeno ha desaparecido de sus métodos de inicio de sesión. Sus propios métodos se quedan.",
   "La regla oculta de su bandeja de entrada ha desaparecido."
  ]
 },
 "s11-sc-leaver": {
  "title": "Escenario: El último día de Jordan",
  "body": "Jordan Hale deja Harborpine hoy, con tarta y en buenos términos. La jefa de ventas ha escrito lo que debe ocurrir: nadie vuelve a iniciar sesión como Jordan, Priya responde a los clientes que aún escriben a Jordan, quien escriba recibe una amable respuesta automática, y la licencia vuelve al fondo común, porque el nuevo compañero empieza el lunes.\n\nHay algo que el escrito no dice: un buzón pierde su contenido 30 días después de que se le quite la licencia. A menos que para entonces sea un **buzón compartido**.",
  "key": "Primero convierte el buzón en compartido, y después quita la licencia. Al revés, el reloj corre.",
  "hint": "El orden importa: primero convierte el buzón en compartido, y quita la licencia después.",
  "goals": [
   "Nadie puede iniciar sesión como `j.hale`: la cuenta de la nube está bloqueada, y las sesiones están revocadas.",
   "El buzón es un buzón compartido, y sigue existiendo.",
   "Priya puede abrirlo, y puede enviar en su nombre.",
   "Quien escribe desde fuera recibe una respuesta automática que nombra a Priya.",
   "La licencia está libre otra vez, y se quitó después de que el buzón pasara a ser compartido."
  ]
 },
 "s11-sc-nolicence": {
  "title": "Escenario: La última licencia",
  "body": "Ruth Adeyemi (`r.adeyemi`) ha empezado esta mañana. Tiene una mesa, una planta y ningún buzón. Tu compañero ya ha intentado darle una licencia, y recibió «does not have any available licenses». Propone pedir la novena.\n\nAntes de gastar dinero: ¿quién usa las ocho que tenéis? Una de ellas pertenece a una cuenta que se ha bloqueado. Jordan se fue el mes pasado, el buzón ya no hace falta, y la jefa de ventas lo ha confirmado por escrito.",
  "key": "Antes de comprar una licencia, busca las que nadie usa.",
  "hint": "Busca una cuenta bloqueada que todavía tenga licencia. Acuérdate de la ubicación de uso para Ruth.",
  "goals": [
   "La cuenta bloqueada ya no tiene licencia.",
   "Ruth tiene una ubicación de uso (`US`) y la licencia `SPE_E3`.",
   "Nadie más ha perdido una licencia."
  ]
 },
 "s11-careful": {
  "title": "Llaves pequeñas para una casa grande",
  "body": "En el edificio, un error tiene paredes alrededor. Eliminas el archivo equivocado en FS01, y se da cuenta la gente de un departamento. En la nube no hay paredes. Una línea descuidada con `Get-MgUser | …` alcanza en segundos todas las cuentas de la empresa, incluida la tuya.\n\nAsí que tres costumbres valen aquí más que en ninguna otra parte de este curso. **Ámbitos pequeños:** conéctate con los permisos para este trabajo, y desconéctate cuando termines. **Primero mira:** ejecuta sola la mitad izquierda de la tubería y lee los nombres, antes de ponerle detrás un comando que cambia algo. Muchos comandos conocen también `-WhatIf`. **De uno en uno:** pruébalo con una persona, mira el resultado, y después haz las demás.\n\nY hay en Harborpine una cuenta llamada `breakglass`. No es de nadie, su contraseña está en un sobre en la caja fuerte, y está excluida de las reglas inteligentes que deciden quién puede iniciar sesión. Algún día, una de esas reglas dejará fuera a todos los que podrían repararla. Les ha pasado a empresas mucho más grandes que Harborpine. Ese día, alguien caminará hasta la caja fuerte. **Deja en paz esta cuenta**, y si alguna vez aparece en el registro de inicios de sesión aunque nadie haya abierto el sobre, corre."
 },
 "s11-check": {
  "title": "Prueba de conocimientos: Microsoft 365",
  "q": [
   [
    "Preguntas a `Get-MgUser` por una persona, y la columna `AccountEnabled` está vacía. ¿Cuál es el motivo más probable?",
    [
     "No pediste la propiedad con `-Property`",
     "La cuenta ha sido eliminada",
     "La cuenta está bloqueada",
     "No tienes licencia"
    ],
    "Graph envía por defecto solo unas pocas propiedades. Las demás quedan en blanco, sin aviso."
   ],
   [
    "Un nombre se sincroniza desde Active Directory y está mal escrito. ¿Dónde lo corriges?",
    [
     "En Active Directory",
     "En Entra ID",
     "En Exchange Online",
     "En Outlook, en el ordenador de la persona"
    ],
    "La nube solo muestra lo que dice Active Directory. Un cambio allí se rechaza."
   ],
   [
    "`Set-MgUserLicense` responde «invalid usage location». ¿Qué falta?",
    [
     "Un código de país de dos letras en la cuenta",
     "Una sucursal en el directorio",
     "Una licencia libre",
     "El ámbito `AuditLog.Read.All`"
    ],
    "No todos los servicios se pueden usar en todos los países, así que la cuenta necesita primero una `UsageLocation`."
   ],
   [
    "Se ha cambiado una contraseña robada, y el ladrón sigue leyendo el correo. ¿Qué paso se olvidó?",
    [
     "Revocar las sesiones",
     "Reiniciar el ordenador del usuario",
     "Vaciar la carpeta de correo no deseado",
     "Hacer un seguimiento de mensajes"
    ],
    "Un navegador que ya ha iniciado sesión no vuelve a pedir la contraseña. `Revoke-MgUserSignInSession` acaba con eso."
   ],
   [
    "El seguimiento no muestra ninguna línea para un correo que un proveedor dice haber enviado esta mañana. ¿Qué significa?",
    [
     "El correo nunca llegó a tu empresa",
     "El correo está en la carpeta de correo no deseado",
     "El correo está en cuarentena",
     "El destinatario lo ha eliminado"
    ],
    "El correo no deseado, la cuarentena y la entrega dejan todos una línea. Sin línea: el remitente tiene que mirar en su lado."
   ],
   [
    "Alguien puede abrir el buzón compartido pero no responder con su dirección. ¿Qué añades?",
    [
     "El permiso `SendAs`",
     "El permiso `FullAccess`",
     "Una licencia para el buzón",
     "Una dirección de reenvío"
    ],
    "Abrir y enviar son dos permisos. `Add-RecipientPermission` concede el segundo."
   ],
   [
    "¿Por qué buscas las reglas de bandeja de entrada con `-IncludeHidden`?",
    [
     "Porque los atacantes ocultan las reglas que reenvían y eliminan",
     "Porque todas las reglas están ocultas por defecto",
     "Porque el comando falla sin ello",
     "Porque es más rápido"
    ],
    "Una regla oculta no aparece ni en Outlook ni en la salida normal."
   ],
   [
    "Alguien deja la empresa, y hay que conservar el buzón sin licencia. ¿Qué va primero?",
    [
     "Convertir el buzón en compartido, y después quitar la licencia",
     "Quitar la licencia, y después convertir el buzón en compartido",
     "Eliminar la cuenta, y después restaurar el buzón",
     "Reenviarlo todo a una dirección privada"
    ],
    "Sin licencia, un buzón normal se elimina a los 30 días. Uno compartido se queda."
   ]
  ]
 }
};
