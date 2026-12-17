import { cn } from "@/lib/utils";

type TechGridAnimatedProps = {
  className?: string;
  tone?: "light" | "dark";
};

export function TechGridAnimated({ className, tone = "dark" }: TechGridAnimatedProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "tech-grid-animated pointer-events-none absolute inset-0",
        tone === "dark" ? "tech-grid-animated-dark" : "tech-grid-animated-light",
        className,
      )}
    />
  );
}
