/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a9, es. The fields are explained at fill() in js/i18n.js.
export default {
 "a-safety": {
  "title": "Tú no eres una pieza de repuesto",
  "body": "Un ordenador se puede sustituir. Este capítulo es corto, y es el único en el que un error te puede hacer daño.\n\n## Electricidad\n\n- **Desconecta la corriente antes de reparar** un PC. No solo apagarlo: saca el enchufe, y luego pulsa una vez el botón de encendido, para que se vaya el resto de la carga.\n- **No abras nunca una fuente de alimentación**, ni un viejo monitor de tubo. Sus condensadores pueden guardar una carga mortal mucho después de sacar el enchufe. Se sustituyen, no se reparan.\n- **Conexión a tierra**: la tercera clavija del enchufe lleva una corriente peligrosa a tierra en vez de a través de ti. No uses nunca un adaptador que la evite.\n\n## La chispa que no notas\n\n**ESD**, descarga electrostática, es la pequeña sacudida de la alfombra. La notas a partir de unos 3.000 voltios. Un chip muere con mucho menos, y a menudo no enseguida, sino tres semanas después en casa de un cliente.\n\n- Una **pulsera antiestática** en la muñeca te conecta con el aparato. Una **alfombrilla antiestática** lo hace con la mesa.\n- Los componentes viajan y duermen en **bolsas antiestáticas**. *Dentro* de la bolsa. Encima, no sirve.\n- Coge las tarjetas por los bordes, y no toques los contactos.\n- Una excepción: cuando trabajas en una fuente de alimentación o con alta tensión, **no** llevas pulsera. Te conectaría muy bien.\n\n## El cuerpo\n\n- **Levantar peso**: dobla las rodillas, la espalda recta, la carga cerca de ti. Un servidor de 30 kilos es para dos personas.\n- **Gestión de cables**: un cable suelto en el suelo es una trampa con un monitor al final.\n- **Gafas de protección** cuando taladres, cortes o uses aire comprimido. Una **mascarilla con filtro** para el polvo y el tóner.\n- **Fuego**: para equipos eléctricos, un extintor de CO2 o de polvo, **clase C** en Estados Unidos. Nunca agua. Y primero las personas, después la alarma de incendios, después el ordenador.\n\nLas **normas del gobierno** están por encima de todo esto, en Estados Unidos sobre todo las de **OSHA**, la autoridad de seguridad en el trabajo. Tu empresa tiene que cumplirlas, y tiene que darte el equipo. Si un jefe dice «no pasará nada», la norma sigue valiendo."
 },
 "a-climate": {
  "title": "A los ordenadores les gusta el mismo tiempo que a ti",
  "body": "Ni demasiado calor, ni demasiada humedad, sin polvo, y por favor sin sorpresas del enchufe.\n\n## El aire\n\n- **Temperatura**: las salas de servidores se mantienen a unos 18 a 27 °C (64 a 80 °F).\n- **Humedad**: del 40 al 60 por ciento más o menos. Demasiado seco, y saltan chispas (ESD). Demasiado húmedo, y el agua se condensa y el metal se oxida.\n- **Ventilación** y **colocación**: el aire tiene que poder entrar y salir. Un ordenador en un armario cerrado, o con la espalda contra el radiador, es una olla de cocción lenta.\n- El **polvo** guarda el calor dentro. Usa **aire comprimido** fuera o junto a una ventana abierta, en golpes cortos, con el bote derecho, y sujeta el ventilador. Para el tóner, solo una **aspiradora** especial: una corriente sopla el polvo fino por la habitación, y puede provocar chispas.\n\n## La corriente\n\n- **Sobretensión**: demasiado voltaje por un momento, por ejemplo por un rayo cercano. Un **protector contra sobretensiones** la para. Se gasta con cada una, y la regleta corriente de la cocina no es uno.\n- **Caída de tensión** (brownout): la luz se debilita, el ordenador falla. **Apagón** (blackout): nada en absoluto.\n- **SAI**, un sistema de alimentación ininterrumpida, UPS en inglés: una batería que ayuda contra las dos cosas. Te da minutos, no horas. Lo bastante para guardar y apagar como es debido. No le conectes una impresora láser: cuando se calienta, quiere más de lo que la batería puede dar.\n\n## ¿Adónde va?\n\n- **Baterías y pilas**: a un punto de recogida. Nunca a la basura, sobre todo el litio. Tapa los contactos con cinta.\n- **Tóner**: de vuelta al fabricante o al vendedor, muchos lo recogen gratis.\n- **Aparatos viejos**: a un reciclador certificado. Y acuérdate de los datos.\n- Los productos químicos tienen un papel con todo lo importante: qué llevan, qué hacer si entra en los ojos, y cómo desecharlos. El examen lo llama **MSDS**, material safety data sheet. Hoy se llama oficialmente **SDS**, ficha de datos de seguridad. El fabricante está obligado a facilitarla."
 },
 "a-climate-match": {
  "title": "¿Qué ayuda contra esto?",
  "body": "Seguridad y medio ambiente en un solo ejercicio. Elige lo que mejor encaja.",
  "key": "Primero tú, después los demás, después la máquina.",
  "ask": "Respuesta",
  "rows": [
   [
    "La luz parpadea y se debilita varias veces al día, y los ordenadores fallan",
    "SAI"
   ],
   [
    "Viene una tormenta, y no hay batería",
    "Protector contra sobretensiones"
   ],
   [
    "Estás cambiando un módulo de memoria sobre una alfombra",
    "Pulsera antiestática"
   ],
   [
    "Se ha derramado tóner detrás de la fotocopiadora",
    "Aspiradora especial para tóner"
   ],
   [
    "Sale líquido de una batería, y necesitas saber lo peligroso que es",
    "Ficha de datos de seguridad"
   ],
   [
    "Hay que enviar por correo un módulo de memoria nuevo",
    "Bolsa antiestática"
   ],
   [
    "La fuente de alimentación de un PC está muerta",
    "Sustituirla sin abrirla"
   ],
   [
    "Estás taladrando discos duros viejos",
    "Gafas de protección"
   ]
  ]
 },
 "a-law": {
  "title": "Cosas que preferirías no haber visto",
  "body": "Mientras reparas, verás cosas. La mayoría no son asunto tuyo, y las olvidas antes del café. Pero algunas no son asuntos privados. Son un caso, y entonces hay un camino fijo.\n\n## Respuesta a incidentes\n\nEncuentras algo prohibido en un ordenador: datos robados, amenazas, imágenes de abusos.\n\n- **Para.** No abras nada más, no lo copies en tu memoria, no borres nada.\n- **Informa** a tu dirección, y a las **fuerzas del orden** donde la ley o la directiva lo exija. No al compañero de la mesa de al lado, ni al usuario.\n- **Documenta**: qué, cuándo, dónde, quién estaba. Solo hechos.\n- **Conserva.** Los especialistas hacen una **copia exacta de la unidad** y trabajan solo con ella. Un hash demuestra que no se ha cambiado: eso es la **integridad de los datos**.\n- **Cadena de custodia**: un papel que muestra sin huecos quién tuvo el dispositivo, desde cuándo hasta cuándo. Un hueco, y en un juicio no vale nada.\n- **Orden de volatilidad**: guarda primero lo que desaparece primero. La caché y los registros del procesador, después la memoria (RAM), después los procesos en marcha y las conexiones, después el disco, después los registros en otros sistemas, y al final las copias de seguridad. Así que **no** apagues el ordenador.\n\n## Licencias\n\n- **EULA**, acuerdo de licencia de usuario final: el texto que nadie lee. Dice lo que puedes hacer. **DRM**, gestión de derechos digitales, es la técnica que se encarga de que así sea.\n- **Licencia de uso personal** o **licencia de uso corporativo**: muchos programas gratuitos solo son gratis en casa. En la empresa es una infracción, y sale cara.\n- **Licencia perpetua**: se paga una vez, se usa siempre. Lo contrario es una suscripción.\n- **Licencia de código abierto**: el código está a la vista, y aun así hay condiciones. Léelas antes de construir un producto con él.\n- Solo **licencias válidas**, contadas y documentadas. Mañana puede llegar una carta anunciando una auditoría.\n\n## Silencio\n\nUn **NDA**, un acuerdo de confidencialidad, te obliga a callar. Con un **MNDA**, uno mutuo, calláis las dos partes. También vale después de dejar la empresa, y también en el sofá con tus amigos.\n\n## Datos regulados\n\nAlgunos datos están protegidos por la ley: la **información de pago con tarjeta de crédito** (PCI DSS), la **información personal expedida por el gobierno** como los números de pasaporte y de la seguridad social, la **PII** en general, y los **datos sanitarios** (en Estados Unidos, HIPAA). Hay reglas sobre cómo hay que guardarlos, quién puede verlos, y después de cuánto tiempo hay que borrarlos: los **requisitos de conservación de datos**.\n\nUna **directiva de uso aceptable** (AUP) dice lo que puedes hacer con los dispositivos de la empresa. Y el **aviso** de antes de iniciar sesión, «Este sistema está supervisado...», está ahí para que nadie pueda decir después que no lo sabía."
 },
 "a-volatile-order": {
  "title": "¿Qué desaparece primero?",
  "body": "Han atacado un ordenador y sigue en marcha. Los especialistas llegan enseguida. ¿En qué orden se guardan las huellas? La más fugaz es la número 1.",
  "key": "Guarda lo que muere primero. Y nunca saques el enchufe antes de que la memoria esté a salvo.",
  "ask": "Huella",
  "rows": [
   "Registros y caché del procesador | 1",
   "La memoria (RAM), con los procesos en marcha y las conexiones | 2",
   "Los archivos temporales y el archivo de paginación | 3",
   "El disco duro | 4",
   "Los registros que se enviaron a otro servidor | 5",
   "Las copias de seguridad del archivo | 6"
  ]
 },
 "a-t-evidence": {
  "title": "Algo que no debería estar ahí",
  "body": "Estás reparando el portátil de un empleado de ventas. Al copiar sus datos, ves una carpeta con la lista completa de clientes de un competidor. También hay contraseñas. En ese momento entra él.",
  "key": "Para, no cambies nada, informa a la persona correcta, y apunta quién tiene el dispositivo.",
  "who": "Martin Cole",
  "talk": [
   [
    "¡Hola! ¿Está listo mi portátil? Lo necesito en diez minutos.",
    [
     [
      "Todavía no. No he terminado, y ahora no te lo puedo dar. Te llamo dentro de media hora.",
      "¿Media hora? Bueno...",
      "Es verdad, es tranquilo, y no acusa a nadie. El portátil se queda contigo, y ganas tiempo para informar a las personas correctas."
     ],
     [
      "Martin, he visto la carpeta con los clientes del competidor. ¿Qué es eso?",
      "¿Qué carpeta? Dame el portátil. Ahora.",
      "Ahora está avisado. En diez minutos la carpeta podría no estar, y con ella todas las pruebas. Interrogar a alguien no es tu trabajo."
     ],
     [
      "Sí, un momento. Solo tengo que borrar una cosa.",
      "¿Borrar? ¿El qué?",
      "Destruirías pruebas, y te harías parte del asunto."
     ]
    ]
   ],
   [
    "(Se ha ido.) Llamas a tu jefa. ¿Qué dices?",
    [
     [
      "He encontrado algo en el portátil de Martin. Seguro que es un delincuente. Todo el mundo debería saberlo.",
      "Despacio. ¿A quién más se lo has dicho?",
      "Una sospecha no es un hecho, y «todo el mundo» es el grupo equivocado. Si es un malentendido, has hundido a alguien."
     ],
     [
      "Al copiar he visto una carpeta con datos de clientes de otra empresa y contraseñas. He parado y no he cambiado nada. El portátil está aquí conmigo.",
      "Muy bien. Déjalo como está. Llamo al departamento jurídico.",
      "Qué, dónde, qué has hecho, y dónde está el dispositivo. Ninguna opinión. Justo esto pondrá en el informe."
     ],
     [
      "Hay algo raro en un portátil. ¿Podrías mirarlo algún día?",
      "Claro. ¿Mañana?",
      "Prudente, pero nadie puede oír lo urgente que es."
     ]
    ]
   ],
   [
    "Viene alguien del departamento jurídico a recoger el portátil. ¿Qué haces?",
    [
     [
      "Se lo doy, y ya está.",
      "Gracias.",
      "Es la persona correcta. Pero ahora hay un hueco: ¿quién lo tuvo, y desde cuándo?"
     ],
     [
      "Apunto la hora, el número de serie y su nombre, y firmamos los dos.",
      "Esto ya lo has hecho antes, ¿verdad?",
      "Es la cadena de custodia. Dos minutos de trabajo, y dentro de dos años seguirá valiendo en un juicio."
     ],
     [
      "Me hago deprisa una copia de la carpeta, para estar seguro.",
      "¿Perdona?",
      "Ahora eres *tú* quien tiene datos robados en su ordenador."
     ]
    ]
   ]
  ],
  "after": "Puede que más tarde resulte que todo era legal, por ejemplo porque su empresa ha comprado la otra. Entonces no ha pasado nada, porque no acusaste a nadie. Eso es lo bonito de un buen procedimiento: es correcto en los dos casos."
 },
 "a9-check": {
  "title": "Prueba de conocimientos: Seguridad, medio ambiente, ley",
  "q": [
   [
    "¿Cuándo NO debes llevar una pulsera antiestática?",
    [
     "Al trabajar en una fuente de alimentación u otra alta tensión",
     "Al cambiar la memoria de un servidor o un portátil",
     "Al instalar un procesador en una placa base nueva",
     "Al trabajar en una habitación con una alfombra gruesa"
    ],
    "Te conectaría con la corriente."
   ],
   [
    "¿Dónde van para el transporte los componentes sensibles a la electricidad estática?",
    [
     "Dentro de una bolsa antiestática",
     "Encima de una bolsa antiestática",
     "En papel de aluminio con periódico",
     "En una fiambrera de plástico"
    ],
    "Solo protege el interior de la bolsa."
   ],
   [
    "La fuente de alimentación de un PC está rota. ¿Qué haces?",
    [
     "Sustituirla entera",
     "Abrirla y buscar el fusible",
     "Limpiarla con agua",
     "Ponerle un cable más largo"
    ],
    "Sus condensadores pueden guardar una carga peligrosa, también sin enchufe."
   ],
   [
    "¿Qué es lo primero que haces antes de abrir un PC de sobremesa?",
    [
     "Apagarlo y sacar el enchufe",
     "Activar el cortafuegos",
     "Bajar el brillo",
     "Quitar el panel lateral mientras está en marcha"
    ],
    "Y después pulsar una vez el botón de encendido."
   ],
   [
    "Arde un switch dentro de un armario. ¿Qué extintor es el correcto?",
    [
     "Uno para fuegos eléctricos (clase C)",
     "Un cubo de agua",
     "Uno solo para grasa ardiendo",
     "Ninguno, cerrar la puerta y esperar"
    ],
    "El agua conduce la electricidad. Y primero las personas."
   ],
   [
    "¿Qué hace un SAI en un corte de corriente?",
    [
     "Da tiempo suficiente para apagar como es debido",
     "Alimenta todo el edificio unos días",
     "Repara la línea de la compañía eléctrica",
     "Enfría los ordenadores hasta que vuelve la corriente"
    ],
    "Minutos, no horas."
   ],
   [
    "La tensión baja unos segundos una y otra vez, y las luces se debilitan. ¿Cómo se llama esto?",
    [
     "Caída de tensión (brownout)",
     "Apagón (blackout)",
     "Sobretensión",
     "Conexión a tierra"
    ],
    "Un SAI ayuda, un protector contra sobretensiones no."
   ],
   [
    "A alguien le ha entrado en los ojos líquido para limpiar impresoras. ¿Dónde está escrito qué hacer?",
    [
     "En la ficha de datos de seguridad (SDS, en el examen también MSDS)",
     "En el acuerdo de licencia de usuario final (EULA) de la impresora",
     "En el acuerdo de nivel de servicio (SLA) con el vendedor",
     "En la base de datos de configuración (CMDB)"
    ],
    "Y llama a emergencias. La ficha le dice al médico qué era."
   ],
   [
    "El aire de la sala de servidores está muy seco. ¿Qué se vuelve más probable?",
    [
     "Una descarga electrostática",
     "El óxido",
     "La condensación",
     "Las caídas de tensión"
    ],
    "Por debajo de un 40 por ciento, las chispas saltan con más facilidad."
   ],
   [
    "Encuentras contenido ilegal en el ordenador de un cliente. ¿Cuál es tu primer paso?",
    [
     "Parar, e informar a la persona responsable",
     "Borrarlo, para que nadie más lo vea",
     "Copiarlo en tu propia memoria como prueba",
     "Preguntarle al cliente de dónde viene"
    ],
    "No cambies nada, y no avises a nadie."
   ],
   [
    "¿Qué demuestra la cadena de custodia?",
    [
     "Quién tuvo la prueba, desde cuándo hasta cuándo, sin huecos",
     "Con qué rapidez se reparó el ordenador, y quién lo hizo",
     "Qué licencias había instaladas cuando se encontró",
     "Si la copia de seguridad de la prueba está completa"
    ],
    "Con un hueco, puede no valer nada en un juicio."
   ],
   [
    "Según el orden de volatilidad, ¿qué se guarda primero?",
    [
     "El contenido de la memoria",
     "El disco duro",
     "Las copias de seguridad",
     "Los registros impresos"
    ],
    "Desaparece en cuanto se va la corriente. Solo los registros y la caché del procesador son todavía más fugaces."
   ],
   [
    "Un empleado usa en la empresa un programa que es gratuito «para uso personal». ¿Cuál es el problema?",
    [
     "Infringe la licencia",
     "Ninguno, gratis es gratis",
     "Siempre es malware",
     "Necesita un TPM"
    ],
    "La empresa necesita una licencia de uso corporativo."
   ],
   [
    "Dos empresas quieren hablar de un producto común, y las dos van a revelar secretos. ¿Qué firman?",
    [
     "Un MNDA",
     "Una AUP",
     "Un EULA",
     "Un SOP"
    ],
    "Un acuerdo de confidencialidad mutuo."
   ],
   [
    "¿Por qué hay antes de iniciar sesión un texto que dice que el sistema está supervisado?",
    [
     "Para que nadie pueda decir que no conocía las reglas",
     "Para que el ordenador tenga más tiempo de cargar el perfil",
     "Para que los atacantes crean que el sistema está apagado",
     "Para que el usuario vea qué versión de Windows es"
    ],
    "Un aviso así es cuestión de normas y de ley."
   ]
  ]
 }
};
