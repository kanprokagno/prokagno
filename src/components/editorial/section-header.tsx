import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  titleClassName?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  as: Heading = "h2",
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "site-section-heading",
        align === "center" && "site-section-heading--center",
        className,
      )}
    >
      {eyebrow ? <p className="site-eyebrow">{eyebrow}</p> : null}
      <Heading
        className={cn(
          "mt-3 font-display text-3xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]",
          titleClassName,
        )}
      >
        {title}
      </Heading>
      <div className="site-rule" />
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
