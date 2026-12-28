export const siteConfig = {
  name: "Génesis Montaje Industrial",
  shortName: "Génesis",
  tagline: "Tecnología que impulsa tu Industria",
  description:
    "Empresa chilena especializada en montajes eléctricos, mecánicos y estructurales, fabricación de estanques y modernización de sistemas de automatización.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.genesismi.cl",
  founded: "2001",
  email: "genesis@genesismi.cl",
  phonePrimary: "(+56) 2 23594487",
  phonePrimaryHref: "tel:+56223594487",
  phoneSecondary: "(+56) 2 23594490",
  phoneSecondaryHref: "tel:+56223594490",
  address: {
    street: "Av. Departamental 637",
    city: "San Miguel",
    region: "Región Metropolitana",
    country: "Chile",
    full: "Av. Departamental 637, San Miguel, Santiago, Chile",
  },
  schedule: "luenes y martes de 08:00 a 18:00 hrs. / miércoles a viernes de 08:00 a 17:00 hrs.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Departamental+637%2C+San+Miguel%2C+Santiago%2C+Chile",
} as const;

export const mainNav = [
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Equipamiento", href: "/equipamiento" },
  { label: "Clientes", href: "/clientes" },
] as const;

export const stats = [
  { value: "1000+", label: "Proyectos", detail: "ejecutados en distintas industrias" },
  { value: "25", label: "Años", detail: "de trayectoria desde 2001" },
  { value: "80", label: "Trabajadores", detail: "equipo multidisciplinario" },
] as const;

export const sectors = [
  {
    name: "Alimentos y bebidas",
    description:
      "Líneas de proceso, envasado, transporte de materiales y montajes industriales con altos estándares de higiene.",
  },
  {
    name: "Farmacéutico y laboratorios",
    description:
      "Instalaciones eléctricas, mecánicas y de control para entornos que exigen trazabilidad y continuidad operacional.",
  },
  {
    name: "Industria general",
    description:
      "Fabricación, montaje y mantenimiento para plantas productivas y talleres que necesitan resolver en terreno.",
  },
  {
    name: "Energía y procesos",
    description:
      "Piping, equipos, estructuras y automatización para instalaciones de proceso y servicios industriales.",
  },
  {
    name: "Automatización y control",
    description:
      "Integración de PLC, HMI y SCADA, instrumentación y redes industriales para operaciones más visibles y eficientes.",
  },
] as const;

export type Client = {
  name: string;
  logo: string;
};

export const clients: Client[] = [
  { name: "PepsiCo", logo: "/images/clients/pepsico.png" },
  { name: "Grupo Arcor", logo: "/images/clients/arcor.png" },
  { name: "Nestlé", logo: "/images/clients/nestle.png" },
  { name: "Ciclogestión", logo: "/images/clients/ciclogestion.png" },
  { name: "IGPS Robótica", logo: "/images/clients/igps.png" },
  { name: "Laboratorio Chile", logo: "/images/clients/laboratorio-chile.png" },
  { name: "Teva", logo: "/images/clients/teva.png" },
  { name: "Grupo Bimbo", logo: "/images/clients/bimbo.png" },
  { name: "Ideal", logo: "/images/clients/ideal.png" },
  { name: "Latin American Foods", logo: "/images/clients/laf.png" },
  { name: "Heat and Control", logo: "/images/clients/heat-control.png" },
];

export const additionalClients: Client[] = [
  { name: "Coca-Cola Andina", logo: "/images/clients/coca-cola-andina.svg" },
  { name: "Corporación Tres Montes", logo: "/images/clients/tres-montes.svg" },
  { name: "Laboratorio Maver", logo: "/images/clients/laboratorio-maver.svg" },
  { name: "CSI Palletising", logo: "/images/clients/csi-palletising.svg" },
  { name: "Radar Process", logo: "/images/clients/radar-process.svg" },
  { name: "Laboratorios Grünenthal", logo: "/images/clients/grunenthal.svg" },
  { name: "Xolertic Group", logo: "/images/clients/xolertic-group.svg" },
];

export type Partner = {
  name: string;
  logo: string;
  role: string;
};

export const officialPartners: Partner[] = [
  {
    name: "Rockwell Automation",
    logo: "/images/partners/rockwell.png",
    role: "Integrador oficial",
  },
  {
    name: "AVEVA",
    logo: "/images/partners/aveva.png",
    role: "Integrador oficial",
  },
  {
    name: "Schmersal",
    logo: "/images/partners/schmersal.png",
    role: "Integrador oficial",
  },
];

export const partnerBrands: Partner[] = [
  { name: "Schneider Electric", logo: "/images/partners/schneider.png", role: "Partner tecnológico" },
  { name: "SEW-EURODRIVE", logo: "/images/partners/sew.png", role: "Partner tecnológico" },
  { name: "Intralox", logo: "/images/partners/intralox.png", role: "Partner tecnológico" },
  { name: "Siemens", logo: "/images/partners/siemens.png", role: "Partner tecnológico" },
  { name: "Tero Aceros", logo: "/images/partners/tero.png", role: "Partner tecnológico" },
  { name: "Schultz", logo: "/images/partners/schultz.png", role: "Partner tecnológico" },
  { name: "Sodiac", logo: "/images/partners/sodiac.png", role: "Partner tecnológico" },
  { name: "Provaltec", logo: "/images/partners/provaltec.png", role: "Partner tecnológico" },
  { name: "EGA Flow Chile", logo: "/images/partners/egaflow.png", role: "Partner tecnológico" },
  { name: "Acerinox", logo: "/images/partners/acerinox.svg", role: "Partner tecnológico" },
];

