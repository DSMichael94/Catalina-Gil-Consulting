import type { SiteCopy } from './types';

export const es: SiteCopy = {
  meta: {
    homeTitle: 'Catalina Gil — Psicómetra y Consultora en Talento Humano',
    homeDescription:
      'Psicómetra con amplia experiencia en recursos humanos, reclutamiento IT, evaluación psicométrica y orientación vocacional. Acompaño a empresas y personas a decidir con evidencia.',
    contactTitle: 'Hablemos — Catalina Gil | Psicometría y Talento Humano',
    contactDescription:
      'Cuéntame qué necesitas: selección de talento IT, consultoría en RRHH, pruebas psicométricas u orientación vocacional. Agenda una conversación inicial.',
    privacyTitle: 'Política de Privacidad — Catalina Gil',
    privacyDescription:
      'Cómo se tratan y protegen los datos personales en el sitio web de Catalina Gil.',
    termsTitle: 'Términos de Uso — Catalina Gil',
    termsDescription: 'Condiciones de uso del sitio web de Catalina Gil.',
    notFoundTitle: 'Página no encontrada — Catalina Gil',
    notFoundDescription: 'La página que buscas no existe o cambió de lugar.',
    ogLocale: 'es_CO',
    ogLocaleAlternate: 'en_US',
  },
  brand: {
    name: 'Catalina Gil',
    role: 'Psicometría y Talento Humano',
    fullTitle: 'Catalina Gil — Psicometría y Talento Humano',
    monogram: 'CG',
    footerTagline:
      'Decisiones sobre personas con evidencia, criterio y trato humano.',
  },
  nav: {
    primaryLabel: 'Navegación principal',
    items: [
      { label: 'Servicios', hash: 'services' },
      { label: 'Proceso', hash: 'process' },
      { label: 'Sobre mí', hash: 'about' },
      { label: 'FAQ', hash: 'faq' },
    ],
    cta: 'Hablemos',
    openMenu: 'Abrir menú',
    langSwitchLabel: 'Seleccionar idioma',
    langEsLabel: 'Cambiar a español',
    langEnLabel: 'Switch to English',
    skipToContent: 'Saltar al contenido',
  },
  hero: {
    eyebrow: 'Psicómetra · Recursos Humanos · Reclutamiento IT',
    titleBefore: 'Decisiones sobre personas,',
    titleMarker: 'con evidencia y criterio.',
    lead: 'Acompaño a empresas y profesionales en selección de talento IT, evaluación psicométrica y orientación vocacional. Menos intuición, mejores decisiones.',
    ctaPrimary: 'Agenda una conversación',
    ctaSecondary: 'Conocer servicios',
    highlights: [
      'Reclutamiento IT',
      'Evaluación psicométrica',
      'Orientación vocacional',
    ],
    visual: {
      ariaLabel:
        'Cerebro animado con una lupa: símbolo de análisis, evaluación psicométrica y criterio profesional.',
    },
  },
  problem: {
    eyebrow: 'El reto',
    titleBefore: 'Elegir bien a una persona',
    titleMarker: 'no debería ser una apuesta.',
    cards: [
      {
        number: '01',
        title: 'Contratar por intuición sale caro',
        text: 'Una mala contratación cuesta tiempo, dinero y clima de equipo. Sin criterios claros, la decisión se vuelve una corazonada.',
      },
      {
        number: '02',
        title: 'Pruebas sin interpretación',
        text: 'Aplicar test por aplicar no aporta. Los resultados solo sirven cuando se traducen en decisiones y acciones concretas.',
      },
      {
        number: '03',
        title: 'Talento sin dirección',
        text: 'Jóvenes que eligen carrera a ciegas y profesionales que quieren cambiar de rumbo necesitan un mapa claro, no más ruido.',
      },
    ],
  },
  services: {
    eyebrow: 'Servicios',
    titleBefore: 'Cuatro formas en las que',
    titleMarker: 'puedo ayudarte.',
    items: [
      {
        id: 'reclutamiento-it',
        number: '01',
        icon: 'recruiting',
        title: 'Reclutamiento y selección IT',
        summary:
          'Atraigo, evalúo y acompaño la contratación de perfiles tecnológicos.',
        question: '¿Qué incluye el reclutamiento IT con enfoque psicométrico?',
        body: [
          'Combino búsqueda de talento, entrevistas por competencias y pruebas conductuales y técnicas para reducir el riesgo de contratación. Acompaño todo el proceso: desde la definición del perfil hasta la oferta y el cierre.',
          'Trabajo con perfiles de desarrollo, datos, ciberseguridad, producto e infraestructura, entendiendo el contexto técnico y lo que el equipo realmente necesita.',
        ],
        example:
          'Ejemplo: una empresa necesita un back-end senior. Definimos el perfil, filtramos candidatos con pruebas y entregamos una terna con informe comparativo.',
      },
      {
        id: 'consultoria-rrhh',
        number: '02',
        icon: 'hr',
        title: 'Consultoría en Recursos Humanos',
        summary:
          'Diseño procesos de gestión humana que sí se pueden ejecutar.',
        question: '¿Qué resolvemos con la consultoría en RRHH?',
        body: [
          'Reviso y diseño perfiles de cargo, descriptores, procesos de selección, evaluación de desempeño y planes de desarrollo. La meta es que tu equipo tenga criterios claros y herramientas simples, no documentos de adorno.',
          'También te acompaño en decisiones de estructura, promoción interna y desarrollo de equipos, con una mirada práctica y basada en evidencia.',
        ],
        example:
          'Ejemplo: redefinimos el perfil de un rol clave y el proceso de selección para que todas las vacantes se evalúen con los mismos criterios.',
      },
      {
        id: 'evaluacion-psicometrica',
        number: '03',
        icon: 'assessment',
        title: 'Evaluación psicométrica',
        summary:
          'Pruebas confiables, informes claros y devolución con sentido.',
        question: '¿Cómo funcionan las pruebas psicométricas?',
        body: [
          'Selecciono e interpreto baterías de aptitudes, personalidad, intereses y competencias según el objetivo: selección, promoción o desarrollo. Entrego informes comprensibles, con fortalezas, áreas de cuidado y recomendaciones.',
          'La aplicación puede ser presencial o remota, siempre con consentimiento informado y manejo confidencial de los resultados.',
        ],
        example:
          'Ejemplo: para un ascenso interno evaluamos a tres candidatos y entregamos un informe comparativo basado en evidencia.',
      },
      {
        id: 'orientacion-vocacional',
        number: '04',
        icon: 'guidance',
        title: 'Orientación vocacional y de carrera',
        summary:
          'Para jóvenes que eligen camino y profesionales que quieren redirigirlo.',
        question: '¿Qué aporta un proceso de orientación?',
        body: [
          'Acompaño procesos de exploración vocacional y transición laboral con pruebas de intereses, aptitudes y valores, entrevistas y un plan de acción concreto.',
          'Ideal para estudiantes de últimos años, universitarios y profesionales que quieren cambiar de carrera o de sector con mayor claridad.',
        ],
        example:
          'Ejemplo: un profesional quiere pasar a tecnología. Identificamos sus fortalezas y trazamos una ruta de formación y búsqueda.',
      },
    ],
  },
  process: {
    eyebrow: 'Proceso',
    titleBefore: 'Un camino claro,',
    titleMarker: 'de la necesidad a la decisión.',
    steps: [
      {
        number: '01',
        title: 'Conversación inicial',
        text: '30 minutos para entender tu necesidad, el contexto y el alcance. Sin compromiso.',
      },
      {
        number: '02',
        title: 'Propuesta y diseño',
        text: 'Ruta de trabajo, pruebas o actividades, tiempos y entregables por escrito.',
      },
      {
        number: '03',
        title: 'Confidencialidad y consentimiento',
        text: 'Acuerdo de confidencialidad y consentimiento informado para el manejo de datos sensibles.',
      },
      {
        number: '04',
        title: 'Aplicación e interpretación',
        text: 'Aplicación de pruebas, entrevistas y análisis técnico de los resultados.',
      },
      {
        number: '05',
        title: 'Informe y acompañamiento',
        text: 'Entrega de informes claros, devolución y recomendaciones para decidir y actuar.',
      },
    ],
  },
  about: {
    eyebrow: 'Sobre mí',
    title: 'Catalina Gil',
    paragraphs: [
      'Soy psicómetra con amplia experiencia en recursos humanos, reclutamiento IT, orientación vocacional y pruebas psicométricas. He acompañado a empresas en la selección de talento y a personas en la toma de decisiones sobre su formación y su carrera.',
      'Mi trabajo combina el rigor de la evaluación psicológica con una mirada práctica del mundo laboral: entiendo primero el contexto de la empresa, del rol y de la persona, y después recomiendo.',
      'Creo en evaluaciones éticas, en devoluciones útiles y en decisiones basadas en evidencia, no en etiquetas.',
    ],
    factsTitle: 'Formación y especialidades',
    facts: [
      {
        icon: 'assessment',
        title: 'Psicometría',
        text: 'Evaluación con pruebas válidas y confiables, interpretadas con criterio.',
      },
      {
        icon: 'hr',
        title: 'Gestión humana',
        text: 'Procesos de selección, desempeño y desarrollo de equipos.',
      },
      {
        icon: 'recruiting',
        title: 'Reclutamiento IT',
        text: 'Búsqueda y evaluación de perfiles tecnológicos.',
      },
      {
        icon: 'guidance',
        title: 'Orientación',
        text: 'Vocacional y de carrera para jóvenes y profesionales.',
      },
    ],
    photoAlt: 'Retrato de Catalina Gil',
    education: {
      title: 'Profesional en Psicología',
      subtitle: 'Politécnico Grancolombiano',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    titleBefore: 'Preguntas que',
    titleMarker: 'suelen hacerme.',
    cta: 'Hablemos de tu caso',
    items: [
      {
        question: '¿Atiendes solo a empresas o también a personas?',
        answer:
          'Ambas. Trabajo con organizaciones que necesitan seleccionar o desarrollar talento, y con personas que buscan orientación vocacional o de carrera.',
      },
      {
        question: '¿Las pruebas psicométricas son presenciales o virtuales?',
        answer:
          'Depende del proceso. Puedo aplicar baterías de forma presencial o remota, bajo condiciones controladas y con consentimiento informado.',
      },
      {
        question: '¿Qué incluye un informe psicométrico?',
        answer:
          'Resultados por competencia, una interpretación con fortalezas y áreas de cuidado, el nivel de ajuste al rol (cuando aplica) y recomendaciones para la decisión. Siempre en lenguaje claro y confidencial.',
      },
      {
        question: '¿Cómo garantizas la confidencialidad?',
        answer:
          'Firmo acuerdos de confidencialidad, aplico consentimiento informado y comparto solo lo necesario con quienes deben decidir. Los datos sensibles se tratan conforme a la normativa colombiana de protección de datos.',
      },
      {
        question: '¿Cuánto dura un proceso de selección IT?',
        answer:
          'Depende de la complejidad del rol y de la disponibilidad de los candidatos. Un proceso típico toma entre dos y cuatro semanas desde la definición del perfil hasta la terna final.',
      },
      {
        question: '¿Trabajas de forma remota?',
        answer:
          'Trabajo de forma remota con clientes en Colombia y en el exterior, y de forma presencial cuando el proceso lo requiere.',
      },
      {
        question: '¿Cómo empezamos?',
        answer:
          'Agenda una conversación inicial de 30 minutos o escríbeme por el formulario de contacto. Saldrás con una idea clara de los próximos pasos, los tiempos y el alcance.',
      },
    ],
  },
  cta: {
    eyebrow: 'Siguiente paso',
    titleBefore: 'Hablemos de tu',
    titleMarker: 'próximo proceso.',
    primary: 'Agendar una conversación',
    secondary: 'Escríbeme directamente',
  },
  footer: {
    servicesTitle: 'Servicios',
    contactTitle: 'Contacto',
    exploreTitle: 'Explora',
    aboutLink: 'Sobre mí',
    faqLink: 'Preguntas frecuentes',
    contactLink: 'Contacto',
    privacyLink: 'Privacidad',
    termsLink: 'Términos',
    location: 'Colombia · Atención presencial y remota',
    rights: 'Todos los derechos reservados.',
  },
  contactPage: {
    hero: {
      eyebrow: 'Siguiente paso',
      title: 'Definamos cómo puedo ayudarte.',
      lead: 'Cuéntame qué necesitas —selección de talento, evaluación psicométrica, consultoría u orientación— y te propongo el mejor camino.',
    },
    asideTitle: 'Qué pasa después',
    steps: [
      {
        number: '01',
        title: 'Me cuentas tu contexto',
        text: 'Respondes el formulario o escribes directo: qué necesitas y para cuándo.',
      },
      {
        number: '02',
        title: 'Conversación inicial',
        text: 'Agendamos 30 minutos para entender el caso, resolver dudas y revisar el alcance.',
      },
      {
        number: '03',
        title: 'Recibes una propuesta',
        text: 'Alcance, pruebas o actividades, tiempos y honorarios por escrito.',
      },
    ],
    directTitle: 'O escríbeme directamente',
    emailLabel: 'Email',
    booking: {
      badge: 'Conversación 1 a 1 · 30 minutos',
      title: 'Agenda una conversación inicial',
      lead: 'Hablemos de tu proceso de selección, evaluación u orientación. Te escucho y te doy claridad sobre los siguientes pasos.',
      points: [
        {
          title: 'Entiendo tu caso',
          text: 'Revisamos qué necesitas, el contexto y las restricciones.',
        },
        {
          title: 'Vemos el enfoque',
          text: 'Te comparto cómo abordaría el proceso y qué alternativas existen.',
        },
        {
          title: 'Próximos pasos claros',
          text: 'Te llevas una idea de tiempos, alcance y riesgos antes de decidir.',
        },
      ],
      cta: 'Agendar conversación inicial',
      metaPlatform: 'Por videollamada · Te confirmo la hora por correo.',
      metaConfidential:
        'Confidencialidad garantizada: lo que conversemos queda entre nosotros.',
    },
    form: {
      title: 'Escríbeme',
      lead: 'Déjame tus datos y te respondo en un día hábil.',
      fields: {
        name: 'Nombre',
        namePlaceholder: 'Tu nombre y apellido',
        email: 'Email',
        emailPlaceholder: 'tu@email.com',
        company: 'Empresa (opcional)',
        companyPlaceholder: 'Nombre de la empresa',
        service: '¿Qué necesitas?',
        servicePlaceholder: 'Selecciona una opción',
        serviceOther: 'Aún no lo sé',
        message: 'Cuéntame un poco más',
        messagePlaceholder:
          '¿Qué reto tienes, para qué rol o proceso y en qué tiempos?',
        website: 'Sitio web',
      },
      submit: 'Enviar mensaje',
      sending: 'Enviando…',
      success:
        'Gracias. Tu mensaje está en camino; te respondo en un día hábil.',
      error:
        'No se pudo enviar. Inténtalo de nuevo o escríbeme directamente.',
      fallback:
        'El envío aún no está configurado, así que se abrirá tu cliente de correo con el mensaje listo.',
      privacyPrefix:
        'Tus datos se usan solo para responder tu solicitud. Consulta nuestra ',
      privacyLinkLabel: 'Política de Privacidad',
      privacySuffix: '.',
      mailSubject: 'Solicitud de contacto — Catalina Gil',
      mailGreeting: 'Hola Catalina,',
      mailIntro: 'Me gustaría conversar sobre lo siguiente:',
      mailFields: {
        name: 'Nombre',
        email: 'Email',
        company: 'Empresa',
        service: 'Servicio',
        message: 'Mensaje',
      },
    },
  },
  legal: {
    privacy: {
      title: 'Política de Privacidad',
      updated: 'Última actualización: diciembre de 2026',
      intro:
        'Esta política describe cómo Catalina Gil (en adelante, «la responsable») trata y protege los datos personales que recibe a través de este sitio web y de sus canales de contacto. El tratamiento se realiza conforme a la Ley 1581 de 2012 y demás normas colombianas aplicables.',
      sections: [
        {
          heading: '1. Datos que recopilamos',
          paragraphs: [
            'Recopilamos los datos que decides compartir a través del formulario de contacto: nombre, correo electrónico, empresa (opcional), servicio de interés y mensaje. También se pueden registrar datos técnicos anónimos de navegación (páginas vistas, origen de la visita) para entender el uso del sitio.',
          ],
        },
        {
          heading: '2. Finalidades del tratamiento',
          paragraphs: [
            'Utilizamos tus datos para responder tu solicitud, agendar y coordinar conversaciones, presentar propuestas de servicios y, si lo autorizas, mantenerte informado sobre novedades relevantes. No vendemos ni cedemos tus datos a terceros con fines publicitarios.',
          ],
        },
        {
          heading: '3. Base legal y autorización',
          paragraphs: [
            'Al enviar el formulario o escribirnos, otorgas tu autorización previa, expresa e informada para el tratamiento de tus datos con las finalidades descritas. Puedes retirarla en cualquier momento.',
          ],
        },
        {
          heading: '4. Encargados y proveedores',
          paragraphs: [
            'El sitio se aloja en Cloudflare y el envío de correos utiliza Resend. Estos proveedores pueden procesar datos técnicos y el contenido de los mensajes únicamente para prestar el servicio. La verificación del formulario puede usar Cloudflare Turnstile, que procesa datos técnicos del navegador para distinguir personas de bots.',
          ],
        },
        {
          heading: '5. Conservación de la información',
          paragraphs: [
            'Conservamos los datos de contacto el tiempo necesario para atender tu solicitud y dar cumplimiento a obligaciones legales o contractuales. Los datos de procesos de selección o evaluación psicométrica se manejan con confidencialidad reforzada y se conservan según lo acordado en cada proceso y la normativa aplicable.',
          ],
        },
        {
          heading: '6. Tus derechos',
          paragraphs: [
            'Como titular de los datos puedes conocer, actualizar, rectificar y suprimir tu información, solicitar prueba de la autorización otorgada, revocar la autorización y presentar quejas ante la autoridad competente.',
            'Para ejercer estos derechos, escríbenos a contacto@catalinagil.com indicando tu solicitud y los datos que deseas consultar o actualizar.',
          ],
        },
        {
          heading: '7. Seguridad',
          paragraphs: [
            'Aplicamos medidas técnicas y organizativas razonables para proteger tus datos contra la pérdida, el uso indebido, el acceso no autorizado o la alteración.',
          ],
        },
        {
          heading: '8. Cambios y contacto',
          paragraphs: [
            'Podemos actualizar esta política para reflejar cambios normativos o del sitio. La versión vigente será siempre la publicada aquí. Si tienes dudas, contáctanos en contacto@catalinagil.com.',
          ],
        },
      ],
    },
    terms: {
      title: 'Términos de Uso',
      updated: 'Última actualización: diciembre de 2026',
      intro:
        'Al acceder y usar este sitio web aceptas estos términos. Si no estás de acuerdo, te pedimos no utilizar el sitio.',
      sections: [
        {
          heading: '1. Objeto del sitio',
          paragraphs: [
            'Este sitio presenta los servicios profesionales de Catalina Gil en psicometría, recursos humanos, reclutamiento IT, evaluación psicométrica y orientación vocacional. La información es de carácter general e informativo y no constituye una oferta vinculante ni una prestación automática de servicios.',
          ],
        },
        {
          heading: '2. Carácter no clínico',
          paragraphs: [
            'Los contenidos de este sitio no sustituyen una atención psicológica, médica o clínica. Si atraviesas una situación de crisis o requieres atención en salud mental, acude a un profesional o a los servicios de emergencia de tu país.',
          ],
        },
        {
          heading: '3. Servicios y propuestas',
          paragraphs: [
            'Cada proceso de selección, evaluación u orientación se define mediante una propuesta o acuerdo escrito que detalla alcance, entregables, tiempos y honorarios. Los resultados de evaluaciones y orientaciones son herramientas de apoyo a la decisión y no garantizan resultados concretos.',
          ],
        },
        {
          heading: '4. Propiedad intelectual',
          paragraphs: [
            'Los textos, marcas, diseños, gráficos y demás contenidos de este sitio pertenecen a Catalina Gil o se usan con autorización. No está permitida su reproducción, distribución o modificación sin consentimiento previo por escrito.',
          ],
        },
        {
          heading: '5. Enlaces de terceros',
          paragraphs: [
            'El sitio puede incluir enlaces a plataformas de terceros (por ejemplo, herramientas de agenda o videollamadas). No controlamos ni somos responsables de sus contenidos ni de sus políticas de privacidad.',
          ],
        },
        {
          heading: '6. Limitación de responsabilidad',
          paragraphs: [
            'Catalina Gil procura que la información esté actualizada y sea correcta, pero no garantiza la ausencia de errores ni la disponibilidad continua del sitio. No se responde por daños derivados del uso indebido de los contenidos.',
          ],
        },
        {
          heading: '7. Legislación aplicable y contacto',
          paragraphs: [
            'Estos términos se rigen por las leyes de la República de Colombia. Para cualquier consulta sobre estos términos, escríbenos a contacto@catalinagil.com.',
          ],
        },
      ],
    },
  },
  notFound: {
    eyebrow: 'Error 404',
    title: 'Esta página no existe.',
    text: 'Puede que el enlace haya cambiado o que la página ya no esté disponible.',
    cta: 'Volver al inicio',
  },
};
