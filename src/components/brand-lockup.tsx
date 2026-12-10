import { cn } from "@/lib/utils";
import { siteAssets } from "@/lib/site-assets";

interface BrandLockupProps {
  className?: string;
  /** `light` renders the lockup for dark surfaces such as the footer. */
  tone?: "default" | "light";
  size?: "default" | "lg";
}

export function BrandLockup({ className, tone = "default", size = "default" }: BrandLockupProps) {
  return (
    <span
      className={cn(
        "brand-lockup",
        tone === "light" && "brand-lockup--on-dark",
        size === "lg" && "brand-lockup--lg",
        className,
      )}
    >
      <img
        className="brand-lockup__logo brand-lockup__logo--full"
        src={siteAssets.logoFull}
        alt=""
        width={1200}
        height={468}
        decoding="async"
      />
      <img
        className="brand-lockup__logo brand-lockup__logo--light"
        src={siteAssets.logoLight}
        alt=""
        width={1200}
        height={468}
        decoding="async"
      />
    </span>
  );
}
