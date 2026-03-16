export type Question = {
  id: number
  text: string
  options: string[]
  correctAnswer: number
  explanation?: string
}

export type QuestionCategory = {
  name: string
  description: string
  questions: Question[]
  color: string
  icon: string
  cromo: string
}

// ============ PREGUNTAS PARA NIÑOS (6-12 años) ============

// Categoría: Conceptos Básicos del Dinero
export const NINOS_CONCEPTOS_BASICOS: Question[] = [
  { id: 1, text: "¿Qué es el dinero?", options: ["Un juguete", "Algo para comprar cosas", "Comida", "Un animal"], correctAnswer: 1, explanation: "El dinero es lo que usamos para comprar lo que necesitamos." },
  { id: 2, text: "¿Cómo se gana el dinero?", options: ["Durmiendo", "Trabajando", "Viendo TV", "Jugando"], correctAnswer: 1, explanation: "Trabajar es la forma principal de ganar dinero." },
  { id: 3, text: "¿Qué es ahorrar?", options: ["Gastar todo", "Guardar para después", "Perder dinero", "Regalar"], correctAnswer: 1, explanation: "Ahorrar es guardar dinero para el futuro." },
  { id: 4, text: "¿Qué es una necesidad?", options: ["Un dulce", "Comida y agua", "Un videojuego", "Un juguete"], correctAnswer: 1, explanation: "Las necesidades son cosas vitales como la comida." },
  { id: 5, text: "¿Qué es un deseo?", options: ["Dormir", "Un juguete nuevo", "Comer", "Tener ropa"], correctAnswer: 1, explanation: "Un deseo es algo que quieres pero no es vital." },
  { id: 6, text: "¿De dónde viene el dinero del cajero?", options: ["Es gratis", "De tus ahorros en el banco", "De una máquina mágica", "Del cielo"], correctAnswer: 1, explanation: "El cajero te da el dinero que tú o tus padres guardaron en el banco." },
  { id: 7, text: "Si rompes tu alcancía, ¿qué encuentras?", options: ["Dulces", "Tus ahorros", "Papel viejo", "Arena"], correctAnswer: 1, explanation: "En la alcancía guardas tus monedas y billetes ahorrados." },
  { id: 8, text: "¿Qué pasa si gastas más de lo que tienes?", options: ["Te dan un premio", "Te quedas sin dinero", "Ganas más dinero", "No pasa nada"], correctAnswer: 1, explanation: "Si gastas más de lo que tienes, te quedas con deudas o sin fondos." },
  { id: 9, text: "¿Cuál es una herramienta para ahorrar?", options: ["Un martillo", "Una alcancía", "Un tenedor", "Un lápiz"], correctAnswer: 1, explanation: "La alcancía es perfecta para empezar a ahorrar monedas." },
  { id: 10, text: "¿Por qué el dinero tiene diferentes valores?", options: ["Para confundirnos", "Para comprar cosas de distinto precio", "Porque sí", "Para que sea colorido"], correctAnswer: 1, explanation: "Diferentes valores nos permiten pagar cantidades exactas." }
]

// Categoría: Ahorro y Metas
export const NINOS_AHORRO_METAS: Question[] = [
  { id: 11, text: "¿Para qué sirve una meta de ahorro?", options: ["Para gastar más", "Para saber cuánto dinero necesitamos guardar", "Para perder tiempo", "Para nada"], correctAnswer: 1, explanation: "Una meta nos ayuda a enfocarnos en ahorrar para algo especial." },
  { id: 12, text: "Si ahorras $1 al día, ¿cuánto tendrás en una semana?", options: ["$5", "$7", "$10", "$1"], correctAnswer: 1, explanation: "7 días x $1 = $7." },
  { id: 13, text: "¿Qué es una meta a corto plazo?", options: ["Comprar algo en un año", "Comprar algo esta semana", "Comprar una casa", "Nunca comprar nada"], correctAnswer: 1, explanation: "Corto plazo significa que falta poquito tiempo." },
  { id: 14, text: "¿Dónde es seguro ahorrar?", options: ["En el parque", "En un banco o alcancía", "Bajo el sol", "En la calle"], correctAnswer: 1, explanation: "El banco y la alcancía protegen tu dinero." },
  { id: 15, text: "¿Qué debes hacer si quieres un juguete caro?", options: ["Llorar", "Ahorrar poco a poco", "Pedirlo mil veces", "Gastar en dulces"], correctAnswer: 1, explanation: "Ahorrar con paciencia permite comprar cosas grandes." },
  { id: 16, text: "¿Qué es un presupuesto para un niño?", options: ["Un dibujo", "Un plan de qué comprar", "Un tipo de comida", "Un juego"], correctAnswer: 1, explanation: "Un presupuesto es decidir en qué vas a usar tu dinero." },
  { id: 17, text: "¿Qué ayuda a que tus ahorros crezcan?", options: ["Gastar cada domingo", "No sacar dinero de la alcancía", "Perder las monedas", "Esconder el dinero"], correctAnswer: 1, explanation: "La constancia hace que el dinero se acumule." },
  { id: 18, text: "Si recibes dinero en tu cumple, ¿qué es mejor?", options: ["Ahorrar una parte", "Gastar todo en 5 minutos", "Perderlo", "Regalarlo a un extraño"], correctAnswer: 0, explanation: "Ahorrar una parte de tus regalos es un gran hábito." },
  { id: 19, text: "¿Qué es una meta a largo plazo?", options: ["Algo para mañana", "Algo para dentro de mucho tiempo", "Algo que no importa", "Algo gratis"], correctAnswer: 1, explanation: "Largo plazo requiere más tiempo y ahorro." },
  { id: 20, text: "¿Cómo te sientes al cumplir una meta de ahorro?", options: ["Triste", "Orgulloso y feliz", "Enojado", "Cansado"], correctAnswer: 1, explanation: "Lograr lo que te propones da mucha satisfacción." }
]

