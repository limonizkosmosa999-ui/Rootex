"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui";

export function HeaderActions({ base }: { base: "farmer" | "buyer" }) {
  const pathname = usePathname();

  const hideOn =
    base === "farmer"
      ? ["/farmer/search", "/farmer/create-listing"]
      : ["/buyer/create-request"];

  if (hideOn.some((p) => pathname.startsWith(p))) return null;

  const prefix = base === "farmer" ? "/farmer" : "/buyer";

  const items =
    base === "farmer"
      ? [
          { href: `${prefix}/notifications`, label: "Увед" },
          { href: `${prefix}/saved`, label: "Сохр" },
          { href: `${prefix}/settings`, label: "Наст" },
        ]
      : [
          { href: `${prefix}/saved`, label: "Сохр" },
          { href: `${prefix}/settings`, label: "Наст" },
        ];

  return (
    <div className="flex items-center gap-2">
      {items.map((it) => {
        const active = pathname.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={cn(
              "rounded-full px-3 py-2 text-[11px] font-extrabold",
              active
                ? "bg-emerald-50 text-[var(--rx-primary)]"
                : "bg-black/5 text-slate-700 hover:bg-black/10"
            )}
          >
            {it.label}
          </Link>
        );
      })}
    </div>
  );
}

