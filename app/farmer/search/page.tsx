"use client";

import { useState } from "react";
import { Card, Pill, cn } from "@/components/ui";
import { EmptyState } from "@/components/EmptyState";
import { demoCompanies, demoFarmers, demoLogistics } from "@/lib/demo";

const tabs = ["Фермеры", "Компании", "Логистика"] as const;
type Tab = (typeof tabs)[number];

export default function FarmerSearchPage() {
  const [tab, setTab] = useState<Tab>("Фермеры");

  return (
    <div className="space-y-3">
      <Card title="Поиск">
        <div className="flex gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "flex-1 rounded-full px-3 py-2 text-xs font-extrabold",
                tab === t
                  ? "bg-[var(--rx-primary)] text-white"
                  : "bg-black/5 text-slate-700"
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-3 text-sm text-slate-600">
          Пока это демо‑поиск: ниже показаны примеры кыргызских фермеров/компаний/логистов.
        </div>
      </Card>

      {tab === "Фермеры" ? (
        <div className="space-y-3">
          {demoFarmers.map((f) => (
            <Card key={f.name} title={f.name} right={<Pill>{f.region}</Pill>}>
              <div className="text-sm text-slate-600">
                Группы: <span className="font-semibold text-slate-800">{f.groups.join(", ")}</span>
              </div>
              <div className="mt-2 text-sm text-slate-600">
                Продукты: <span className="font-semibold text-slate-800">{f.products.join(", ")}</span>
              </div>
              <div className="mt-3 text-xs text-slate-500">
                (MVP) Переход в профиль и “написать” добавим следующим шагом.
              </div>
            </Card>
          ))}
        </div>
      ) : tab === "Компании" ? (
        <div className="space-y-3">
          {demoCompanies.map((c) => (
            <Card key={c.name} title={c.name} right={<Pill tone="primary">{c.type}</Pill>}>
              <div className="text-sm text-slate-600">
                Города: <span className="font-semibold text-slate-800">{c.cities.join(", ")}</span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {demoLogistics.map((l) => (
            <Card key={l.name} title={l.name} right={<Pill tone="tertiary">{l.transport}</Pill>}>
              <div className="text-sm text-slate-600">{l.coverage}</div>
              <div className="mt-2 text-sm font-semibold text-slate-800">{l.phone}</div>
              <div className="mt-3 text-xs text-slate-500">
                (MVP) Создание объявления для логистов и рассылка по району — добавим позже.
              </div>
            </Card>
          ))}
        </div>
      )}

      <Card>
        <div className="flex items-center justify-between">
          <div className="text-sm font-bold">Фильтры</div>
          <Pill>Скоро</Pill>
        </div>
        <div className="mt-2 text-sm text-slate-600">
          Район, категория, объём, подтверждённые аккаунты.
        </div>
      </Card>
    </div>
  );
}