// Categoría: Matemáticas del Dinero
export const NINOS_MATEMATICAS_DINERO: Question[] = [
  { id: 21, text: "3 dulces cuestan $2 cada uno. ¿Total?", options: ["$5", "$6", "$7", "$8"], correctAnswer: 1, explanation: "3 x 2 = 6." },
  { id: 22, text: "Tienes $50 y compras algo de $35. ¿Sobra?", options: ["$10", "$15", "$20", "$25"], correctAnswer: 1, explanation: "50 - 35 = 15." },
  { id: 23, text: "Ahorras $3 por 4 semanas. ¿Total?", options: ["$9", "$12", "$15", "$18"], correctAnswer: 1, explanation: "3 x 4 = 12." },
  { id: 24, text: "Divide $16 entre 4 amigos.", options: ["$3", "$4", "$5", "$6"], correctAnswer: 1, explanation: "16 / 4 = 4." },
  { id: 25, text: "2 monedas de $5 y 3 de $2. ¿Total?", options: ["$14", "$16", "$18", "$20"], correctAnswer: 1, explanation: "10 + 6 = 16." },
  { id: 26, text: "Si un helado cuesta $1.50 y tienes $2, ¿te alcanza?", options: ["No", "Sí, y sobra $0.50", "Sí, exacto", "Falta dinero"], correctAnswer: 1, explanation: "2 - 1.50 = 0.50." },
  { id: 27, text: "Tienes 10 monedas de 10 centavos. ¿Cuánto es?", options: ["$0.50", "$1.00", "$2.00", "$10.00"], correctAnswer: 1, explanation: "10 x 0.10 = 1.00." },
  { id: 28, text: "Un juguete de $20 tiene rebaja de $5. ¿Precio final?", options: ["$10", "$15", "$25", "$20"], correctAnswer: 1, explanation: "20 - 5 = 15." },
  { id: 29, text: "Si ganas $5 por lavar el auto y $2 por limpiar tu cuarto. ¿Total?", options: ["$5", "$7", "$8", "$10"], correctAnswer: 1, explanation: "5 + 2 = 7." },
  { id: 30, text: "Tienes $10. Compras dulces de $3 y un jugo de $4. ¿Te queda?", options: ["$2", "$3", "$4", "$5"], correctAnswer: 1, explanation: "10 - 7 = 3." }
]

// Categoría: Seguridad Financiera
export const NINOS_SEGURIDAD_FINANCIERA: Question[] = [
  { id: 31, text: "¿Qué haces si un extraño te ofrece dinero?", options: ["Aceptarlo", "Decir no y avisar a tus padres", "Pedir más", "Ir con él"], correctAnswer: 1, explanation: "Tu seguridad es lo primero, nunca aceptes nada de extraños." },
  { id: 32, text: "¿Dónde es seguro guardar el dinero?", options: ["En la mochila", "En una alcancía o banco", "En la mano", "En el suelo"], correctAnswer: 1, explanation: "El banco y la alcancía son lugares protegidos." },
  { id: 33, text: "¿Debes contarle a todo el mundo cuánto dinero tienes?", options: ["Sí", "No, es privado por seguridad", "Solo a desconocidos", "Gritarlo en el parque"], correctAnswer: 1, explanation: "Mantener tu información financiera privada te protege." },
  { id: 34, text: "Si encuentras dinero en la escuela, ¿qué haces?", options: ["Dárselo al profe para buscar al dueño", "Quedártelo", "Gastarlo rápido", "Esconderlo"], correctAnswer: 0, explanation: "Ser honesto es valioso en las finanzas y en la vida." },
  { id: 35, text: "¿Qué haces si pierdes tu billetera?", options: ["No decir nada", "Avisar a un adulto de confianza", "Llorar y ya", "Culpar a alguien"], correctAnswer: 1, explanation: "Los adultos pueden ayudarte a resolver el problema." },
  { id: 36, text: "¿Es buena idea prestar dinero a extraños?", options: ["Sí", "No", "Tal vez", "Solo si me dan dulces"], correctAnswer: 1, explanation: "Nunca interactúes financieramente con desconocidos." },
  { id: 37, text: "¿Cómo sabes si un billete es real?", options: ["Porque es bonito", "Revisando sus marcas de seguridad", "Si huele a flores", "Todos son reales"], correctAnswer: 1, explanation: "Los billetes tienen marcas especiales para evitar engaños." },
  { id: 38, text: "¿Qué es una clave o PIN?", options: ["Un secreto para usar tu dinero", "Tu nombre", "Tus años", "Un juguete"], correctAnswer: 0, explanation: "El PIN es secreto para que solo tú uses tus ahorros." },
  { id: 39, text: "¿A quién le puedes dar tu clave secreta?", options: ["Al vecino", "A nadie (solo padres)", "A mis amigos", "A todos"], correctAnswer: 1, explanation: "Las claves son personales y secretas." },
  { id: 40, text: "¿Qué significa cuidar el dinero?", options: ["No usarlo nunca", "No gastarlo en cosas tontas", "Esconderlo en el jardín", "Llevarlo siempre en la mano"], correctAnswer: 1, explanation: "Cuidar el dinero es gastarlo con sabiduría." }
]

// Categoría: Gasto Inteligente
export const NINOS_GASTO_INTELIGENTE: Question[] = [
  { id: 41, text: "¿Qué es comparar precios?", options: ["Ver en dos tiendas cuál es más barato", "Comprar lo primero que veo", "Comprar lo más caro", "No mirar el precio"], correctAnswer: 0, explanation: "Comparar ayuda a estirar más tu dinero." },
  { id: 42, text: "Si ves un comercial de un juguete, ¿significa que es el mejor?", options: ["Sí", "No siempre, quieren vender", "Tal vez", "Los comerciales no mienten"], correctAnswer: 1, explanation: "La publicidad trata de convencernos, debemos pensar antes de comprar." },
  { id: 43, text: "¿Qué es aprovechar una oferta?", options: ["Comprar algo más caro", "Comprar algo a menor precio", "Comprar algo que no necesito", "Gastar todo"], correctAnswer: 1, explanation: "Las ofertas nos permiten obtener lo mismo por menos dinero." },
  { id: 44, text: "Antes de comprar algo, ¿qué debes preguntarte?", options: ["¿Es brillante?", "¿Realmente lo necesito?", "¿Mi amigo lo tiene?", "¿Es grande?"], correctAnswer: 1, explanation: "Diferenciar necesidad de deseo evita gastos innecesarios." },
  { id: 45, text: "¿Es mejor comprar calidad o solo lo barato?", options: ["Solo lo barato", "Calidad que dure más", "Lo que sea", "Lo que tenga más luces"], correctAnswer: 1, explanation: "A veces lo muy barato se rompe rápido y terminas gastando más." },
  { id: 46, text: "¿Qué es una lista de compras?", options: ["Un dibujo de gatos", "Anotar qué necesito para no gastar de más", "Una carta para Santa", "Papel para reciclar"], correctAnswer: 1, explanation: "La lista te ayuda a comprar solo lo necesario." },
  { id: 47, text: "Si tienes $10, ¿es mejor comprar 10 dulces baratos o 1 juguete que te dure mucho?", options: ["Los dulces", "El juguete", "Nada", "Regalar los $10"], correctAnswer: 1, explanation: "Invertir en algo duradero suele ser mejor gasto." },
  { id: 48, text: "¿Qué significa 'reciclar' en el dinero?", options: ["Lavar billetes", "Usar cosas que ya tenemos en vez de comprar nuevas", "Tirar monedas al tacho", "No usar dinero"], correctAnswer: 1, explanation: "Reutilizar es una forma de ahorrar dinero." },
  { id: 49, text: "¿Para qué sirve el vuelto?", options: ["Es basura", "Es dinero que te deben devolver", "Es un regalo", "No sirve"], correctAnswer: 1, explanation: "Siempre revisa que te den el vuelto correcto." },
  { id: 50, text: "¿Comprar impulsivamente es bueno?", options: ["Sí, es divertido", "No, gastas en lo que no necesitas", "Tal vez", "Solo los domingos"], correctAnswer: 1, explanation: "Gastar sin pensar te deja sin ahorros para cosas importantes." }
]

