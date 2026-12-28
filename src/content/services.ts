export type ServiceCapability = {
  title: string;
  description: string;
};

export type Service = {
  slug: "electrica" | "mecanica-piping" | "metalmecanica" | "tecnologia-innovacion";
  number: string;
  name: string;
  shortName: string;
  kicker: string;
  summary: string;
  heroTitle: string;
  intro: string[];
  image: string;
  imageAlt: string;
  capabilities: ServiceCapability[];
  scope: string[];
  brands?: string[];
  highlight?: {
    title: string;
    description: string;
  };
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "electrica",
    number: "01",
    name: "Área Eléctrica",
    shortName: "Eléctrica",
    kicker: "Potencia, control y continuidad",
    summary:
      "Proyectos eléctricos, montaje, tableros, control e instrumentación con una mirada integral de la instalación.",
    heroTitle: "Energía, control y continuidad para tu operación.",
    intro: [
      "El área eléctrica de Génesis Montaje Industrial integra ingeniería, montaje y asistencia técnica para sistemas eléctricos y de control. Participamos desde la definición del alcance hasta la puesta en marcha, coordinando potencia, instrumentación y redes industriales.",
      "Trabajamos con tableros de fuerza, control y potencia, canalizaciones, tendido de cables y conexionado de motores, además de programación PLC, HMI y SCADA. El objetivo es simple: instalaciones seguras, ordenadas y preparadas para operar.",
    ],
    image: "/images/projects/recent/IMG-20261227-WA0060.jpg",
    imageAlt: "Interior de un gabinete de control e instrumentación",
    capabilities: [
      {
        title: "Proyectos eléctricos",
        description:
          "Ingeniería básica y de detalle, especificaciones técnicas, planos de construcción, estudios de aumento de capacidad eléctrica y tramitación ante la SEC.",
      },
      {
        title: "Montaje eléctrico",
        description:
          "Ejecución de canalizaciones, tendido de cables y conexionado de motores, con montaje de tableros de fuerza, control y potencia.",
      },
      {
        title: "Ingeniería de control",
        description:
          "Programación de PLC, HMI y SCADA, además del desarrollo de estudios de control e instrumentación adaptados a cada proceso.",
      },
      {
        title: "Instrumentación y redes",
        description:
          "Integración de instrumentos de campo y redes industriales para conectar equipos, levantar información y habilitar el control del proceso.",
      },
      {
        title: "Asistencia técnica",
        description:
          "Soporte ante urgencias eléctricas y reconfiguración de redes o equipos, para resguardar la continuidad del funcionamiento.",
      },
    ],
    scope: [
      "Ingeniería eléctrica y planos de construcción",
      "Canalizaciones y tendido de cables",
      "Conexionado de motores y equipos",
      "Tableros de fuerza, control y potencia",
      "Programación PLC / HMI / SCADA",
      "Estudios de control e instrumentación",
      "Redes industriales",
      "Tramitación ante la SEC",
    ],
    brands: ["Rockwell Automation", "AVEVA", "Schneider Electric", "Siemens", "SEW-EURODRIVE"],
    highlight: {
      title: "Integración oficial Rockwell Automation y AVEVA",
      description:
        "Como integradores oficiales, conectamos control y visualización con estándares de la industria, desde la ingeniería hasta la puesta en marcha.",
    },
    seoTitle: "Área Eléctrica",
    seoDescription:
      "Proyectos eléctricos, montaje, tableros, ingeniería de control, PLC/HMI/SCADA, instrumentación y asistencia técnica. Génesis Montaje Industrial, Santiago.",
  },
  {
    slug: "mecanica-piping",
    number: "02",
    name: "Área Mecánica y Piping",
    shortName: "Mecánica y piping",
    kicker: "Equipos, líneas y piping industrial",
    summary:
      "Montaje mecánico, equipos y sistemas de piping para procesos que necesitan funcionar con seguridad y continuidad.",
    heroTitle: "Montaje mecánico y piping para procesos que deben funcionar.",
    intro: [
      "Realizamos proyectos mecánicos y montajes industriales que combinan ingeniería, equipos y piping. Desde la factibilidad hasta la instalación, trabajamos con maquinaria, transportadores, envasadoras y líneas de producción.",
      "Nuestro alcance incluye piping de proceso en distintos materiales y servicios, con foco en la calidad de las uniones, la trazabilidad de la instalación y la coordinación con la operación existente.",
    ],
    image: "/images/projects/recent/IMG-20261227-WA0049.jpg",
    imageAlt: "Skid de proceso con piping inoxidable, válvulas y equipos",
    capabilities: [
      {
        title: "Proyectos mecánicos",
        description:
          "Ingeniería básica y de detalle, especificaciones técnicas y planos de construcción, junto con estudios de factibilidad para proyectos mecánicos y modificaciones de equipos.",
      },
      {
        title: "Montaje mecánico",
        description:
          "Montaje de equipos y maquinarias, incluyendo transportadores, envasadoras y líneas de producción, con foco en alineación, anclaje y operación segura.",
      },
      {
        title: "Montaje de piping",
        description:
          "Instalación de piping en acero carbono, inoxidable, galvanizado, aluminio y otros materiales, para fluidos como aceite, agua, glicol, gas y NH3.",
      },
      {
        title: "Equipos y servicios industriales",
        description:
          "Integración de equipos, soportes, válvulas e instrumentación para conectar procesos nuevos o ampliar instalaciones existentes.",
      },
      {
        title: "Verificación y puesta en marcha",
        description:
          "Revisión de la instalación, pruebas y acompañamiento durante la partida, coordinados con el equipo técnico y de operaciones del cliente.",
      },
    ],
    scope: [
      "Proyectos mecánicos e ingeniería de detalle",
      "Montaje de maquinaria y equipos",
      "Transportadores y líneas de producción",
      "Piping de proceso y servicios",
      "Acero carbono, inoxidable, galvanizado y aluminio",
      "Aceite, agua, glicol, gas y NH3",
      "Soportes, anclajes y conexiones",
      "Pruebas y puesta en marcha",
    ],
    brands: ["Intralox", "Tero Aceros", "Acerinox"],
    seoTitle: "Área Mecánica y Piping",
    seoDescription:
      "Proyectos mecánicos, montaje de equipos, transportadores, líneas de producción y piping industrial en acero carbono, inoxidable y aluminio. Génesis Montaje Industrial.",
  },
  {
    slug: "metalmecanica",
    number: "03",
    name: "Área Metalmecánica",
    shortName: "Metalmecánica",
    kicker: "Fabricación y estructuras a medida",
    summary:
      "Diseño y fabricación de transportadores, estanques inox, estructuras metálicas y piezas personalizadas en nuestro taller.",
    heroTitle: "Fabricación propia para resolver en planta.",
    intro: [
      "El área metalmecánica de Génesis Montaje Industrial diseña y fabrica soluciones que se adaptan a la planta y al proceso. Combinamos capacidad de taller con experiencia de montaje, lo que permite resolver desde una pieza hasta un equipo completo.",
      "Fabricamos transportadores, estanques y tolvas de acero inoxidable, estructuras metálicas y componentes a medida. El corte, plegado, mecanizado y soldadura se realizan con equipamiento propio y control de terminación.",
    ],
    image: "/images/projects/recent/IMG-20261227-WA0055.jpg",
    imageAlt: "Estructura de acero inoxidable fabricada en taller",
    capabilities: [
      {
        title: "Fabricación de transportadores",
        description:
          "Diseño y fabricación de transportadores para optimizar el flujo de materiales dentro de las instalaciones industriales.",
      },
      {
        title: "Estanques y tolvas de acero inoxidable",
        description:
          "Fabricación de estanques y tolvas orientados a almacenar líquidos o materiales en condiciones exigentes, cuidando durabilidad y resistencia a la corrosión.",
      },
      {
        title: "Estructuras metálicas",
        description:
          "Diseño y construcción de estructuras de soporte, plataformas y refuerzos adaptados a las especificaciones de cada proyecto.",
      },
      {
        title: "Diseño y fabricación de equipos",
        description:
          "Desarrollo de equipos a medida, desde el concepto y los planos hasta la fabricación y entrega, con capacidades de corte, plegado, mecanizado y soldadura.",
      },
      {
        title: "Piezas y componentes personalizados",
        description:
          "Fabricación de piezas según plano o muestra, con terminaciones pensadas para la operación y el mantenimiento.",
      },
    ],
    scope: [
      "Transportadores industriales",
      "Estanques y tolvas de acero inoxidable",
      "Estructuras metálicas y plataformas",
      "Equipos y piezas a medida",
      "Corte CNC waterjet, plasma y láser",
      "Plegado, torneado y fresado",
      "Soldadura MIG / TIG y pulido",
      "Terminaciones y montaje en terreno",
    ],
    seoTitle: "Área Metalmecánica",
    seoDescription:
      "Fabricación de transportadores, estanques y tolvas inox, estructuras metálicas, equipos y piezas a medida. Capacidad de taller y montaje en Génesis Montaje Industrial.",
  },
  {
    slug: "tecnologia-innovacion",
    number: "04",
    name: "Tecnología e Innovación",
    shortName: "Tecnología e innovación",
    kicker: "Escaneo 3D, automatización y seguridad",
    summary:
      "Servicio de escáner 3D, nubes de puntos, automatización industrial y seguridad de máquinas para visualizar tu fábrica antes de intervenirla .",
    heroTitle: "Ver la planta antes de intervenirla.",
    intro: [
      "Incorporamos herramientas digitales para levantamientos, ingeniería y ejecución de proyectos. El escaneo 3D y las nubes de puntos permiten registrar la condición real de una instalación y diseñar en contexto antes de llegar a terreno.",
      "Junto con la automatización industrial y la seguridad de máquinas, esta área ayuda a reducir interferencias, mejorar la planificación y conectar mejor cada intervención con la operación existente.",
    ],
    image: "/images/services/tecnologia.jpg",
    imageAlt: "Nube de puntos 3D de una instalación industrial",
    capabilities: [
      {
        title: "Levantamiento 3D",
        description:
          "Escaneo 3D para capturar la geometría real de plantas, equipos y estructuras, incluyendo detalles que normalmente no aparecen en planos.",
      },
      {
        title: "Nubes de puntos",
        description:
          "Modelos de alta fidelidad para revisar interferencias, planificar montajes y comunicar el alcance técnico con claridad.",
      },
      {
        title: "Diseño en contexto",
        description:
          "Integración de propuestas de ingeniería con la condición existente para anticipar choques y reducir retrabajo en terreno.",
      },
      {
        title: "Automatización industrial",
        description:
          "Integración de control, instrumentación y redes para procesos más visibles, trazables y eficientes.",
      },
      {
        title: "Seguridad de máquinas",
        description:
          "Alianza con Schmersal para la instalación de sistemas de seguridad de máquinas, capacitación y certificación.",
      },
    ],
    scope: [
      "Escaneo láser 3D en planta",
      "Registro y procesamiento de nubes de puntos",
      "Levantamiento de instalaciones existentes",
      "Diseño e ingeniería en contexto",
      "Automatización e integración de control",
      "Instrumentación y redes industriales",
      "Seguridad de máquinas con Schmersal",
      "Capacitación y certificación",
    ],
    brands: ["Rockwell Automation", "AVEVA", "Schmersal"],
    highlight: {
      title: "Alianza estratégica con Schmersal",
      description:
        "Instalación de sistemas de seguridad de máquinas, capacitación y certificación para que la protección de las personas forme parte del diseño y de la operación.",
    },
    seoTitle: "Tecnología e Innovación",
    seoDescription:
      "Escaneo 3D, nubes de puntos, diseño en contexto, automatización industrial y seguridad de máquinas con Schmersal. Génesis Montaje Industrial.",
  },
];

export const servicesBySlug = Object.fromEntries(services.map((service) => [service.slug, service])) as Record<
  Service["slug"],
  Service
>;

export const serviceSlugs = services.map((service) => service.slug);
