export type ProjectCategory = "Integral" | "Eléctrica" | "Mecánica y piping" | "Automatización";

export type Project = {
  slug: string;
  title: string;
  client?: string;
  location?: string;
  scope: string[];
  category: ProjectCategory;
  image: string;
  imageAlt: string;
};

export const projectCategories: ProjectCategory[] = [
  "Integral",
  "Eléctrica",
  "Mecánica y piping",
  "Automatización",
];

export const projects: Project[] = [
  {
    slug: "riles-pepsico-cerrillos",
    title: "Planta de Tratamiento de Riles",
    client: "PepsiCo Chile",
    location: "Planta Cerrillos",
    scope: [
      "Montaje mecánico y equipos",
      "Piping fluidos",
      "Montaje eléctrico",
      "Automatización e Instrumentación",
    ],
    category: "Integral",
    image: "/images/capabilities/montaje.jpg",
    imageAlt: "Montaje de equipos en planta industrial",
  },
  {
    slug: "concentrador-sig-watts",
    title: "Nuevo Concentrador de Frutas",
    client: "SIG Watts",
    location: "Planta Lonquén",
    scope: ["Montaje eléctrico", "Control e Instrumentación"],
    category: "Eléctrica",
    image: "/images/services/electrica.jpg",
    imageAlt: "Tableros y conexionado eléctrico en sala técnica",
  },
  {
    slug: "tratamiento-lota-protein",
    title: "Nueva Planta de Tratamiento",
    client: "Pesquera Lota Protein",
    location: "Lota, VIII Región",
    scope: ["Ingeniería de Control", "Programación PLC, HMI", "Control e Instrumentación"],
    category: "Automatización",
    image: "/images/capabilities/automatizacion.jpg",
    imageAlt: "Tablero de control y automatización industrial",
  },
  {
    slug: "soda-caustica",
    title: "Nueva Planta de Soda Cáustica",
    scope: [
      "Montaje mecánico y equipos",
      "Piping fluidos",
      "Montaje eléctrico",
      "Automatización e Instrumentación",
      "Armado de tablero Fuerza y Control",
      "Programación PLC, HMI, SCADA y redes de comunicación",
    ],
    category: "Integral",
    image: "/images/capabilities/equipos.jpg",
    imageAlt: "Equipos y estanques industriales instalados en planta",
  },
  {
    slug: "ritrama-curauma",
    title: "Nueva Planta de Papeles Autoadhesivos",
    client: "RITRAMA",
    location: "Curauma, V Región",
    scope: [
      "Montaje mecánico y equipos",
      "Piping fluidos",
      "Montaje eléctrico",
      "Automatización e Instrumentación",
      "Nivelación con estación Total",
    ],
    category: "Integral",
    image: "/images/capabilities/montaje-grua.jpg",
    imageAlt: "Montaje de equipos con grúa en planta industrial",
  },
  {
    slug: "vienesas-san-jorge",
    title: "Ampliación Línea de Vienesas",
    client: "Cecinas San Jorge",
    scope: ["Montaje mecánico y equipos", "Piping fluidos", "Montaje eléctrico"],
    category: "Mecánica y piping",
    image: "/images/capabilities/linea-mecanica.jpg",
    imageAlt: "Línea mecánica y transporte interno en planta",
  },
  {
    slug: "linea-freidores",
    title: "Montaje Línea de Freidores (2 unidades)",
    scope: [],
    category: "Mecánica y piping",
    image: "/images/capabilities/transportadores.jpg",
    imageAlt: "Transportador industrial de línea de producción",
  },
  {
    slug: "silos-maiz",
    title: "Montaje Silos de Maíz (2 unidades)",
    scope: [],
    category: "Mecánica y piping",
    image: "/images/services/mecanica-piping.jpg",
    imageAlt: "Montaje mecánico y piping en planta industrial",
  },
  {
    slug: "lo-boza-pepsico",
    title: "Ampliación Cargadores de Baterías y Puerta de Andenes",
    client: "PepsiCo",
    location: "CD Lo Boza",
    scope: ["Armado de tableros", "Montaje eléctrico", "Planos AsBuilt y SEC Anexo TE-01"],
    category: "Eléctrica",
    image: "/images/hero/hero-electrical.jpg",
    imageAlt: "Sala eléctrica con tableros de fuerza y control",
  },
  {
    slug: "tableros-polvotek",
    title: "Tableros Fuerza y Control — Colector de Polvo y Stock Pile",
    client: "Polvotek",
    scope: ["Armado de tablero Fuerza y Control"],
    category: "Eléctrica",
    image: "/images/services/tecnologia.jpg",
    imageAlt: "Instrumentación y tecnología aplicada a procesos industriales",
  },
  {
    slug: "upgrade-bimbo-ideal",
    title: "Upgrade Tablero Línea de Pan 1",
    client: "Bimbo Ideal",
    location: "Quilicura",
    scope: [
      "Montaje eléctrico",
      "Automatización e Instrumentación",
      "Armado de tablero Fuerza y Control",
      "Programación PLC, HMI y redes de comunicación",
    ],
    category: "Automatización",
    image: "/images/equipment/panel.jpg",
    imageAlt: "Tablero eléctrico de control en taller",
  },
];