// Categoría: Donación y Solidaridad
export const NINOS_DONACION: Question[] = [
  { id: 51, text: "¿Qué significa donar?", options: ["Vender algo", "Dar sin esperar nada a cambio", "Cambiar de juguete", "Perder algo"], correctAnswer: 1, explanation: "Donar es ayudar a otros con lo que tenemos." },
  { id: 52, text: "¿Solo se puede donar dinero?", options: ["Sí", "No, también tiempo y cosas", "Solo monedas", "Nada"], correctAnswer: 1, explanation: "Puedes donar ropa, juguetes o ayudar a otros." },
  { id: 53, text: "¿Por qué es bueno compartir?", options: ["Para que me den un premio", "Para ayudar a que otros sean felices", "Para deshacerme de basura", "Porque me obligan"], correctAnswer: 1, explanation: "La generosidad mejora nuestro entorno." },
  { id: 54, text: "¿Qué puedes hacer con los juguetes que ya no usas?", options: ["Botarlos", "Donarlos a otros niños", "Venderlos muy caros", "Esconderlos"], correctAnswer: 1, explanation: "Tus juguetes viejos pueden ser tesoros para otros." },
  { id: 55, text: "Si ves una alcancía para ayudar a perritos, ¿qué es?", options: ["Un robo", "Donación para una causa", "Una broma", "Para comprar dulces"], correctAnswer: 1, explanation: "Las donaciones ayudan a causas sociales o animales." },
  { id: 56, text: "¿Necesitas ser rico para donar?", options: ["Sí", "No, un poquito también ayuda", "Solo los adultos", "Solo los reyes"], correctAnswer: 1, explanation: "Incluso una pequeña acción cuenta mucho." },
  { id: 57, text: "¿Cómo te sientes cuando ayudas a alguien?", options: ["Enojado", "Feliz y satisfecho", "Cansado", "Igual que siempre"], correctAnswer: 1, explanation: "Ayudar a los demás genera bienestar personal." },
  { id: 58, text: "¿Qué es el voluntariado?", options: ["Trabajar por dinero", "Dar tu tiempo para ayudar gratis", "Un juego de video", "Correr mucho"], correctAnswer: 1, explanation: "El tiempo es tan valioso como el dinero para ayudar." },
  { id: 59, text: "Si tienes dos manzanas y tu amigo ninguna, ¿qué es generoso?", options: ["Comer las dos", "Darle una", "Esconderlas", "Venderle una"], correctAnswer: 1, explanation: "Compartir lo que tenemos es un gran valor." },
  { id: 60, text: "¿Se puede donar conocimiento?", options: ["No", "Sí, enseñando a otros", "Solo en la escuela", "Es imposible"], correctAnswer: 1, explanation: "Enseñar a alguien algo que sabes es una forma de donar." }
]

// Categoría: El Futuro y Metas
export const NINOS_FUTURO_METAS: Question[] = [
  { id: 61, text: "¿Qué quieres ser de grande tiene que ver con el dinero?", options: ["No", "Sí, tu trabajo te dará ingresos", "Solo si eres astronauta", "Nada que ver"], correctAnswer: 1, explanation: "Elegir una profesión te ayuda a planear tu futuro financiero." },
  { id: 62, text: "¿Por qué los adultos ahorran para el futuro?", options: ["Para viajar y estar tranquilos", "Porque les gusta guardar papel", "No ahorran", "Para dárselo a los Michis"], correctAnswer: 0, explanation: "Ahorrar permite vivir mejor cuando seas mayor." },
  { id: 63, text: "¿Qué es una inversión para un niño?", options: ["Comprar dulces", "Estudiar y aprender cosas nuevas", "Dormir mucho", "Tener muchos juguetes"], correctAnswer: 1, explanation: "Aprender es la mejor inversión en ti mismo." },
  { id: 64, text: "Si ahorras hoy, ¿cómo será tu mañana?", options: ["Más difícil", "Con más opciones y tranquilidad", "Igual", "Sin dinero"], correctAnswer: 1, explanation: "El ahorro de hoy es la base del futuro." },
  { id: 65, text: "¿Qué es un fondo de emergencia?", options: ["Dinero para juguetes", "Dinero guardado por si pasa algo inesperado", "Una piscina", "Un pastel"], correctAnswer: 1, explanation: "Sirve para estar preparados ante accidentes o sorpresas." },
  { id: 66, text: "¿Puedes tener varias metas de ahorro a la vez?", options: ["No, solo una", "Sí, una para un juguete y otra para el futuro", "Solo los adultos", "Es prohibido"], correctAnswer: 1, explanation: "Puedes organizar tus ahorros en diferentes sobres o alcancías." },
  { id: 67, text: "¿Qué es la paciencia en el ahorro?", options: ["Estar apurado", "Saber esperar para comprar algo mejor", "No ahorrar", "Gritar"], correctAnswer: 1, explanation: "Esperar ayuda a no gastar en cosas que no importan." },
  { id: 68, text: "Si ahorras para la universidad desde ahora, ¿eres...?", options: ["Aburrido", "Muy inteligente y prevenido", "Un genio", "Un gato"], correctAnswer: 1, explanation: "Planear con mucha anticipación es una gran estrategia." },
  { id: 69, text: "¿Qué es el interés en un banco?", options: ["Un dibujo", "Un premio que te dan por guardar dinero", "Un castigo", "Una moneda falsa"], correctAnswer: 1, explanation: "El banco te da un poquito más de dinero como recompensa por ahorrar ahí." },
  { id: 70, text: "¿Tus sueños cuestan dinero?", options: ["Todos gratis", "Muchos requieren ahorro y esfuerzo", "Ninguno", "Solo los que tienenMichis"], correctAnswer: 1, explanation: "Para lograr grandes cosas, a veces necesitamos planear y ahorrar." }
]

