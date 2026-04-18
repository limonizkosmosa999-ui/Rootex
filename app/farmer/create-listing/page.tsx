"use client";

import { useState } from "react";
import { createListing } from "@/lib/firestore";
import { Button, Card, TextField } from "@/components/ui";

export default function CreateListingPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <Card title="Новое объявление">
        <div className="space-y-3">
          <TextField
            label="Название продукта"
            placeholder="Например: Картофель"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label="Цена"
            inputMode="decimal"
            placeholder="Например: 25"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <TextField
            label="Количество"
            inputMode="numeric"
            placeholder="Например: 1000"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <TextField
            label="Категория"
            placeholder="Например: Овощи"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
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
                await createListing({
                  name: name.trim() || "Unnamed product",
                  price: Number(price || 0),
                  quantity: Number(quantity || 0),
                  category: category.trim() || "Uncategorized",
                });
                setName("");
                setPrice("");
                setQuantity("");
                setCategory("");
                setStatus("Сохранено в Firestore `listings`.");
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

