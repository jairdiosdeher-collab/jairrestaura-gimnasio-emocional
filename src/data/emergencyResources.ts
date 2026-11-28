export interface CountryEmergencyResource {
  code: string;
  country: string;
  generalEmergency: string;
  mentalHealthLineName: string;
  mentalHealthNumber: string;
  availability: string;
  notes: string;
  externalUrl?: string;
}

export const EMERGENCY_RESOURCES: CountryEmergencyResource[] = [
  {
    code: 'CO',
    country: 'Colombia',
    generalEmergency: '123',
    mentalHealthLineName: 'Línea 106 y Línea Calma / Orientación Psicosocial',
    mentalHealthNumber: '106 / 192 (opción 4)',
    availability: '24 horas, todos los días · Gratuita',
    notes: 'En Bogotá también puedes comunicarte a la Línea 106 o WhatsApp 300 754 8933.',
  },
  {
    code: 'MX',
    country: 'México',
    generalEmergency: '911',
    mentalHealthLineName: 'Línea de la Vida (CONASAMA)',
    mentalHealthNumber: '800 911 2000',
    availability: '24 horas, todos los días · Gratuita',
    notes: 'Atención emocional y orientación en crisis en todo el país.',
  },
  {
    code: 'ES',
    country: 'España',
    generalEmergency: '112',
    mentalHealthLineName: 'Línea de atención a la conducta suicida / Teléfono de la Esperanza',
    mentalHealthNumber: '024 / 717 003 717',
    availability: '24 horas, todos los días · Gratuita',
    notes: 'El 024 es confidencial, gratuito y atendido por profesionales.',
  },
  {
    code: 'AR',
    country: 'Argentina',
    generalEmergency: '911 / 107',
    mentalHealthLineName: 'Centro de Asistencia al Suicida / Salud Mental Responde',
    mentalHealthNumber: '135 (CABA y GBA) / (011) 5275-1135',
    availability: '24 horas · Confidencial',
    notes: 'Desde el interior del país también puedes llamar al 0800 345 1435.',
  },
  {
    code: 'CL',
    country: 'Chile',
    generalEmergency: '131 (Ambulancia) / 133',
    mentalHealthLineName: 'Línea de Prevención del Suicidio Salud Responde',
    mentalHealthNumber: '*4141',
    availability: '24 horas, todos los días · Gratuita desde celulares',
    notes: 'También disponible Salud Responde al 600 360 7777.',
  },
  {
    code: 'PE',
    country: 'Perú',
    generalEmergency: '105 / 106 (SAMU)',
    mentalHealthLineName: 'Línea 113 Salud Mental (MINSA)',
    mentalHealthNumber: '113 (opción 5)',
    availability: '24 horas · Gratuita a nivel nacional',
    notes: 'Orientación psicológica gratuita por teléfono y canales oficiales del MINSA.',
  },
  {
    code: 'EC',
    country: 'Ecuador',
    generalEmergency: '911',
    mentalHealthLineName: 'ECU 911 – Asistencia Psicológica / Ministerio de Salud',
    mentalHealthNumber: '171 (opción 6) / 911',
    availability: '24 horas',
    notes: 'Solicita enlace con atención psicosocial en momentos de crisis aguda.',
  },
  {
    code: 'US',
    country: 'Estados Unidos',
    generalEmergency: '911',
    mentalHealthLineName: '988 Suicide & Crisis Lifeline (Español disponible)',
    mentalHealthNumber: '988 (marca o envía texto)',
    availability: '24 horas · Gratuita y confidencial',
    notes: 'Presiona 2 o solicita atención en español al comunicarte al 988.',
  },
  {
    code: 'INT',
    country: 'Otro país / Internacional',
    generalEmergency: 'Número local de emergencias',
    mentalHealthLineName: 'Directorio Internacional Find A Helpline',
    mentalHealthNumber: 'Consulta líneas gratuitas por país',
    availability: 'Disponible en línea en más de 130 países',
    notes: 'Si estás en peligro inmediato, acude al servicio de urgencias más cercano.',
    externalUrl: 'https://findahelpline.com/',
  },
];
