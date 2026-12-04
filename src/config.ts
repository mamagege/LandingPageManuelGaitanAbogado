/**
 * Datos del sitio en un solo lugar.
 * Al cambiar algo aquí (teléfono, correo, servicios, horario…) se actualiza
 * en toda la web: textos, botones de WhatsApp, formulario y datos para Google.
 */

export const SITE = {
  name: 'Gaitán Cuesta Abogados',
  legalName: 'Gaitán Cuesta Abogados y Asociados',
  tagline: 'Soluciones Jurídicas',
  lawyer: 'Manuel Guillermo Gaitán Cuesta',
  jobTitle: 'Abogado litigante',
  city: 'Bogotá',
  region: 'Bogotá D.C.',
  country: 'CO',
  coverage: 'Nacional, presencial y virtual',

  phoneDisplay: '321 253 4242',
  phoneE164: '+573212534242',
  whatsappNumber: '573212534242',
  email: 'manuelgaitan060@gmail.com',

  title: 'Gaitán Cuesta Abogados · Abogado de familia y sucesiones en Bogotá',
  description:
    'Abogado litigante en Bogotá. Sucesiones, divorcios, alimentos y asesoría empresarial con atención directa y cobertura nacional.',

  // ── Pendientes por confirmar: se muestran solo cuando tienen valor ──
  /** Ej.: 12 */
  yearsExperience: null as number | null,
  /** Ej.: '123.456 del C. S. de la J.' */
  professionalCard: null as string | null,
  /** Ej.: 'Lunes a viernes, 8:00 a. m. a 6:00 p. m.' */
  hours: null as string | null,
  /** Dirección de oficina, si se atiende en un lugar fijo. Ej.: 'Calle 00 # 00-00, Of. 000' */
  streetAddress: null as string | null,
  /** Perfil de Empresa en Google, LinkedIn, Facebook, Instagram… */
  sameAs: [] as string[],
} as const;

/** Enlace de WhatsApp con mensaje inicial opcional. */
export function waLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const WA_DEFAULT_MESSAGE =
  'Buen día, Dr. Gaitán. Quisiera agendar una consulta sobre mi caso.';

export const NAV = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#quien-soy', label: 'Quién soy' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#metodo', label: 'Cómo trabajo' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
];

export type ServiceArea = {
  id: string;
  icon: 'users' | 'briefcase' | 'scale';
  title: string;
  items: string[];
  waMessage: string;
};

export const SERVICES: ServiceArea[] = [
  {
    id: 'familia',
    icon: 'users',
    title: 'Derecho de familia',
    items: [
      'Sucesiones por notaría y por vía judicial',
      'Divorcios y liquidación de sociedad conyugal',
      'Procesos de alimentos y ejecutivos de alimentos',
      'Medidas de protección ante Comisaría de Familia',
      'Planeación patrimonial',
    ],
    waMessage: 'Buen día, Dr. Gaitán. Quisiera consultar sobre un asunto de derecho de familia.',
  },
  {
    id: 'empresas',
    icon: 'briefcase',
    title: 'Asesoría empresarial y laboral',
    items: [
      'Elaboración y actualización del Reglamento Interno de Trabajo',
      'Revisión y redacción de contratos',
      'Registro de marca ante la Superintendencia de Industria y Comercio',
      'Trámites ante Cámara de Comercio, como la adjudicación de cuotas sociales por sucesión',
    ],
    waMessage: 'Buen día, Dr. Gaitán. Quisiera consultar sobre asesoría empresarial o laboral.',
  },
  {
    id: 'litigio',
    icon: 'scale',
    title: 'Litigio civil y defensa de derechos',
    items: [
      'Defensa en procesos ejecutivos por títulos valores',
      'Derechos de petición y acciones de tutela',
      'Conciliaciones extrajudiciales',
      'Trámites ante entidades públicas y autoridades ambientales',
    ],
    waMessage: 'Buen día, Dr. Gaitán. Quisiera consultar sobre un proceso civil o la defensa de mis derechos.',
  },
];

export const STEPS = [
  {
    title: 'Escucho su caso.',
    text: 'En una primera conversación reviso su situación y sus documentos.',
  },
  {
    title: 'Le doy un diagnóstico honesto.',
    text: 'Le explico las opciones, los tiempos estimados y los riesgos.',
  },
  {
    title: 'Le presento una propuesta clara.',
    text: 'Honorarios y alcance por escrito, sin costos ocultos.',
  },
  {
    title: 'Llevo el proceso.',
    text: 'Me encargo de los escritos, las radicaciones, las audiencias y el seguimiento.',
  },
  {
    title: 'Lo mantengo informado.',
    text: 'Usted sabe en qué va su caso en cada etapa.',
  },
];

export const REASONS = [
  {
    icon: 'user-round-check',
    title: 'Atención directa',
    text: 'Usted habla con el abogado que lleva su caso, no con intermediarios.',
  },
  {
    icon: 'landmark',
    title: 'Visión integral',
    text: 'Experiencia en lo privado y en lo público.',
  },
  {
    icon: 'globe',
    title: 'Cobertura nacional',
    text: 'Atiendo casos en Bogotá y en otras ciudades del país.',
  },
  {
    icon: 'file-text',
    title: 'Claridad desde el inicio',
    text: 'Propuestas por escrito y comunicación constante.',
  },
] as const;

export const FAQS = [
  {
    q: '¿La sucesión se puede hacer por notaría?',
    a: 'Sí, siempre que todos los herederos estén de acuerdo. Si no hay acuerdo, se tramita por vía judicial.',
  },
  {
    q: '¿Atiende casos fuera de Bogotá?',
    a: 'Sí. Presto servicios a nivel nacional, presencial o virtualmente según el caso.',
  },
  {
    q: '¿Cómo se fijan los honorarios?',
    a: 'Después de revisar su caso le envío una propuesta escrita con el alcance del servicio y el valor.',
  },
  {
    q: '¿Qué debo tener a mano para la primera conversación?',
    a: 'Los documentos que tenga relacionados con el caso: escrituras, registros civiles, contratos, notificaciones o decisiones que haya recibido. Si le falta alguno, le indico cuáles conseguir y dónde.',
  },
];

export const CASE_TYPES = ['Familia', 'Sucesión', 'Empresa', 'Otro'];
