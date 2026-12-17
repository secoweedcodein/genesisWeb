"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StatNumber } from "@/components/count-up";
import { TechGridAnimated } from "@/components/tech-grid-animated";
import { services } from "@/content/services";
import { stats } from "@/content/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type RiseProps = {
  delay: number;
  y?: number;
  children: React.ReactNode;
  className?: string;
};

function Rise({ delay, y = 22, children, className }: RiseProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const titleLines = ["Montaje industrial", "que mueve", "tu operación."];

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white grain">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero/hero-main.jpg"
          alt="Planta industrial con estanques de acero inoxidable"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55 ken-burns"
        />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-950/30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/45"
        aria-hidden="true"
      />
      <TechGridAnimated className="opacity-50" />

      <div className="container-x relative flex min-h-[calc(100svh-7rem)] flex-col justify-between pb-10 pt-16 sm:pb-14 sm:pt-24 lg:min-h-[43rem]">
        <div className="max-w-5xl">
          <Rise delay={0.05} y={14}>
            <p className="eyebrow flex items-center gap-3 text-amber-500">
              <span className="inline-block h-px w-8 bg-amber-500" aria-hidden="true" />
              Ingeniería y montaje industrial · Desde 2001
            </p>
          </Rise>
          <h1 className="display-hero mt-6 text-balance">
            {titleLines.map((line, index) => (
              <motion.span
                key={line}
                className={index === 1 ? "block text-amber-500" : "block"}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.75,
                  delay: reduced ? 0 : 0.16 + index * 0.14,
                  ease: EASE,
                }}
              >
                {line}
              </motion.span>
            ))}
          </h1>
          <Rise delay={0.62}>
            <p className="lead mt-6 max-w-2xl text-steel-300">
              Eléctrica, mecánica, piping y metalmecánica para plantas que no pueden detenerse.
              Un solo equipo desde el levantamiento hasta la puesta en marcha.
            </p>
          </Rise>
          <Rise delay={0.78}>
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
          </Rise>
        </div>

        <Rise delay={0.95} y={18}>
          <div className="mt-14 grid max-w-4xl gap-6 border-t border-white/15 pt-6 sm:grid-cols-3 lg:mt-12">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-4 sm:block">
                <p className="font-display text-5xl font-semibold leading-none tracking-tight text-white sm:text-6xl">
                  <StatNumber raw={stat.value} />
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
        </Rise>
      </div>

      <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-5 text-right xl:flex">
        <Rise delay={1.05} y={12}>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
            Áreas especializadas
          </p>
        </Rise>
        {services.map((service, index) => (
          <Rise key={service.slug} delay={1.15 + index * 0.09} y={12}>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                {service.shortName}
              </span>
              <span className="h-1.5 w-1.5 bg-amber-500" aria-hidden="true" />
            </div>
          </Rise>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-7 right-8 hidden flex-col items-center gap-2 lg:flex"
      >
        <span className="scroll-cue-track relative block h-10 w-px overflow-hidden bg-white/25">
          <span className="scroll-cue-dot absolute inset-x-0 top-0 block h-3 bg-amber-500" />
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">
          Desplazar
        </span>
      </div>
    </section>
  );
}
