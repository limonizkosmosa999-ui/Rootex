"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, cn } from "@/components/ui";

const roles = [
  { key: "farmer", title: "Фермер", desc: "Продавайте продукцию и отвечайте на запросы" },
  { key: "buyer", title: "Покупатель", desc: "Создавайте запросы и находите поставщиков" },
  { key: "logistics", title: "Логист", desc: "Доставка и перевозки (в разработке)" },
] as const;

export default function OnboardingPage() {
  return (
    <div className="relative min-h-[100dvh] bg-[var(--rx-neutral)]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,78,59,0.92) 0%, rgba(6,78,59,0.72) 40%, rgba(248,248,255,1) 100%)",
        }}
      />

      <div className="relative px-4 pt-10 pb-6">
        <div className="rx-container">
          <div className="flex items-center justify-center">
            <Image
              src="/rootex-logo.png"
              alt="Rootex"
              width={220}
              height={220}
              priority
            />
          </div>

          <div className="mt-4 text-center text-white">
            <div className="text-xl font-extrabold tracking-tight">
              Цифровая агро‑экосистема Rootex
            </div>
            <div className="mt-2 text-sm text-white/90">
              Найдите партнёров, заключайте сделки и организуйте логистику быстрее и прозрачнее.
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <Card>
              <div className="text-sm font-extrabold">Кто вы?</div>
              <div className="mt-2 grid gap-2">
                {roles.map((r) => (
                  <Link
                    key={r.key}
                    href={`/register/${r.key}`}
                    className={cn(
                      "rounded-2xl border border-black/10 bg-white px-4 py-4",
                      "hover:bg-emerald-50 transition"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-extrabold text-[var(--rx-primary)]">
                          {r.title}
                        </div>
                        <div className="mt-1 text-sm text-slate-600">{r.desc}</div>
                      </div>
                      <div className="mt-1 h-8 w-8 rounded-full bg-[var(--rx-secondary)]/30" />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-4 text-center text-sm text-slate-600">
                Уже есть аккаунт?{" "}
                <Link
                  href="/login"
                  className="font-bold text-[var(--rx-primary)] hover:underline"
                >
                  Войти
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

