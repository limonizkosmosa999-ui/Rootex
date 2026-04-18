"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, Pill } from "@/components/ui";

export default function InDevelopmentPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center px-4 py-10">
      <div className="rx-container w-full space-y-3">
        <div className="flex items-center justify-center">
          <Image src="/rootex-logo.png" alt="Rootex" width={180} height={180} priority />
        </div>
        <Card title="Раздел в разработке" right={<Pill tone="tertiary">Soon</Pill>}>
          <div className="text-sm text-slate-600">
            Аккаунт логиста пока в разработке. Попробуйте пока зайти как фермер или покупатель.
          </div>
          <div className="mt-4 flex gap-2">
            <Link
              href="/register/farmer"
              className="flex-1 rounded-full bg-[var(--rx-primary)] px-4 py-3 text-center text-sm font-extrabold text-white"
            >
              Я фермер
            </Link>
            <Link
              href="/register/buyer"
              className="flex-1 rounded-full bg-[var(--rx-secondary)] px-4 py-3 text-center text-sm font-extrabold text-slate-900"
            >
              Я покупатель
            </Link>
          </div>
        </Card>
        <div className="text-center text-sm text-slate-600">
          <Link href="/onboarding" className="font-bold text-[var(--rx-primary)] hover:underline">
            Назад
          </Link>
        </div>
      </div>
    </div>
  );
}

