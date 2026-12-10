import type { Application, JobOffer, Profile } from '../types/domain';
import { COMPANY_DIRECTORY, DEMO_PEOPLE } from './networkData';

export const SEED_PROFILES: Profile[] = [
  {
    id: 'elena-vargas',
    name: 'Elena Vargas Morales',
    headline: 'Ingeniera Frontend Senior · React, TypeScript & Arquitectura Web SSR',
    location: 'Madrid, España',
    avatarUrl: '/avatars/elena.svg',
    coverGradient: 'linear-gradient(120deg, #0a66c2 0%, #004182 55%, #0f766e 100%)',
    demoEmail: 'elena.vargas@demo.talentopro.es',
    summary:
      'Especialista en diseño e implementación de interfaces web rápidas, accesibles y escalables con React y TypeScript. Apasionada por el renderizado en servidor (SSR), sistemas de diseño inclusivos y mentoría técnica.',
    connectionsCount: 482,
    openToWork: true,
    isPreset: true,
    experience: [
      {
        id: 'exp-elena-1',
        role: 'Senior Frontend Engineer',
        company: 'NubeFinanzas Tech',
        location: 'Madrid · Híbrido',
        startDate: 'Mar 2023',
        endDate: 'Actualidad',
        current: true,
        description:
          'Lidero la migración a arquitectura SSR con React 19, reduciendo en un 42 % el tiempo hasta el primer renderizado útil y logrando cumplimiento WCAG 2.1 AA en todo el portal.'
      },
      {
        id: 'exp-elena-2',
        role: 'Frontend Developer',
        company: 'Estudio Pulsar Digital',
        location: 'Madrid · Presencial',
        startDate: 'Ene 2020',
        endDate: 'Feb 2023',
        current: false,
        description:
          'Desarrollo de plataformas editoriales y portales de empleo con React, diseño adaptable y pruebas automatizadas de accesibilidad.'
      }
    ],
    education: [
      {
        id: 'edu-elena-1',
        degree: 'Grado en Ingeniería Informática',
        institution: 'Universidad Politécnica de Madrid',
        startYear: '2015',
        endYear: '2019',
        description: 'Mención en Ingeniería del Software e Interacción Persona-Ordenador.'
      }
    ],
    skills: [
      'React',
      'TypeScript',
      'SSR / Node.js',
      'Accesibilidad Web (WCAG)',
      'CSS Architecture',
      'Testing Library'
    ]
  },
  {
    id: 'carlos-mendoza',
    name: 'Carlos Mendoza Ruiz',
    headline: 'Engineering Manager & Tech Lead · Equipos de Producto Cloud',
    location: 'Ciudad de México, México',
    avatarUrl: '/avatars/carlos.svg',
    coverGradient: 'linear-gradient(120deg, #0f766e 0%, #115e59 60%, #1e293b 100%)',
    demoEmail: 'carlos.mendoza@demo.talentopro.mx',
    summary:
      'Más de 10 años construyendo plataformas B2B y marketplaces en Latinoamérica. Actualmente dirijo equipos multidisciplinarios en Horizonte Cloud y coordino procesos de selección de talento técnico.',
    connectionsCount: 815,
    openToWork: false,
    isPreset: true,
    experience: [
      {
        id: 'exp-carlos-1',
        role: 'Engineering Manager',
        company: 'Horizonte Cloud',
        location: 'Ciudad de México · Híbrido',
        startDate: 'Jun 2022',
        endDate: 'Actualidad',
        current: true,
        description:
          'Gestión de 3 squads de producto (18 ingenieros/as), definición de hoja de ruta técnica y contratación de perfiles Frontend, Backend y QA.'
      },
      {
        id: 'exp-carlos-2',
        role: 'Tech Lead Fullstack',
        company: 'ComercioÁgil LATAM',
        location: 'Remoto',
        startDate: 'Abr 2018',
        endDate: 'May 2022',
        current: false,
        description:
          'Diseño de microservicios Node.js y paneles operativos en React para logística de última milla.'
      }
    ],
    education: [
      {
        id: 'edu-carlos-1',
        degree: 'Maestría en Dirección de Proyectos Tecnológicos',
        institution: 'Tecnológico de Monterrey',
        startYear: '2016',
        endYear: '2018',
        description: 'Enfoque en metodologías ágiles y escalado de equipos distribuidos.'
      }
    ],
    skills: [
      'Liderazgo Técnico',
      'Arquitectura Cloud',
      'Node.js',
      'React',
      'Contratación IT',
      'Product Strategy'
    ]
  },
  {
    id: 'sofia-ramirez',
    name: 'Sofía Ramírez Castillo',
    headline: 'Product Designer UX/UI · Sistemas de Diseño e Investigación',
    location: 'Barcelona, España',
    avatarUrl: '/avatars/sofia.svg',
    coverGradient: 'linear-gradient(120deg, #6d28d9 0%, #4c1d95 55%, #1e1b4b 100%)',
    demoEmail: 'sofia.ramirez@demo.talentopro.es',
    summary:
      'Diseñadora de producto centrada en claridad, accesibilidad y prototipado colaborativo con equipos de ingeniería. Experiencia en herramientas SaaS, banca digital y plataformas educativas.',
    connectionsCount: 629,
    openToWork: true,
    isPreset: true,
    experience: [
      {
        id: 'exp-sofia-1',
        role: 'Lead Product Designer',
        company: 'Brújula UX Studio',
        location: 'Barcelona · Remoto',
        startDate: 'Sep 2021',
        endDate: 'Actualidad',
        current: true,
        description:
          'Creación del sistema de diseño multi-marca y coordinación de pruebas de usabilidad con más de 120 usuarios.'
      },
      {
        id: 'exp-sofia-2',
        role: 'UX/UI Designer',
        company: 'AulaAbierta EdTech',
        location: 'Barcelona · Híbrido',
        startDate: 'Feb 2019',
        endDate: 'Ago 2021',
        current: false,
        description:
          'Rediseño integral del campus virtual y flujos de inscripción accesible para dispositivos móviles.'
      }
    ],
    education: [
      {
        id: 'edu-sofia-1',
        degree: 'Máster en Diseño de Experiencia de Usuario',
        institution: 'Universitat Oberta de Catalunya (UOC)',
        startYear: '2018',
        endYear: '2019',
        description: 'Investigación cualitativa, arquitectura de información y diseño inclusivo.'
      }
    ],
    skills: [
      'Diseño UX/UI',
      'Design Systems',
      'Figma',
      'Accesibilidad',
      'User Research',
      'Prototipado'
    ]
  },
  {
    id: 'mateo-delgado',
    name: 'Mateo Delgado Paredes',
    headline: 'Arquitecto de Datos & Backend Engineer · Python, SQL & APIs',
    location: 'Bogotá, Colombia',
    avatarUrl: '/avatars/mateo.svg',
    coverGradient: 'linear-gradient(120deg, #b45309 0%, #78350f 60%, #27272a 100%)',
    demoEmail: 'mateo.delgado@demo.talentopro.co',
    summary:
      'Ingeniero backend especializado en APIs de alto rendimiento, modelado relacional y analítica en tiempo real. Comprometido con código limpio, observabilidad y documentación clara.',
    connectionsCount: 390,
    openToWork: false,
    isPreset: true,
    experience: [
      {
        id: 'exp-mateo-1',
        role: 'Staff Backend Engineer',
        company: 'AndesData Analytics',
        location: 'Bogotá · Remoto',
        startDate: 'Nov 2022',
        endDate: 'Actualidad',
        current: true,
        description:
          'Diseño de pipelines de ingesta y APIs REST/GraphQL que procesan más de 40M de eventos diarios.'
      }
    ],
    education: [
      {
        id: 'edu-mateo-1',
        degree: 'Ingeniería de Sistemas y Computación',
        institution: 'Universidad Nacional de Colombia',
        startYear: '2014',
        endYear: '2019',
        description: 'Tesis sobre optimización de consultas distribuidas en PostgreSQL.'
      }
    ],
    skills: ['PostgreSQL', 'Node.js', 'Python', 'APIs REST', 'Docker', 'Observabilidad']
  },
  ...COMPANY_DIRECTORY.map((company): Profile => ({
    id: `company-${company.id}`,
    name: company.name,
    headline: `${company.sector} · Cuenta de empresa de demostración`,
    location: company.country,
    avatarUrl: company.logoUrl,
    coverGradient: `linear-gradient(120deg, ${company.color} 0%, #172554 100%)`,
    demoEmail: `contacto@${company.id}.example`,
    summary: `${company.focus} Este perfil de empresa forma parte de la red de demostración de TalentoPro; no está gestionado ni verificado por la organización.`,
    experience: [],
    education: [],
    skills: [company.sector, 'Empleo', 'Innovación'],
    connectionsCount: 1200 + company.id.length * 137,
    openToWork: false,
    isPreset: true,
    profileType: 'company'
  })),
  ...DEMO_PEOPLE.map((person, index): Profile => ({
    ...person,
    avatarUrl: '',
    coverGradient: ['linear-gradient(120deg,#0a66c2,#0f766e)','linear-gradient(120deg,#6d28d9,#1e1b4b)','linear-gradient(120deg,#b45309,#7c2d12)'][index % 3],
    demoEmail: `${person.id}@demo.talentopro.local`,
    experience: [{ id: `exp-${person.id}`, role: person.headline.split(' · ')[0], company: 'Experiencia profesional de demostración', location: person.location, startDate: '2022', endDate: 'Actualidad', current: true, description: 'Experiencia ficticia creada exclusivamente para mostrar cómo se vería un perfil profesional dentro de TalentoPro.' }],
    education: [{ id: `edu-${person.id}`, degree: 'Formación académica de demostración', institution: 'Institución ficticia de ejemplo', startYear: '2017', endYear: '2021', description: 'Dato ficticio de demostración.' }],
    connectionsCount: 90 + index * 47,
    openToWork: index % 3 === 0,
    isPreset: true,
    profileType: 'person' as const,
    isFictional: true
  }))
];

