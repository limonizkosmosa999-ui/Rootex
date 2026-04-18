"use client";

import { useEffect, useState } from "react";
import { collection, doc, getDoc, onSnapshot, orderBy, query, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import type { ListingDoc } from "@/lib/types";
import { formatWhen } from "@/lib/time";
import { Button, Card, Pill } from "@/components/ui";
import { EmptyState } from "@/components/EmptyState";
import { demoListings } from "@/lib/demo";

type ListingRow = { id: string } & ListingDoc;

export default function BuyerHomePage() {
  const [rows, setRows] = useState<ListingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, "listings"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setRows(snap.docs.map((d) => ({ id: d.id, ...(d.data() as ListingDoc) })));
        setLoading(false);
      },
      () => setLoading(false)
    );
    return () => unsub();
  }, []);

  return (
    <div className="space-y-3">
      <Card title="Публикации фермеров" right={<Pill tone="primary">{loading ? "Загрузка…" : `${rows.length}`}</Pill>}>
        <div className="text-sm text-slate-600">
          Лента предложений из маркетплейса. Если база пустая — покажем демо‑примеры.
        </div>
      </Card>

      {!loading && rows.length === 0 ? (
        <Card title="Демо‑публикации" right={<Pill tone="primary">KG</Pill>}>
          <div className="text-sm text-slate-600">Примеры предложений фермеров из Кыргызстана.</div>
        </Card>
      ) : null}

      <div className="space-y-3">
        {(!loading && rows.length === 0 ? (demoListings as any[]) : (rows as any[])).map((l) => (
          <Card
            key={l.id}
            title={l.name}
            right={<div className="text-xs text-slate-500">{l.createdAtLabel ?? formatWhen(l.createdAt as any)}</div>}
          >
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div>
                <div className="text-xs font-semibold text-slate-500">Цена</div>
                <div className="font-bold">{l.price}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500">Кол-во</div>
                <div className="font-bold">{l.quantity}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500">Категория</div>
                <div className="font-bold">{l.category}</div>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button
                variant="secondary"
                className="flex-1"
                disabled={busyId === l.id || String(l.id).startsWith("demo_")}
                onClick={async () => {
                  const u = auth.currentUser;
                  if (!u) return;
                  setBusyId(l.id);
                  try {
                    await setDoc(
                      doc(db, "messages", `${Date.now()}_${u.uid}`),
                      {
                        userId: u.uid,
                        toUserId: l.userId,
                        text: `Hi! I’m interested in "${l.name}". Can you share availability and delivery options?`,
                        createdAt: serverTimestamp(),
                      },
                      { merge: true }
                    );
                    alert("Чат начат. Откройте Сообщения.");
                  } finally {
                    setBusyId(null);
                  }
                }}
              >
                Написать
              </Button>

              <Button
                variant="ghost"
                className="flex-1"
                disabled={busyId === `save_${l.id}` || String(l.id).startsWith("demo_")}
                onClick={async () => {
                  const u = auth.currentUser;
                  if (!u) return;
                  setBusyId(`save_${l.id}`);
                  try {
                    const id = `${u.uid}_listing_${l.id}`;
                    const ref = doc(db, "saved", id);
                    const existing = await getDoc(ref);
                    await setDoc(
                      ref,
                      {
                        userId: u.uid,
                        kind: "listing",
                        targetId: l.id,
                        active: !existing.exists(),
                        updatedAt: serverTimestamp(),
                        createdAt: existing.exists() ? undefined : serverTimestamp(),
                      },
                      { merge: true }
                    );
                    alert(existing.exists() ? "Убрано из сохранённых" : "Сохранено");
                  } finally {
                    setBusyId(null);
                  }
                }}
              >
                Сохранить
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

