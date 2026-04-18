"use client";

import { useEffect, useMemo, useState } from "react";
import {
  collection,
  doc,
  getDoc,
  increment,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import type { RequestDoc } from "@/lib/types";
import { formatWhen } from "@/lib/time";
import { Button, Card, Pill, cn } from "@/components/ui";
import { EmptyState } from "@/components/EmptyState";
import { demoBuyerRequests } from "@/lib/demo";

type RequestRow = { id: string } & RequestDoc;

export default function FarmerHomePage() {
  const [rows, setRows] = useState<RequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [sort, setSort] = useState<"new" | "qty">("new");

  useEffect(() => {
    const q = query(collection(db, "requests"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setRows(snap.docs.map((d) => ({ id: d.id, ...(d.data() as RequestDoc) })));
        setLoading(false);
      },
      () => setLoading(false)
    );
    return () => unsub();
  }, []);

  const sorted = useMemo(() => {
    const cp = [...rows];
    if (sort === "qty") cp.sort((a, b) => (b.quantity ?? 0) - (a.quantity ?? 0));
    return cp;
  }, [rows, sort]);

  return (
    <div className="space-y-3">
      <Card
        title="Публикации покупателей"
        right={<Pill tone="primary">{loading ? "Загрузка…" : `${rows.length}`}</Pill>}
      >
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => setSort("new")}
            className={cn(
              "rounded-full px-3 py-2 text-xs font-extrabold",
              sort === "new"
                ? "bg-[var(--rx-primary)] text-white"
                : "bg-black/5 text-slate-700"
            )}
          >
            Новые
          </button>
          <button
            type="button"
            onClick={() => setSort("qty")}
            className={cn(
              "rounded-full px-3 py-2 text-xs font-extrabold",
              sort === "qty"
                ? "bg-[var(--rx-primary)] text-white"
                : "bg-black/5 text-slate-700"
            )}
          >
            По количеству
          </button>
        </div>
      </Card>

      {!loading && rows.length === 0 ? (
        <Card title="Демо‑публикации" right={<Pill tone="primary">KG</Pill>}>
          <div className="text-sm text-slate-600">
            Пока в базе пусто — показываем примеры запросов от покупателей из Кыргызстана.
          </div>
        </Card>
      ) : null}

      <div className="space-y-3">
        {(!loading && rows.length === 0 ? (demoBuyerRequests as any[]) : (sorted as any[])).map((r) => (
          <Card
            key={r.id}
            title={r.product}
            right={
              <div className="text-right">
                <div className="text-xs text-slate-500">{r.createdAtLabel ?? formatWhen(r.createdAt as any)}</div>
                <div className="mt-1 text-[11px] font-semibold text-slate-600">
                  Откликнулись: {(r as any).responsesCount ?? 0}
                </div>
              </div>
            }
          >
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-xs font-semibold text-slate-500">Количество</div>
                <div className="font-bold">{r.quantity}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500">Адрес</div>
                <div className="font-bold">{r.location}</div>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button
                variant="secondary"
                className="flex-1"
                disabled={busyId === r.id || String(r.id).startsWith("demo_")}
                onClick={async () => {
                  const u = auth.currentUser;
                  if (!u) return;
                  setBusyId(r.id);
                  try {
                    // MVP respond: open a message thread by sending a starter message
                    await setDoc(
                      doc(db, "messages", `${Date.now()}_${u.uid}`),
                      {
                        userId: u.uid,
                        toUserId: r.userId,
                        text: `Hi! I can supply "${r.product}" — let’s discuss details.`,
                        createdAt: serverTimestamp(),
                      },
                      { merge: true }
                    );
                    await setDoc(
                      doc(db, "requests", r.id),
                      { responsesCount: increment(1), updatedAt: serverTimestamp() },
                      { merge: true }
                    );
                    alert("Отклик отправлен. Откройте Сообщения.");
                  } finally {
                    setBusyId(null);
                  }
                }}
              >
                Откликнуться
              </Button>

              <Button
                variant="ghost"
                className="flex-1"
                disabled={busyId === `save_${r.id}` || String(r.id).startsWith("demo_")}
                onClick={async () => {
                  const u = auth.currentUser;
                  if (!u) return;
                  setBusyId(`save_${r.id}`);
                  try {
                    const id = `${u.uid}_request_${r.id}`;
                    const ref = doc(db, "saved", id);
                    const existing = await getDoc(ref);
                    await setDoc(
                      ref,
                      {
                        userId: u.uid,
                        kind: "request",
                        targetId: r.id,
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