// Categoría: Dinero y Tecnología
export const NINOS_TECNOLOGIA: Question[] = [
  { id: 71, text: "¿Qué es el dinero digital?", options: ["Dinero que no se toca pero está en tarjetas o apps", "Dinero de juguete", "Dibujos de billetes", "No existe"], correctAnswer: 0, explanation: "Hoy en día usamos mucho el dinero a través de internet." },
  { id: 72, text: "¿Qué es una tarjeta de débito?", options: ["Un pedazo de plástico mágico", "Una tarjeta que usa el dinero del banco", "Un cromo", "Un juguete"], correctAnswer: 1, explanation: "La tarjeta te permite pagar sin cargar billetes." },
  { id: 73, text: "¿Es seguro comprar por internet?", options: ["Siempre", "Solo con ayuda de tus padres en sitios seguros", "Nunca", "Solo si el sitio tiene gatitos"], correctAnswer: 1, explanation: "La seguridad digital es clave para cuidar el dinero." },
  { id: 74, text: "¿Qué es un cajero automático?", options: ["Una máquina que vende dulces", "Una máquina que te da tu dinero guardado", "Una caja de juegos", "Un robot"], correctAnswer: 1, explanation: "Te da acceso a tus ahorros las 24 horas." },
  { id: 75, text: "¿Puedes ganar dinero jugando videojuegos?", options: ["Imposible", "A veces, en torneos o creando contenido", "Solo si pierdes", "Siempre"], correctAnswer: 1, explanation: "La tecnología ha creado nuevas formas de trabajar." },
  { id: 76, text: "¿Qué es una app de banco?", options: ["Un juego", "Una aplicación para ver tus ahorros en el celular", "Para ver videos", "Para tomar fotos"], correctAnswer: 1, explanation: "Te permite controlar tu dinero desde cualquier lugar." },
  { id: 77, text: "¿Qué pasa si alguien te pide tus datos de tarjeta por chat?", options: ["Se los doy", "No, es un peligro y aviso a mis padres", "Le pregunto su nombre", "Le doy datos falsos"], correctAnswer: 1, explanation: "Nunca compartas información financiera por internet." },
  { id: 78, text: "¿El dinero digital vale lo mismo que el físico?", options: ["Menos", "Exactamente lo mismo", "Más", "Depende del día"], correctAnswer: 1, explanation: "$10 en tu tarjeta valen lo mismo que un billete de $10." },
  { id: 79, text: "¿Qué son los robos digitales?", options: ["Cuando entran a tu casa", "Cuando hackers quitan dinero por internet", "Cuando pierdes el celular", "No existen"], correctAnswer: 1, explanation: "Debemos usar contraseñas seguras para protegernos." },
  { id: 80, text: "¿La tecnología ayuda a ahorrar?", options: ["No, solo a gastar", "Sí, con apps que organizan tus gastos", "Solo a los Michis", "Tal vez"], correctAnswer: 1, explanation: "Existen herramientas digitales que facilitan el ahorro." }
]


// ============ PREGUNTAS PARA JÓVENES (13-18 años) ============

// Categoría: Finanzas Personales Básicas
export const JOVENES_FINANZAS_BASICAS: Question[] = [
  { id: 101, text: "¿Qué porcentaje de ingresos se recomienda ahorrar?", options: ["5%", "10-20%", "50%", "Todo"], correctAnswer: 1, explanation: "El 20% es la base ideal según la regla 50/30/20." },
  { id: 102, text: "¿Qué es un presupuesto?", options: ["Lista de deseos", "Plan de ingresos y gastos", "Un préstamo", "Una inversión"], correctAnswer: 1, explanation: "El presupuesto es la herramienta clave para el control financiero." },
  { id: 103, text: "¿Diferencia entre débito y crédito?", options: ["Iguales", "Débito es tu dinero, crédito es deuda", "Crédito es regalo", "Débito tiene más costo"], correctAnswer: 1, explanation: "Con crédito pides prestado al banco y debes devolverlo con intereses." },
  { id: 104, text: "¿Qué es el historial crediticio?", options: ["Tu pasado escolar", "Registro de cómo pagas tus deudas", "Tus fotos en redes", "Tu árbol genealógico"], correctAnswer: 1, explanation: "Un buen historial te permite acceder a mejores préstamos en el futuro." },
  { id: 105, text: "¿Qué es la inflación?", options: ["Cuando los globos suben", "Aumento general de los precios", "Cuando el sueldo sube", "Un tipo de moneda"], correctAnswer: 1, explanation: "La inflación hace que tu dinero pierda valor de compra con el tiempo." },
  { id: 106, text: "¿Qué es la liquidez?", options: ["Dinero en agua", "Facilidad de convertir algo en efectivo", "Tener muchas deudas", "Ser millonario"], correctAnswer: 1, explanation: "Efectivo es lo más líquido; una casa tiene poca liquidez." },
  { id: 107, text: "¿Qué es un gasto fijo?", options: ["Comprar ropa", "Renta o arriendo", "Cine con amigos", "Un viaje"], correctAnswer: 1, explanation: "Gastos fijos son los que no varían mes a mes, como el alquiler." },
  { id: 108, text: "¿Qué es un gasto variable?", options: ["La luz", "Entretenimiento", "Préstamo bancario", "El seguro"], correctAnswer: 1, explanation: "Varían según tu consumo o actividades del mes." },
  { id: 109, text: "¿Qué significa vivir por encima de tus posibilidades?", options: ["Ser exitoso", "Gastar más de lo que ganas", "Ahorrar mucho", "Invertir"], correctAnswer: 1, explanation: "Lleva inevitablemente a deudas impagables." },
  { id: 110, text: "¿Para qué sirve un fondo de emergencia?", options: ["Para vacaciones", "Imprevistos como salud o reparaciones", "Comprar el nuevo iPhone", "Invertir en criptos"], correctAnswer: 1, explanation: "Debe cubrir de 3 a 6 meses de tus gastos básicos." }
]

