"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { Lightbox, useLightbox } from "@/components/lightbox";
import { projectCategories, projects, type ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/utils";

type Filter = "Todos" | ProjectCategory;

const filters: Filter[] = ["Todos", ...projectCategories];

export function ProjectShowcase() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const visible = useMemo(
    () => (filter === "Todos" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );
  const lightboxItems = useMemo(
    () =>
      visible.map((project) => ({
        src: project.image,
        alt: project.imageAlt,
        caption: [project.title, project.client, project.location].filter(Boolean).join(" · "),
      })),
    [visible],
  );
  const lightbox = useLightbox(visible.length);

  const active = openIndex !== null ? visible[openIndex] : null;

  const step = (delta: number) => {
    setOpenIndex((index) => {
      if (index === null || visible.length === 0) return index;
      return (index + delta + visible.length) % visible.length;
    });
  };

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrar proyectos por categoría"
        className="mt-10 flex flex-wrap gap-2"
      >
        {filters.map((option) => {
          const selected = filter === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => {
                setFilter(option);
                setOpenIndex(null);
                lightbox.close();
              }}
              aria-pressed={selected}
              className={cn(
                "min-h-11 border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200",
                selected
                  ? "border-navy-950 bg-navy-950 text-white"
                  : "border-navy-950/15 bg-white text-steel-500 hover:border-navy-950/40 hover:text-navy-950",
              )}
            >
              {option}
            </button>
          );
        })}
        <span className="ml-auto self-center font-mono text-[11px] uppercase tracking-[0.14em] text-steel-500">
          {visible.length} proyectos
        </span>
      </div>

      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <motion.article
              key={project.slug}
              layout
              initial={reduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group flex h-full flex-col border border-navy-950/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="absolute inset-0 z-10 cursor-pointer"
                  aria-label={`Ver ficha de ${project.title}`}
                />
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent"
                  aria-hidden="true"
                />
                <span className="pointer-events-none absolute left-4 top-4 border border-white/25 bg-navy-950/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="pointer-events-none absolute right-4 top-4 border border-white/20 bg-navy-950/75 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                  Imagen referencial
                </span>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  {project.client ? (
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-500">
                      {project.client}
                    </p>
                  ) : null}
                  <h3 className="mt-1.5 font-display text-2xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-[1.7rem]">
                    {project.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel-500">
                  {project.location ?? "Chile"}
                </p>
                {project.scope.length > 0 ? (
                  <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-graphite-700">
                    {project.scope.join(" · ")}
                  </p>
                ) : (
                  <p className="mt-2.5 text-[13px] leading-relaxed text-graphite-700">
                    Montaje industrial ejecutado por Génesis.
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start font-mono text-[10px] uppercase tracking-[0.14em] text-navy-950 transition-colors hover:text-amber-600"
                >
                  Ver ficha
                  <ChevronRight size={13} aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <Dialog.Root
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setOpenIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[90] bg-navy-950/95 backdrop-blur-sm" />
          <Dialog.Content
            className="fixed inset-0 z-[91] flex flex-col outline-none"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") step(1);
              if (event.key === "ArrowLeft") step(-1);
            }}
          >
            <Dialog.Title className="sr-only">
              {active ? `Ficha de ${active.title}` : "Ficha de proyecto"}
            </Dialog.Title>
            <Dialog.Description className="sr-only">
              Detalle del proyecto: cliente, ubicación y alcance.
            </Dialog.Description>

            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel-300">
                {openIndex !== null
                  ? `${String(openIndex + 1).padStart(2, "0")} / ${String(visible.length).padStart(2, "0")}`
                  : ""}
              </p>
              <Dialog.Close className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-amber-500 hover:text-amber-500">
                <X size={18} aria-hidden="true" />
                <span className="sr-only">Cerrar</span>
              </Dialog.Close>
            </div>

            {active ? (
              <div className="min-h-0 flex-1 overflow-y-auto">
                <div className="mx-auto grid w-full max-w-6xl gap-0 lg:grid-cols-2">
                  <div className="relative min-h-[16rem] bg-navy-900 lg:min-h-[30rem]">
                    <Image
                      src={active.image}
                      alt={active.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                      priority
                    />
                    <button
                      type="button"
                      onClick={() => lightbox.open(openIndex ?? 0)}
                      aria-label={`Ampliar fotografía representativa de ${active.title}`}
                      className="absolute inset-0 z-10 flex items-end justify-between gap-3 p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500 focus-visible:outline-offset-[-4px]"
                    >
                      <span className="border border-amber-500/60 bg-navy-950/85 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-amber-500 backdrop-blur-sm transition-colors hover:bg-navy-950">
                        Ampliar fotografía
                      </span>
                      <span className="border border-white/20 bg-navy-950/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                        Imagen representativa
                      </span>
                    </button>
                  </div>
                  <div className="flex flex-col justify-center px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">
                      {active.category}
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-4xl">
                      {active.title}
                    </h2>
                    <dl className="mt-6 grid gap-3 border-t border-white/15 pt-5 text-sm">
                      {active.client ? (
                        <div className="flex gap-3">
                          <dt className="w-24 shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-steel-500">
                            Cliente
                          </dt>
                          <dd className="text-white">{active.client}</dd>
                        </div>
                      ) : null}
                      <div className="flex gap-3">
                        <dt className="w-24 shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-steel-500">
                          Ubicación
                        </dt>
                        <dd className="flex items-center gap-1.5 text-white">
                          <MapPin size={14} className="text-amber-500" aria-hidden="true" />
                          {active.location ?? "Chile"}
                        </dd>
                      </div>
                    </dl>
                    {active.scope.length > 0 ? (
                      <div className="mt-6 border-t border-white/15 pt-5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel-500">
                          Alcance
                        </p>
                        <ul className="mt-3 grid gap-2">
                          {active.scope.map((item) => (
                            <li key={item} className="flex gap-3 text-sm leading-relaxed text-steel-300">
                              <span className="mt-[0.45rem] h-1 w-1 shrink-0 bg-amber-500" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">
                      Fuente: Proyectos Destacados · genesismi.cl
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => step(-1)}
                className="flex h-11 items-center gap-2 border border-white/20 px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:border-amber-500 hover:text-amber-500"
              >
                <ChevronLeft size={16} aria-hidden="true" />
                Anterior
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="flex h-11 items-center gap-2 border border-white/20 px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:border-amber-500 hover:text-amber-500"
              >
                Siguiente
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <Lightbox
        items={lightboxItems}
        index={lightbox.index}
        onClose={lightbox.close}
        onNext={lightbox.next}
        onPrev={lightbox.prev}
      />
    </div>
  );
}
