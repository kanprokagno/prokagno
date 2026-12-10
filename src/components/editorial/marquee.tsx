import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  const loop = [...items, ...items];

  return (
    <div className={cn("site-marquee", className)}>
      <div className="site-marquee__track" aria-hidden="true">
        {loop.map((item, index) => (
          <span className="site-marquee__item" key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
