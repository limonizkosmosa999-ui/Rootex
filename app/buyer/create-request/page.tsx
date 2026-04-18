"use client";

import { useState } from "react";
import { createRequest } from "@/lib/firestore";
import { Button, Card, TextField } from "@/components/ui";

export default function CreateRequestPage() {
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <Card title="Новое объявление (запрос)">
        <div className="space-y-3">
          <TextField
            label="Продукт"
            placeholder="Например: Картофель"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
          />
          <TextField
            label="Количество"
            inputMode="numeric"
            placeholder="Например: 1000"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <TextField
            label="Адрес / район"
            placeholder="Например: Бишкек, Свердловский р-н"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          {status ? (
            <div className="rounded-2xl border border-black/10 bg-black/5 px-4 py-3 text-sm">
              {status}
            </div>
          ) : null}

          <Button
            className="w-full py-3"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setStatus(null);
              try {
                await createRequest({
                  product: product.trim() || "Unspecified product",
                  quantity: Number(quantity || 0),
                  location: location.trim() || "Unspecified",
                });
                setProduct("");
                setQuantity("");
                setLocation("");
                setStatus("Сохранено в Firestore `requests`.");
              } catch (e) {
                setStatus((e as Error).message);
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy ? "Сохранение…" : "Сохранить"}
          </Button>
        </div>
      </Card>
    </div>
  );
}

