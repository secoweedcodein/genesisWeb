import Link from "next/link";
import { ArrowUpRight, Home } from "lucide-react";
import { services } from "@/content/services";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div className="tech-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-x relative flex min-h-[70vh] flex-col justify-center py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-500">
          Error 404
        </p>
        <h1 className="display-1 mt-5 max-w-3xl text-balance">
          Esta página no está disponible.
        </h1>
        <p className="lead mt-6 max-w-2xl text-steel-300">
          Es posible que la dirección haya cambiado o que el contenido ya no exista. Puedes volver
          al inicio o revisar nuestras áreas de servicio.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            <Home size={15} aria-hidden="true" />
            Volver al inicio
          </Link>
          <Link href="/contacto" className="btn btn-outline-light">
            Contacto
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm text-steel-300">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/servicios/${service.slug}`}
              className="transition-colors hover:text-amber-500"
            >
              {service.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
