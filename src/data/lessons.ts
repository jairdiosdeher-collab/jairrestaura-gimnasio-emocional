import {SchoolLesson} from '../types/emotion';

export const SCHOOL_LESSONS: SchoolLesson[] = [
  {
    id: 'que-son-las-emociones',
    order: 1,
    title: 'Qué son las emociones',
    readMinutes: 4,
    subtitle: 'Mensajeros internos que informan sobre lo que valoras y necesitas, no enemigos a silenciar.',
    keyIdea: 'Una emoción es una respuesta natural breve del organismo ante algo que percibe como valioso, amenazante, injusto o perdido. No es un defecto de carácter ni una orden automática.',
    sections: [
      {
        heading: 'Información valiosa, no sentencia',
        body: 'Muchas personas crecieron escuchando que sentir miedo es debilidad o que enojarse está prohibido. Sin embargo, las emociones cumplen una función adaptativa: la tristeza señala una pérdida que importa, el miedo pide protección, el enojo defiende un límite y la gratitud fortalece los vínculos.',
      },
      {
        heading: 'No hay emociones "buenas" o "malas"',
        body: 'Existen emociones agradables y emociones incómodas. La diferencia importante está entre lo que sentimos (que llega sin pedir permiso) y lo que hacemos con eso que sentimos (donde sí podemos elegir con madurez).',
      },
    ],
    realisticExample: {
      context: 'Trabajo y familia',
      scenario: 'Al llegar tarde a casa por una reunión inesperada y notar irritación cuando tu pareja pregunta por qué no avisaste, la irritación no significa que no ames a tu familia: puede estar señalando agotamiento acumulado y necesidad de un respiro antes de conversar.',
    },
    reflectionPrompt: '¿Qué emoción te cuesta más aceptar cuando aparece en tu semana y qué mensaje crees que intenta darte?',
  },
  {
    id: 'emocion-pensamiento-conducta',
    order: 2,
    title: 'Diferencia entre emoción, pensamiento y conducta',
    readMinutes: 5,
    subtitle: 'Separar lo que sientes de lo que interpretas y de cómo actúas te devuelve libertad interior.',
    keyIdea: 'El hecho ocurre afuera; el pensamiento interpreta el hecho; la emoción se activa en el cuerpo; y la conducta es la acción visible que elegimos o repetimos por impulso.',
    sections: [
      {
        heading: 'Por qué solemos mezclarlos',
        body: 'En la vida diaria decimos "siento que no me valoran", pero "no me valoran" es un pensamiento o interpretación, no una emoción. La emoción real detrás suele ser tristeza, decepción o soledad. Nombrar la interpretación aparte permite revisarla con calma.',
      },
      {
        heading: 'El espacio entre el estímulo y la respuesta',
        body: 'Cuando distinguimos pensamiento de emoción, podemos preguntarnos: ¿esto es un hecho comprobado o una suposición rápida? Esa pequeña pausa cambia por completo la conducta que sigue.',
      },
    ],
    realisticExample: {
      context: 'Iglesia y comunidad',
      scenario: 'Hecho: un líder olvidó saludarte después del servicio. Pensamiento rápido: "Seguro está molesto conmigo". Emoción: ansiedad o vergüenza. Conducta impulsiva: evitar volver el domingo. Conducta consciente: esperar, respirar y saludar con naturalidad otro día sin asumir rechazo.',
    },
    reflectionPrompt: 'Recuerda un malentendido reciente: ¿cuál fue el hecho concreto, qué pensaste al instante y qué sentiste realmente?',
  },
  {
    id: 'emociones-complejas',
    order: 3,
    title: 'Cómo reconocer emociones complejas',
    readMinutes: 5,
    subtitle: 'Pasar de decir "estoy mal" a nombrar con precisión lo que convive dentro de ti.',
    keyIdea: 'A menudo sentimos varias emociones a la vez: gratitud y cansancio, alivio y culpa, amor y frustración. Ampliar el vocabulario emocional reduce la confusión interna.',
    sections: [
      {
        heading: 'La granularidad emocional',
        body: 'Decir "estoy estresado" o "estoy mal" mete en la misma bolsa la decepción, el agobio, la impotencia y la soledad. Cuando encuentras dos o tres palabras precisas para describir tu estado, tu mente comprende mejor qué necesitas.',
      },
      {
        heading: 'Convivencia de opuestos',
        body: 'Es completamente humano sentir alegría por un logro de un hijo y al mismo tiempo tristeza porque crece y se independiza, o sentir alivio tras cerrar una etapa difícil junto con nostalgia por lo que se queda atrás.',
      },
    ],
    realisticExample: {
      context: 'Pareja y crianza',
      scenario: 'Después de una semana intensa cuidando a un familiar enfermo, puedes sentir gratitud por poder ayudar, frustración por falta de descanso y culpa por querer un rato a solas. Reconocer las tres sin juzgarte evita descargas de mal humor.',
    },
    reflectionPrompt: 'En este momento de tu vida, ¿qué dos emociones aparentemente opuestas conviven en ti con más frecuencia?',
  },
  {
    id: 'conciencia-corporal',
    order: 4,
    title: 'Conciencia corporal',
    readMinutes: 4,
    subtitle: 'Escuchar las señales físicas con curiosidad respetuosa y sin reglas rígidas.',
    keyIdea: 'El cuerpo suele avisar antes que los pensamientos. Notar tensión en los hombros, nudo en el estómago o aceleración en el pecho ayuda a intervenir a tiempo.',
    sections: [
      {
        heading: 'Cada cuerpo tiene su propio lenguaje',
        body: 'No existe una única sensación corporal universal para cada emoción. Dos personas pueden sentir ansiedad de maneras distintas: una en la mandíbula y la espalda, otra en el estómago o en la respiración corta. Incluso en ti mismo puede cambiar según el día.',
      },
      {
        heading: 'Observar sin alarmarse',
        body: 'La conciencia corporal no busca vigilar cada latido con miedo, sino notar con amabilidad: "tengo los hombros altos" o "estoy apretando las manos", y usar esa pista para aflojar el ritmo.',
      },
    ],
    realisticExample: {
      context: 'Trabajo cotidiano',
      scenario: 'Antes de responder un correo difícil de un jefe o cliente, notas calor en el rostro y rigidez en la mandíbula. Esa señal te avisa que conviene levantarte, tomar agua y esperar diez minutos antes de redactar la respuesta.',
    },
    reflectionPrompt: '¿En qué parte de tu cuerpo sueles notar primero que llevas demasiada carga emocional acumulada?',
  },
  {
    id: 'empatia-saludable',
    order: 5,
    title: 'Empatía sin perder tu centro',
    readMinutes: 5,
    subtitle: 'Comprender el mundo interno del otro sin absorber su angustia ni invalidar lo que sientes.',
    keyIdea: 'La empatía es acercarse con respeto a la experiencia ajena diciendo "entiendo por qué esto duele", manteniendo claros los límites propios.',
    sections: [
      {
        heading: 'Empatía no es resolverlo todo ni dar sermones',
        body: 'Cuando alguien cercano sufre, tendemos a dar consejos rápidos ("no te preocupes", "todo pasa por algo") porque nos incomoda ver su dolor. Escuchar sin apuro y validar la emoción real suele acompañar mucho más.',
      },
      {
        heading: 'Diferenciar empatía de contagio emocional',
        body: 'Acompañar a otros en familia, pareja o comunidad requiere cuidar también tu propio descanso. Puedes estar presente con calidez sin hacer tuya la responsabilidad de arreglar cada problema ajeno.',
      },
    ],
    realisticExample: {
      context: 'Familia y comunidad',
      scenario: 'Un amigo comparte que perdió su empleo y siente vergüenza. En lugar de minimizarlo diciendo "mañana consigues otro mejor", puedes escuchar en silencio y decir: "Gracias por contármelo; debe ser muy duro cargar con esa incertidumbre hoy".',
    },
    reflectionPrompt: 'Cuando alguien cercano está pasando un momento difícil, ¿sueles escuchar primero o saltar rápido a dar soluciones?',
  },
  {
    id: 'autoconocimiento-necesidades',
    order: 6,
    title: 'Autoconocimiento, historia y necesidades',
    readMinutes: 5,
    subtitle: 'Comprender por qué ciertas situaciones te activan más que a otras personas.',
    keyIdea: 'Detrás de cada reacción intensa suele haber una necesidad legítima (respeto, descanso, pertenencia, claridad, seguridad) y a veces heridas pasadas que se despiertan en el presente.',
    sections: [
      {
        heading: 'La pregunta transformadora: ¿qué necesitaba yo?',
        body: 'Cuando una discusión pequeña se vuelve enorme, casi nunca se trata solo de los platos sin lavar o de un mensaje sin responder. A menudo toca necesidades profundas de consideración, apoyo compartido o reconocimiento.',
      },
      {
        heading: 'Mirar tu historia con compasión',
        body: 'Conocerse no es buscar culpables en el pasado, sino entender tus puntos sensibles para cuidarte mejor hoy y comunicar tus necesidades de forma directa y amable.',
      },
    ],
    realisticExample: {
      context: 'Pareja',
      scenario: 'Si creciste en un hogar con discusiones impredecibles, un tono de voz elevado hoy puede activarte miedo o bloqueo rápido. Conocer esa historia te permite pedir con calma: "Quiero hablarlo contigo, pero necesito que bajemos el ritmo un momento".',
    },
    reflectionPrompt: '¿Qué necesidad tuya suele quedarse callada hasta que terminas sintiendo agotamiento o resentimiento?',
  },
  {
    id: 'regulacion-emocional-practica',
    order: 7,
    title: 'Regulación emocional',
    readMinutes: 5,
    subtitle: 'Regular no es reprimir ni explotar: es darle cauce seguro y consciente a lo que sientes.',
    keyIdea: 'La regulación emocional consiste en modular la intensidad de la respuesta para poder cuidar tus relaciones, tu salud y tus valores sin negar la emoción.',
    sections: [
      {
        heading: 'Entre dos extremos frecuentes',
        body: 'Un extremo es tragarlo todo con una sonrisa rígida hasta que el cuerpo pasa factura; el otro extremo es descargar el impulso sobre quienes están cerca. Regular es crear un camino intermedio: sentir, pausar, comprender y elegir.',
      },
      {
        heading: 'Estrategias pequeñas, efectos acumulativos',
        body: 'No hace falta esperar una crisis para practicar. Tomar agua, caminar cinco minutos, soltar los hombros, escribir sin filtro en privado o conversar en el momento adecuado son músculos cotidianos.',
      },
    ],
    realisticExample: {
      context: 'Vida cotidiana',
      scenario: 'En medio del tráfico o tras una crítica injusta en el trabajo, haces una pausa consciente de dos minutos antes de hablar con tus hijos al llegar a casa, evitando trasladarles una tensión que no les pertenece.',
    },
    reflectionPrompt: '¿Cuál de tus respuestas habituales cuando estás alterado te gustaría reemplazar por una pausa más saludable?',
  },
  {
    id: 'relaciones-saludables',
    order: 8,
    title: 'Relaciones saludables y reparación',
    readMinutes: 5,
    subtitle: 'Límites claros, escucha honesta y capacidad de reparar cuando nos equivocamos.',
    keyIdea: 'Una relación sana no es una relación sin desacuerdos, sino una donde se puede hablar con respeto, poner límites claros y reparar después de un error.',
    sections: [
      {
        heading: 'Límites con calidez y firmeza',
        body: 'Decir "no puedo asumir esta tarea esta semana" en el trabajo o en la iglesia no es egoísmo; es cuidar que tu compromiso siga siendo honesto y sostenible.',
      },
      {
        heading: 'El valor de la reparación',
        body: 'Incluso quienes entrenan su inteligencia emocional a veces responden con impaciencia. Reparar significa reconocer el propio tono o error sin excusas ("me exalté antes y lo siento; quiero escucharte bien ahora").',
      },
    ],
    realisticExample: {
      context: 'Familia e iglesia',
      scenario: 'Aceptaste demasiados compromisos de servicio y terminaste respondiendo con dureza a tu familia. Pedir perdón con sencillez en casa y ajustar tu agenda comunitaria restaura la paz y la coherencia.',
    },
    reflectionPrompt: '¿Con qué persona cercana te haría bien practicar un límite amable o una conversación honesta esta semana?',
  },
];
