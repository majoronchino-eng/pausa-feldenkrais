export const hiddenResources = {
  intro:
    'Posibilidad de alojar paginas “ocultas” para asistentes a eventos con audios, videos, textos y materiales varios, todo self hosted.',
  audio: {
    title: 'Audio de bienvenida',
    description: 'Audio self hosted',
    src: '/resources/hidden/audio-bienvenida.wav',
  },
  libraries: [
    {
      title: 'Textos',
      items: [
        {
          label: 'Lectura inicial',
          href: '/resources/hidden/lectura-inicial.txt',
        },
        {
          label: 'Materiales de clase',
          href: '/resources/hidden/materiales-de-clase.txt',
        },
      ],
    },
    {
      title: 'Videos',
      items: [
        {
          label: 'Instructivo carga de eventos',
          href: '/resources/events/carga-de-eventos.txt',
        },
        {
          label: 'Flujo de inscripción',
          href: '/resources/events/flujo-inscripcion.txt',
        },
        {
          label: 'Automatización de mails',
          href: '/resources/events/automatizacion-mails.txt',
        },
        {
          label: 'Páginas ocultas para asistentes',
          href: '/resources/events/paginas-ocultas.txt',
        },
      ],
    },
    {
      title: 'Materiales varios',
      items: [
        {
          label: 'Checklist de sesión',
          href: '/resources/private/checklist-sesion.txt',
        },
        {
          label: 'Comprobante de pago',
          href: '/resources/private/comprobante.txt',
        },
      ],
    },
  ],
};

export const privateResources = {
  intro: 'Posibilidad de gestión de usuarios y contenido privado.',
  modules: [
    {
      title: 'Acceso a materiales',
      description: 'Contenido privado.',
    },
    {
      title: 'Comprobantes',
      description: 'se asume que los asistentes enviaran comprobante de pagos por mail o wsp.',
    },
    {
      title: 'Usuarios',
      description: 'Posibilidad de gestión de usuarios y contenido privado.',
    },
  ],
};
