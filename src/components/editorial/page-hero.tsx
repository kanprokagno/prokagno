import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumb?: ReactNode;
  image?: { src: string; alt: string };
  actions?: ReactNode;
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  image,
  actions,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("site-page-hero", className)}>
      <div className="site-container site-page-hero__inner">
        <div className="site-page-hero__copy">
          {breadcrumb ? (
            <div className="mb-5 text-xs text-muted-foreground">{breadcrumb}</div>
          ) : null}
          {eyebrow ? <p className="site-eyebrow">{eyebrow}</p> : null}
          <h1 className="site-page-hero__title">{title}</h1>
          {description ? <p className="site-page-hero__description">{description}</p> : null}
          {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        {image ? (
          <div className="site-page-hero__media aspect-[4/3]">
            <img src={image.src} alt={image.alt} loading="eager" decoding="async" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
