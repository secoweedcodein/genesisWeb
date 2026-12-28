import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/stagger-group";
import { TechGridAnimated } from "@/components/tech-grid-animated";
import { equipmentGroups, facilities } from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Equipamiento e instalaciones",
  description:
    "Corte CNC, mecanizado, soldadura, izaje y logística propia. Conoce el equipamiento y las instalaciones de Génesis Montaje Industrial.",
  alternates: {
    canonical: "/equipamiento",
  },
};

const equipmentGallery = [
  {
    title: "Soldadura y fabricación",
    caption: "Soldadura MIG / TIG y terminaciones",
    image: "/images/equipment/welding.jpg",
    alt: "Trabajos de soldadura sobre una pieza metálica",
    className: "md:col-span-7 aspect-[16/10]",
  },
  {
    title: "Corte CNC",
    caption: "Waterjet, plasma y láser 3 kW",
    image: "/images/equipment/cnc-laser.jpg",
    alt: "Máquina de corte CNC en taller metalmecánico",
    className: "md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[18rem]",
  },
  {
    title: "Conformado",
    caption: "Corte, plegado y mecanizado",
    image: "/images/equipment/press-brake.jpg",
    alt: "Mesa industrial de corte y conformado",
    className: "md:col-span-4 aspect-[4/3]",
  },
  {
    title: "Izaje y logística",
    caption: "Grúa horquilla 3 ton y transporte propio",
    image: "/images/equipment/forklift.jpg",
    alt: "Grúa horquilla en taller de fabricación",
    className: "md:col-span-4 aspect-[4/3]",
  },
  {
    title: "Estanques inox",
    caption: "Fabricación de estanques y tolvas",
    image: "/images/equipment/tank.jpg",
    alt: "Estanques de acero inoxidable en taller",
    className: "md:col-span-4 aspect-[4/3]",
  },
  {
    title: "Taller y bodega",
    caption: "Av. Departamental 637, San Miguel",
    image: "/images/equipment/workshop.jpg",
    alt: "Interior del taller y bodega de Génesis Montaje Industrial",
    className: "md:col-span-12 aspect-[21/9]",
  },
];

export default function EquipamientoPage() {
  return (
    <>
      <PageHero
        eyebrow="Equipamiento e instalaciones"
        title="Capacidad de taller para resolver en terreno."
        description="Maquinaria de corte, mecanizado, soldadura, izaje y transporte propio. Con eso fabricamos y montamos con más control sobre plazos y calidad."
        image="/images/equipment/workshop.jpg"
        imageAlt="Taller y bodega de Génesis Montaje Industrial"
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Equipamiento"
              title="Maquinaria propia, control propio."
              description="Un taller equipado para fabricar piezas, equipos, estructuras y una flota para mover equipos y materiales hacia tu destino."
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-5 lg:grid-cols-3">
            {equipmentGroups.map((group, index) => (
              <StaggerItem key={group.title} className="h-full">
                <article className="flex h-full flex-col border border-navy-950/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-amber-600">
                    0{index + 1}
                  </span>
                  <h3 className="display-3 mt-4 text-navy-950">{group.title}</h3>
                  <ul className="mt-5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 border-b border-navy-950/10 py-3 text-sm leading-snug text-graphite-700 last:border-b-0"
                      >
                        <span
                          className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-amber-500"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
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
              eyebrow="En taller"
              title="Fabricación y logística con recursos propios."
              description="Cada imagen corresponde a un frente de trabajo real de nuestro quehacer diario."
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-12">
            {equipmentGallery.map((item) => (
              <StaggerItem key={item.title} className={cn(item.className, "h-full")}>
                <div className="group relative h-full min-h-[14rem] overflow-hidden bg-navy-900">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-amber-500">
                      {item.caption}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold uppercase leading-none tracking-tight text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-950 text-white">
        <TechGridAnimated className="opacity-60" />
        <div className="container-x section-pad relative">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Instalaciones"
              title="Dos locaciones, una misma operación."
              description="Nuestra operación actual está en la comuna de San Miguel. nuestra nueva planta productiva se emplaza en la comuna de Maipú para ampliar la capacidad de producción."
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2">
            {facilities.map((facility, index) => (
              <StaggerItem key={facility.name} className="h-full">
                <article className="flex h-full flex-col border border-white/15 bg-navy-950/70 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-amber-500/60 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-steel-500">
                      0{index + 1}
                    </span>
                    <span
                      className={cn(
                        "border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em]",
                        facility.status === "En ejecución"
                          ? "border-amber-500 text-amber-500"
                          : "border-white/25 text-steel-300",
                      )}
                    >
                      {facility.status}
                    </span>
                  </div>
                  <h3 className="display-3 mt-6 text-white">{facility.name}</h3>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-steel-500">
                    {facility.location}
                  </p>
                  <p className="mt-5 leading-relaxed text-steel-300">{facility.detail}</p>
                  {facility.status === "En ejecución" ? (
                    <p className="mt-4 border-l-2 border-amber-500 pl-4 text-sm leading-relaxed text-steel-300">
                      Actualmente en etapa de ejecución de obras civiles.
                    </p>
                  ) : null}
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand
        title="¿Necesitas fabricar o montar con equipo propio?"
        description="Cuéntanos qué pieza, equipo o estructura necesitas resolver. Evaluamos la factibilidad en taller y en terreno."
      />
    </>
  );
}