// Categoría: Inversiones y Estafas
export const JOVENES_INVERSIONES_ESTAFAS: Question[] = [
  { id: 111, text: "Promesa de 50% de ganancia mensual. ¿Qué es?", options: ["Oportunidad", "Estafa piramidal o Ponzi", "Inversión segura", "Regalo"], correctAnswer: 1, explanation: "Rendimientos tan altos sin riesgo no existen legalmente." },
  { id: 112, text: "¿Qué es diversificar?", options: ["Poner todo en una acción", "Repartir inversión en distintos activos", "No invertir", "Gastar en todo"], correctAnswer: 1, explanation: "Minimiza el riesgo: si una falla, las otras compensan." },
  { id: 113, text: "¿Qué es el interés compuesto?", options: ["Algo muy complejo", "Intereses que generan más intereses", "Pagar multas", "Regalo del banco"], correctAnswer: 1, explanation: "Es 'la octava maravilla' para hacer crecer tu riqueza a largo plazo." },
  { id: 114, text: "¿Qué es un activo?", options: ["Algo que quita dinero", "Algo que pone dinero en tu bolsillo", "Estar en movimiento", "Una deuda"], correctAnswer: 1, explanation: "Inversiones, negocios o propiedades que generan ingresos." },
  { id: 115, text: "¿Qué es un pasivo?", options: ["Estar quieto", "Algo que saca dinero de tu bolsillo", "Un ahorro", "Un Michi"], correctAnswer: 1, explanation: "Deudas, gastos de mantenimiento o créditos de consumo." },
  { id: 116, text: "¿Qué es la bolsa de valores?", options: ["Un mercado de comida", "Lugar donde se compran y venden acciones", "Una tienda de bolsos", "Un banco"], correctAnswer: 1, explanation: "Permite a las personas ser dueñas de partes de empresas." },
  { id: 117, text: "¿Cuál es el riesgo de invertir?", options: ["Ninguno", "Posibilidad de perder parte o todo el capital", "Ganar siempre", "Hacerse rico hoy"], correctAnswer: 1, explanation: "A mayor rentabilidad esperada, generalmente mayor es el riesgo." },
  { id: 118, text: "¿Qué es un fondo mutuo?", options: ["Un préstamo", "Conjunto de inversiones gestionadas por expertos", "Dinero para amigos", "Una estafa"], correctAnswer: 1, explanation: "Permite invertir en muchos activos con poco dinero." },
  { id: 119, text: "¿Qué es el 'phishing'?", options: ["Pescar en el mar", "Estafa por mail para robar datos bancarios", "Un deporte", "Comprar barato"], correctAnswer: 1, explanation: "Nunca des tus datos por links que lleguen al correo." },
  { id: 120, text: "¿Es seguro invertir en lo que está de moda?", options: ["Sí", "No, suele ser una burbuja financiera", "Siempre", "Depende del influencer"], correctAnswer: 1, explanation: "Invertir por 'fomo' (miedo a perderse algo) suele terminar en pérdidas." }
]

// Categoría: Matemáticas Financieras
export const JOVENES_MATEMATICAS_AVANZADAS: Question[] = [
  { id: 121, text: "$1000 al 10% anual por 1 año. ¿Total?", options: ["$1010", "$1100", "$1050", "$1200"], correctAnswer: 1, explanation: "1000 * 1.10 = 1100." },
  { id: 122, text: "Regla del 72: Si r=6%, ¿en cuánto se duplica?", options: ["6 años", "12 años", "24 años", "10 años"], correctAnswer: 1, explanation: "72 / 6 = 12 años." },
  { id: 123, text: "Precio $80 con 25% de descuento.", options: ["$60", "$55", "$65", "$70"], correctAnswer: 0, explanation: "80 * 0.75 = 60." },
  { id: 124, text: "Ganas $1200, gastas $900. ¿Tasa de ahorro?", options: ["20%", "25%", "30%", "15%"], correctAnswer: 1, explanation: "300 / 1200 = 0.25." },
  { id: 125, text: "Préstamo de $500 al 2% mensual simple por 3 meses.", options: ["$30", "$530", "$510", "$560"], correctAnswer: 1, explanation: "500 * 0.02 * 3 = 30 + 500 = 530." },
  { id: 126, text: "Si un producto de $10 sube 10% y luego baja 10%.", options: ["Vuelve a $10", "$9.90", "$10.10", "$11"], correctAnswer: 1, explanation: "10 * 1.1 = 11; 11 * 0.9 = 9.9." },
  { id: 127, text: "¿Qué es la tasa de interés real?", options: ["Tasa nominal - inflación", "Tasa que dice el banco", "Tasa de los Michis", "Tasa de impuestos"], correctAnswer: 0, explanation: "Es el poder adquisitivo real que ganas." },
  { id: 128, text: "Pagar $100 hoy o $110 en un año con inflación de 15%.", options: ["Mejor hoy", "Mejor en un año", "Iguales", "No importa"], correctAnswer: 1, explanation: "En un año el dinero vale menos que el aumento." },
  { id: 129, text: "Dividir $1000 en 50/30/20. ¿Ahorro?", options: ["$500", "$300", "$200", "$100"], correctAnswer: 2, explanation: "20% de 1000 = 200." },
  { id: 130, text: "Si el IVA es 15% y pagas $115 total. ¿Base?", options: ["$100", "$90", "$110", "$105"], correctAnswer: 0, explanation: "115 / 1.15 = 100." }
]

