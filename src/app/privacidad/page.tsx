import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de privacidad del sitio web de Génesis Montaje Industrial. Información sobre el tratamiento de datos personales enviados mediante el formulario de contacto.",
  alternates: {
    canonical: "/privacidad",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacidadPage() {
  return (
    <>
      <PageHero
        eyebrow="Información legal"
        title="Política de privacidad."
        description="Cómo utilizamos los datos que nos compartes a través de este sitio web."
      />

      <section className="section-pad bg-paper">
        <div className="container-x">
          <div className="prose-genesis">
            <p>
              Génesis Montaje Industrial respeta tu privacidad. Esta política describe de forma
              general cómo se recolectan y utilizan los datos personales que proporcionas al usar
              este sitio web, en particular a través del formulario de contacto.
            </p>

            <h2>Datos que solicitamos</h2>
            <p>
              A través del formulario de contacto podemos solicitar tu nombre, empresa, correo
              electrónico, teléfono y la descripción del requerimiento. Los campos obligatorios
              están marcados con un asterisco.
            </p>

            <h2>Finalidad del tratamiento</h2>
            <p>
              Los datos se utilizan únicamente para responder tu consulta, contactarte respecto de
              un posible proyecto o servicio y mantener la comunicación relacionada con la
              solicitud. No vendemos ni cedemos tus datos a terceros con fines comerciales.
            </p>

            <h2>Conservación y seguridad</h2>
            <p>
              La información se conserva durante el tiempo necesario para gestionar la consulta y
              las eventuales obligaciones asociadas. Aplicamos medidas razonables de seguridad para
              proteger los datos contra accesos no autorizados.
            </p>

            <h2>Tus derechos</h2>
            <p>
              Puedes solicitar el acceso, rectificación, cancelación u oposición al tratamiento de
              tus datos personales escribiendo a{" "}
              <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4">
                {siteConfig.email}
              </a>
              . Incluye tu nombre y los antecedentes necesarios para identificar tu solicitud.
            </p>

            <h2>Cookies y servicios de terceros</h2>
            <p>
              Este sitio no utiliza cookies de seguimiento publicitario. El envío de correo del
              formulario puede apoyarse en proveedores tecnológicos que procesan la información por
              cuenta de Génesis Montaje Industrial.
            </p>

            <h2>Contacto</h2>
            <p>
              Si tienes dudas sobre esta política, escríbenos a{" "}
              <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4">
                {siteConfig.email}
              </a>{" "}
              o visite nuestro{" "}
              <Link href="/contacto" className="underline underline-offset-4">
                formulario de contacto
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