export const processSteps = [
  {
    number: "01",
    title: "Conversación técnica",
    description:
      "Escuchamos el requerimiento, revisamos antecedentes y definimos el alcance con las personas que estarán a cargo en terreno.",
  },
  {
    number: "02",
    title: "Levantamiento e ingeniería",
    description:
      "Revisamos la instalación existente, generamos planos y tecnicas, cuando aporta valor, incorporamos escaneo 3D y nube de puntos.",
  },
  {
    number: "03",
    title: "Planificación y seguridad",
    description:
      "Ordenamos recursos, materiales, permisos y coordinación con la operación. La seguridad y la continuidad de la planta se planifican desde el inicio.",
  },
  {
    number: "04",
    title: "Ejecución en terreno",
    description:
      "Supervisamos cada disciplina con equipos propios y especialistas, manteniendo comunicación clara sobre avances, interferencias y decisiones.",
  },
  {
    number: "05",
    title: "Entrega y continuidad",
    description:
      "Verificamos la instalación, acompañamos la puesta en marcha y activamos nuestra post venta para asistencia técnica y mejoras posteriores.",
  },
] as const;

export const timeline = [
  {
    year: "2001",
    title: "Nace Génesis",
    description:
      "Fundación de Génesis Montaje Industrial en junio, con un enfoque en aprovechar el potencial del mercado chileno.",
  },
  {
    year: "2005",
    title: "Servicios integrales",
    description:
      "Establecimiento de servicios integrales en montajes eléctricos y mecánicos, iniciando la diversificación de la oferta.",
  },
  {
    year: "2010",
    title: "Nuevas tecnologías",
    description:
      "Implementación de nuevas tecnologías para mejorar la eficiencia y calidad del servicio, con un compromiso con la seguridad.",
  },
  {
    year: "2015",
    title: "Proyección internacional",
    description:
      "Expansión de la empresa hacia el mercado internacional, consolidando su reputación en el sector.",
  },
  {
    year: "2021",
    title: "20 años de trayectoria",
    description:
      "Celebración de 20 años con una sólida base de clientes y proyectos exitosos en diversas industrias.",
  },
  {
    year: "2024–2025",
    title: "Innovación aplicada",
    description:
      "Servicio de levantamiento 3D con nube de puntos y alianza estratégica con Schmersal para instalación de sistemas de seguridad de máquinas, capacitación y certificación.",
  },
] as const;

export const pillars = [
  {
    number: "01",
    title: "Capacidad técnica y tecnológica",
    description:
      "Soluciones innovadoras y efectivas para nuestros clientes, asegurando la calidad y la eficiencia en cada proyecto.",
  },
  {
    number: "02",
    title: "Seguridad y salud",
    description:
      "Protocolos estrictos para garantizar un ambiente laboral seguro y saludable, protegiendo el bienestar de todos.",
  },
  {
    number: "03",
    title: "Servicio al cliente",
    description:
      "Cada proyecto se adapta a las necesidades específicas del cliente y se ejecuta con máxima atención al detalle.",
  },
  {
    number: "04",
    title: "Innovación y desarrollo",
    description:
      "Integramos nuevas tecnologías y métodos operativos para mantenernos competitivos y generar valor a largo plazo.",
  },
] as const;

export const team = [
  {
    name: "José Albornoz Cáceres",
    role: "Gerente General",
    area: "Dirección",
  },
  {
    name: "Javier Lizama",
    role: "Subgerente de Proyectos",
    area: "Proyectos",
  },
  {
    name: "Ricardo Donoso Pavéz",
    role: "Subgerente de Operaciones",
    area: "Operaciones",
  },
  {
    name: "Jonathan Albornoz",
    role: "Administración y Finanzas",
    area: "Gestión",
  },
] as const;

export const equipmentGroups = [
  {
    title: "Corte y conformado",
    items: [
      "Máquina CNC waterjet cut",
      "Máquina CNC corte plasma",
      "Máquina CNC láser 3 kW",
      "Guillotina",
      "Plegadora",
    ],
  },
  {
    title: "Mecanizado y soldadura",
    items: [
      "Torno",
      "Fresa",
      "Máquinas soldadoras MIG / TIG",
      "Pulidora",
      "Terrajas manuales y eléctricas",
    ],
  },
  {
    title: "Izaje, transporte y logística",
    items: [
      "Elevadores JLG y Snorkel (4 unidades)",
      "Grúa horquilla 3 ton (GLP / eléctrica)",
      "Camionetas de logística (6 unidades)",
      "Camión 5 toneladas",
      "Tanquetas para arrastre de equipos",
      "Gatas de 5 a 20 toneladas",
    ],
  },
] as const;

export const facilities = [
  {
    name: "Oficinas, bodega y taller",
    location: "Av. Departamental 637, San Miguel, Santiago",
    detail: "1.200 m² de terreno y bodega.",
    status: "Operativa",
  },
  {
    name: "Planta Maipú",
    location: "Barrio industrial de Maipú",
    detail: "5.000 m² de terreno y 2.500 m² de nave de producción.",
    status: "En ejecución",
  },
] as const;

export const serviceOptions = [
  "Área Eléctrica",
  "Área Mecánica y Piping",
  "Área Metalmecánica",
  "Tecnología e Innovación",
  "Proyecto integral / varios servicios",
  "Otro requerimiento",
] as const;
