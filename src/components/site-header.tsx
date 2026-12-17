"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { mainNav, siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-navy-950 text-white">
      <div className="hidden border-b border-white/10 md:block">
        <div className="container-x flex h-8 items-center justify-between gap-6 font-mono text-[10px] uppercase tracking-[0.14em] text-steel-300">
          <p>Montaje industrial integral · Santiago, Chile</p>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.phonePrimaryHref}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone size={12} aria-hidden="true" />
              {siteConfig.phonePrimary}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail size={12} aria-hidden="true" />
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b border-white/10 bg-navy-950/95 backdrop-blur-sm transition-shadow duration-300",
          scrolled && "shadow-[0_10px_35px_rgba(0,0,0,0.28)]",
        )}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" aria-label="Génesis Montaje Industrial, ir al inicio" className="shrink-0">
            <Image
              src="/images/brand/logo-light.png"
              alt="Génesis Montaje Industrial"
              width={168}
              height={44}
              priority
              className="h-auto w-[145px] sm:w-[168px]"
            />
          </Link>

          <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative py-2 text-sm font-medium transition-colors hover:text-white",
                    active ? "text-white" : "text-white/70",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-[1px] h-px origin-left bg-amber-500 transition-transform duration-200",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link href="/contacto" className="btn btn-primary min-h-0 px-4 py-3 text-[10px]">
              Cotizar proyecto
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-amber-500 hover:text-amber-500 lg:hidden"
                aria-label="Abrir menú de navegación"
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-overlay fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm" />
              <Dialog.Content className="menu-panel fixed inset-y-0 right-0 z-50 flex w-[min(92vw,26rem)] flex-col overflow-y-auto bg-navy-950 text-white shadow-2xl outline-none">
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                  <Dialog.Title className="eyebrow text-steel-300">Menú</Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Navegación principal del sitio de Génesis Montaje Industrial
                  </Dialog.Description>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-amber-500 hover:text-amber-500"
                      aria-label="Cerrar menú"
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav aria-label="Navegación móvil" className="flex flex-col px-6 pt-2">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-white/10 py-4 font-display text-4xl font-semibold uppercase leading-none tracking-tight text-white/85 transition-colors hover:text-amber-500"
                  >
                    Inicio
                    <span className="font-mono text-[10px] tracking-[0.15em] text-steel-500">00</span>
                  </Link>
                  {mainNav.map((item, index) => {
                    const active = isActivePath(pathname, item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-baseline justify-between border-b border-white/10 py-4 font-display text-4xl font-semibold uppercase leading-none tracking-tight transition-colors hover:text-amber-500",
                          active ? "text-amber-500" : "text-white",
                        )}
                        aria-current={active ? "page" : undefined}
                      >
                        {item.label}
                        <span className="font-mono text-[10px] tracking-[0.15em] text-steel-500">
                          0{index + 1}
                        </span>
                      </Link>
                    );
                  })}
                </nav>

                <div className="px-6 pt-6">
                  <p className="eyebrow text-steel-500">Áreas de servicio</p>
                  <div className="mt-3 grid gap-2.5">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/servicios/${service.slug}`}
                        onClick={() => setOpen(false)}
                        className="text-sm text-white/75 transition-colors hover:text-amber-500"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-auto border-t border-white/10 px-6 py-6">
                  <Link
                    href="/contacto"
                    onClick={() => setOpen(false)}
                    className="btn btn-primary w-full"
                  >
                    Cotizar proyecto
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <div className="mt-5 grid gap-2 text-sm text-steel-300">
                    <a href={siteConfig.phonePrimaryHref} className="flex items-center gap-2 hover:text-white">
                      <Phone size={14} aria-hidden="true" />
                      {siteConfig.phonePrimary}
                    </a>
                    <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-white">
                      <Mail size={14} aria-hidden="true" />
                      {siteConfig.email}
                    </a>
                    <p className="flex items-start gap-2">
                      <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                      Av. Departamental 637, San Miguel, Santiago
                    </p>
                  </div>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
