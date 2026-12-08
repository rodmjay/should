// Spanish (es-419, usted) words for the pitch deck. Same shape as en.js.
(window.DECK_I18N = window.DECK_I18N || {}).es = {
 meta: { title: "Should: presentación", description: "La presentación de Should: una persona al mando y treinta y cinco agentes de IA haciendo el trabajo.", lang_label: "Idioma" },
 ui: { h1: "Presentación", lede: "Once diapositivas sobre qué es Should y cómo funciona.", download: "Descargar PowerPoint", back: "Volver a Should", demo: "Ver la demostración", slide: "Diapositiva", file: "should-pitch-deck.es.pptx" },
 deck: [
  { kind: "cover", t: "Ponga sus metas de vida en piloto automático.", sub: "Una persona al mando. Treinta y cinco agentes de IA haciendo el trabajo.", foot: "rodmjay.com/should" },
  { kind: "cols", t: "Cada tarea recibe una pregunta: ¿quién la hace?", sub: "Las cuentas, las citas, los trámites y los seguimientos llegan toda la semana. Una lista de pendientes los guarda, y a usted le sigue tocando hacer cada uno.",
    items: [["Usted", "Va a su lista de pendientes como un solo paso concreto."], ["Un agente", "Lo hace ahora. Usted recibe una línea al respecto."], ["Otra persona", "Va a la lista «En espera». Un agente da seguimiento."]] },
  { kind: "chat", t: "Usted responde con 1, 2 o 3", sub: "No hay ninguna app que abrir. Su equipo le escribe una cosa a la vez.", who: "Asistente ejecutivo",
    msgs: [["them", "Buenos días, Sam. Hoy: 2 reuniones, gimnasio a las 5:30 y las compras llegan a las 6. Lo más importante: el registro del vehículo vence el viernes."], ["them", "¿Lo agrego a la lista de hoy?\n1 sí, a la hora del almuerzo · 2 mañana · 3 ya está hecho"], ["me", "1"], ["them", "Listo. Hoy a las 12:15, 10 minutos, con el enlace."]], note: "Ejemplo inventado." },
  { kind: "ladder", t: "Cada meta tiene una razón y un siguiente paso", sub: "Arriba, un valor. Abajo, un paso que puede dar esta semana.",
    items: [["Valor", "Salud: energía para la gente que quiero"], ["A largo plazo", "Estar en forma para caminar por cualquier sendero"], ["Este año", "Correr 10 km"], ["Este trimestre", "Correr 5 km sin parar"], ["Este mes", "Correr tres veces por semana"], ["Esta semana", "Correr martes, jueves y sábado por la mañana"], ["Siguiente paso", "Correr 3 km el martes a las 6:30 a. m."]], note: "Meta inventada." },
  { kind: "staff", t: "Treinta y cinco agentes, cada uno con su trabajo por escrito", sub: "Usted trata con el Asistente ejecutivo. Sus coaches convierten lo que usted valora en metas.",
    items: [["Dinero y papeles", "Contador\nAsesor financiero\nAsesor legal\nResponsable de cumplimiento"], ["Hogar y salud", "Administrador del hogar\nAgente de salud\nChef\nExperto en compras"], ["Su gente", "Gestor de relaciones\nOrganizador de eventos\nEncargado de regalos\nEncargado de mensajes"], ["Trabajo", "Asistente de carrera\nEjecutivo de negocios\nArquitecto de software\nDiseñador"]], note: "Dieciséis de los treinta y cinco." },
  { kind: "rows", t: "Mientras usted duerme, ellos empiezan a trabajar",
    items: [["6:00", "Se organiza su día"], ["6:15", "Se revisa el dinero y se marcan las cuentas"], ["6:30", "Se escribe el resumen del día"], ["7:30", "Se lee el correo postal de hoy"], ["8:00", "Llega su mensaje de la mañana"], ["Todo el día", "Se atienden respuestas y llamadas perdidas; los borradores esperan su 1"], ["Domingo", "Nadie trabaja."]] },
  { kind: "cols", t: "El equipo hace el trabajo pesado. Usted aprueba cada envío.", sub: "Por los canales que usted ya tiene.",
    items: [["Mensajes", "Una cosa por mensaje. Responda 1, 2 o 3. Cada mañana llega un resumen."], ["Correo", "Archiva lo resuelto y redacta respuestas. Nada se envía hasta que usted lo diga."], ["Calendario", "Sus citas se anotan directo. Las invitaciones a otras personas esperan su sí."], ["Llamadas", "Puede llamarle con un resumen y responder sus preguntas."]] },
  { kind: "rows", t: "Trabajan para usted",
    items: [["Su sí", "No se compra, envía, reserva ni borra nada hasta que usted aprueba exactamente eso."], ["Una pregunta", "Cada pregunta viene con tres opciones."], ["Silencio", "No hay mensajes de 9 p. m. a 8 a. m., ni nada los domingos."], ["Sin claves", "No se guardan contraseñas ni números de cuenta completos."], ["Registro", "Cada cambio dice quién lo hizo."]] },
  { kind: "grid", t: "Para quién es",
    items: [["Profesionales con demasiado por hacer", "Un equipo que ve cuentas, citas y seguimientos y le deja una lista corta."], ["Fundadores en solitario", "Agentes para cuentas, trámites, investigación y borradores. Usted decide."], ["Padres y madres que comparten la crianza", "El calendario y los registros al día, con mensajes listos para enviar."], ["Creadores", "Instrucciones para armar su propio equipo de agentes. Todavía no son públicas."]] },
  { kind: "chips", t: "Hecho con piezas que ya existen", sub: "Funciona con Claude, conectado a los servicios que usted ya usa, en una laptop en casa.",
    items: ["Claude", "Claude Code", "Correo", "Calendario", "Lista de pendientes", "Mensajes de texto", "Una base de datos", "Navegador", "APIs de solo lectura"] },
  { kind: "close", t: "¿Quiere un equipo propio?", sub: "Estoy construyendo esto en público, y en 2028 quiero llevar gente a Costa Rica durante una semana para armar cada quien el suyo. Si le interesa, cuénteme.", items: ["rodmjay.com/should", "rodmjay.com/should/demo"], foot: "Rod Johnson" }
 ]
};
