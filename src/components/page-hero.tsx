import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, image, imageAlt = "", children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      {image ? (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-950/55"
            aria-hidden="true"
          />
        </>
      ) : null}
      <div className="tech-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -right-24 top-0 h-full w-px bg-white/10"
        aria-hidden="true"
      />
      <div className="container-x relative flex min-h-[23rem] flex-col justify-end pb-14 pt-20 sm:min-h-[28rem] sm:pb-20">
        <p className="eyebrow flex items-center gap-3 text-amber-500">
          <span className="inline-block h-px w-8 bg-amber-500" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="display-1 mt-6 max-w-5xl text-balance">{title}</h1>
        {description ? (
          <p className="lead mt-6 max-w-2xl text-steel-300">{description}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
