import { useState } from "react";

import { cn } from "@/lib/utils";

interface SmartImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> {
  src: string;
  alt: string;
  /** Short label shown inside the fallback panel if the image fails to load. */
  fallbackLabel?: string | undefined;
  fallbackClassName?: string | undefined;
}

/**
 * An `<img>` that degrades to a branded, textured panel instead of the
 * browser's broken-image glyph when an asset is unavailable.
 */
export function SmartImage({
  src,
  alt,
  className,
  fallbackLabel,
  fallbackClassName,
  ...props
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn("smart-image-fallback", className, fallbackClassName)}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      >
        <span className="smart-image-fallback__mark" aria-hidden="true" />
        <span className="smart-image-fallback__label" aria-hidden="true">
          {fallbackLabel ?? "KanProkaGno Innovation Private Limited"}
        </span>
      </div>
    );
  }

  return (
    <img src={src} alt={alt} className={className} onError={() => setFailed(true)} {...props} />
  );
}
