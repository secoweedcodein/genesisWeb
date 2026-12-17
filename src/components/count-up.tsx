"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

type CountUpProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
};

export function CountUp({
  value,
  suffix = "",
  prefix = "",
  duration = 1.6,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString("es-CL")}
      {suffix}
    </span>
  );
}

function parseRaw(raw: string): { value: number; suffix: string; prefix: string } {
  const match = raw.trim().match(/^([^0-9]*)(\d[\d.]*)(.*)$/);
  if (!match) return { value: 0, suffix: "", prefix: "" };
  const numeric = Number(match[2].replace(/\./g, ""));
  if (Number.isNaN(numeric)) return { value: 0, suffix: "", prefix: "" };
  return { value: numeric, prefix: match[1] ?? "", suffix: match[3] ?? "" };
}

export function StatNumber({ raw, className }: { raw: string; className?: string }) {
  const { value, suffix, prefix } = parseRaw(raw);
  if (value === 0) {
    return <span className={className}>{raw}</span>;
  }
  return <CountUp value={value} suffix={suffix} prefix={prefix} className={className} />;
}
