"use client";

import { Card, Pill } from "@/components/ui";
import { EmptyState } from "@/components/EmptyState";

export default function BuyerLogisticsPage() {
  return (
    <div className="space-y-3">
      <Card title="Логистика" right={<Pill tone="tertiary">В разработке</Pill>}>
        <div className="text-sm text-slate-600">
          В MVP это заглушка. Здесь покупатели будут создавать объявления для логистов и получать предложения по цене.
        </div>
      </Card>
      <EmptyState
        title="Раздел логистики в разработке"
        description="Дальше: анкеты логистов, зоны доставки, расчёт стоимости и бронирование."
      />
    </div>
  );
}

