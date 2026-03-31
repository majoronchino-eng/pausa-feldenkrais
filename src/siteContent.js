const sharedContent = {
  brand: {
    title: 'PAUSA FELDENKRAIS',
    names: 'Marcela Bretschneider y Angie Junquera',
  },
  nav: [
    { label: 'QUIENES SOMOS', href: '#sobre-marcela' },
    { label: 'COMO TRABAJAMOS', href: '#que-ofrece' },
    { label: 'COMO TE PODEMOS AYUDAR', href: '#beneficios' },
    { label: 'TESTIMONIOS', href: '#testimonios' },
    { label: 'TALLERES', href: '#talleres' },
    { label: 'CONTACTO', href: '#contacto' },
  ],
  whatsappHref: 'https://wa.me/5491144242206',
  hero: {
    eyebrow: 'Método Feldenkrais',
    title: 'Asistimos, acompañamos y educamos a las personas a través del Método Feldenkrais',
    description: 'Descubrí cómo podés moverte mejor y con menos esfuerzo.',
    secondary: 'Sesiones en español y en inglés',
    image: '/instagram/crops/session-photo-1.jpeg',
    primaryCta: 'Reservar una clase',
    whatsappCta: 'Escribirme por WhatsApp',
  },
  sectionBreaks: [
    '/section-break-hands.png',
    '/section-break-window-floor.png',
    '/section-break-floor-move.png',
    '/section-break-one-to-one.png',
    '/section-break-resting-group.png',
  ],
  about: {
    kicker: 'QUIENES SOMOS',
    title: 'Marcela Bretschneider y Angie Junquera',
    introNote:
      'ACA PONDRIA ALGUN TEXTO RELACIONADO A LA CREACION DE PAUSA FELDENKRAIS, SU FINALIDAD, OBJETIVO Y RIQUEZA SOBRE LOS ENCUENTROS DE USTEDES DOS JUNTAS',
    members: [
      {
        name: 'Marcela Bretschneider',
        image: '/marcela-profile.jpg',
        paragraphs: [
          'Durante 20 años me dediqué con pasión, entrega y absoluta fascinación a aplicar el Método Feldenkrais en el deporte de alto rendimiento.',
          'Acompañé a atletas en distintos momentos de su carrera, desde sus inicios hasta competencias de altísima exigencia.',
          'En cada proceso confirmé que este enfoque es una herramienta valiosa no solo para el cuerpo, sino también para la mente y el espíritu del deportista.',
          '40 años de experticia en Educación Somática',
          'Assistant Trainer',
        ],
      },
      {
        name: 'Angie Junquera',
        image: '/angie-profile.png',
        paragraphs: ['Descripción que nos envíe Angie'],
      },
    ],
  },
  offers: {
    kicker: 'CÓMO TRABAJAMOS',
    title: 'Clases individuales, grupales y talleres',
    items: [
      {
        title: 'Sesiones individuales',
        description: 'Clases individuales de Integración Funcional',
        note: 'Uno a uno',
        image: '/instagram/crops/session-photo-2.jpeg',
      },
      {
        title: 'Clases grupales',
        description:
          'Son sesiones individuales y grupales, donde la persona se conecta con su esqueleto, músculos, respiración y gravedad;',
        note: 'Grupales',
        image: '/instagram/crops/functional-3.jpeg',
      },
      {
        title: 'Talleres',
        description: 'Talleres / eventos',
        note: 'Online y presencial',
        image: '/instagram/crops/sport-2.jpeg',
      },
    ],
  },
  benefits: {
    kicker: 'CÓMO TE PODEMOS AYUDAR',
    title: 'Dolor, movilidad y bienestar',
    slides: [
      {
        image: '/instagram/crops/sport-5.jpeg',
        title: 'Cómo te podemos ayudar',
        points: ['Personas con dolor crónico', 'Prevenir lesiones'],
      },
      {
        image: '/instagram/crops/session-photo-1.jpeg',
        title: 'Cómo te podemos ayudar',
        points: [
          'Mejorar la recuperación luego de operaciones o impactos físicos',
          'Descubrí cómo podés moverte mejor y con menos esfuerzo.',
        ],
      },
      {
        image: '/instagram/crops/functional-5.jpeg',
        title: 'Cómo te podemos ayudar',
        points: [
          'Mejorar movilidad, coordinación y bienestar',
          'Su mayor aporte es el desarrollo de la autoconciencia.',
        ],
      },
    ],
    items: [
      'Personas con dolor crónico',
      'Prevenir lesiones',
      'Mejorar la recuperación luego de operaciones o impactos físicos',
      'Descubrí cómo podés moverte mejor y con menos esfuerzo.',
      'Mejorar movilidad, coordinación y bienestar',
      'Su mayor aporte es el desarrollo de la autoconciencia.',
    ],
  },
  testimonials: {
    kicker: 'Testimonios',
    title: 'Testimonios reales',
    note: 'Este espacio queda preparado para sumar testimonios reales y verificados.',
  },
  workshops: {
    kicker: 'TALLERES',
    title: 'Talleres y encuentros',
    currentTitle: 'Talleres en curso',
    quickActions: [
      { label: 'Próximos encuentros', value: 'Próximos encuentros' },
      { label: 'Talleres', value: 'Talleres' },
    ],
    cards: [
      {
        title: 'Clases regulares',
        note: 'Inscripción en curso',
        image: '/workshop-classes-regular.png',
        value: 'Clases regulares',
      },
      {
        title: 'Talleres',
        note: 'Consulta abierta',
        image: '/instagram/crops/session-photo-1.jpeg',
        value: 'Talleres',
      },
    ],
    formTitle: 'Consultar por talleres',
    previewImage: '/instagram/crops/session-photo-2.jpeg',
    formFields: {
      name: 'Nombre',
      email: 'Email',
      event: 'Taller o encuentro',
      message: 'Mensaje',
      submit: 'Enviar consulta',
    },
    success: 'Consulta enviada.',
  },
  students: {
    kicker: 'ACCESO ALUMNOS',
    title: 'Plataforma en evolución',
    text:
      'Sección preparada para una futura área privada con acceso a contenidos, clases grabadas y material complementario.',
    points: ['Acceso con usuario y contraseña', 'Contenido exclusivo', 'Organización por módulos'],
    button: 'Ingresar',
  },
  contact: {
    kicker: 'CONTACTO',
    title: 'Hablemos',
    phone: '1144242206',
    locations: ['Recoleta', 'Don Torcuato', 'Pilar'],
    whatsappLabel: 'WhatsApp directo',
    calendlyButton: 'Pedir fecha por Calendly',
    formTitle: 'Formulario simple',
    helper: '',
    venuesLabel: 'Sedes',
    formFields: {
      name: 'Nombre',
      email: 'Email',
      message: 'Mensaje',
      submit: 'Enviar mensaje',
    },
    success: 'Mensaje enviado.',
    calendlyLabel: 'Agendar',
  },
  endSection: {
    venuesLabel: 'SEDES',
    contactLabel: 'Contacto:',
    contactValue: '+54 9 114424 2206',
    portraitImage: '/foto final pagina.png',
    signatureImage: '/foto final pagina firma pausa.png',
  },
  analytics: {
    title: 'Analytics',
    text: 'Analytics (simple)',
  },
  storeRoute: {
    badge: 'Tienda / checkout',
    title: 'Posiblidad checkout o tienda con geolocación a futuro.',
    text: 'se asume que los asistentes enviaran comprobante de pagos por mail o wsp.',
    back: 'Volver al sitio',
    regions: ['Argentina', 'USA / International'],
    cards: [
      {
        title: 'Modalidad online',
        note: 'checkout futuro',
      },
      {
        title: 'Modalidad presencial',
        note: 'checkout futuro',
      },
    ],
  },
  hiddenRoute: {
    badge: 'Página oculta',
    title: 'Audios, videos, textos y materiales varios',
    text: 'todo self hosted.',
    back: 'Volver al sitio',
  },
  privateRoute: {
    badge: 'Contenido privado',
    title: 'Posibilidad de gestión de usuarios y contenido privado.',
    text: 'Contenido privado.',
    back: 'Volver al sitio',
    gateTitle: 'Acceso privado',
    gateText: 'Posibilidad de gestión de usuarios y contenido privado.',
    gateLabel: 'Código',
    gateButton: 'Ingresar',
    gateError: 'Código incorrecto.',
    sectionsTitle: 'Apartados privados',
    sections: [
      {
        title: 'Recursos',
        description: 'Materiales, audios y biblioteca privada.',
        href: '/pagina-oculta',
      },
      {
        title: 'Instructivos',
        description: 'Carga de eventos y guías internas.',
        href: '/videos-eventos',
      },
      {
        title: 'Tienda',
        description: 'Espacio reservado para evolución futura.',
        href: '/tienda',
      },
    ],
  },
  guideRoute: {
    badge: 'Videos instructivos',
    title: 'Videos instructivos para carga de eventos futuros.',
    text: 'Biblioteca de instructivos.',
    items: [
      { title: 'Carga de eventos futuros', note: 'Video 01' },
      { title: 'Inscripción a eventos vía formulario', note: 'Video 02' },
      { title: 'automatización de mails con mailrelay u otro.', note: 'Video 03' },
      { title: 'paginas “ocultas” para asistentes a eventos', note: 'Video 04' },
    ],
    back: 'Volver al sitio',
  },
  footer: 'PAUSA FELDENKRAIS | MARCELA BRETSCHNEIDER Y ANGIE JUNQUERA',
};

export const siteContent = {
  es: {
    languageLabel: 'Idioma',
    hiddenPageButton: 'Página oculta',
    privateButton: 'Contenido privado',
    guideButton: 'Instructivos',
    ...sharedContent,
  },
  en: {
    languageLabel: 'Language',
    hiddenPageButton: 'Hidden page',
    privateButton: 'Private content',
    guideButton: 'Guides',
    ...sharedContent,
  },
};
