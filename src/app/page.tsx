import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { LogoGrid } from "@/components/logo-grid";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import {
  clients,
  processSteps,
  sectors,
  siteConfig,
  stats,
} from "@/content/site";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: {
    absolute: "Génesis Montaje Industrial | Montaje eléctrico, mecánico y metalmecánico",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const capabilityTiles = [
  {
    title: "Piping de proceso",
    tag: "Mecánica y piping",
    image: "/images/capabilities/piping.jpg",
    alt: "Sistema de bombeo y piping industrial",
    href: "/servicios/mecanica-piping",
    className: "md:col-span-7 aspect-[16/10]",
  },
  {
    title: "Equipos y estanques",
    tag: "Metalmecánica",
    image: "/images/capabilities/equipos.jpg",
    alt: "Equipos y estanques de acero inoxidable en taller",
    href: "/servicios/metalmecanica",
    className: "md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[19rem]",
  },
  {
    title: "Transportadores",
    tag: "Líneas de producción",
    image: "/images/capabilities/transportadores.jpg",
    alt: "Transportador industrial de banda",
    href: "/servicios/metalmecanica",
    className: "md:col-span-4 aspect-[4/3]",
  },
  {
    title: "Automatización y control",
    tag: "Eléctrica",
    image: "/images/capabilities/automatizacion.jpg",
    alt: "Tablero de control y automatización industrial",
    href: "/servicios/electrica",
    className: "md:col-span-4 aspect-[4/3]",
  },
  {
    title: "Montaje en planta",
    tag: "Ejecución en terreno",
    image: "/images/capabilities/montaje.jpg",
    alt: "Montaje de equipos en planta industrial",
    href: "/servicios/mecanica-piping",
    className: "md:col-span-4 aspect-[4/3]",
  },
];

const featuredClientNames = [
  "PepsiCo",
  "Grupo Arcor",
  "Nestlé",
  "IGPS Robótica",
  "Laboratorio Chile",
  "Teva",
  "Grupo Bimbo",
  "Heat and Control",
];

const featuredClients = featuredClientNames
  .map((name) => clients.find((client) => client.name === name))
  .filter((client): client is (typeof clients)[number] => Boolean(client));

const technologyFeatures = [
  {
    title: "Levantamiento 3D",
    description: "Registramos la condición real de la planta antes de diseñar o intervenir.",
  },
  {
    title: "Diseño en contexto",
    description: "Anticipamos interferencias y reducimos retrabajo en terreno.",
  },
  {
    title: "Automatización",
    description: "Integramos control, instrumentación y redes para procesos más visibles.",
  },
  {
    title: "Seguridad de máquinas",
    description: "Alianza con Schmersal para instalación, capacitación y certificación.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <Image
          src="/images/hero/hero-main.jpg"
          alt="Planta industrial con estanques de acero inoxidable"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-950/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/45"
          aria-hidden="true"
        />
        <div className="tech-grid absolute inset-0 opacity-50" aria-hidden="true" />

        <div className="container-x relative flex min-h-[calc(100svh-7rem)] flex-col justify-between pb-10 pt-16 sm:pb-14 sm:pt-24 lg:min-h-[43rem]">
          <div className="max-w-5xl">
            <p className="eyebrow flex items-center gap-3 text-amber-500">
              <span className="inline-block h-px w-8 bg-amber-500" aria-hidden="true" />
              Ingeniería y montaje industrial · Desde 2001
            </p>
            <h1 className="display-hero mt-6 text-balance">
              Montaje industrial
              <span className="block text-amber-500">que mueve</span>
              tu operación.
            </h1>
            <p className="lead mt-6 max-w-2xl text-steel-300">
              Eléctrica, mecánica, piping y metalmecánica para plantas que no pueden detenerse.
              Un solo equipo desde el levantamiento hasta la puesta en marcha.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contacto" className="btn btn-primary">
                Cotizar proyecto
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/servicios" className="btn btn-outline-light">
                Conocer áreas
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-14 grid max-w-4xl gap-6 border-t border-white/15 pt-6 sm:grid-cols-3 lg:mt-12">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-4 sm:block">
                <p className="font-display text-5xl font-semibold leading-none tracking-tight text-white sm:text-6xl">
                  {stat.value}
                </p>
                <div className="sm:mt-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-steel-300">{stat.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-5 text-right xl:flex">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
            Áreas especializadas
          </p>
          {services.map((service) => (
            <div key={service.slug} className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                {service.shortName}
              </span>
              <span className="h-1.5 w-1.5 bg-amber-500" aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-steel-500">
                <span className="inline-block h-px w-8 bg-navy-950" aria-hidden="true" />
                Quiénes somos
              </p>
              <h2 className="display-1 mt-5 max-w-3xl text-balance text-navy-950">
                Un solo equipo para toda la instalación.
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5 lg:pt-10" delay={100}>
              <p className="text-lg leading-relaxed text-graphite-700">
                Génesis Montaje Industrial es una empresa chilena fundada en 2001, especializada en
                montajes eléctricos, mecánicos y estructurales, fabricación de estanques y
                modernización de sistemas de automatización.
              </p>
              <p className="mt-4 text-base leading-relaxed text-steel-500">
                Combinamos capacidad de taller, ingeniería y experiencia en terreno para resolver
                proyectos completos sin perder de vista la operación del cliente.
              </p>
              <Link href="/nosotros" className="text-link mt-7 text-navy-950">
                Conocer la empresa
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                <Image
                  src="/images/about/workshop.jpg"
                  alt="Interior de la bodega y taller de Génesis Montaje Industrial"
                  fill
                  sizes="(min-width: 1024px) 65vw, 100vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/85">
                    Taller y bodega · Av. Departamental 637, San Miguel
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-amber-500">
                    1.200 m² operativos
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-4" delay={120}>
              <div className="flex h-full flex-col justify-between bg-navy-950 p-7 text-white sm:p-8">
                <div>
                  <p className="eyebrow text-amber-500">En terreno</p>
                  <p className="mt-4 font-display text-3xl font-semibold uppercase leading-none tracking-tight sm:text-4xl">
                    Del levantamiento a la puesta en marcha.
                  </p>
                </div>
                <ul className="mt-9 grid gap-3 border-t border-white/15 pt-6 text-sm text-steel-300">
                  <li className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-amber-500">01</span>
                    Ingeniería y planos de construcción
                  </li>
                  <li className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-amber-500">02</span>
                    Montaje eléctrico, mecánico y piping
                  </li>
                  <li className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-amber-500">03</span>
                    Fabricación propia y seguridad de máquinas
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Áreas de servicio"
              title="Cuatro disciplinas, una misma responsabilidad."
              description="Integramos potencia, procesos mecánicos, fabricación propia y herramientas digitales para que cada intervención se planifique y ejecute con una mirada completa."
              link={{ href: "/servicios", label: "Ver todos los servicios" }}
            />
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 70} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="tech-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x section-pad relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow flex items-center gap-3 text-amber-500">
                <span className="inline-block h-px w-8 bg-amber-500" aria-hidden="true" />
                Experiencia acumulada
              </p>
              <h2 className="display-2 mt-5 text-balance">
                La escala se construye proyecto a proyecto.
              </h2>
              <p className="mt-5 max-w-lg leading-relaxed text-steel-300">
                Más de dos décadas resolviendo en planta, con un equipo multidisciplinario y
                experiencia nacional e internacional.
              </p>
            </Reveal>
            <div className="grid gap-px bg-white/15 sm:grid-cols-3 lg:col-span-7">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 80}>
                  <div className="h-full bg-navy-950 p-6 sm:p-8">
                    <p className="font-display text-6xl font-semibold leading-none tracking-tight text-white sm:text-7xl">
                      {stat.value}
                    </p>
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-steel-300">{stat.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14 border-t border-white/15 pt-8">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel-500">
                Sectores donde trabajamos
              </p>
            </Reveal>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              {sectors.map((sector, index) => (
                <Reveal key={sector.name} delay={index * 60}>
                  <div className="border-l border-white/15 pl-4">
                    <p className="font-display text-xl font-semibold uppercase leading-none tracking-tight text-white">
                      {sector.name}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-steel-300">
                      {sector.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Experiencia que se ve en planta"
              title="Capacidades, no solo equipos."
              description="Revisa algunos de los frentes en los que trabajamos. Cada proyecto se arma según el alcance, la operación y los tiempos del cliente."
              link={{ href: "/proyectos", label: "Explorar capacidades" }}
            />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-12">
            {capabilityTiles.map((tile, index) => (
              <Reveal key={tile.title} delay={index * 70} className={tile.className}>
                <Link
                  href={tile.href}
                  className="group relative block h-full min-h-[15rem] overflow-hidden bg-navy-900"
                >
                  <Image
                    src={tile.image}
                    alt={tile.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/25 bg-navy-950/50 text-white transition-colors group-hover:border-amber-500 group-hover:text-amber-500">
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-amber-500">
                      {tile.tag}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold uppercase leading-none tracking-tight text-white sm:text-4xl">
                      {tile.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-graphite-900 text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[22rem] lg:min-h-[38rem]">
            <Image
              src="/images/about/pointcloud.jpg"
              alt="Nube de puntos 3D de una planta industrial"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-graphite-900/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-graphite-900/60"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 border border-white/20 bg-navy-950/75 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-sm sm:left-8 sm:bottom-8">
              Escaneo 3D · Nube de puntos
            </div>
          </div>
          <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:px-14 lg:py-20 xl:px-20">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-amber-500">
                <span className="inline-block h-px w-8 bg-amber-500" aria-hidden="true" />
                Tecnología e innovación
              </p>
              <h2 className="display-2 mt-5 text-balance">
                Ver la planta antes de intervenirla.
              </h2>
              <p className="lead mt-5 max-w-xl text-steel-300">
                El escaneo 3D y las nubes de puntos nos permiten levantar la instalación real,
                diseñar en contexto y llegar a terreno con menos incertidumbre.
              </p>
            </Reveal>
            <div className="mt-9 grid gap-x-6 gap-y-6 sm:grid-cols-2">
              {technologyFeatures.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 60}>
                  <div className="border-t border-white/15 pt-4">
                    <h3 className="font-display text-xl font-semibold uppercase tracking-tight text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel-300">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={120}>
              <Link
                href="/servicios/tecnologia-innovacion"
                className="text-link mt-9 text-white"
              >
                Explorar tecnología e innovación
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Método de trabajo"
              title="Un proceso claro, de la primera visita a la entrega."
              description="Cada proyecto tiene un responsable y una secuencia. Así mantenemos la operación informada y las decisiones técnicas en el lugar correcto."
            />
          </Reveal>
          <div className="mt-12 grid gap-px border border-navy-950/10 bg-navy-950/10 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 70} className="h-full">
                <div className="flex h-full flex-col bg-paper p-6">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-amber-600">
                    {step.number}
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-semibold uppercase leading-none tracking-tight text-navy-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-graphite-700">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Clientes"
              title="Trabajamos con quienes exigen continuidad."
              description="Hemos desarrollado proyectos para empresas de alimentos, bebidas, farmacéutica, logística e industria general."
              link={{ href: "/clientes", label: "Ver clientes y partners" }}
            />
          </Reveal>
          <Reveal className="mt-12">
            <LogoGrid items={featuredClients} />
          </Reveal>
          <Reveal>
            <p className="mt-6 text-sm text-steel-500">
              Además, hemos trabajado con Coca-Cola Andina, Corporación Tres Montes, Laboratorio
              Maver, CSI Palletising y Radar Process, entre otros.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-900 text-white">
        <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:items-center lg:py-20">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-amber-500">
              <span className="inline-block h-px w-8 bg-amber-500" aria-hidden="true" />
              Seguridad y salud
            </p>
            <h2 className="display-2 mt-5 text-balance">
              La seguridad no es una etapa. Es la forma de trabajar.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={100}>
            <div className="flex items-start gap-4 border-l-2 border-amber-500 pl-5">
              <ShieldCheck size={26} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
              <p className="leading-relaxed text-steel-300">
                Aplicamos protocolos estrictos para garantizar un ambiente laboral seguro y
                saludable. La planificación de cada intervención considera la protección del equipo,
                la continuidad de la operación y el cuidado del medio ambiente.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
