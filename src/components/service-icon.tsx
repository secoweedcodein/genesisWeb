import { Factory, ScanLine, Wrench, Zap } from "lucide-react";
import type { Service } from "@/content/services";

const icons = {
  electrica: Zap,
  "mecanica-piping": Wrench,
  metalmecanica: Factory,
  "tecnologia-innovacion": ScanLine,
} as const;

export function ServiceIcon({
  slug,
  className,
}: {
  slug: Service["slug"];
  className?: string;
}) {
  const Icon = icons[slug];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.7} />;
}
