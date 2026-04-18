"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BottomNav } from "@/components/BottomNav";
import { AIAgronomist } from "@/components/AIAgronomist";
import { HeaderActions } from "@/components/HeaderActions";
import { useAuth } from "@/lib/auth-context";

const items = [
  { href: "/farmer/home", label: "Главная" },
  { href: "/farmer/search", label: "Поиск" },
  { href: "/farmer/create-listing", label: "Плюс" },
  { href: "/farmer/messages", label: "Сообщения" },
  { href: "/farmer/profile", label: "Аккаунт" },
];

export default function FarmerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, userDoc, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (userDoc?.role === "buyer") router.replace("/buyer/home");
  }, [loading, router, user, userDoc?.role]);

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-white/85 backdrop-blur">
        <div className="rx-container flex items-center justify-between px-4 py-3">
          <div>
            <div className="text-sm font-extrabold text-[var(--rx-primary)]">
              Rootex
            </div>
            <div className="text-[11px] font-semibold text-slate-600">Кабинет фермера</div>
          </div>
          <HeaderActions base="farmer" />
        </div>
      </header>

      <main className="flex-1 px-4 py-4 pb-28">
        <div className="rx-container">{children}</div>
      </main>

      <BottomNav items={items} />
      <AIAgronomist />
    </div>
  );
}

