export interface PastoralReflection {
  id: string;
  title: string;
  theme: string;
  readingTime: string;
  body: string;
  practicalStep: string;
}

export interface OptionalPrayer {
  id: string;
  title: string;
  moment: string;
  text: string;
}

export interface AccompanimentResource {
  id: string;
  title: string;
  description: string;
  guidance: string;
}

export const PASTOR_JAIR_WHATSAPP = {
  phoneNumber: '573000000000',
  displayLabel: 'Escribir al Pastor Jair por WhatsApp',
  defaultMessage:
    'Hola Pastor Jair, vengo del Gimnasio Emocional JairRestaura y me gustaría solicitar orientación y acompañamiento.',
};

export const PASTORAL_REFLECTIONS: PastoralReflection[] = [
  {
    id: 'cuando-no-tienes-todas-las-respuestas',
    title: 'No necesitas fingir fortaleza para ser escuchado',
    theme: 'Honestidad interior · Escucha',
    readingTime: '2 min',
    body: 'A veces en la vida familiar o comunitaria sentimos la presión silenciosa de mostrarnos siempre serenos, agradecidos o resueltos. Sin embargo, reconocer cansancio, tristeza o confusión no contradice la fe; al contrario, es el punto de partida más honesto para recibir consuelo, consejo sabio y descanso.',
    practicalStep: 'Permítete expresar en una frase sencilla cómo estás hoy de verdad, sin adornos ni culpa.',
  },
  {
    id: 'pausa-antes-de-responder',
    title: 'La mansedumbre también es saber esperar antes de hablar',
    theme: 'Sabiduría relacional · Orientación',
    readingTime: '2 min',
    body: 'Cuando una palabra hiriente o un conflicto en casa nos enciende por dentro, la prisa suele multiplicar el daño. Tomar una pausa para respirar, ordenar el corazón y escuchar primero no es cobardía: es cuidar la dignidad propia y la de quien tenemos enfrente.',
    practicalStep: 'Ante una conversación tensa hoy, elige escuchar dos minutos completos antes de defender tu punto.',
  },
  {
    id: 'caminar-un-dia-a-la-vez',
    title: 'Un paso pequeño en medio de la incertidumbre',
    theme: 'Esperanza serena · Fe',
    readingTime: '2 min',
    body: 'La ansiedad intenta obligarnos a resolver hoy problemas de los próximos meses. La paz saludable no nace de controlar cada detalle del futuro, sino de atender con fidelidad y calma lo que sí está en nuestras manos en este día.',
    practicalStep: 'Anota una sola acción concreta y tranquila que sí puedes hacer hoy, y suelta el resto por unas horas.',
  },
];

export const OPTIONAL_PRAYERS: OptionalPrayer[] = [
  {
    id: 'oracion-serenidad-claridad',
    title: 'Oración breve para momentos de sobrecarga',
    moment: 'Opcional · Cuando la mente está saturada',
    text: 'Dios de paz, hoy reconozco ante ti que mi mente y mi cuerpo están cansados. No quiero aparentar fuerzas que no tengo. Ayúdame a soltar lo que no puedo controlar, a respirar con calma y a encontrar sabiduría práctica y ayuda oportuna para este día.',
  },
  {
    id: 'oracion-antes-conversacion-dificil',
    title: 'Oración antes de una conversación difícil',
    moment: 'Opcional · Para hablar con verdad y respeto',
    text: 'Señor, guarda mis palabras y mi tono antes de conversar. Dame oídos atentos para escuchar sin defensiva, firmeza serena para expresar mis límites con respeto y humildad para buscar soluciones que cuiden la dignidad de todos.',
  },
  {
    id: 'oracion-gratitud-sencilla',
    title: 'Oración de gratitud al cerrar el día',
    moment: 'Opcional · Al terminar la jornada',
    text: 'Gracias por lo que hoy sí fue posible, por cada aprendizaje en medio de mis emociones y por la oportunidad de descansar. Confío en tu cuidado mientras suelto las preocupaciones de este día.',
  },
];

export const ACCOMPANIMENT_RESOURCES: AccompanimentResource[] = [
  {
    id: 'escucha-pastoral',
    title: 'Escucha pastoral respetuosa',
    description: 'Un espacio cercano para conversar sobre tu momento actual desde el respeto, sin juicios ni presiones.',
    guidance: 'Ideal cuando necesitas desahogarte con orden, aclarar decisiones personales o recibir orientación espiritual serena.',
  },
  {
    id: 'puente-ayuda-profesional',
    title: 'Cuidado integral y apoyo psicológico o médico',
    description: 'La fe saludable camina en armonía con la ciencia, la psicoterapia y la medicina.',
    guidance: 'Si sientes tristeza persistente, ataques de pánico frecuentes, insomnio prolongado o pensamientos de hacerte daño, acudir a un psicólogo o médico es un paso valioso y necesario.',
  },
  {
    id: 'red-comunitaria',
    title: 'No caminar en aislamiento',
    description: 'Las cargas emocionales pesan más cuando se llevan en completo secreto.',
    guidance: 'Compartir cómo estás con un amigo de confianza, un familiar sano o un mentor puede abrir nuevas perspectivas.',
  },
];
