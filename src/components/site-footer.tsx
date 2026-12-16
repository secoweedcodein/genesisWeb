import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { mainNav, siteConfig } from "@/content/site";
import { services } from "@/content/services";

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-5">
          <Image
            src="/images/brand/logo-light.png"
            alt="Génesis Montaje Industrial"
            width={200}
            height={52}
            className="h-auto w-[185px]"
          />
          <p className="mt-6 max-w-md font-display text-3xl font-semibold uppercase leading-none tracking-tight text-white">
            Tecnología que impulsa tu Industria.
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-steel-300">
            Montajes eléctricos, mecánicos y estructurales, fabricación de estanques y
            modernización de sistemas de automatización. Desde 2001, resolviendo en planta.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-steel-300">
              1000+ proyectos
            </span>
            <span className="border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-steel-300">
              25 años
            </span>
            <span className="border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-steel-300">
              80 trabajadores
            </span>
          </div>
        </div>

        <div className="lg:col-span-2">
          <p className="eyebrow text-amber-500">Empresa</p>
          <ul className="mt-5 grid gap-3 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-steel-300 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contacto" className="text-steel-300 transition-colors hover:text-white">
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="eyebrow text-amber-500">Áreas</p>
          <ul className="mt-5 grid gap-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/servicios/${service.slug}`}
                  className="text-steel-300 transition-colors hover:text-white"
                >
                  {service.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="eyebrow text-amber-500">Contacto</p>
          <ul className="mt-5 grid gap-4 text-sm text-steel-300">
            <li>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <MapPin size={16} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.region}
                </span>
              </a>
            </li>
            <li>
              <a
                href={siteConfig.phonePrimaryHref}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone size={16} className="shrink-0 text-amber-500" aria-hidden="true" />
                {siteConfig.phonePrimary}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.phoneSecondaryHref}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone size={16} className="shrink-0 text-amber-500" aria-hidden="true" />
                {siteConfig.phoneSecondary}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail size={16} className="shrink-0 text-amber-500" aria-hidden="true" />
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={16} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
              <span>{siteConfig.schedule}</span>
            </li>
          </ul>
          <Link
            href="/contacto"
            className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-amber-500 transition-colors hover:text-white"
          >
            Cotizar proyecto
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-steel-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Génesis Montaje Industrial. Todos los derechos reservados.</p>
          <Link href="/privacidad" className="transition-colors hover:text-white">
            Política de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