// Categoría: Emprendimiento y Trabajo
export const JOVENES_EMPRENDIMIENTO: Question[] = [
  { id: 131, text: "¿Qué es el modelo de negocio?", options: ["Un dibujo", "Cómo la empresa crea y gana dinero", "Un desfile", "Un préstamo"], correctAnswer: 1, explanation: "Define tu propuesta de valor y tus clientes." },
  { id: 132, text: "¿Qué es un emprendedor?", options: ["Alguien sin trabajo", "Alguien que crea soluciones y asume riesgos", "Un rico", "Un estudiante"], correctAnswer: 1, explanation: "Busca oportunidades donde otros ven problemas." },
  { id: 133, text: "¿Qué es el networking?", options: ["Trabajar en redes", "Crear red de contactos profesionales", "Jugar online", "Mirar internet"], correctAnswer: 1, explanation: "Tus contactos son activos valiosos para tu carrera." },
  { id: 134, text: "¿Qué es el sueldo neto?", options: ["Lo que dice el contrato", "Lo que llega a tu cuenta tras descuentos", "Sueldo de los Michis", "Sueldo de limpieza"], correctAnswer: 1, explanation: "Es lo que realmente puedes usar." },
  { id: 135, text: "¿Qué es el RUC/NIT?", options: ["Tu cedula", "Registro para pagar impuestos por tu negocio", "Un código de juego", "Dirección de casa"], correctAnswer: 1, explanation: "Es necesario para formalizar cualquier actividad económica." },
  { id: 136, text: "¿Qué es una microempresa?", options: ["Empresa de hormigas", "Negocio pequeño con pocos empleados", "Una app", "Un banco gigante"], correctAnswer: 1, explanation: "Son el motor de la economía local." },
  { id: 137, text: "¿Qué es el marketing?", options: ["Solo hacer anuncios", "Entender al cliente y llevarle valor", "Vender humo", "Un tipo de mercado"], correctAnswer: 1, explanation: "Va desde el diseño del producto hasta la post-venta." },
  { id: 138, text: "¿Qué es el capital semilla?", options: ["Dinero para plantas", "Financiamiento inicial para un negocio", "Ahorros de toda la vida", "Un préstamo"], correctAnswer: 1, explanation: "Es el dinero para arrancar cuando solo hay una idea." },
  { id: 139, text: "¿Qué es una marca personal?", options: ["Un tatuaje", "Cómo te perciben profesionalmente", "Tu firma", "Tu ropa"], correctAnswer: 1, explanation: "Es vital para destacar en el mercado laboral." },
  { id: 140, text: "¿Es mejor fracasar rápido o tarde?", options: ["Nunca fracasar", "Rápido y barato para aprender", "Tarde", "No importa"], correctAnswer: 1, explanation: "El aprendizaje del error es parte del camino emprendedor." }
]

// Categoría: Consumo Responsable
export const JOVENES_CONSUMO_RESPONSABLE: Question[] = [
  { id: 141, text: "¿Qué es el consumo ético?", options: ["Comprar lo más barato", "Comprar a empresas que respetan derechos y ambiente", "No comprar nada", "Solo comprar marcas caras"], correctAnswer: 1, explanation: "Tu dinero es un voto por el mundo que quieres." },
  { id: 142, text: "¿Qué es la obsolescencia programada?", options: ["Cosas que duran siempre", "Productos diseñados para romperse pronto", "Programar la TV", "Un tipo de software"], correctAnswer: 1, explanation: "Las empresas lo hacen para que compres más seguido." },
  { id: 143, text: "¿Qué es una compra por impulso?", options: ["Comprar lo necesario", "Gasto emocional sin planificar", "Comprar con fuerza", "Comprar en rebajas"], correctAnswer: 1, explanation: "Es el mayor enemigo del ahorro." },
  { id: 144, text: "¿Qué es el 'Greenwashing'?", options: ["Lavar ropa verde", "Empresas que fingen ser ecológicas para vender", "Pintar la oficina", "Un tipo de inversión"], correctAnswer: 1, explanation: "Es publicidad engañosa sobre el medio ambiente." },
  { id: 145, text: "¿Qué es la economía circular?", options: ["Dinero en círculos", "Reducir, reutilizar y reciclar en la producción", "Gastar todo y volver a empezar", "No usar moneda"], correctAnswer: 1, explanation: "Busca que los recursos no se desperdicien." },
  { id: 146, text: "Si un producto es muy barato, ¿quién suele pagar el costo?", options: ["Nadie", "Trabajadores mal pagados o el ambiente", "La empresa", "El cliente"], correctAnswer: 1, explanation: "Lo barato a veces oculta injusticias en la cadena." },
  { id: 147, text: "¿Qué es el minimalismo financiero?", options: ["No tener dinero", "Simplificar gastos y enfocarse en lo esencial", "Vivir en una caja", "Ser tacaño"], correctAnswer: 1, explanation: "Menos posesiones, más libertad financiera." },
  { id: 148, text: "¿Qué es el costo de oportunidad?", options: ["El precio de una oferta", "Lo que sacrificas por elegir otra opción", "Un descuento", "Ganar una beca"], correctAnswer: 1, explanation: "Si gastas en ropa, pierdes la oportunidad de invertir ese dinero." },
  { id: 149, text: "¿Por qué evitar los plásticos de un solo uso ahorra dinero?", options: ["No lo hace", "Compras menos cosas desechables", "No pagas impuestos", "Es gratis"], correctAnswer: 1, explanation: "Invertir en cosas duraderas ahorra a largo plazo." },
  { id: 150, text: "¿Qué es un consumidor informado?", options: ["Alguien que lee noticias", "Alguien que sabe sus derechos y lee etiquetas", "Alguien que compra mucho", "Alguien con internet"], correctAnswer: 1, explanation: "Saber qué compras te protege de abusos." }
]

// Categoría: Inversión Social
export const JOVENES_INVERSION_SOCIAL: Question[] = [
  { id: 151, text: "¿Qué es la Responsabilidad Social?", options: ["Ser buen vecino", "Compromiso de empresas con la sociedad", "Pagar multas", "Hacer fiestas"], correctAnswer: 1, explanation: "Las empresas deben devolver valor a la comunidad." },
  { id: 152, text: "¿Qué es una empresa B significativamente?", options: ["Empresas de serie B", "Empresas con propósito social y ambiental legal", "Bancos grandes", "Empresas baratas"], correctAnswer: 1, explanation: "Equilibran el beneficio económico con el impacto social." },
  { id: 153, text: "¿Qué es la filantropía?", options: ["Coleccionar sellos", "Donar recursos para causas humanas", "Un tipo de ciencia", "Invertir en bolsa"], correctAnswer: 1, explanation: "Grandes fortunas o personas ayudan a resolver problemas sociales." },
  { id: 154, text: "¿Qué es el crowdfunding social?", options: ["Gente gritando", "Muchos donan pequeñas sumas para un proyecto", "Un mercado", "Juego online"], correctAnswer: 1, explanation: "Plataformas como GoFundMe ayudan a gente en necesidad." },
  { id: 155, text: "¿Qué es el microcrédito?", options: ["Préstamo muy pequeño para emprendedores pobres", "Préstamo de Michis", "Una tarjeta mini", "Un centavo"], correctAnswer: 0, explanation: "Muhammad Yunus ganó el Nobel por esta idea." },
  { id: 156, text: "¿Qué son los bonos sociales?", options: ["Tickets de comida", "Inversión para financiar proyectos públicos", "Regalos del gobierno", "Descuentos en cine"], correctAnswer: 1, explanation: "Inviertes para que mejore un hospital o escuela." },
  { id: 157, text: "¿Qué es el comercio justo?", options: ["Pagar lo que sea", "Trato digno y pago justo a productores pequeños", "Intercambio de cromos", "No pagar impuestos"], correctAnswer: 1, explanation: "Evita la explotación de agricultores y artesanos." },
  { id: 158, text: "¿Es la educación una inversión social?", options: ["Solo gasto", "Sí, la más rentable para el desarrollo", "Tal vez", "Solo para los Michis"], correctAnswer: 1, explanation: "Gente educada genera economías más fuertes." },
  { id: 159, text: "¿Qué es una fundación?", options: ["Base de un edificio", "Organización sin fines de lucro para ayudar", "Un banco clandestino", "Una tienda"], correctAnswer: 1, explanation: "Gestionan proyectos de ayuda específicos." },
  { id: 160, text: "¿Qué es el impacto social?", options: ["Mucha gente junta", "Cambio positivo generado en la comunidad", "Un choque", "Hacerse famoso"], correctAnswer: 1, explanation: "Es la medida del éxito de un proyecto solidario." }
]

