"use client";

import { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

type ParallaxImageProps = Omit<ImageProps, "className"> & {
  className?: string;
  imageClassName?: string;
  amount?: number;
};

export function ParallaxImage({
  className,
  imageClassName,
  amount,
  alt,
  ...props
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-(amount ?? 6)}%`, `${amount ?? 6}%`],
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-navy-900", className)}>
      <motion.div
        className="motion-parallax absolute inset-x-0 top-[-8%] h-[116%]"
        style={{ y }}
      >
        <Image {...props} alt={alt} fill sizes={props.sizes} className={cn("object-cover", imageClassName)} />
      </motion.div>
    </div>
  );
}
