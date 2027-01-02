/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter a5, es. The fields are explained at fill() in js/i18n.js.
export default {
 "a-malware": {
  "title": "Quién vive en el sótano",
  "body": "«Tengo un virus» es lo que dice todo el que llama. Casi siempre es otra cosa, y vale la pena saber cuál, porque cada uno de estos animales quiere algo distinto.\n\n- **Virus**: se cuelga de un archivo y se extiende cuando alguien lo abre.\n- **Troyano**: parece un regalo. Un juego gratis, un conversor de PDF, y dentro hay otra persona.\n- **Ransomware**: lo cifra todo y pide dinero. Solo ayuda de verdad una copia de seguridad que no haya podido alcanzar.\n- El **spyware** observa, los **keyloggers** registran cada tecla, y el **stalkerware** es un spyware que alguien ha instalado en un teléfono para controlar a su pareja.\n- **Rootkit**: se esconde tan hondo en el sistema que el propio Windows te miente sobre él. Reinstala.\n- **Virus del sector de arranque**: arranca antes que Windows. Contra él se inventó Secure Boot.\n- **Criptominero**: no quiere nada tuyo salvo electricidad. El ventilador suena fuerte y el ordenador va lento, de día y de noche.\n- **Sin archivos**: vive solo en la memoria y usa herramientas como PowerShell. No hay ningún archivo que encontrar, y por eso son tan importantes los registros.\n- **Adware** y **PUP**, programas potencialmente no deseados: la barra de herramientas que alguien ha aceptado a base de *Siguiente, Siguiente, Siguiente*.\n\nSi una compañera te cuenta que ha encontrado en su teléfono una aplicación de rastreo y que tiene miedo de la persona que la instaló, no la borres sin más. Puede ser una prueba, y borrarla puede avisar a esa persona. Pregúntale qué quiere ella, y ayúdala a encontrar un centro de asesoramiento profesional. Debería llamar allí desde otro teléfono.\n\n## Quién ayuda\n\n- **Antivirus** y **antimalware**: conocen lo conocido.\n- **EDR**, detección y respuesta en el equipo: vigila el *comportamiento* de un ordenador, da la alarma y puede aislarlo. El **XDR** une esto con el correo, la red y la nube. El **MDR** es EDR con personas: un equipo de fuera mira las alarmas de noche, mientras duermes.\n- **Puerta de enlace de seguridad del correo**: aparta correos antes de que lleguen.\n- **Cortafuegos de software**: bloquea lo que nadie ha pedido.\n- **Entorno de recuperación**, que el examen llama también *consola de recuperación*: repara desde fuera, mientras el Windows enfermo duerme.\n- **Formación de los usuarios**, con **entrenamiento contra el phishing**: la protección más barata de todas. Sin castigos. A quien se castiga por un clic, esconde el siguiente.\n- **Reinstalar el sistema**: suena a derrota, y a menudo es el camino más rápido y el único seguro."
 },
 "a-tricks": {
  "title": "El arte de que te dejen entrar",
  "body": "¿Por qué iba alguien a romper una cerradura si puede pedir la llave? La **ingeniería social** ataca a las personas y no a los ordenadores. Trabaja con cuatro sentimientos: la prisa, el miedo, las ganas de ayudar y el respeto al jefe.\n\n- **Phishing**: un correo a miles de personas. **Spear phishing**: un correo solo para ti, con tu nombre y tu proyecto. **Whaling**: lo mismo, pero el objetivo es la dirección.\n- **Vishing**: con la voz, por teléfono. **Smishing**: por SMS. **Phishing con código QR**: una pegatina con un código falso en el parquímetro.\n- **Correo empresarial comprometido** (BEC): el correo viene de verdad del buzón del jefe, porque se lo han quitado. «Por favor, paga hoy esta factura, estoy en una reunión». La respuesta es siempre una llamada a un número que ya tienes.\n- **Suplantación**: «Soy de la empresa de los ascensores». **Tailgating**: entrar detrás de alguien. **Shoulder surfing**: leer por encima del hombro. **Dumpster diving**: leer en la basura, así que tritura el papel.\n\n## Ataques a la máquina\n\n- **DoS** y **DDoS**: tantas peticiones que un servidor se viene abajo. La segunda D significa que vienen de miles de ordenadores.\n- **Gemelo malvado**: una wifi con el mismo nombre que la verdadera, y con más señal. **Ataque en la ruta**: alguien se sienta en medio y va leyendo.\n- **Spoofing**: un remitente falso, una dirección falsa, un número falso en la pantalla.\n- La **fuerza bruta** prueba todas las combinaciones, y un **ataque de diccionario** prueba primero las más populares. Contra los dos: longitud, bloqueo, MFA.\n- **Inyección SQL**: comandos para la base de datos, escritos en un campo de búsqueda. **Cross-site scripting** (XSS): un script ajeno en una página de la que te fías.\n- **Día cero**: un agujero para el que todavía no hay actualización. **Ataque a la cadena de suministro**: el atacante no viene a ti, sino a un programa del que te fías, y llega con su próxima actualización.\n- **Amenaza interna**: alguien con una cuenta de verdad. Puede ser rabia, y mucho más a menudo es un descuido.\n\n## Ventanas abiertas\n\nSistemas sin actualizaciones (**sin parches**), sin antivirus ni cortafuegos (**sin protección**), después del fin de su vida (**EOL**), y los que no siguen las reglas de la empresa (**no conformes**). Y **BYOD**, trae tu propio dispositivo: teléfonos privados con correo de la empresa, y con los juegos de los niños."
 },
 "a-tricks-match": {
  "title": "¿Qué ha sido eso?",
  "body": "Diez avisos de una semana en el servicio de asistencia. Dale a cada uno su nombre. En un ticket, el nombre correcto decide a quién se despierta.",
  "key": "Prisa, miedo, ganas de ayudar, respeto. Si un mensaje usa uno de ellos, ve más despacio.",
  "ask": "Ataque",
  "rows": [
   [
    "«No se ha podido entregar su paquete», como SMS con un enlace",
    "Smishing"
   ],
   [
    "Alguien de «Microsoft» llama y quiere conectarse al ordenador",
    "Vishing"
   ],
   [
    "El correo va dirigido solo a la directora financiera y menciona la reunión del consejo de ayer",
    "Whaling"
   ],
   [
    "Un hombre con dos cajas: «¿Me sujeta la puerta?»",
    "Tailgating"
   ],
   [
    "En la cafetería hay dos redes con el mismo nombre",
    "Gemelo malvado"
   ],
   [
    "El servidor web recibe 900.000 peticiones por minuto desde 60 países",
    "DDoS"
   ],
   [
    "En el campo de búsqueda de la tienda: `' OR 1=1 --`",
    "Inyección SQL"
   ],
   [
    "4.000 inicios de sesión fallidos para una cuenta, con palabras de una lista",
    "Ataque de diccionario"
   ],
   [
    "La actualización firmada de un programa de confianza contiene malware",
    "Ataque a la cadena de suministro"
   ],
   [
    "El buzón verdadero del director pide un pago rápido a una cuenta nueva",
    "Correo empresarial comprometido"
   ]
  ],
  "after": "Un ataque con el nombre correcto recibe la ayuda correcta. «Algo raro» recibe un sitio al final de la cola."
 },
 "a-tensteps": {
  "title": "Diez pasos, y el orden importa",
  "body": "Este es el objetivo con más posibilidades de traer una pregunta en la que hay que poner algo en el orden correcto. Léelo una vez como un cuento, y nunca tendrás que aprenderlo de memoria.\n\nEl ordenador de la vecina enseña cupones en todas las páginas.\n\n- **1. Investigar y verificar los síntomas.** ¿Es malware de verdad? Mira antes de actuar, y escribe lo que ves.\n- **2. Poner el sistema en cuarentena.** Saca el cable de red, apaga la wifi. Lo que hay ahí dentro no debe llamar a casa ni visitar a los demás ordenadores.\n- **3. Desactivar Restaurar sistema** en Windows Home. Si no, el malware duerme en un punto de restauración y vuelve en primavera.\n- **4. Remediar el sistema infectado.** Ahora empieza la limpieza: los pasos 5 y 6.\n- **5. Actualizar el software antimalware.** Una lista vieja no conoce al ladrón nuevo. Usa una red de invitados que solo lleve a internet, o pasa las definiciones en una memoria.\n- **6. Analizar y eliminar**, en **modo seguro** o desde un **entorno de preinstalación** si se defiende.\n- **7. Volver a aplicar la imagen o reinstalar**, si no se puede eliminar, o si no puedes estar seguro.\n- **8. Programar análisis y ejecutar actualizaciones**, para que no vuelva a pasar.\n- **9. Activar Restaurar sistema y crear un punto de restauración**, esta vez limpio.\n- **10. Educar al usuario final.** Con amabilidad, en dos frases. «El programa de los cupones era el regalo con el ladrón dentro. La próxima vez, llámeme antes de pulsar Siguiente».\n\nLos dos errores más populares: empezar por el análisis, mientras el ordenador sigue conectado con todos los demás. Y olvidar el paso 3, y extrañarse luego en el paso 9. No se puede crear un punto de restauración limpio mientras sigan ahí los sucios."
 },
 "a-ten-order": {
  "title": "Pon los diez pasos en orden",
  "body": "Justo esto puede salir en el examen como una lista para ordenar. Dale a cada paso su número.",
  "key": "Mirar, aislar, cortar la vuelta, limpiar, proteger, explicar.",
  "ask": "Paso",
  "rows": [
   "Investigar y verificar los síntomas | 1",
   "Poner en cuarentena el sistema infectado | 2",
   "Desactivar Restaurar sistema | 3",
   "Empezar a remediar el sistema infectado | 4",
   "Actualizar el software antimalware | 5",
   "Analizar, y eliminar lo encontrado, en modo seguro si hace falta | 6",
   "Volver a aplicar la imagen o reinstalar, si no se puede eliminar | 7",
   "Programar análisis y ejecutar actualizaciones | 8",
   "Activar Restaurar sistema y crear un punto de restauración | 9",
   "Educar al usuario final | 10"
  ],
  "after": "Si olvidas los números, cuéntate la historia de la vecina. El orden se explica solo."
 },
 "a-sc-coupons": {
  "title": "Cupones para todos",
  "body": "Una pequeña oficina de contabilidad a la vuelta de la esquina, tres personas, sin informáticos. La señora Abernathy te ha traído su ordenador. «Va lentísimo, y hay cupones por todas partes. Mi sobrino instaló algo, para ahorrar dinero».\n\nHazlo en el orden de los diez pasos. Para la actualización necesitas internet un momento: aquí el cable lleva a una red de invitados que no está conectada con nada más. Así que primero saca el ordenador de la red, y después vuelve a conectarlo para la actualización.",
  "key": "Aísla antes de limpiar, y cierra el camino de vuelta antes de celebrarlo. El paso diez es una frase amable para el sobrino.",
  "hint": "Primero mira: Get-MpThreatDetection, Get-Process, y la clave Run del Registro. Después los diez pasos, uno tras otro.",
  "goals": [
   "El adaptador de red se desactivó antes de limpiar nada, y al final vuelve a funcionar.",
   "Los puntos de restauración viejos ya no están: se desactivó Restaurar sistema.",
   "Las definiciones de Defender están al día, y después se ha hecho un análisis.",
   "El malware no está en marcha, su archivo ya no existe, y no vuelve a arrancar con Windows.",
   "Defender analiza cada semana en un día fijo.",
   "Restaurar sistema está activado otra vez, con un punto de restauración nuevo y limpio."
  ]
 },
 "a5-check": {
  "title": "Prueba de conocimientos: Malware y ataques",
  "q": [
   [
    "Un ordenador va lento de día y de noche, el ventilador suena fuerte, y no se ha robado ni cifrado nada. ¿Qué sospechas?",
    [
     "Un criptominero",
     "Ransomware",
     "Un keylogger",
     "Un virus del sector de arranque"
    ],
    "Solo quiere tiempo de cálculo."
   ],
   [
    "El antivirus no encuentra ningún archivo, pero los registros muestran comandos raros de PowerShell iniciados desde la memoria. ¿Qué es?",
    [
     "Malware sin archivos",
     "Adware",
     "Un virus del sector de arranque",
     "Un PUP"
    ],
    "Usa lo que Windows ya tiene. Por eso importa tanto el registro."
   ],
   [
    "Una empresa con dos personas en informática quiere que alguien reaccione a las alarmas también de noche. ¿Qué encaja?",
    [
     "MDR",
     "Un cortafuegos de software",
     "Antivirus en cada ordenador",
     "Una puerta de enlace de correo"
    ],
    "Managed detection and response: la técnica del EDR, con un equipo de fuera."
   ],
   [
    "Todos los archivos tienen una extensión nueva, y un texto pide dinero. ¿Cuál es la mejor manera de recuperar los datos?",
    [
     "De una copia de seguridad que no estaba conectada",
     "Con Restaurar sistema",
     "Pagando, porque eso está garantizado",
     "Con el Liberador de espacio en disco"
    ],
    "Nadie garantiza nada después de un pago. Y el ransomware busca también las copias conectadas."
   ],
   [
    "Se encuentra un rootkit en un ordenador. ¿Cuál es el camino más seguro?",
    [
     "Reinstalar el sistema",
     "Un análisis rápido",
     "Borrar los datos del navegador",
     "Cambiar el fondo de pantalla y la contraseña"
    ],
    "Le miente al sistema sobre sí mismo. No puedes estar seguro de que se haya ido."
   ],
   [
    "Un correo del buzón verdadero del director le pide a la contable una transferencia urgente. ¿Qué debe hacer?",
    [
     "Llamar al director a un número que ya tiene",
     "Contestar al correo y preguntar si es auténtico",
     "Pagar, porque el remitente es auténtico",
     "Reenviarlo a todos los compañeros"
    ],
    "Si le han quitado el buzón, el atacante también contesta al correo."
   ],
   [
    "Los huéspedes de un hotel se unen a una red llamada «Hotel-WiFi». Es de un portátil que está en el vestíbulo. ¿Qué es esto?",
    [
     "Un gemelo malvado",
     "Un ataque de día cero",
     "Smishing",
     "Un ataque de diccionario"
    ],
    "El mismo nombre, y una señal más fuerte. Una VPN ayuda."
   ],
   [
    "¿Qué es un ataque de día cero?",
    [
     "Un ataque por un agujero para el que todavía no hay actualización",
     "Un ataque que empieza el día después de una actualización nueva",
     "Un ataque que termina en menos de veinticuatro horas",
     "Un ataque a un ordenador que todavía está en su caja"
    ],
    "El fabricante ha tenido cero días para arreglarlo."
   ],
   [
    "¿Qué medida ayuda mejor contra los ataques de fuerza bruta a las cuentas?",
    [
     "Un bloqueo después de intentos fallidos, junto con MFA",
     "Un SSID oculto, junto con una señal wifi fuerte",
     "Un nombre de usuario más largo que la contraseña",
     "Un protector de pantalla que salta a los cinco minutos"
    ],
    "A los cinco intentos se acabó, y una contraseña adivinada no basta por sí sola."
   ],
   [
    "Alguien encuentra listas de clientes impresas en la basura detrás del edificio. ¿Qué ataque ha sido, y qué ayuda?",
    [
     "Dumpster diving, y una trituradora",
     "Tailgating, y un vestíbulo",
     "Spoofing, y un cortafuegos",
     "Vishing, y formación"
    ],
    "El papel también son datos."
   ],
   [
    "Has confirmado que un ordenador está infectado. ¿Cuál es el siguiente paso?",
    [
     "Ponerlo en cuarentena",
     "Actualizar el software antimalware",
     "Analizarlo",
     "Educar al usuario"
    ],
    "Lo primero es que no haga daño a nadie más."
   ],
   [
    "¿Por qué se desactiva Restaurar sistema antes de la limpieza?",
    [
     "Para que el malware no sobreviva en un punto de restauración",
     "Para que el análisis tenga más espacio libre en el disco",
     "Para que el usuario no pueda deshacer el trabajo del técnico",
     "Para que Windows pueda descargar otra vez sus actualizaciones"
    ],
    "Al desactivarlo se borran los puntos viejos."
   ],
   [
    "El malware impide el análisis mientras Windows funciona con normalidad. ¿Qué intentas?",
    [
     "Analizar en modo seguro o desde un entorno de preinstalación",
     "Repetir el análisis hasta que un día llegue al final",
     "Desinstalar el antivirus e instalar otro",
     "Unir el ordenador a un dominio y analizarlo desde allí"
    ],
    "Si Windows duerme, el malware también duerme."
   ],
   [
    "¿Cuál es el último de los diez pasos?",
    [
     "Educar al usuario final",
     "Crear un punto de restauración",
     "Programar análisis",
     "Cerrar el ticket"
    ],
    "Si no, os volveréis a ver el mes que viene."
   ],
   [
    "Después de la limpieza quieres crear un punto de restauración. ¿Qué paso va justo antes?",
    [
     "Activar otra vez Restaurar sistema",
     "Poner el ordenador en cuarentena",
     "Actualizar el software antimalware",
     "Reinstalar Windows"
    ],
    "Lo desactivaste en el paso 3."
   ]
  ]
 }
};
