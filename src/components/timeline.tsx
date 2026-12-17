"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

type TimelineProps = {
  items: readonly TimelineItem[];
  className?: string;
};

export function Timeline({ items, className }: TimelineProps) {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <ol ref={ref} className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[0.55rem] top-2 w-px bg-navy-950/15 sm:left-[calc(5.5rem+1px)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY }}
        className="timeline-progress absolute bottom-2 left-[0.55rem] top-2 w-px origin-top bg-amber-500 sm:left-[calc(5.5rem+1px)]"
      />
      {items.map((item, index) => (
        <motion.li
          key={item.year}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: reduced ? 0 : 0.5,
            delay: reduced ? 0 : Math.min(index * 0.05, 0.2),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative grid gap-3 pb-10 pl-10 sm:grid-cols-[7rem_1fr] sm:gap-8 sm:pl-0"
        >
          <div className="sm:pr-6 sm:text-right">
            <span className="font-mono text-sm font-medium tracking-[0.08em] text-amber-600">
              {item.year}
            </span>
          </div>
          <div className="absolute left-0 top-1 h-[1.15rem] w-[1.15rem] border-2 border-navy-950/20 bg-white sm:left-[calc(5.5rem-0.45rem)]">
            <span className="absolute inset-[3px] bg-amber-500" aria-hidden="true" />
          </div>
          <div className="border-b border-navy-950/10 pb-8 sm:pb-10">
            <h3 className="font-display text-2xl font-semibold uppercase leading-none tracking-tight text-navy-950 sm:text-3xl">
              {item.title}
            </h3>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-graphite-700">
              {item.description}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
