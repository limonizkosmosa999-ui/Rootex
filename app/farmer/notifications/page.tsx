"use client";

import { Card, Pill } from "@/components/ui";

const samples = [
  {
    title: "Новый запрос по вашим категориям",
    body: "Покупатель ищет картофель 1000 кг — Чуйская область.",
    when: "10 мин назад",
  },
  {
    title: "Новый запрос рядом",
    body: "Запрос на томаты 300 кг — Ош.",
    when: "2 часа назад",
  },
  {
    title: "Сохранённое обновлено",
    body: "В сохранённых появились новые предложения по зерновым.",
    when: "вчера",
  },
];

export default function FarmerNotificationsPage() {
  return (
    <div className="space-y-3">
      <Card title="Уведомления" right={<Pill tone="primary">Примеры</Pill>}>
        <div className="text-sm text-slate-600">
          В MVP здесь показываем примеры. Позже подключим реальную логику по категориям и району.
        </div>
      </Card>

      <div className="space-y-3">
        {samples.map((n) => (
          <Card key={n.title} title={n.title} right={<div className="text-xs text-slate-500">{n.when}</div>}>
            <div className="text-sm text-slate-700">{n.body}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

