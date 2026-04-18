"use client";

import { cn } from "@/components/ui";

export function EmptyState({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("rx-card p-5 text-center", className)}>
      <div className="text-sm font-extrabold">{title}</div>
      {description ? (
        <div className="mt-1 text-sm text-slate-600">{description}</div>
      ) : null}
    </div>
  );
}

