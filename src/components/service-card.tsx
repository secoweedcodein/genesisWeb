"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Service } from "@/content/services";
import { ServiceIcon } from "@/components/service-icon";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  featured = false,
  expandable = false,
}: {
  service: Service;
  featured?: boolean;
  expandable?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  const capabilitiesList = (
    <ul className="grid gap-3">
      {service.capabilities.map((capability) => (
        <li key={capability.title} className="border-l-2 border-amber-500/70 pl-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-navy-950">
            {capability.title}
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-graphite-700">
            {capability.description}
          </p>
        </li>
      ))}
    </ul>
  );

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden border border-navy-950/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover",
        featured && "lg:grid lg:grid-cols-12",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-navy-900",
          featured ? "min-h-[17rem] lg:col-span-6 lg:min-h-[26rem]" : "aspect-[16/10]",
        )}
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-5 top-5 font-mono text-[11px] tracking-[0.18em] text-white/90">
          {service.number}
        </span>
        <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/25 bg-navy-950/50 text-amber-500 backdrop-blur-sm transition-colors group-hover:border-amber-500">
          <ServiceIcon slug={service.slug} className="h-4 w-4" />
        </span>
        <p className="absolute bottom-5 left-5 pr-6 font-mono text-[10px] uppercase tracking-[0.15em] text-white/85">
          {service.kicker}
        </p>
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col p-6 sm:p-8",
          featured && "lg:col-span-6 lg:justify-center lg:p-10 xl:p-12",
        )}
      >
        <h3 className={cn("display-3 text-navy-950", featured && "sm:text-4xl lg:text-5xl")}>
          {service.name}
        </h3>
        <p
          className={cn(
            "mt-4 text-[15px] leading-relaxed text-graphite-700",
            featured && "lg:text-base",
          )}
        >
          {service.summary}
        </p>

        {expandable ? (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-steel-500 transition-colors hover:text-amber-600"
            >
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={cn("transition-transform duration-300", open && "rotate-180")}
              />
              {service.capabilities.length} capacidades
            </button>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-4">{capabilitiesList}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-navy-950/10 pt-5">
          <Link
            href={`/servicios/${service.slug}`}
            className="text-link text-navy-950"
            aria-label={`Conocer ${service.name}`}
          >
            Ver área
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          {!expandable ? (
            <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-steel-500">
              {service.capabilities.length} capacidades
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
