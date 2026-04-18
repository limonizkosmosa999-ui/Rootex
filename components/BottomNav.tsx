"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui";

export type NavItem = {
  href: string;
  label: string;
};

export function BottomNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-black/10 bg-white/90 backdrop-blur">
      <div className="rx-container flex items-center justify-between px-3 py-2">
        {items.map((it) => {
          const active = pathname === it.href;
          return (
            <Link
              key={it.href}
              href={it.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-semibold",
                active
                  ? "text-[var(--rx-primary)] bg-emerald-50"
                  : "text-slate-600 hover:bg-black/5"
              )}
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  active ? "bg-[var(--rx-secondary)]" : "bg-transparent"
                )}
              />
              <span>{it.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

