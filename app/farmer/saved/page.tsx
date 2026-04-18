"use client";

import { useEffect, useMemo, useState } from "react";
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Card, Pill } from "@/components/ui";
import { EmptyState } from "@/components/EmptyState";
import { formatWhen } from "@/lib/time";
import type { ListingDoc, RequestDoc } from "@/lib/types";

type SavedDoc = {
  userId: string;
  kind: "request" | "listing";
  targetId: string;
  active: boolean;
  updatedAt?: any;
};

type SavedRow = { id: string } & SavedDoc;

export default function FarmerSavedPage() {
  const [saved, setSaved] = useState<SavedRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [targets, setTargets] = useState<Record<string, any>>({});

  const uid = auth.currentUser?.uid ?? null;

  useEffect(() => {
    if (!uid) return;
    const q = query(
      collection(db, "saved"),
      where("userId", "==", uid),
      where("active", "==", true),
      orderBy("updatedAt", "desc")
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        setSaved(snap.docs.map((d) => ({ id: d.id, ...(d.data() as SavedDoc) })));
        setLoading(false);
      },
      () => setLoading(false)
    );
    return () => unsub();
  }, [uid]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const entries = await Promise.all(
        saved.map(async (s) => {
          const ref = doc(db, s.kind === "request" ? "requests" : "listings", s.targetId);
          const snap = await getDoc(ref);
          return [s.id, snap.exists() ? snap.data() : null] as const;
        })
      );
      if (cancelled) return;
      const next: Record<string, any> = {};
      for (const [id, data] of entries) next[id] = data;
      setTargets(next);
    }
    if (saved.length) void load();
    else setTargets({});
    return () => {
      cancelled = true;
    };
  }, [saved]);

  const count = useMemo(() => (loading ? "…" : String(saved.length)), [loading, saved.length]);

  return (
    <div className="space-y-3">
      <Card title="Сохранённые" right={<Pill tone="primary">{count}</Pill>}>
        <div className="text-sm text-slate-600">
          Здесь отображаются реальные сохранения из Firestore `saved` (active=true).
        </div>
      </Card>

      {!loading && saved.length === 0 ? (
        <EmptyState title="Пока пусто" description="Сохраняйте запросы на главной, и они появятся здесь." />
      ) : null}

      <div className="space-y-3">
        {saved.map((s) => {
          const data = targets[s.id] as RequestDoc | ListingDoc | null | undefined;
          const title =
            s.kind === "request"
              ? (data as RequestDoc | null)?.product ?? "Запрос (удалён)"
              : (data as ListingDoc | null)?.name ?? "Листинг (удалён)";

          return (
            <Card
              key={s.id}
              title={title}
              right={<div className="text-xs text-slate-500">{formatWhen(s.updatedAt as any)}</div>}
            >
              {data ? (
                s.kind === "request" ? (
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Количество</div>
                      <div className="font-bold">{(data as RequestDoc).quantity}</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Локация</div>
                      <div className="font-bold">{(data as RequestDoc).location}</div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Цена</div>
                      <div className="font-bold">{(data as ListingDoc).price}</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Кол-во</div>
                      <div className="font-bold">{(data as ListingDoc).quantity}</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Категория</div>
                      <div className="font-bold">{(data as ListingDoc).category}</div>
                    </div>
                  </div>
                )
              ) : (
                <div className="text-sm text-slate-600">Документ не найден (возможно удалён).</div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

