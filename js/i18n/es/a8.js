/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a8, es. The fields are explained at fill() in js/i18n.js.
export default {
 "a-records": {
  "title": "Papel que te salva a las tres de la mañana",
  "body": "Has aprendido a escribir un ticket en el capítulo *El mostrador de tickets*. El examen pregunta por toda la biblioteca que hay alrededor. Cada uno de estos papeles contesta una pregunta que alguien hará en el peor momento posible.\n\n## El ticket\n\nQuién (**información del usuario**), en qué máquina (**información del dispositivo**), qué (**descripción**), en qué cajón (**categoría**), cómo de grave (**gravedad**), y quién es el siguiente (**nivel de escalado**). Después las **notas de progreso**, y al final la **resolución**. Claro y corto, con palabras que entienda la persona siguiente.\n\n## ¿Qué tenemos?\n\nLa **gestión de activos** conoce cada dispositivo, desde el pedido hasta la basura. Cada uno tiene una **etiqueta de activo** con un número, y detrás, en la **lista de inventario**: quién lo usa, dónde está, hasta cuándo dura la **garantía**, qué **licencias** tiene instaladas. Una **CMDB**, una base de datos de configuración, sabe además qué depende de qué: si cae este servidor, caen también estos tres programas. Y el **ciclo de vida de compras** es el camino de un dispositivo por la empresa: pedir, aprobar, comprar, usar, retirar, desechar.\n\n## ¿Qué papel es ese?\n\n- **Informe de incidente**: qué pasó, cuándo, cuánto costó, y cómo lo evitamos. Sin culpas.\n- **SOP**, procedimiento operativo estándar: paso a paso, cómo lo hacemos *nosotros*. Por ejemplo, cómo se instala un programa especial.\n- **Lista de incorporación** (onboarding): todo lo que necesita un empleado nuevo el primer día. **Lista de salida** (offboarding): todo lo que hay que recuperar el último día. La segunda se olvida más a menudo, y es más importante.\n- **SLA**, acuerdo de nivel de servicio: la promesa, en cifras. «Contestado en una hora, resuelto en ocho». Los **internos** valen entre departamentos, los **externos** con un **tercero** como el proveedor de internet. Léelos *antes* de que la línea esté muerta.\n- **Base de conocimientos**: los artículos que te ahorran explicar lo mismo por cuadragésima vez.\n\nHay una prueba sencilla para cualquier documento. Dáselo a un compañero que nunca lo haya hecho, y no digas nada. Donde se pare, el documento tiene un agujero."
 },
 "a-records-match": {
  "title": "¿Dónde está escrito eso?",
  "body": "Alguien hace una pregunta. ¿Qué documento coges?",
  "key": "Un documento es bueno si un desconocido puede trabajar con él a las tres de la mañana.",
  "ask": "Documento",
  "rows": [
   [
    "¿Con qué rapidez tiene que reparar nuestra línea el proveedor?",
    "SLA"
   ],
   [
    "¿A qué programas les afectará si falla este servidor?",
    "CMDB"
   ],
   [
    "¿Cómo instalamos el programa de etiquetas, exactamente en qué orden?",
    "SOP"
   ],
   [
    "Tom se va el viernes. ¿Qué tiene que devolver, y qué desactivamos?",
    "Lista de salida"
   ],
   [
    "¿Qué pasó la noche del apagón, y qué aprendimos?",
    "Informe de incidente"
   ],
   [
    "¿Cómo prepara una usuaria el teléfono nuevo ella sola?",
    "Artículo de la base de conocimientos"
   ],
   [
    "¿Cuánto dura la garantía de este portátil?",
    "Lista de inventario"
   ]
  ]
 },
 "a-change": {
  "title": "Nadie cambia nada un viernes por la tarde",
  "body": "La mayoría de los fallos no los causa un rayo, ni los hackers. Los causamos nosotros, con un pequeño cambio que «no podía romper nada». La **gestión de cambios** es la costumbre de hacer siete preguntas antes, y no después.\n\n- **¿Por qué?** El **propósito** del cambio.\n- **¿Qué exactamente?** El **alcance**, y los **sistemas afectados**. También lo que *no* forma parte de él.\n- **¿Cómo de peligroso?** El **análisis de riesgos**, con un nivel de riesgo: bajo, medio, alto.\n- **¿Quién?** El **personal responsable**, con nombres.\n- **¿Cuándo?** En la **ventana de mantenimiento**, cuando no trabaja nadie. Y no durante una **congelación de cambios**, por ejemplo antes del cierre anual, cuando no se puede cambiar nada en absoluto.\n- **¿Y si sale mal?** El **plan de reversión**: ¿cómo volvemos atrás, y hasta cuándo decidimos? Y el **plan alternativo**: ¿con qué trabaja la gente mientras tanto?\n- **¿Probado?** En un **entorno aislado** (sandbox), un entorno aparte donde no puede pasar nada.\n\nTodo esto se escribe en un **formulario de solicitud**, y un **comité asesor de cambios** (CAB) dice sí o no. Un compañero lo lee antes: es la **revisión por pares**. Después de la **implementación**, los usuarios lo prueban y confirman que funciona: la **aceptación del usuario final**. Y luego se documenta, sobre todo si salió de otra manera que en el plan.\n\n## Tres tipos\n\n- **Cambio estándar**: pequeño, conocido, aprobado una vez para siempre. Un monitor nuevo, una contraseña restablecida.\n- **Cambio normal**: recorre todo el camino, con formulario y comité.\n- **Cambio de emergencia**: la casa está ardiendo. Actúa ahora, aprueba deprisa, y escribe los papeles *después*. Pero escríbelos. Si la mitad de los cambios son emergencias, hay otro problema.\n\nSuena a burocracia. Te encantará el día en que alguien pregunte «¿Qué cambiasteis el jueves?» y puedas contestar en diez segundos."
 },
 "a-changeplan": {
  "title": "Escríbelo antes de hacerlo",
  "body": "El sábado, el servidor de impresión tiene que recibir un controlador nuevo. Mara dice: «Bien. Escríbeme una solicitud de cambio, media página, y la llevo al comité». Suspiras, y luego notas al escribir que nunca habías pensado en cómo volver atrás.\n\nEse es el verdadero propósito del formulario. No le pregunta al comité. Te pregunta a ti.",
  "task": "Escribe la solicitud de cambio para el controlador nuevo de la impresora en `PRN01` en `C:\\Users\\{user}\\Documents\\change.txt`. Necesita una línea para cada uno de estos puntos: `Purpose:`, `Scope:`, `Type:` (standard, normal o emergency), `Risk:`, `When:`, `Responsible:`, `Rollback:` y `Test:`.",
  "key": "Si no sabes escribir el camino de vuelta, no estás listo para el camino de ida."
 },
 "a-backup": {
  "title": "Tres copias, dos tipos, una muy lejos",
  "body": "Hay dos tipos de personas: las que hacen copias de seguridad, y las que *todavía* no han perdido nunca nada. Has copiado y restaurado servidores en la Parte 2. Aquí están las palabras que usa el examen para ello.\n\n## Qué se copia\n\n- **Completa**: todo, cada vez. Tarda mucho, necesita mucho espacio, y se restaura en un solo paso.\n- **Incremental**: solo lo que ha cambiado desde la **última copia de cualquier tipo**. Muy rápida. Para restaurar necesitas la completa *y todas* las incrementales posteriores, en el orden correcto.\n- **Diferencial**: todo lo que ha cambiado desde la última **completa**. Crece cada día. Para restaurar necesitas dos: la completa y la última diferencial.\n- **Completa sintética**: el servidor de copias construye una copia completa nueva con la última completa y las incrementales. El propio ordenador no nota nada.\n\nUn ejemplo: una copia completa el domingo, y el disco muere el jueves al mediodía. Con copias incrementales necesitas domingo, lunes, martes y miércoles: cuatro. Con diferenciales necesitas domingo y miércoles: dos.\n\n## Adónde\n\n**3-2-1**: tres copias de los datos, en dos tipos de soporte, y una de ellas en otro lugar. El fuego no pregunta si la copia era importante. **En el propio sitio** es rápida, **fuera del sitio** sobrevive al fuego y al ladrón. Y una copia debería estar **desconectada** o ser inalterable, porque el ransomware busca primero las copias.\n\n**Abuelo-padre-hijo** (GFS) decide cuánto tiempo las guardas: las diarias una semana (hijo), las semanales un mes (padre), las mensuales un año (abuelo). Si alguien nota en noviembre que un archivo está mal desde junio, ayuda el abuelo.\n\n## De vuelta\n\n**En el mismo sitio** o sobrescribir: de vuelta a su lugar de antes. Rápido, y lo que se haya escrito ahí desde entonces se pierde. **Ubicación alternativa**: al lado, en otra carpeta. Más lento, y puedes comparar. Si no estás seguro, elige siempre la segunda.\n\nY **pruébala**, con una **frecuencia** fija. Una copia que nunca se ha restaurado es una esperanza. Restaura un archivo cada mes, y un ordenador entero cada año."
 },
 "a-backup-match": {
  "title": "Contar hacia atrás",
  "body": "Copia completa el domingo por la noche, y después una copia cada noche. El disco muere el **viernes al mediodía**. ¿Qué necesitas?",
  "key": "Incremental: rápida por la noche, larga en la emergencia. Diferencial: al revés.",
  "ask": "Respuesta",
  "rows": [
   [
    "¿Cuántas copias necesitas, si las diarias son **incrementales**?",
    "Cinco: domingo, lunes, martes, miércoles, jueves"
   ],
   [
    "¿Cuántas, si las diarias son **diferenciales**?",
    "Dos: domingo y jueves"
   ],
   [
    "¿Cuántas, si cada noche hubo una **completa**?",
    "Una: jueves"
   ],
   [
    "¿Qué tipo es el más rápido por la noche?",
    "Incremental"
   ],
   [
    "¿Qué tipo crea una copia completa nueva sin volver a leer el ordenador?",
    "Completa sintética"
   ],
   [
    "¿Qué copia sobrevive a un incendio en el edificio?",
    "La de fuera del sitio"
   ]
  ]
 },
 "a8-check": {
  "title": "Prueba de conocimientos: Documentos, cambios, copias de seguridad",
  "q": [
   [
    "¿Qué documento promete que una avería se resolverá en ocho horas?",
    [
     "Un SLA",
     "Un SOP",
     "Una CMDB",
     "Un EULA"
    ],
    "Service-level agreement, acuerdo de nivel de servicio."
   ],
   [
    "Una empleada deja la empresa. ¿Qué documento se asegura de que se cierren sus cuentas y devuelva su tarjeta?",
    [
     "La lista de salida",
     "La base de conocimientos",
     "El informe de incidente",
     "La garantía"
    ],
    "Las cuentas olvidadas son puertas abiertas."
   ],
   [
    "¿Qué sabe una CMDB que no sabe una simple lista de inventario?",
    [
     "Qué cosas dependen unas de otras",
     "Cuántos dispositivos tiene la empresa",
     "Quién ha comprado cada uno de los dispositivos",
     "Cuándo termina la garantía de un dispositivo"
    ],
    "Por eso puedes ver antes de un cambio qué va a tocar."
   ],
   [
    "¿Qué va en una nota de progreso?",
    [
     "Lo que se ha hecho y encontrado, para que un compañero pueda seguir",
     "Tu opinión sincera del usuario, para avisar a los demás",
     "La contraseña del usuario, para que un compañero pueda probarla",
     "Solo la palabra «trabajando», para que la nota sea corta"
    ],
    "Otra persona tiene que poder hacerse cargo en cualquier momento."
   ],
   [
    "Un cambio sale mal. ¿Qué te dice cómo volver al estado anterior?",
    [
     "El plan de reversión",
     "El alcance",
     "La congelación de cambios",
     "La aceptación del usuario final"
    ],
    "Hay que escribirlo antes del cambio, no durante el pánico."
   ],
   [
    "La última semana antes del cierre anual: no se permiten cambios, salvo emergencias. ¿Cómo se llama esto?",
    [
     "Congelación de cambios",
     "Ventana de mantenimiento",
     "Entorno aislado",
     "Revisión por pares"
    ],
    "Nadie quiere una sorpresa esa semana."
   ],
   [
    "Hay un ataque en marcha, y hay que añadir enseguida una regla del cortafuegos. ¿Qué tipo de cambio es?",
    [
     "Un cambio de emergencia",
     "Un cambio estándar",
     "Un cambio normal",
     "Ningún cambio"
    ],
    "Actúa, y escribe la documentación después."
   ],
   [
    "Instalar un monitor nuevo se ha hecho mil veces, y se aprobó una vez para siempre. ¿Qué tipo de cambio es?",
    [
     "Un cambio estándar",
     "Un cambio normal",
     "Un cambio de emergencia",
     "Una congelación de cambios"
    ],
    "Conocido, inofensivo, y sin comité."
   ],
   [
    "¿Para qué sirve un entorno aislado (sandbox)?",
    [
     "Para probar un cambio donde no se puede romper nada",
     "Para guardar ordenadores viejos hasta que se reciclen",
     "Para tener las copias en un lugar a salvo del fuego",
     "Para dar a los clientes un sitio donde esperar una reparación"
    ],
    "Un entorno de pruebas aparte."
   ],
   [
    "Copia completa el sábado, incrementales los demás días. El disco muere el martes al mediodía. ¿Qué necesitas?",
    [
     "Sábado, domingo y lunes",
     "Sábado y lunes",
     "Solo el lunes",
     "Solo el sábado"
    ],
    "Incremental: la completa y todo lo posterior."
   ],
   [
    "¿Qué copia contiene todo lo que ha cambiado desde la última completa?",
    [
     "Diferencial",
     "Incremental",
     "Completa sintética",
     "Completa"
    ],
    "Crece de un día a otro."
   ],
   [
    "¿Qué significa el 1 de 3-2-1?",
    [
     "Una copia en otro lugar",
     "Una copia al día",
     "Una persona responsable",
     "Un tipo de soporte"
    ],
    "Tres copias, dos tipos de soporte, una fuera del sitio."
   ],
   [
    "Una usuaria quiere recuperar un archivo de la semana pasada, y desde entonces ha trabajado en la versión nueva. ¿Cómo lo restauras?",
    [
     "En una ubicación alternativa, para que existan los dos",
     "En el mismo sitio, encima de la versión nueva del archivo",
     "Restaurando el ordenador entero a la semana pasada",
     "De ninguna manera, porque ella ha cambiado el archivo"
    ],
    "Así puede comparar, y no se pierde nada."
   ],
   [
    "¿Cómo sabes que una copia de seguridad funciona?",
    [
     "Has restaurado algo de ella",
     "El registro dice «correcto» todos los días",
     "Ocupa tanto como los datos originales",
     "La hizo un programa caro"
    ],
    "Un registro puede anunciar un éxito con una carpeta vacía."
   ]
  ]
 }
};
