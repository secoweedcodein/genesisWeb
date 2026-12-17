import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { StaggerGroup, StaggerItem } from "@/components/stagger-group";
import { services, servicesBySlug, type Service } from "@/content/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesBySlug[slug as Service["slug"]];

  if (!service) {
    return {};
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `/servicios/${service.slug}`,
    },
    openGraph: {
      title: `${service.name} | Génesis Montaje Industrial`,
      description: service.seoDescription,
      url: `/servicios/${service.slug}`,
      images: [
        {
          url: service.image,
          alt: service.imageAlt,
        },
      ],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesBySlug[slug as Service["slug"]];

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((item) => item.slug !== service.slug);
  const [firstParagraph, ...remainingParagraphs] = service.intro;

  return (
    <>
      <PageHero
        eyebrow={`${service.number} / ${service.name}`}
        title={service.heroTitle}
        description={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
      />

      <section className="section-pad bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-steel-500">
                <span className="inline-block h-px w-8 bg-navy-950" aria-hidden="true" />
                {service.kicker}
              </p>
              <h2 className="display-2 mt-5 max-w-2xl text-balance text-navy-950">
                {service.name}
              </h2>
              {firstParagraph ? (
                <p className="lead mt-6 text-graphite-700">{firstParagraph}</p>
              ) : null}
              {remainingParagraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-relaxed text-graphite-700">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            {service.brands ? (
              <Reveal delay={100}>
                <div className="mt-10 border-t border-navy-950/10 pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel-500">
                    Marcas y tecnologías
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.brands.map((brand) => (
                      <span
                        key={brand}
                        className="border border-navy-950/15 bg-white px-3 py-2 text-xs font-medium text-graphite-700"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ) : null}
          </div>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="border border-navy-950/10 bg-white p-7 sm:p-8">
              <p className="eyebrow text-steel-500">Alcance frecuente</p>
              <ul className="mt-6 grid gap-3.5">
                {service.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-snug text-graphite-700">
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-amber-500" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="btn btn-dark mt-8 w-full">
                Consultar por esta área
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Capacidades"
              title="Qué incluye esta área."
              description="Un detalle de los frentes que podemos asumir, ya sea como servicio específico o dentro de un proyecto integral."
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((capability, index) => (
              <StaggerItem key={capability.title} className="h-full">
                <article className="flex h-full flex-col border border-navy-950/10 bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card-hover sm:p-8">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-amber-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display-3 mt-4 text-navy-950">{capability.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-graphite-700">
                    {capability.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {service.highlight ? (
        <section className="bg-navy-900 text-white">
          <div className="container-x grid gap-8 py-16 lg:grid-cols-12 lg:items-center lg:py-20">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-amber-500">
                <span className="inline-block h-px w-8 bg-amber-500" aria-hidden="true" />
                Alianza e integración
              </p>
              <h2 className="display-2 mt-5 max-w-3xl text-balance">{service.highlight.title}</h2>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={100}>
              <p className="lead text-steel-300">{service.highlight.description}</p>
              <Link href="/clientes#partners" className="text-link mt-7 text-white">
                Ver partners
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="section-pad bg-paper">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Seguir explorando"
              title="Otras áreas de servicio."
              link={{ href: "/servicios", label: "Ver todas las áreas" }}
            />
          </Reveal>
          <StaggerGroup className="mt-10 grid gap-5 lg:grid-cols-3">
            {otherServices.map((item) => (
              <StaggerItem key={item.slug} className="h-full">
                <ServiceCard service={item} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