// Categoría: Planificación Financiera
export const JOVENES_PLANIFICACION: Question[] = [
  { id: 161, text: "¿Qué es la libertad financiera?", options: ["No trabajar nunca", "Ingresos pasivos que cubren tus gastos", "Ganar el loto", "Ser el jefe"], correctAnswer: 1, explanation: "Cuando no dependes de un sueldo para vivir." },
  { id: 162, text: "¿Qué es el retiro o jubilación?", options: ["Dormir todo el día", "Etapa donde dejas de trabajar y vives de ahorros", "Irse de viaje", "Estar enfermo"], correctAnswer: 1, explanation: "Se debe planear desde los 20 años." },
  { id: 163, text: "¿Qué es una póliza de seguro?", options: ["Un contrato para cubrir riesgos", "Un dibujo", "Una multa", "Un regalo"], correctAnswer: 0, explanation: "Transfieres el riesgo de pérdida a una empresa." },
  { id: 164, text: "¿Qué es el ahorro para la educación ?", options: ["Comprar cuadernos", "Guardar dinero para universidad o cursos", "No estudiar", "Un gasto inútil"], correctAnswer: 1, explanation: "Permite acceder a mejores oportunidades sin deudas." },
  { id: 165, text: "¿Qué es diversificar ingresos?", options: ["Gastar en varias cosas", "Tener más de una fuente de dinero", "Cambiar de trabajo", "Tener varios bancos"], correctAnswer: 1, explanation: "Si una fuente falla, tienes otras de respaldo." },
  { id: 166, text: "¿Qué es la inflación acumulada?", options: ["Precios de ayer", "Suma del alza de precios en varios años", "Dinero de juguete", "Un error"], correctAnswer: 1, explanation: "Explica por qué tus padres compraban más con menos." },
  { id: 167, text: "¿Qué es un asesor financiero?", options: ["Un vendedor", "Profesional que te ayuda a organizar tu dinero", "Tu mejor amigo", "Un Michi"], correctAnswer: 1, explanation: "Te guía para tomar mejores decisiones técnicas." },
  { id: 168, text: "¿Qué es el patrimonio neto?", options: ["Todo tu dinero", "Activos - Pasivos (lo que tienes menos lo que debes)", "Lo que dice el banco", "Tu casa"], correctAnswer: 1, explanation: "Es el valor real de tu riqueza." },
  { id: 169, text: "¿Qué es un plan de carrera?", options: ["Correr rápido", "Estrategia para crecer profesionalmente", "Elegir un Michi", "Ir a clase"], correctAnswer: 1, explanation: "Tener claro a dónde vas ayuda a negociar mejores sueldos." },
  { id: 170, text: "Gastar en experiencias vs cosas. ¿Qué dicen estudios?", options: ["Cosas son mejores", "Experiencias dan felicidad más duradera", "Ambos igual", "Nada"], correctAnswer: 1, explanation: "Los recuerdos y el aprendizaje valen más que los objetos." }
]

// Categoría: Banca Digital y Cripto
export const JOVENES_BANCA_DIGITAL: Question[] = [
  { id: 171, text: "¿Qué es una criptomoneda?", options: ["Dinero físico", "Activo digital basado en blockchain", "Dinero de juegos", "Una estafa siempre"], correctAnswer: 1, explanation: "Es una nueva forma de dinero descentralizado." },
  { id: 172, text: "¿Qué es el Blockchain?", options: ["Cadena de bloques de datos segura e inalterable", "Un juego de cubos", "Un banco en la nube", "Un Michi"], correctAnswer: 0, explanation: "Es la tecnología base de las criptos y más." },
  { id: 173, text: "¿Qué es un Neo-Banco?", options: ["Banco viejo", "Banco 100% digital sin oficinas físicas", "Banco de Michis", "Un cajero nuevo"], correctAnswer: 1, explanation: "Suelen ser más baratos y rápidos." },
  { id: 174, text: "¿Qué es la autenticación de dos factores?", options: ["Dos claves", "Código extra para entrar seguro a tu app", "Preguntar a dos personas", "Nada"], correctAnswer: 1, explanation: "Vital para que no te hackeen la cuenta." },
  { id: 175, text: "¿Es volátil el Bitcoin?", options: ["Es muy estable", "Mucho, su precio sube y baja drásticamente", "Como el dólar", "No tiene precio"], correctAnswer: 1, explanation: "Es una inversión de muy alto riesgo por su volatilidad." },
  { id: 176, text: "¿Qué es un monedero digital (Wallet)?", options: ["Una billetera de cuero", "App para guardar y enviar dinero o criptos", "Un cajero", "Un Michi"], correctAnswer: 1, explanation: "Tú eres responsable de cuidar tus llaves de acceso." },
  { id: 177, text: "¿Qué es el 'Open Banking'?", options: ["Bancos abiertos 24h", "Compartir tus datos financieros entre apps para tu beneficio", "Robo de datos", "No usar bancos"], correctAnswer: 1, explanation: "Te permite ver todas tus cuentas en una sola app." },
  { id: 178, text: "¿Qué es un NFT?", options: ["Una moneda", "Activo digital único e irrepetible", "Un tipo de banco", "Un Michi digital"], correctAnswer: 1, explanation: "Certifican propiedad de arte, música o items digitales." },
  { id: 179, text: "¿Qué es una transferencia bancaria inmediata?", options: ["Enviar dinero que llega en segundos", "Un cheque", "Dar efectivo", "Un correo"], correctAnswer: 0, explanation: "Ha revolucionado los pagos diarios." },
  { id: 180, text: "¿La inteligencia artificial se usa en finanzas?", options: ["No", "Sí, para detectar fraudes y dar consejos", "Solo en pelis", "Solo para Michis"], correctAnswer: 1, explanation: "Analiza millones de datos para proteger tu dinero." }
]

