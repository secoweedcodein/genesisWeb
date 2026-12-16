import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { LogoGrid } from "@/components/logo-grid";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  additionalClients,
  additionalPartners,
  clients,
  officialPartners,
  partnerBrands,
  sectors,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Clientes y partners",
  description:
    "Empresas que han confiado en Génesis Montaje Industrial y nuestros partners tecnológicos, incluyendo integradores oficiales Rockwell Automation, AVEVA y Schmersal.",
  alternates: {
    canonical: "/clientes",
  },
};

export default function ClientesPage() {
  return (
    <>
      <PageHero
        eyebrow="Clientes y partners"
        title="Relaciones que se construyen trabajando."
        description="Compartimos proyectos con empresas de alimentos, bebidas, farmacéutica, logística y industria general, y trabajamos junto a marcas líderes en tecnología y componentes."
        image="/images/hero/hero-conveyor.jpg"
        imageAlt="Línea de transportadores en planta industrial"
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Clientes"
              title="Empresas que han confiado en nuestro trabajo."
              description="Algunas de las organizaciones con las que hemos desarrollado proyectos y servicios de montaje industrial."
            />
          </Reveal>
          <Reveal className="mt-12">
            <LogoGrid items={clients} />
          </Reveal>
          <Reveal>
            <div className="mt-8 border-t border-navy-950/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel-500">
                También hemos trabajado con
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[...additionalClients, "Schmersal"].map((name) => (
                  <span
                    key={name}
                    className="border border-navy-950/15 bg-white px-3 py-2 text-xs font-medium text-graphite-700"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="partners" className="section-pad scroll-mt-28 bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Partners e integradores"
              title="Tecnología respaldada por alianzas técnicas."
              description="Formamos parte de redes de integración y trabajamos con fabricantes de equipos, accionamientos, componentes y sistemas de seguridad."
            />
          </Reveal>

          <div className="mt-12">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="display-3 text-navy-950">Integradores oficiales</h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-amber-600">
                  Rockwell Automation · AVEVA · Schmersal
                </p>
              </div>
            </Reveal>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {officialPartners.map((partner, index) => (
                <Reveal key={partner.name} delay={index * 70} className="h-full">
                  <article className="flex h-full flex-col border border-navy-950/10 bg-paper p-7 sm:p-8">
                    <div className="flex min-h-24 items-center">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={260}
                        height={110}
                        sizes="(min-width: 768px) 28vw, 80vw"
                        className="max-h-16 w-auto max-w-full object-contain"
                      />
                    </div>
                    <div className="mt-6 border-t border-navy-950/10 pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-amber-600">
                        {partner.role}
                      </p>
                      <h4 className="mt-2 font-display text-3xl font-semibold uppercase leading-none tracking-tight text-navy-950">
                        {partner.name}
                      </h4>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="display-3 text-navy-950">Partners y marcas con las que trabajamos</h3>
              </div>
            </Reveal>
            <Reveal className="mt-6">
              <LogoGrid items={partnerBrands} />
            </Reveal>
            <Reveal>
              <p className="mt-6 text-sm text-steel-500">
                Además, trabajamos con {additionalPartners.join(", ")} y otros proveedores
                especializados según los requerimientos de cada proyecto.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-steel-500">
              <span className="inline-block h-px w-8 bg-navy-950" aria-hidden="true" />
              Sectores
            </p>
            <h2 className="display-2 mt-5 text-balance text-navy-950">
              Experiencia en industrias donde la continuidad es clave.
            </h2>
            <p className="mt-5 leading-relaxed text-graphite-700">
              Adaptamos el alcance, la planificación y los protocolos de seguridad a las exigencias
              de cada operación.
            </p>
          </Reveal>
          <div className="grid gap-px bg-navy-950/10 sm:grid-cols-2 lg:col-span-7">
            {sectors.map((sector, index) => (
              <Reveal key={sector.name} delay={index * 60} className="h-full">
                <div className="h-full bg-white p-6">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-amber-600">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold uppercase leading-none tracking-tight text-navy-950">
                    {sector.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-graphite-700">
                    {sector.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
