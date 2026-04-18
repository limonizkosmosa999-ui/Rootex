"use client";

import { useState } from "react";
import { Card, Pill } from "@/components/ui";

export default function FarmerSettingsPage() {
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(false);

  return (
    <div className="space-y-3">
      <Card title="Настройки" right={<Pill>МVP</Pill>}>
        <div className="text-sm text-slate-600">
          Это базовые настройки-заглушки. Дальше можно добавить подтверждение аккаунта, документы и безопасность.
        </div>
      </Card>

      <Card title="Уведомления">
        <div className="space-y-3 text-sm">
          <label className="flex items-center justify-between rounded-2xl bg-black/5 px-4 py-3">
            <span className="font-semibold text-slate-700">Push уведомления</span>
            <input type="checkbox" checked={push} onChange={(e) => setPush(e.target.checked)} />
          </label>
          <label className="flex items-center justify-between rounded-2xl bg-black/5 px-4 py-3">
            <span className="font-semibold text-slate-700">Email уведомления</span>
            <input type="checkbox" checked={email} onChange={(e) => setEmail(e.target.checked)} />
          </label>
        </div>
      </Card>
    </div>
  );
}