export const SEED_JOBS: JobOffer[] = [
  {
    id: 'oferta-react-ssr-madrid',
    title: 'Desarrollador/a Frontend Senior (React & SSR)',
    company: 'Horizonte Cloud',
    ownerId: 'carlos-mendoza',
    ownerName: 'Carlos Mendoza Ruiz',
    location: 'Madrid, España',
    modality: 'Híbrido',
    contractType: 'Jornada completa · Indefinido',
    salaryRange: '52.000 € - 64.000 € / año (demo)',
    summary:
      'Buscamos perfil senior en React y TypeScript para liderar vistas públicas con renderizado en servidor, diseño adaptable y altos estándares de accesibilidad.',
    description:
      'En Horizonte Cloud estamos renovando nuestra plataforma pública de talento y servicios empresariales. Trabajarás junto a diseño de producto e ingeniería backend para construir interfaces rápidas, renderizadas en servidor bajo demanda y completamente accesibles desde teclado y lectores de pantalla.\n\nOfrecemos entorno técnico maduro, revisión de código constructiva, horario flexible y presupuesto anual para formación.',
    requirements: [
      '4+ años de experiencia con React y TypeScript en producción.',
      'Experiencia demostrable con renderizado en servidor (SSR) e hidratación limpia.',
      'Dominio de maquetación adaptable (CSS Grid/Flexbox) y accesibilidad WCAG 2.1.',
      'Capacidad para validar formularios, manejar estados de carga/error y escribir código mantenible.'
    ],
    status: 'Activa',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z'
  },
  {
    id: 'oferta-ux-product-barcelona',
    title: 'Product Designer UX/UI — Sistemas de Diseño',
    company: 'Brújula UX Studio',
    ownerId: 'sofia-ramirez',
    ownerName: 'Sofía Ramírez Castillo',
    location: 'Barcelona, España',
    modality: 'Remoto',
    contractType: 'Jornada completa · Indefinido',
    salaryRange: '44.000 € - 54.000 € / año (demo)',
    summary:
      'Únete al equipo de diseño para evolucionar nuestro sistema de componentes accesibles y flujos de búsqueda para miles de profesionales.',
    description:
      'Buscamos una persona apasionada por la arquitectura de información y el diseño de interfaces claras. Colaborarás directamente con ingeniería frontend para transformar investigaciones de usuario en experiencias intuitivas en escritorio y móvil.',
    requirements: [
      'Experiencia consolidada creando y documentando Design Systems en Figma.',
      'Criterio sólido de contraste, jerarquía tipográfica y navegación por teclado.',
      'Experiencia realizando entrevistas y pruebas de usabilidad.',
      'Comunicación fluida en español para documentación y presentaciones.'
    ],
    status: 'Activa',
    createdAt: '2026-12-03T09:30:00.000Z',
    updatedAt: '2026-12-03T09:30:00.000Z'
  },
  {
    id: 'oferta-fullstack-cdmx',
    title: 'Ingeniero/a Fullstack TypeScript (Node & React)',
    company: 'Horizonte Cloud',
    ownerId: 'carlos-mendoza',
    ownerName: 'Carlos Mendoza Ruiz',
    location: 'Ciudad de México, México',
    modality: 'Presencial',
    contractType: 'Tiempo completo',
    salaryRange: '$65,000 - $82,000 MXN / mes (demo)',
    summary:
      'Participa en el desarrollo integral de APIs en Express/Node.js y aplicaciones web React orientadas a portales corporativos.',
    description:
      'El rol combina el diseño de endpoints robustos en Node.js con la creación de flujos interactivos en React. Buscamos autonomía técnica, foco en calidad de datos y gusto por colaborar de cerca con producto.',
    requirements: [
      'Experiencia sólida con Node.js, Express y TypeScript.',
      'Conocimiento práctico de React y manejo de estado en cliente.',
      'Experiencia con pruebas de integración y control de versiones Git.',
      'Disponibilidad presencial en oficinas de CDMX (zona Reforma).'
    ],
    status: 'Activa',
    createdAt: '2026-12-04T15:20:00.000Z',
    updatedAt: '2026-12-04T15:20:00.000Z'
  },
  {
    id: 'oferta-data-backend-bogota',
    title: 'Ingeniero/a Backend & APIs de Datos',
    company: 'AndesData Analytics',
    ownerId: 'mateo-delgado',
    ownerName: 'Mateo Delgado Paredes',
    location: 'Bogotá, Colombia',
    modality: 'Remoto',
    contractType: 'Tiempo completo',
    salaryRange: '$14M - $18M COP / mes (demo)',
    summary:
      'Diseña servicios de consulta de baja latencia, validación estricta de contratos API y almacenamiento escalable.',
    description:
      'Trabajarás en el núcleo de ingestión y consulta de AndesData. Tendrás impacto directo en decisiones de modelado relacional, seguridad por diseño y rendimiento de nuestras APIs públicas.',
    requirements: [
      'Dominio de SQL avanzado y diseño de esquemas relacionales.',
      'Experiencia desarrollando APIs REST en Python o Node.js.',
      'Buenas prácticas de logging, métricas y manejo explícito de errores.'
    ],
    status: 'Activa',
    createdAt: '2026-12-05T11:10:00.000Z',
    updatedAt: '2026-12-05T11:10:00.000Z'
  },
  {
    id: 'oferta-qa-accesibilidad-remoto',
    title: 'Especialista QA & Accesibilidad Web',
    company: 'NubeFinanzas Tech',
    ownerId: 'elena-vargas',
    ownerName: 'Elena Vargas Morales',
    location: 'Madrid, España',
    modality: 'Remoto',
    contractType: 'Jornada completa',
    salaryRange: '38.000 € - 46.000 € / año (demo)',
    summary:
      'Asegura la calidad funcional, validación de formularios y cumplimiento de accesibilidad en nuestras aplicaciones React.',
    description:
      'Buscamos una persona detallista para diseñar planes de prueba end-to-end, auditar navegación por teclado y acompañar a los equipos de desarrollo en entregas confiables.',
    requirements: [
      'Experiencia probando aplicaciones web SPA y SSR.',
      'Conocimiento de lectores de pantalla, ARIA y pruebas con teclado.',
      'Manejo de herramientas como Playwright o Cypress.'
    ],
    status: 'Activa',
    createdAt: '2026-12-06T14:00:00.000Z',
    updatedAt: '2026-12-06T14:00:00.000Z'
  },
  {
    id: 'oferta-frontend-junior-buenos-aires',
    title: 'Desarrollador/a Frontend React Semi-Senior',
    company: 'AndesData Analytics',
    ownerId: 'mateo-delgado',
    ownerName: 'Mateo Delgado Paredes',
    location: 'Buenos Aires, Argentina',
    modality: 'Híbrido',
    contractType: 'Tiempo completo',
    salaryRange: 'USD 2,800 - 3,600 / mes (demo)',
    summary:
      'Construye tableros interactivos y flujos de búsqueda avanzada para analítica de talento en América Latina.',
    description:
      'Formarás parte de un equipo ágil que desarrolla visualizaciones claras, filtros combinados y formularios guiados para usuarios empresariales.',
    requirements: [
      '2+ años de experiencia con React moderno (Hooks, Router).',
      'Atención al detalle visual y diseño responsivo.',
      'Capacidad para consumir APIs REST y manejar estados de carga/vacío.'
    ],
    status: 'Activa',
    createdAt: '2026-12-07T16:45:00.000Z',
    updatedAt: '2026-12-07T16:45:00.000Z'
  },

  ...[
    { company:'Microsoft', ownerId:'company-microsoft', title:'Software Engineer II · Azure', location:'Redmond, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 115.000 - 165.000 / año (demo)', summary:'Construye servicios cloud escalables para Azure y colabora con equipos globales de ingeniería.' },
    { company:'Google', ownerId:'company-google', title:'Product Manager · Google Cloud', location:'Nueva York, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 125.000 - 180.000 / año (demo)', summary:'Define experiencias de producto para clientes empresariales de Google Cloud.' },
    { company:'Apple', ownerId:'company-apple', title:'iOS Software Engineer', location:'Cupertino, Estados Unidos', modality:'Presencial' as const, salaryRange:'USD 130.000 - 190.000 / año (demo)', summary:'Desarrolla experiencias móviles centradas en rendimiento, privacidad y accesibilidad.' },
    { company:'Amazon', ownerId:'company-amazon', title:'Solutions Architect · AWS', location:'Miami, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 120.000 - 170.000 / año (demo)', summary:'Acompaña a clientes en el diseño de arquitecturas seguras y escalables en AWS.' },
    { company:'NVIDIA', ownerId:'company-nvidia', title:'Deep Learning Software Engineer', location:'Santa Clara, Estados Unidos', modality:'Presencial' as const, salaryRange:'USD 145.000 - 210.000 / año (demo)', summary:'Optimiza software de IA y herramientas de computación acelerada.' },
    { company:'Meta', ownerId:'company-meta', title:'Full Stack Engineer · Social Platforms', location:'Menlo Park, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 140.000 - 205.000 / año (demo)', summary:'Crea herramientas y experiencias para plataformas sociales a gran escala.' },
    { company:'IBM', ownerId:'company-ibm', title:'Consultor/a de IA empresarial', location:'Madrid, España', modality:'Híbrido' as const, salaryRange:'48.000 € - 68.000 € / año (demo)', summary:'Ayuda a organizaciones a adoptar soluciones de IA y automatización.' },
    { company:'Adobe', ownerId:'company-adobe', title:'UX Engineer · Creative Cloud', location:'San José, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 115.000 - 160.000 / año (demo)', summary:'Une diseño de interacción e ingeniería frontend para herramientas creativas.' },
    { company:'Salesforce', ownerId:'company-salesforce', title:'Backend Engineer · CRM Platform', location:'Dublín, Irlanda', modality:'Remoto' as const, salaryRange:'€75.000 - €105.000 / año (demo)', summary:'Desarrolla servicios robustos para una plataforma CRM global.' },
    { company:'Netflix', ownerId:'company-netflix', title:'Data Engineer · Content Analytics', location:'Los Ángeles, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 130.000 - 190.000 / año (demo)', summary:'Construye pipelines y productos de datos para análisis de contenido.' },
    { company:'Spotify', ownerId:'company-spotify', title:'Machine Learning Engineer · Personalization', location:'Estocolmo, Suecia', modality:'Híbrido' as const, salaryRange:'SEK 650.000 - 900.000 / año (demo)', summary:'Mejora sistemas de recomendación y personalización de audio.' },
    { company:'Toyota', ownerId:'company-toyota', title:'Ingeniero/a de software · Movilidad', location:'Tokio, Japón', modality:'Presencial' as const, salaryRange:'JPY 7M - 10M / año (demo)', summary:'Trabaja en software para movilidad conectada y sistemas de vehículo.' },
    { company:'Samsung', ownerId:'company-samsung', title:'Semiconductor Process Engineer', location:'Seúl, Corea del Sur', modality:'Presencial' as const, salaryRange:'KRW 65M - 95M / año (demo)', summary:'Colabora en procesos de fabricación y validación de semiconductores.' },
    { company:'Mercado Libre', ownerId:'company-mercadolibre', title:'Software Engineer · Fintech', location:'Buenos Aires, Argentina', modality:'Híbrido' as const, salaryRange:'ARS competitivo · (demo)', summary:'Desarrolla servicios de pagos digitales y prevención de fraude.' },
    { company:'OpenAI', ownerId:'company-openai', title:'Software Engineer · Applied AI', location:'San Francisco, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 150.000 - 220.000 / año (demo)', summary:'Construye productos y herramientas que acercan la IA a usuarios y empresas.' },
    { company:'Tesla', ownerId:'company-tesla', title:'Manufacturing Software Engineer', location:'Austin, Estados Unidos', modality:'Presencial' as const, salaryRange:'USD 105.000 - 155.000 / año (demo)', summary:'Desarrolla sistemas de software para operaciones y fabricación.' },
    { company:'AMD', ownerId:'company-amd', title:'GPU Software Engineer', location:'Austin, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 125.000 - 180.000 / año (demo)', summary:'Optimiza software de bajo nivel y herramientas para aceleradores gráficos.' },
    { company:'Canva', ownerId:'company-canva', title:'Product Designer · Visual Communication', location:'Sídney, Australia', modality:'Híbrido' as const, salaryRange:'AUD 130.000 - 170.000 / año (demo)', summary:'Diseña experiencias simples para que cualquier persona pueda crear contenido visual.' },
    { company:'Uber', ownerId:'company-uber', title:'Operations Manager · Marketplace', location:'Miami, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 90.000 - 130.000 / año (demo)', summary:'Mejora la operación local y la experiencia de usuarios y socios conductores.' },
    { company:'Airbnb', ownerId:'company-airbnb', title:'Trust & Safety Specialist', location:'Lisboa, Portugal', modality:'Remoto' as const, salaryRange:'€42.000 - €58.000 / año (demo)', summary:'Ayuda a mantener una comunidad segura y confiable para anfitriones y huéspedes.' },
    { company:'Shopify', ownerId:'company-shopify', title:'Developer Experience Engineer', location:'Toronto, Canadá', modality:'Remoto' as const, salaryRange:'CAD 120.000 - 165.000 / año (demo)', summary:'Mejora herramientas, documentación y flujos para desarrolladores de comercio.' },
    { company:'Intel', ownerId:'company-intel', title:'Silicon Validation Engineer', location:'Phoenix, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 110.000 - 155.000 / año (demo)', summary:'Valida plataformas de silicio y herramientas de diagnóstico.' },
    { company:'Oracle', ownerId:'company-oracle', title:'Cloud Infrastructure Engineer', location:'Austin, Estados Unidos', modality:'Híbrido' as const, salaryRange:'USD 120.000 - 175.000 / año (demo)', summary:'Diseña infraestructura cloud distribuida y servicios de alta disponibilidad.' },
    { company:'Accenture', ownerId:'company-accenture', title:'Consultor/a de Transformación Digital', location:'Barcelona, España', modality:'Híbrido' as const, salaryRange:'42.000 € - 62.000 € / año (demo)', summary:'Acompaña proyectos de modernización tecnológica y estrategia digital.' },
    { company:'GitHub', ownerId:'company-github', title:'Developer Advocate', location:'Remoto, Estados Unidos', modality:'Remoto' as const, salaryRange:'USD 115.000 - 160.000 / año (demo)', summary:'Conecta comunidades de desarrollo con herramientas, documentación y buenas prácticas.' }
  ].map((item, index): JobOffer => ({
    id:`company-job-${index + 1}`,
    title:item.title,
    company:item.company,
    ownerId:item.ownerId,
    ownerName:item.company,
    location:item.location,
    modality:item.modality,
    contractType:'Jornada completa · Oferta de demostración',
    salaryRange:item.salaryRange,
    summary:item.summary,
    description:`Esta es una oferta de ejemplo creada para mostrar cómo se vería una vacante de ${item.company} en TalentoPro. No es una convocatoria oficial ni está publicada por la empresa. Consulta siempre el portal de empleo oficial de la organización antes de enviar datos personales.`,
    requirements:['Experiencia relacionada con el puesto.','Comunicación y colaboración con equipos multidisciplinares.','Interés por aprender y mejorar procesos.'],
    status:'Activa',
    createdAt:'2026-12-08T10:00:00.000Z',
    updatedAt:'2026-12-08T10:00:00.000Z'
  }))

];

const DEMO_CV_TEXT =
  'CURRICULUM VITAE DE DEMOSTRACION - TALENTOPRO\n' +
  '============================================\n' +
  'Candidata: Elena Vargas Morales\n' +
  'Rol objetivo: Product / Frontend Architecture\n' +
  'Ubicacion: Madrid, Espana\n\n' +
  'Resumen:\n' +
  'Ingeniera Frontend Senior con experiencia en React, TypeScript, SSR y accesibilidad WCAG.\n\n' +
  'Nota: Documento ficticio generado exclusivamente para pruebas de demostracion.\n';

const encodeBase64Utf8 = (text: string): string => {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(text, 'utf-8').toString('base64');
  }
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
};

export const DEMO_CV_DATA_URL = `data:text/plain;base64,${encodeBase64Utf8(DEMO_CV_TEXT)}`;

export const SEED_APPLICATIONS: Application[] = [];

export const DEFAULT_ACTIVE_USER_ID: string | null = null;
