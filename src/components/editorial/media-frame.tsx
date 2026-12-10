import { cn } from "@/lib/utils";
import { SmartImage } from "@/components/editorial/smart-image";

interface MediaFrameProps {
  src: string;
  alt: string;
  aspect?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function MediaFrame({
  src,
  alt,
  aspect = "4 / 3",
  className,
  imgClassName,
  priority = false,
  fallbackLabel,
}: MediaFrameProps) {
  return (
    <div className={cn("site-media-frame", className)} style={{ aspectRatio: aspect }}>
      <SmartImage
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        fallbackLabel={fallbackLabel}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}
