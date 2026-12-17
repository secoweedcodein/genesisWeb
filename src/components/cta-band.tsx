import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { TechGridAnimated } from "@/components/tech-grid-animated";
import { siteConfig } from "@/content/site";

type CtaBandProps = {
  title?: string;
  description?: string;
};

export function CtaBand({
  title = "Conversemos tu próximo proyecto.",
  description = "Cuéntanos qué necesitas resolver en planta. Revisaremos el alcance y te propondremos una forma de avanzar.",
}: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image
        src="/images/hero/hero-conveyor.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-20"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/95 to-navy-950/70"
        aria-hidden="true"
      />
      <TechGridAnimated className="opacity-50" />
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-amber-500 via-amber-500/40 to-transparent"
        aria-hidden="true"
      />
      <div className="container-x relative flex flex-col gap-10 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:py-24">
        <Reveal>
          <div className="max-w-3xl">
            <p className="eyebrow text-amber-500">Hablemos de tu operación</p>
            <h2 className="display-1 mt-5 text-balance">{title}</h2>
            <p className="lead mt-5 max-w-2xl text-steel-300">{description}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link href="/contacto" className="btn btn-primary">
              Cotizar proyecto
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a href={siteConfig.phonePrimaryHref} className="btn btn-outline-light">
              <Phone size={15} aria-hidden="true" />
              Llamar ahora
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