// Combinar todas las preguntas por categoría de edad
export const NINOS_QUESTIONS: Question[] = [
  ...NINOS_CONCEPTOS_BASICOS,
  ...NINOS_AHORRO_METAS,
  ...NINOS_MATEMATICAS_DINERO,
  ...NINOS_SEGURIDAD_FINANCIERA,
  ...NINOS_GASTO_INTELIGENTE,
  ...NINOS_DONACION,
  ...NINOS_FUTURO_METAS,
  ...NINOS_TECNOLOGIA
]

export const JOVENES_QUESTIONS: Question[] = [
  ...JOVENES_FINANZAS_BASICAS,
  ...JOVENES_INVERSIONES_ESTAFAS,
  ...JOVENES_MATEMATICAS_AVANZADAS,
  ...JOVENES_EMPRENDIMIENTO,
  ...JOVENES_CONSUMO_RESPONSABLE,
  ...JOVENES_INVERSION_SOCIAL,
  ...JOVENES_PLANIFICACION,
  ...JOVENES_BANCA_DIGITAL
]

// Sistema de categorías por edad
export const QUESTION_CATEGORIES_NINOS: Record<string, QuestionCategory> = {
  conceptos_basicos: { name: "Conceptos Básicos", description: "¿Qué es el dinero?", questions: NINOS_CONCEPTOS_BASICOS, color: "#2563eb", icon: "book", cromo: "/images/Todos los Gatos/Cromos/1 Gato gamer.png" },
  ahorro_metas: { name: "Ahorro y Metas", description: "Guarda para tus sueños", questions: NINOS_AHORRO_METAS, color: "#f59e0b", icon: "shield", cromo: "/images/Todos los Gatos/Cromos/2 Gato mago.png" },
  matematicas_dinero: { name: "Matemáticas", description: "Cálculos divertidos", questions: NINOS_MATEMATICAS_DINERO, color: "#10b981", icon: "calculator", cromo: "/images/Todos los Gatos/Cromos/4 Gato Gamin.png" },
  seguridad_financiera: { name: "Seguridad", description: "Cuida tus Michi-monedas", questions: NINOS_SEGURIDAD_FINANCIERA, color: "#ef4444", icon: "shield", cromo: "/images/Todos los Gatos/Cromos/6 Gato Hacker.png" },
  gasto_inteligente: { name: "Gasto Inteligente", description: "Compra con sabiduría", questions: NINOS_GASTO_INTELIGENTE, color: "#8b5cf6", icon: "shopping-bag", cromo: "/images/Todos los Gatos/Cromos/3 Gato Kaiju.png" },
  donacion: { name: "Generosidad", description: "Ayuda a los demás", questions: NINOS_DONACION, color: "#ec4899", icon: "heart", cromo: "/images/Todos los Gatos/Cromos/5 Gato Vampiro.png" },
  futuro: { name: "Futuro", description: "Planea tu destino", questions: NINOS_FUTURO_METAS, color: "#06b6d4", icon: "star", cromo: "/images/Todos los Gatos/Cromos/9 Gato Artista.png" },
  tecnologia: { name: "Ciber-Dinero", description: "Dinero en internet", questions: NINOS_TECNOLOGIA, color: "#10b981", icon: "cpu", cromo: "/images/Todos los Gatos/Cromos/Mishi money cromo.png" }
}

export const QUESTION_CATEGORIES_JOVENES: Record<string, QuestionCategory> = {
  finanzas_basicas: { name: "Finanzas 101", description: "Manejo del dinero", questions: JOVENES_FINANZAS_BASICAS, color: "#2563eb", icon: "trending-up", cromo: "/images/Todos los Gatos/Cromos/8 Gato Skater.png" },
  inversiones_estafas: { name: "Inversión Segura", description: "Evita engaños", questions: JOVENES_INVERSIONES_ESTAFAS, color: "#ef4444", icon: "shield", cromo: "/images/Todos los Gatos/Cromos/10 Gato Jefe.png" },
  matematicas_avanzadas: { name: "Matemáticas Pro", description: "Cálculos reales", questions: JOVENES_MATEMATICAS_AVANZADAS, color: "#7c3aed", icon: "calculator", cromo: "/images/Todos los Gatos/Cromos/9 Gato Artista.png" },
  emprendimiento: { name: "Emprendimiento", description: "Crea tu negocio", questions: JOVENES_EMPRENDIMIENTO, color: "#10b981", icon: "trending-up", cromo: "/images/Todos los Gatos/Cromos/7 Gato Cyborg.png" },
  consumo_responsable: { name: "Eco-Consumo", description: "Gasto consciente", questions: JOVENES_CONSUMO_RESPONSABLE, color: "#84cc16", icon: "leaf", cromo: "/images/Todos los Gatos/Cromos/3 Gato Kaiju.png" },
  inversion_social: { name: "Impacto Social", description: "Invierte en el mundo", questions: JOVENES_INVERSION_SOCIAL, color: "#f97316", icon: "users", cromo: "/images/Todos los Gatos/Cromos/5 Gato Vampiro.png" },
  planificacion: { name: "Planificación", description: "Tu libertad futura", questions: JOVENES_PLANIFICACION, color: "#3b82f6", icon: "calendar", cromo: "/images/Todos los Gatos/Cromos/Sobre epico.png" },
  banca_digital: { name: "Banca & Cripto", description: "El dinero del mañana", questions: JOVENES_BANCA_DIGITAL, color: "#6366f1", icon: "database", cromo: "/images/Todos los Gatos/Cromos/Mishi money cromo.png" }
}

// Funciones
export const getQuestionCategories = (ageCategory: 'ninos' | 'jovenes') => ageCategory === 'ninos' ? QUESTION_CATEGORIES_NINOS : QUESTION_CATEGORIES_JOVENES
export const getAllQuestions = (ageCategory: 'ninos' | 'jovenes') => ageCategory === 'ninos' ? NINOS_QUESTIONS : JOVENES_QUESTIONS