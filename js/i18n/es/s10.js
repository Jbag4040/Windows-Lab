/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter s10, es. The fields are explained at fill() in js/i18n.js.
export default {
 "s10-change": {
  "title": "El arte de cambiar algo",
  "body": "Muchísimos cortes empiezan con la frase «yo solo quería». Nadie rompe un servidor a propósito. La gente lo rompe con un cambio pequeño y razonable, una tarde que por lo demás era tranquila. Así que la diferencia entre una afición y una profesión no es el conocimiento. Es lo que pasa **antes** de Intro.\n\nEn las empresas esto se llama **gestión de cambios**, y mucha gente piensa en formularios. Olvida los formularios. Un plan de cambio es la respuesta a seis preguntas, y para un cambio pequeño cabe en una ficha.\n\n- **¿Qué** cambias, en qué máquina, de qué valor a qué valor?\n- **¿Por qué?** Si la respuesta es «porque es más nuevo», piénsalo otra vez.\n- **¿Quién** lo notará, y lo sabe?\n- **¿Cuándo?** No un viernes por la tarde. No antes de un festivo. No cinco minutos antes de irte.\n- **¿Cómo sabes que ha funcionado?** Con una prueba que has escrito antes, y no con una sensación.\n- **¿Cómo vuelves atrás?** Con comandos que ya has tecleado en el plan, porque en ese momento no podrás pensar con claridad.\n\nLa última separa a los profesionales de los optimistas. Si no puedes responderla, no tienes un cambio. Tienes una apuesta.\n\nY después: una línea en la documentación, un mensaje a la gente que estaba esperando. Mara tiene para esto una frase colgada junto a su monitor, en un papel amarillo que se ha vuelto casi blanco. *Si no está escrito, no ha ocurrido. Si no se le dijo a nadie, no ha ayudado.*"
 },
 "s10-plan": {
  "title": "Un cambio con red",
  "body": "Los servidores DNS de Harborpine reenvían los nombres desconocidos a `1.1.1.1`. Si esta única dirección no responde, la empresa entera se queda sin nombres de internet. Añadirás una segunda, `8.8.8.8`. Es un cambio pequeño en el servicio más delicado de la casa, así que recibe un plan.\n\nEscribe primero el plan, con el valor que hay puesto ahora, leído del servidor y no de memoria. Después cambia, y prueba con la prueba del plan: ¿se sigue resolviendo un nombre de fuera? Fíjate en que `Set-DnsServerForwarder` sustituye la lista. Si nombras solo la dirección nueva, la antigua desaparece. Justamente por detalles así escribes el camino de vuelta antes de empezar.",
  "task": "Lee los reenviadores actuales de `DC01`. Escribe `C:\\Reports\\change-01.txt` con las líneas `What:`, `Why:`, `Who:`, `When:`, `Test:` y `Rollback:`. Después pon los reenviadores en `1.1.1.1` y `8.8.8.8`, y ejecuta tu prueba (`Resolve-DnsName example.com -Server DC01`).",
  "key": "Si no puedes escribir el camino de vuelta, no es un cambio. Es una apuesta.",
  "linux": "La línea `forwarders { ... };` en `named.conf`, con la misma necesidad de un plan.",
  "anatomy": [
   "los servidores a los que preguntamos nombres ajenos",
   "la lista completa, lo antiguo y lo nuevo",
   "en este servidor DNS"
  ]
 },
 "s10-doc": {
  "title": "Documentación que se escribe sola",
  "body": "A nadie le gusta escribir documentación, y por eso siempre está anticuada. El truco: deja que la máquina escriba la parte que una máquina sabe. Nombre, dirección, versión, memoria, roles, recursos compartidos, última actualización: todo esto sale de comandos que conoces. Un script escribe un archivo por servidor, cada noche, y nunca tiene más de un día.\n\nEntonces escribes a mano solo lo que ningún comando puede decir: **para qué sirve el servidor, quién es el responsable, y qué no se le debe hacer**. Son tres líneas, y para tres líneas todo el mundo tiene tiempo. En veinte años de cortes, nadie ha dicho nunca «ojalá supiera cuántos procesadores tiene». Lo que decían era: «ojalá supiera a quién llamar».",
  "task": "Crea `C:\\Reports\\FS01.md` con valores que vengan de `FS01`: nombre, dirección IP, sistema operativo, y los nombres de los recursos compartidos. Añade tres líneas a mano: `Purpose:`, `Owner:` y `Warning:`.",
  "key": "La máquina escribe lo que sabe. Tú escribes a quién llamar.",
  "linux": "Los facts de Ansible y una plantilla Jinja hacen lo mismo.",
  "anatomy": [
   "recoge lo que sabe la máquina",
   "empieza un texto de varias líneas",
   "con valores dentro",
   "termínalo, y guárdalo"
  ]
 },
 "s10-message": {
  "title": "Palabras para la gente que espera",
  "body": "Durante un corte, el silencio es el peor mensaje. El resto se lo imagina la gente, y es creativa. Un buen mensaje es corto, y responde a cuatro preguntas: **¿Qué no funciona? ¿A quién afecta? ¿Qué puede hacer mientras tanto? ¿Cuándo volverá a saber de nosotros?** La causa no va en el primer mensaje. Todavía no la conoces, y nadie ha preguntado.\n\nLa línea más valiosa es la última. «Estamos trabajando en ello» es una pared. «Próximo aviso a las 09:30» es una puerta, pero solo si de verdad hay un aviso a las 09:30, aunque diga «sin novedades, el próximo a las 10:00». Así ganas algo que ningún comando puede darte: gente que no llama, porque confía en ti.",
  "task": "La impresora de etiquetas del almacén estará fuera de servicio una hora. Escribe `C:\\Reports\\message.txt` para el personal con las líneas `Affected:`, `Who:`, `Until then:` y `Next update:` (con una hora). Usa como mucho 80 palabras, y ningún término técnico como spooler, port, queue o driver.",
  "key": "«Próximo aviso a las 09:30» vale más que cualquier explicación.",
  "linux": "Es lo mismo en todos los sistemas operativos, porque las personas no tienen versión de kernel.",
  "anatomy": [
   "qué no funciona, con las palabras de los usuarios",
   "quién tiene este problema, y quién no",
   "qué pueden hacer ahora",
   "una hora, y después la cumples"
  ]
 },
 "s10-oncall": {
  "title": "El teléfono a las 02:47",
  "body": "La primera noche de guardia es un rito de paso. Estarás en la cama escuchando el silencio del teléfono. Cuando por fin suene, tu pulso irá más rápido que tus pensamientos. Es normal, le pasa a todo el mundo, y mejora. Hasta entonces, unas frases de gente que lleva veinte años haciéndolo:\n\n**Los primeros cinco minutos son para la pregunta, no para la respuesta.** ¿A quién afecta? ¿Desde cuándo? ¿Qué vieron exactamente? Abre un archivo de texto y anótalo todo con la hora. Te calma, y por la mañana será tu informe.\n\n**Primero restablecer, después entender.** De noche, el objetivo es que la gente pueda volver a trabajar. Un reinicio que ayuda está permitido, si antes guardas los registros. La causa es para el día, con café y compañeros.\n\n**Cambia una sola cosa cada vez.** Con dos cambios a la vez no sabrás cuál ayudó, ni cuál lo empeoró.\n\n**Llama a alguien.** Tras treinta minutos sin avances, despiertas a una compañera. No es una debilidad, es el acuerdo. Nadie se ha enfadado nunca por una llamada a las tres. La gente se ha enfadado por una llamada a las siete, con las palabras «llevo con esto desde las tres».\n\nY al día siguiente llega la conversación que hace mejores a los buenos equipos. Se llama **análisis sin culpables** (blameless postmortem). Escribís lo que pasó, en orden cronológico. Preguntáis por qué fue posible, no quién lo hizo. Si una persona puede parar una empresa con un comando, el problema no es la persona. Alguien ha hecho una máquina sin barandilla, y ahora construís la barandilla.\n\nLa próxima lección es una noche así. Sabes todo lo que necesitas."
 },
 "s10-runbook": {
  "title": "Escríbelo para alguien a las tres de la madrugada",
  "body": "Un **runbook** es una receta para una situación. No es un libro sobre el servidor de impresión. Es una página: *Nadie puede imprimir, ¿y ahora qué?* Está escrito para alguien que hace dos minutos dormía.\n\nLos buenos se parecen todos. Una frase sobre cómo reconocer la situación. Los pasos, numerados, con los comandos exactos para copiar. Después de cada paso: lo que deberías ver. Y al final la línea más importante: ¿a quién llamo si no ayuda?\n\nEscríbelo justo después del incidente, mientras aún sabes qué te faltaba. Y haz que lo pruebe la persona que menos sepa del asunto. Cada pregunta que surja es una línea que falta.",
  "task": "Escribe `C:\\Reports\\runbook-printing.md` para el caso *Nadie puede imprimir*. Necesita un título con `#`, al menos tres pasos numerados, al menos un comando de verdad para el servicio `Spooler` en `PRN01`, una línea que empiece por `Expected:`, y una línea que empiece por `Escalation:`.",
  "key": "Una situación, una página: reconocer, hacer, ver, llamar.",
  "linux": "La misma página, con otros comandos.",
  "anatomy": [
   "la situación como título",
   "pasos numerados con comandos",
   "lo que deberías ver",
   "a quién llamar"
  ]
 },
 "s10-order": {
  "title": "¿Qué va primero?",
  "body": "Lunes por la mañana, once tickets. Si los trabajas de arriba abajo, decide el azar. Si empiezas por el más fácil, te sentirás bien, y la sucursal seguirá parada a mediodía.\n\nDos preguntas te dan el orden. **¿A cuánta gente afecta?** Y **¿pueden seguir trabajando?** Una persona que no puede trabajar va antes que diez que están molestas. Si nadie puede trabajar, eso va antes que todo. La mayoría de los sistemas de tickets convierten esto en un número, del 1 (todo está parado) al 4 (algún día).\n\nY una cosa más pertenece al orden: avisa a los demás. Quien sabe que le toca a las once no llama a las diez. Una lista con horas tranquiliza a más gente que una solución rápida para uno de ellos.",
  "task": "Obtén los tickets abiertos de `http://intranet/api/tickets`, ordenados por `priority` y después por `id`. Guarda `id`, `priority`, `site` y `title` en este orden en `C:\\Reports\\today.csv`.",
  "key": "¿Cuántos son, y pueden seguir trabajando? Después ordena, y diles la hora.",
  "linux": "`curl ... | jq \"sort_by(.priority)\"`.",
  "anatomy": [
   "todos los tickets",
   "solo los abiertos",
   "por urgencia, después por antigüedad"
  ]
 },
 "s10-after": {
  "title": "Sin culpable",
  "body": "Un martes, el portal estuvo caído cuatro horas. El miércoles, todos están sentados en una sala, y alguien pregunta: «¿Quién ha sido?». Se hace el silencio. Desde ese momento ya no averiguarás nada más.\n\nHay una primera pregunta mejor: «¿Cómo pudo ser que esto fuera posible?». Suena casi igual, y lo cambia todo. Un compañero tecleó mal el nombre de un servidor. Es verdad, y no te ayuda, porque mañana otra persona tecleará mal un nombre. ¿Por qué se ejecutó el comando sin preguntar? ¿Por qué los nombres se diferenciaban en una sola letra? ¿Por qué la supervisión tardó cuarenta minutos en notarlo? Esas cosas se pueden reparar. Que la gente cometa errores, no.\n\nEscríbelo en una página. **Qué pasó**, con horas, sacadas de los registros y no de la memoria. **A quién afectó**, y durante cuánto tiempo. **Qué ayudó**: esta parte se olvida a menudo, y es la más bonita. **Qué vamos a cambiar**: como mucho tres puntos, cada uno con un nombre y una fecha. Diez buenas intenciones valen menos que una que se cumple.\n\nUna página así se llama post mortem, y los buenos equipos publican los suyos para toda la empresa. Hace falta valor, una vez. Después la gente viene a ti con sus errores por sí sola, pronto, mientras aún son pequeños.\n\nPor cierto, esto funciona también para ti. Después de un mal día: ¿qué pasó, qué ayudó, qué voy a cambiar? Tres líneas en un cuaderno. Dentro de un año tendrás un libro que nadie te puede vender."
 },
 "s10-night": {
  "title": "La primera noche",
  "body": "02:47. Lucia Santos llama desde el turno de noche de la Sucursal 2. Está cansada y es precisa, la mejor combinación. «Tres cosas. El ordenador de Tomas, `BR2-WS07`, no tiene red. El portal ya no se abre, a nadie de aquí, y el conductor del camión está preguntando. Y no salen etiquetas, en ninguno de los ordenadores. El camión se va a las cuatro».\n\nTres problemas a la vez no tienen por qué tener una sola causa. Tienes más o menos una hora, un archivo de texto, y todo lo que has aprendido. Anota lo que encuentres. Por la mañana, Mara querrá leerlo.",
  "key": "Una cosa cada vez, y todo con una hora al lado. Así la noche se convierte en un informe.",
  "hint": "Ve de una en una, y elige el orden según el camión. Para cada una: ¿responde la máquina, lleva el nombre al sitio correcto, está en marcha el servicio?",
  "goals": [
   "`BR2-WS07` vuelve a tener una dirección correcta. (La pide solo cada pocos segundos.)",
   "`portal.harborpine.example` lleva a una máquina que existe, y se abre desde `ADM01`.",
   "El servicio de impresión de `PRN01` está en marcha, y se inicia solo tras un reinicio.",
   "Mira en el registro de eventos por qué se detuvo DHCP, antes de volver a la cama.",
   "Escribe `C:\\Reports\\night.md` con `Timeline:`, `DHCP:`, `Portal:`, `Printing:` y `Follow-up:`."
  ]
 },
 "s10-project": {
  "title": "Proyecto final: Abrir la Sucursal 3",
  "body": "Harborpine abre una tercera sucursal, en un puerto pequeño con mal café y buen tiempo. La línea y el switch los instala el proveedor. **Todo lo demás es cosa tuya**, y nadie te dirá los comandos. Así es el trabajo: una página de requisitos, y tu nombre debajo.\n\nLa red de la Sucursal 3 es `10.23.10.0/24` con la puerta de enlace `10.23.10.1`. La primera empleada es Nina Falk, responsable de expediciones. Los nombres de todas las cosas deben seguir el patrón que Harborpine ya usa. Mira primero los objetos existentes, porque la mejor especificación de una empresa es lo que ya hace.\n\nNo hay un orden que debas seguir, y no hay límite de tiempo. Cuando todo esté en verde, habrás hecho un proyecto de verdad de principio a fin.",
  "key": "Has construido un lugar donde la gente puede trabajar. Nunca lo notarán, y ese es el mayor elogio.",
  "hint": "Para cada requisito, mira primero cómo lo ha hecho la Sucursal 2: Get-DhcpServerv4Scope, Get-ADOrganizationalUnit -Filter *, Get-SmbShare, Get-Printer.",
  "goals": [
   "**DHCP** en `DC01`: un ámbito `Branch 3 Clients` para `10.23.10.0`, de `.100` a `.150`, activo, con la opción de router `10.23.10.1` y los servidores DNS `10.20.0.10` y `10.20.0.11`.",
   "**DNS**: un registro A `PRT-BR3` con la dirección `10.23.10.60`. No hace falta una exclusión de DHCP, porque queda fuera del rango.",
   "**Active Directory**: una OU `Branch3` debajo de `OU=Workstations`, vinculada con la directiva `Workstation Baseline`.",
   "**Persona**: el grupo `GG-Branch3` en `OU=Groups`, y la cuenta `n.falk` (Nina Falk, departamento Warehouse) en `OU=Warehouse,OU=Staff`, habilitada, con una contraseña que hay que cambiar, en `GG-Warehouse` y `GG-Branch3`.",
   "**Archivos** en `FS01`: la carpeta `D:\\Shares\\Branch3`, compartida como `Branch3`. `GG-Branch3` tiene `Change` en el recurso compartido y `Modify` en NTFS. Nadie más del personal tiene acceso.",
   "**Impresión** en `PRN01`: una impresora `BR3-Labels` con el controlador `ZDesigner ZT411` y un puerto para `10.23.10.60`.",
   "**Entrega**: `C:\\Reports\\branch3.md` con `Network:`, `Accounts:`, `Files:`, `Printing:`, `Owner:`, `Test:` y `Rollback:`."
  ]
 },
 "s10-career": {
  "title": "Lo que viene después",
  "body": "Empezaste con `dir`. Entretanto has encontrado una cuenta robada, has salvado las facturas, has devuelto la vida a una sucursal a las tres de la madrugada, y has construido una nueva a partir de una página de requisitos. Las máquinas eran simuladas. La manera de pensar, no.\n\nAhora necesitas las de verdad. Microsoft ofrece **versiones de evaluación** de Windows Server que funcionan 180 días, gratis. Bastan dos máquinas virtuales en tu propio ordenador: un controlador de dominio, un servidor miembro. Rómpelas, y repáralas sin reinstalar. Una noche en la que no funciona nada y encuentras el motivo a las once y media te enseña más que una semana de vídeos.\n\nSi te gustan los exámenes, o a tu empresa, hay unos cuantos con buena reputación. **CompTIA Network+** y **Cisco CCNA** tratan de redes, y son útiles para todos en esta profesión. Para los servidores Windows, Microsoft tiene el **AZ-802**, que sustituyó a los dos exámenes AZ-800 y AZ-801 en septiembre de 2026. Para la nube está el **AZ-104**, y para los ordenadores de los usuarios el **MD-102**. Los exámenes cambian a menudo, así que lee la página del proveedor antes de comprar un libro. Un certificado abre una puerta. Detrás de la puerta, alguien te pedirá que le hables de un problema que has resuelto.\n\nAsí que colecciona esos problemas. Conserva tus notas, las de *Symptom, Cause, Fix, Verified*. Al cabo de un año tendrás un libro del que solo existe un ejemplar.\n\nY tres costumbres, para que este curso se quede contigo cuando hayas olvidado sus comandos:\n\n- **Mira antes de teclear.**\n- **Anota lo que has cambiado.**\n- **Sé el compañero que te habría gustado tener en tu primer día.**\n\nMara quita la nota amarilla de su monitor. Ya no la necesita, dice. La pega en el tuyo."
 },
 "s10-sc-handover": {
  "title": "Escenario: Relevo a las seis",
  "body": "Tu turno termina dentro de diez minutos. El compañero de la noche, Yusuf, se sentará en tu silla, y no sabe nada. Lo que no anotes tendrá que averiguarlo él a las tres de la madrugada.\n\nEcha un vistazo rápido a los cinco servidores `DC01`, `DC02`, `FS01`, `WEB01` y `PRN01`, y escribe `C:\\Reports\\handover.md`. Debe decir: qué **tickets abiertos** de prioridad 1 hay (con sus números), qué **unidad** tiene menos del 15 por ciento libre, qué **servicio** que debería iniciarse automáticamente no está en marcha y dónde, y de quién es la **cuenta** bloqueada. No tienes que reparar nada. Él solo tiene que saberlo.",
  "key": "El turno termina cuando el siguiente sabe lo que tú sabes.",
  "hint": "Cuatro preguntas, cuatro comandos, cuatro líneas.",
  "goals": [
   "El relevo nombra todos los tickets abiertos de prioridad 1.",
   "Nombra el servidor y la unidad que se está llenando.",
   "Nombra el servicio que no está en marcha, y su servidor.",
   "Nombra la cuenta bloqueada."
  ]
 },
 "s10-exam": {
  "title": "Examen final: Administración remota y soporte",
  "body": "Cuarenta preguntas de los once capítulos, con una selección nueva cada vez. Apruebas con un 80 por ciento. Tómate tu tiempo. No llama nadie.",
  "q": [
   [
    "¿Qué debe contener un plan de cambio, además de qué, por qué, quién y cuándo?",
    [
     "Una prueba y un camino de vuelta",
     "El nombre del jefe",
     "El número de serie",
     "Un presupuesto"
    ],
    "Sin una prueba no sabes si funcionó, y sin un camino de vuelta es una apuesta."
   ],
   [
    "¿Cuál es la línea más valiosa de un mensaje sobre un corte?",
    [
     "La hora del próximo aviso",
     "La causa técnica",
     "El nombre del responsable",
     "Una disculpa"
    ],
    "Crea confianza, y la gente deja de llamar."
   ],
   [
    "Tras treinta minutos de noche sin avances, ¿qué haces?",
    [
     "Llamar a un compañero o una compañera",
     "Reiniciar todos los servidores",
     "Esperar hasta la mañana",
     "Cambiar varias cosas a la vez"
    ],
    "No es una debilidad, es el acuerdo."
   ],
   [
    "¿Para qué sirve un análisis sin culpables?",
    [
     "Para averiguar por qué fue posible el error",
     "Para encontrar al culpable",
     "Para contar el dinero perdido",
     "Para contentar al seguro"
    ],
    "Si una persona puede parar una empresa con un comando, falta una barandilla."
   ],
   [
    "¿Qué línea va al final de todo runbook?",
    [
     "A quién llamar si no ayuda",
     "El nombre del autor",
     "El precio del servidor",
     "Un chiste"
    ],
    "Quien lo lee a las tres de la madrugada necesita una salida."
   ],
   [
    "Tres tickets: una persona no puede trabajar en absoluto, a diez les molesta algo, una sucursal está parada. ¿En qué orden?",
    [
     "La sucursal, la persona, las diez",
     "Las diez, la sucursal, la persona",
     "La persona, las diez, la sucursal",
     "En el orden en que llegaron"
    ],
    "¿Pueden seguir trabajando, y cuántas son?"
   ],
   [
    "¿Cuál es la mejor primera pregunta después de un corte?",
    [
     "«¿Cómo fue posible que ocurriera esto?»",
     "«¿Quién ha sido?»",
     "«¿Quién va a pagarlo?»",
     "«¿Podemos mantenerlo en secreto?»"
    ],
    "Quien pregunta por un culpable no averiguará la causa."
   ]
  ]
 }
};
