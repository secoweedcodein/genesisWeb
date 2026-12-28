import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { ProjectShowcase } from "@/components/project-showcase";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/stagger-group";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Proyectos y capacidades",
  description:
    "Proyectos destacados y capacidades de montaje industrial, piping, metalmecánica, automatización y escaneo 3D aplicadas en planta. Génesis Montaje Industrial, Santiago.",
  alternates: {
    canonical: "/proyectos",
  },
};

const capabilityTiles = [
  {
    title: "Piping de proceso",
    tag: "Mecánica y piping",
    description: "Montaje de piping para fluidos de proceso y servicios.",
    image: "/images/projects/recent/IMG-20261227-WA0049.jpg",
    alt: "Skid de proceso con piping inoxidable, válvulas y equipos",
    href: "/servicios/mecanica-piping",
    wide: true,
  },
  {
    title: "Estanques y equipos inox",
    tag: "Metalmecánica",
    description: "Fabricación y montaje de equipos y estanques de acero inoxidable.",
    image: "/images/projects/recent/IMG-20261227-WA0051.jpg",
    alt: "Equipo técnico trasladando un estanque industrial",
    href: "/servicios/metalmecanica",
  },
  {
    title: "Transportadores",
    tag: "Metalmecánica",
    description: "Fabricación e instalación para optimizar el flujo de materiales.",
    image: "/images/projects/recent/IMG-20261227-WA0050.jpg",
    alt: "Línea transportadora en una planta de producción de alimentos",
    href: "/servicios/metalmecanica",
  },
  {
    title: "Automatización y tableros",
    tag: "Eléctrica",
    description: "Tableros, control, instrumentación y redes industriales.",
    image: "/images/projects/recent/IMG-20261227-WA0059.jpg",
    alt: "Gabinete de control de nivel en una instalación industrial",
    href: "/servicios/electrica",
  },
  {
    title: "Estructuras metálicas",
    tag: "Metalmecánica",
    description: "Soportes, plataformas y refuerzos a medida.",
    image: "/images/capabilities/estructuras.jpg",
    alt: "Estructuras metálicas y plataformas de planta",
    href: "/servicios/metalmecanica",
  },
  {
    title: "Montaje de equipos",
    tag: "Mecánica y piping",
    description: "Equipos y maquinaria instalados en planta.",
    image: "/images/projects/recent/IMG-20261227-WA0052.jpg",
    alt: "Traslado de un estanque industrial con equipos de izaje",
    href: "/servicios/mecanica-piping",
  },
  {
    title: "Líneas mecánicas",
    tag: "Mecánica y piping",
    description: "Integración de líneas y transporte interno.",
    image: "/images/capabilities/linea-mecanica.jpg",
    alt: "Línea mecánica y transporte interno en planta",
    href: "/servicios/mecanica-piping",
  },
  {
    title: "Piping interior",
    tag: "Mecánica y piping",
    description: "Intervenciones en instalaciones existentes.",
    image: "/images/capabilities/piping-indoor.jpg",
    alt: "Piping interior en planta existente",
    href: "/servicios/mecanica-piping",
  },
  {
    title: "Skids de proceso",
    tag: "Mecánica y piping",
    description: "Skids y módulos de proceso armados en taller.",
    image: "/images/capabilities/piping-skid.jpg",
    alt: "Skid de proceso con piping y válvulas",
    href: "/servicios/mecanica-piping",
  },
];

const workModes = [
  {
    number: "01",
    title: "Proyecto integral",
    description:
      "Asumimos varias disciplinas bajo una misma coordinación: ingeniería, montaje eléctrico y mecánico, piping, fabricación y puesta en marcha.",
  },
  {
    number: "02",
    title: "Intervención en planta existente",
    description:
      "Nos integramos a la operación para ejecutar modificaciones, ampliaciones o mejoras con planificación de seguridad y continuidad del proceso.",
  },
  {
    number: "03",
    title: "Fabricación y suministro",
    description:
      "Diseñamos y fabricamos equipos, transportadores, estanques, estructuras y piezas a medida, con entrega en taller o montaje en terreno.",
  },
];

export default function ProyectosPage() {
  return (
    <>
      <PageHero
        eyebrow="Proyectos y capacidades"
        title="Experiencia que se ve en planta."
        description="Más de 1000 proyectos desde 2001. Revisa nuestros proyectos destacados con el alcance real de cada intervención, y los frentes de trabajo que activamos según cada operación."
        image="/images/hero/hero-electrical.jpg"
        imageAlt="Sala eléctrica con tableros de fuerza y control"
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Proyectos destacados"
              title="Obras reales, alcances reales."
              description="Selección de proyectos del deck corporativo de Génesis, con cliente, ubicación y alcance declarados. Usa los filtros por tipología y abre cada ficha para el detalle."
            />
          </Reveal>
          <ProjectShowcase />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Capacidades en terreno"
              title="Así se ve nuestro trabajo."
              description="Piping, equipos, transportadores, control, estructuras y montaje. Cada imagen representa un tipo de solución que podemos adaptar a tu planta."
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilityTiles.map((tile, index) => (
              <StaggerItem key={tile.title} className={cn("h-full", tile.wide && "sm:col-span-2")}>
                <article className="group flex h-full flex-col border border-navy-950/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <div
                    className={cn(
                      "relative overflow-hidden bg-navy-900",
                      tile.wide ? "aspect-[16/9]" : "aspect-[4/3]",
                    )}
                  >
                    <Image
                      src={tile.image}
                      alt={tile.alt}
                      fill
                      sizes={tile.wide ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent"
                      aria-hidden="true"
                    />
                    <p className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.15em] text-amber-500">
                      {tile.tag}
                    </p>
                    <span className="absolute right-4 top-4 font-mono text-[10px] tracking-[0.15em] text-white/75">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="display-3 text-navy-950">{tile.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-graphite-700">
                      {tile.description}
                    </p>
                    <Link
                      href={tile.href}
                      className="text-link mt-6 self-start text-navy-950"
                      aria-label={`Ver área relacionada con ${tile.title}`}
                    >
                      Ver área
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Formas de trabajo"
              title="Tres formas frecuentes de colaborar."
              description="El alcance puede partir por un frente puntual y crecer hasta un proyecto integral. Adaptamos el equipo y la planificación a lo que necesita la operación."
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
            {workModes.map((mode) => (
              <StaggerItem key={mode.number} className="h-full">
                <article className="flex h-full flex-col border border-navy-950/10 bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card-hover sm:p-8">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-amber-600">
                    {mode.number}
                  </span>
                  <h3 className="display-3 mt-4 text-navy-950">{mode.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-graphite-700">
                    {mode.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal>
            <p className="mt-8 max-w-3xl border-l-2 border-amber-500 pl-5 text-sm leading-relaxed text-steel-500">
              Publicamos los proyectos destacados de nuestro deck corporativo. Si necesitas
              conocer experiencia aplicable a tu proceso, conversemos: revisamos alcances
              similares y te orientamos.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="¿Buscas experiencia en un proceso específico?"
        description="Cuéntanos qué operación quieres intervenir o qué problema necesitas resolver. Revisaremos el alcance y te orientaremos sobre la mejor forma de avanzar."
      />
    </>
  );
}
