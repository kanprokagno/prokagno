import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface StatProps {
  value: ReactNode;
  label: string;
  className?: string;
}

export function Stat({ value, label, className }: StatProps) {
  return (
    <div className={cn("site-stat", className)}>
      <span className="site-stat__value">{value}</span>
      <span className="site-stat__label">{label}</span>
    </div>
  );
}
