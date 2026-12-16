import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  link?: {
    href: string;
    label: string;
  };
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  link,
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className={cn("flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between", className)}>
      <div className="max-w-4xl">
        <p
          className={cn(
            "eyebrow flex items-center gap-3",
            isDark ? "text-amber-500" : "text-steel-500",
          )}
        >
          <span
            className={cn("inline-block h-px w-8", isDark ? "bg-amber-500" : "bg-navy-950")}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
        <h2
          className={cn(
            "display-1 mt-5 text-balance",
            isDark ? "text-white" : "text-navy-950",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "lead mt-5 max-w-2xl",
              isDark ? "text-steel-300" : "text-graphite-700",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {link ? (
        <Link
          href={link.href}
          className={cn("text-link shrink-0", isDark ? "text-white" : "text-navy-950")}
        >
          {link.label}
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
