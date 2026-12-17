import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { StaggerGroup, StaggerItem } from "@/components/stagger-group";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Áreas eléctrica, mecánica y piping, metalmecánica y tecnología e innovación. Soluciones integrales de montaje industrial en Santiago, Chile.",
  alternates: {
    canonical: "/servicios",
  },
};

const transversalCapabilities = [
  {
    number: "A",
    title: "Ingeniería y planos",
    description:
      "Ingeniería básica y de detalle, especificaciones técnicas, planos de construcción y estudios de factibilidad para dimensionar bien cada intervención.",
  },
  {
    number: "B",
    title: "Ejecución en terreno",
    description:
      "Equipos propios, supervisión y coordinación con la operación. Planificamos la seguridad, los materiales y la continuidad de la planta desde el inicio.",
  },
  {
    number: "C",
    title: "Tecnología aplicada",
    description:
      "Escaneo 3D, nubes de puntos, automatización y seguridad de máquinas para reducir incertidumbre y mejorar la calidad de la entrega.",
  },
];

export default function ServiciosPage() {
  const [featured, ...rest] = services;

  return (
    <>
      <PageHero
        eyebrow="Áreas de servicio"
        title="Cuatro disciplinas para resolver una planta completa."
        description="Trabajamos de forma integrada para que la ingeniería, el montaje, la fabricación y el control conversen entre sí. Un solo interlocutor, una misma responsabilidad."
        image="/images/hero/hero-piping.jpg"
        imageAlt="Piping industrial de proceso en planta"
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <Reveal>
            <ServiceCard service={featured} featured expandable />
          </Reveal>
          <StaggerGroup className="mt-5 grid gap-5 lg:grid-cols-3">
            {rest.map((service) => (
              <StaggerItem key={service.slug} className="h-full">
                <ServiceCard service={service} expandable />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Cómo trabajamos"
              title="Un alcance completo, sin saltos entre disciplinas."
              description="Cada área puede actuar por separado o sumarse a un proyecto integral. La coordinación entre equipos evita interferencias y acelera la ejecución."
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
            {transversalCapabilities.map((item) => (
              <StaggerItem key={item.number} className="h-full">
                <div className="flex h-full flex-col border border-navy-950/10 bg-paper p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card-hover">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-600">
                    {item.number}
                  </span>
                  <h3 className="display-3 mt-4 text-navy-950">{item.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-graphite-700">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand
        title="¿No sabes qué área necesitas? Te ayudamos a definir el alcance."
        description="Cuéntanos qué problema quieres resolver en planta. Revisamos el requerimiento y te orientamos sobre las capacidades que se necesitan."
      />
    </>
  );
}
