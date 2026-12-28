import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Cotiza tu proyecto de montaje industrial con Génesis Montaje Industrial. Av. Departamental 637, San Miguel, Santiago. Teléfonos y formulario de contacto.",
  alternates: {
    canonical: "/contacto",
  },
};

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Cuéntanos qué necesitas resolver."
        description="Nos ubicamos en la comuna de San Miguel, Santiago. Escríbenos, llámanos o envía el formulario con los antecedentes de tu proyecto."
        image="/images/hero/hero-piping.jpg"
        imageAlt="Piping industrial en planta"
      />

      <section id="cotizar" className="section-pad scroll-mt-28 bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-steel-500">
              <span className="inline-block h-px w-8 bg-navy-950" aria-hidden="true" />
              Datos de contacto
            </p>
            <h2 className="display-2 mt-5 text-balance text-navy-950">
              Hablemos de tu operación.
            </h2>
            <p className="mt-5 leading-relaxed text-graphite-700">
              Atendemos consultas por proyecto, ampliaciones, mantenciones y requerimientos de
              fabricación. Cuéntanos qué necesitas y te orientaremos sobre cómo abordarlo.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={siteConfig.phonePrimaryHref} className="btn btn-dark">
                <Phone size={15} aria-hidden="true" />
                Llamar ahora
              </a>
              <a href={`mailto:${siteConfig.email}`} className="btn btn-outline-dark">
                <Mail size={15} aria-hidden="true" />
                Escribir correo
              </a>
            </div>

            <dl className="mt-9 grid gap-2 border-t border-navy-950/10 pt-7">
              <div className="-mx-3 flex items-start gap-4 px-3 py-3 transition-colors duration-200 hover:bg-white">
                <MapPin size={19} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-steel-500">
                    Dirección
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-navy-950">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.region}
                  </dd>
                </div>
              </div>
              <div className="-mx-3 flex items-start gap-4 px-3 py-3 transition-colors duration-200 hover:bg-white">
                <Phone size={19} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-steel-500">
                    Teléfonos
                  </dt>
                  <dd className="mt-1.5 grid gap-1 text-navy-950">
                    <a href={siteConfig.phonePrimaryHref} className="hover:text-steel-500">
                      {siteConfig.phonePrimary}
                    </a>
                    <a href={siteConfig.phoneSecondaryHref} className="hover:text-steel-500">
                      {siteConfig.phoneSecondary}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="-mx-3 flex items-start gap-4 px-3 py-3 transition-colors duration-200 hover:bg-white">
                <Mail size={19} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-steel-500">
                    Correo
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="break-all text-navy-950 hover:text-steel-500"
                    >
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="-mx-3 flex items-start gap-4 px-3 py-3 transition-colors duration-200 hover:bg-white">
                <Clock size={19} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-steel-500">
                    Horario de atención
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-navy-950">{siteConfig.schedule}</dd>
                </div>
              </div>
            </dl>

            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark mt-8"
            >
              Ver ubicación en Google Maps
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <div className="mt-8 border-l-2 border-amber-500 pl-5">
              <p className="text-sm leading-relaxed text-steel-500">
                ¿Prefieres hablar directamente? Llámanos en horario de oficina o escríbenos a{" "}
                <a href={`mailto:${siteConfig.email}`} className="font-medium text-navy-950 underline underline-offset-4">
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <div className="border border-navy-950/10 bg-white p-6 sm:p-8 lg:p-10">
              <p className="eyebrow text-steel-500">Formulario de contacto</p>
              <h2 className="display-3 mt-4 text-navy-950">Cuéntanos sobre tu proyecto.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite-700">
                Completa los datos y revisaremos tu requerimiento. Mientras más detalle nos
                entregues sobre el proceso o la planta, mejor podremos orientar la conversación.
              </p>
              <ContactForm />
              <p className="mt-6 border-t border-navy-950/10 pt-5 text-xs leading-relaxed text-steel-500">
                Tus datos se usan solo para responder esta consulta. Revisa nuestra{" "}
                <Link href="/privacidad" className="underline underline-offset-4 hover:text-navy-950">
                  política de privacidad
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
