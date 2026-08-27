import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "flex items-center gap-3 text-[11px] font-medium tracking-[0.4em] uppercase",
          align === "center" && "justify-center",
          dark ? "text-gold-light" : "text-gold-deep"
        )}
      >
        <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />
        {eyebrow}
        <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />
      </p>
      <h2
        className={cn(
          "mt-5 font-serif text-4xl leading-[1.12] text-balance md:text-5xl",
          dark ? "text-ivory" : "text-charcoal"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-[15px] leading-relaxed md:text-base",
            dark ? "text-ivory/65" : "text-taupe"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
