"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TechGridAnimated } from "@/components/tech-grid-animated";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, image, imageAlt = "", children }: PageHeroProps) {
  const reduced = useReducedMotion();
  const rise = (delay: number, y = 18) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease: EASE },
  });

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white grain">
      {image ? (
        <>
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-35 ken-burns"
            />
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-950/55"
            aria-hidden="true"
          />
        </>
      ) : null}
      <TechGridAnimated className="opacity-70" />
      <div
        className="absolute -right-24 top-0 h-full w-px bg-white/10"
        aria-hidden="true"
      />
      <div className="container-x relative flex min-h-[23rem] flex-col justify-end pb-14 pt-20 sm:min-h-[28rem] sm:pb-20">
        <motion.p {...rise(0.05, 12)} className="eyebrow flex items-center gap-3 text-amber-500">
          <span className="inline-block h-px w-8 bg-amber-500" aria-hidden="true" />
          {eyebrow}
        </motion.p>
        <motion.h1 {...rise(0.16, 22)} className="display-1 mt-6 max-w-5xl text-balance">
          {title}
        </motion.h1>
        {description ? (
          <motion.p {...rise(0.3)} className="lead mt-6 max-w-2xl text-steel-300">
            {description}
          </motion.p>
        ) : null}
        {children ? <motion.div {...rise(0.42)}>{children}</motion.div> : null}
      </div>
    </section>
  );
}
