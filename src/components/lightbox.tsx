"use client";

import { useCallback, useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxItem = {
  src: string;
  alt: string;
  caption?: string;
};

export function useLightbox(itemCount: number) {
  const [index, setIndex] = useState<number | null>(null);

  const open = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? null : (i + 1) % itemCount)),
    [itemCount],
  );
  const prev = useCallback(
    () => setIndex((i) => (i === null ? null : (i - 1 + itemCount) % itemCount)),
    [itemCount],
  );

  return { index, open, close, next, prev };
}

type LightboxProps = {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
};

export function Lightbox({ items, index, onClose, onNext, onPrev }: LightboxProps) {
  const item = index !== null ? items[index] : null;
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || index === null || !item) return null;

  return (
    <Dialog.Root open onOpenChange={(open) => (open ? undefined : onClose())}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-navy-950/95 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed inset-0 z-[91] flex flex-col outline-none"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") onNext();
            if (event.key === "ArrowLeft") onPrev();
          }}
        >
          <Dialog.Title className="sr-only">Vista ampliada de fotografía</Dialog.Title>
          <Dialog.Description className="sr-only">
            {item.alt}. Usa las flechas izquierda y derecha para navegar y Escape para cerrar.
          </Dialog.Description>

          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel-300">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <Dialog.Close className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-amber-500 hover:text-amber-500">
              <X size={18} aria-hidden="true" />
              <span className="sr-only">Cerrar</span>
            </Dialog.Close>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-10">
            <div className="relative h-full w-full max-w-6xl">
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-4 sm:px-6">
            <button
              type="button"
              onClick={onPrev}
              className="flex h-11 items-center gap-2 border border-white/20 px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:border-amber-500 hover:text-amber-500"
            >
              <ChevronLeft size={16} aria-hidden="true" />
              Anterior
            </button>
            <p className="max-w-md text-center text-sm leading-snug text-steel-300">
              {item.caption ?? item.alt}
            </p>
            <button
              type="button"
              onClick={onNext}
              className="flex h-11 items-center gap-2 border border-white/20 px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:border-amber-500 hover:text-amber-500"
            >
              Siguiente
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
