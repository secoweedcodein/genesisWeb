import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { pillars, stats, team, timeline } from "@/content/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce Génesis Montaje Industrial: empresa chilena fundada en 2001, especializada en montajes eléctricos, mecánicos, estructurales, fabricación y automatización.",
  alternates: {
    canonical: "/nosotros",
  },
};

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Quiénes somos"
        title="Ingeniería y montaje desde 2001."
        description="Una empresa chilena que creció resolviendo en planta, con un equipo multidisciplinario y experiencia nacional e internacional."
        image="/images/about/turbine.jpg"
        imageAlt="Rotor de turbina en trabajos de montaje industrial"
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow flex items-center gap-3 text-steel-500">
                <span className="inline-block h-px w-8 bg-navy-950" aria-hidden="true" />
                Nuestra empresa
              </p>
              <h2 className="display-2 mt-5 text-balance text-navy-950">
                Una trayectoria construida sobre confianza técnica.
              </h2>
              <Link href="/contacto" className="text-link mt-7 text-navy-950">
                Conversemos
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal className="lg:col-span-7 lg:pt-2" delay={100}>
              <p className="lead text-graphite-700">
                Génesis Montaje Industrial es una empresa chilena fundada en junio de 2001,
                especializada en montajes eléctricos, mecánicos y estructurales, además de la
                fabricación de estanques y la modernización de sistemas de automatización.
              </p>
              <p className="mt-5 text-base leading-relaxed text-graphite-700">
                Nuestro compromiso con la calidad, la innovación y la seguridad nos ha permitido
                posicionarnos como referente en soluciones industriales integrales. Contamos con un
                equipo multidisciplinario y experiencia nacional e internacional para entregar valor
                a largo plazo a clientes, colaboradores y socios estratégicos, bajo un enfoque
                responsable con la salud ocupacional y el medio ambiente.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                <Image
                  src="/images/about/plant.jpg"
                  alt="Interior de planta industrial con estructura y equipos"
                  fill
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.15em] text-white/85">
                  Experiencia en terreno
                </p>
              </div>
            </Reveal>
            <div className="grid gap-4 md:col-span-5">
              <Reveal delay={80}>
                <div className="relative aspect-[16/9] overflow-hidden bg-navy-900">
                  <Image
                    src="/images/about/piping.jpg"
                    alt="Montaje de piping industrial en planta"
                    fill
                    sizes="(min-width: 768px) 38vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={140}>
                <div className="flex h-full flex-col justify-between bg-navy-950 p-6 text-white">
                  <p className="eyebrow text-amber-500">Nuestra base</p>
                  <div className="mt-8 grid grid-cols-3 gap-3">
                    {stats.map((stat) => (
                      <div key={stat.label}>
                        <p className="font-display text-4xl font-semibold leading-none tracking-tight">
                          {stat.value}
                        </p>
                        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-steel-300">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="tech-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x section-pad relative grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-amber-500">
              <span className="inline-block h-px w-8 bg-amber-500" aria-hidden="true" />
              Misión
            </p>
            <h2 className="display-2 mt-5 max-w-xl text-balance">
              Entregar valor con seguridad, tecnología y responsabilidad.
            </h2>
            <p className="lead mt-6 max-w-xl text-steel-300">
              Buscamos posicionarnos como líderes en montaje industrial, con reconocimiento y
              valoración nacional e internacional. Nos comprometemos a estar a la vanguardia de las
              nuevas tecnologías, generando innovación para satisfacer las demandas de nuestros
              clientes y crear valor a largo plazo para la empresa, los colaboradores y fundadores.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow flex items-center gap-3 text-amber-500">
              <span className="inline-block h-px w-8 bg-amber-500" aria-hidden="true" />
              Visión
            </p>
            <h2 className="display-2 mt-5 max-w-xl text-balance">
              Ser un referente del sector, con innovación sostenible.
            </h2>
            <p className="lead mt-6 max-w-xl text-steel-300">
              Queremos ser reconocidos como líderes en montaje industrial tanto a nivel nacional
              como internacional, impulsando la innovación para satisfacer las necesidades de
              nuestros clientes de manera eficaz y eficiente, y generando valor sostenible para
              todos nuestros grupos de interés.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-steel-500">
                <span className="inline-block h-px w-8 bg-navy-950" aria-hidden="true" />
                Historia
              </p>
              <h2 className="display-2 mt-5 text-balance text-navy-950">
                Una trayectoria marcada por el crecimiento.
              </h2>
              <p className="mt-5 leading-relaxed text-graphite-700">
                Cada etapa respondió a una necesidad distinta del mercado. Con los años, la
                diversificación de la oferta y la incorporación de nuevas tecnologías se volvieron
                parte de nuestra forma de trabajar.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <ol className="relative ml-1 border-l border-navy-950/15">
              {timeline.map((item, index) => (
                <Reveal key={item.year} delay={index * 60}>
                  <li className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
                    <span
                      className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 bg-amber-500 ring-4 ring-white"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs tracking-[0.16em] text-amber-600">
                      {item.year}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold uppercase leading-none tracking-tight text-navy-950 sm:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-2xl leading-relaxed text-graphite-700">
                      {item.description}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Pilares"
              title="Lo que sostiene cada proyecto."
              description="Cuatro principios que ordenan la manera en que planificamos, ejecutamos y acompañamos a nuestros clientes."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.number} delay={index * 80} className="h-full">
                <article className="flex h-full flex-col border border-navy-950/10 bg-white p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-amber-600">
                      {pillar.number}
                    </span>
                    <span className="font-display text-5xl font-semibold leading-none text-navy-950/10">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="display-3 mt-4 max-w-md text-navy-950">{pillar.title}</h3>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-graphite-700">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Liderazgo"
              title="Las personas detrás de la operación."
              description="Un equipo de conducción cercano, con responsabilidades claras en dirección, proyectos, operaciones y gestión."
            />
          </Reveal>
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((person, index) => (
              <Reveal key={person.name} delay={index * 70}>
                <div className="border-t border-navy-950/15 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber-600">
                    {person.area}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-semibold uppercase leading-none tracking-tight text-navy-950">
                    {person.name}
                  </h3>
                  <p className="mt-3 text-sm text-steel-500">{person.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-10 max-w-3xl border-l-2 border-amber-500 pl-5 text-sm leading-relaxed text-steel-500">
              Junto a este equipo trabaja un grupo multidisciplinario de profesionales y técnicos
              en terreno, taller y administración.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
