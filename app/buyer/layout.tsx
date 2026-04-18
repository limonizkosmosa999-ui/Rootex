"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BottomNav } from "@/components/BottomNav";
import { HeaderActions } from "@/components/HeaderActions";
import { useAuth } from "@/lib/auth-context";

const items = [
  { href: "/buyer/home", label: "Главная" },
  { href: "/buyer/logistics", label: "Логистика" },
  { href: "/buyer/create-request", label: "Плюс" },
  { href: "/buyer/messages", label: "Сообщения" },
  { href: "/buyer/profile", label: "Аккаунт" },
];

export default function BuyerLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, userDoc, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (userDoc?.role === "farmer") router.replace("/farmer/home");
  }, [loading, router, user, userDoc?.role]);

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-white/85 backdrop-blur">
        <div className="rx-container flex items-center justify-between px-4 py-3">
          <div>
            <div className="text-sm font-extrabold text-[var(--rx-primary)]">Rootex</div>
            <div className="text-[11px] font-semibold text-slate-600">Кабинет покупателя</div>
          </div>
          <HeaderActions base="buyer" />
        </div>
      </header>

      <main className="flex-1 px-4 py-4 pb-28">
        <div className="rx-container">{children}</div>
      </main>

      <BottomNav items={items} />
    </div>
  );
}

