"use client";

import { useEffect, useMemo, useState } from "react";
import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import type { MessageDoc } from "@/lib/types";
import { formatWhen } from "@/lib/time";
import { Button, Card, TextField } from "@/components/ui";
import { EmptyState } from "@/components/EmptyState";
import { demoChats } from "@/lib/demo";

type MsgRow = { id: string } & MessageDoc;

export default function BuyerMessagesPage() {
  const [rows, setRows] = useState<MsgRow[]>([]);
  const [search, setSearch] = useState("");
  const [toUserId, setToUserId] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  const uid = auth.currentUser?.uid ?? null;

  useEffect(() => {
    if (!uid) return;
    const q = query(
      collection(db, "messages"),
      where("userId", "==", uid),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setRows(snap.docs.map((d) => ({ id: d.id, ...(d.data() as MessageDoc) })));
    });
    return () => unsub();
  }, [uid]);

  const hint = useMemo(
    () => "Чаты (MVP): сообщения хранятся отдельными документами в `messages`.",
    []
  );

  return (
    <div className="space-y-3">
      <Card title="Сообщения">
        <div className="text-sm text-slate-600">{hint}</div>
      </Card>

      <Card title="Поиск">
        <TextField
          label="Искать по тексту или userId"
          placeholder="Например: tomatoes или UID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Card>

      <Card title="Отправить сообщение">
        <div className="space-y-3">
          <TextField
            label="Кому (userId)"
            placeholder="Вставьте userId получателя"
            value={toUserId}
            onChange={(e) => setToUserId(e.target.value)}
          />
          <TextField
            label="Сообщение"
            placeholder="Введите текст"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Button
            className="w-full py-3"
            disabled={busy}
            onClick={async () => {
              const u = auth.currentUser;
              if (!u) return;
              setBusy(true);
              try {
                await addDoc(collection(db, "messages"), {
                  userId: u.uid,
                  toUserId: toUserId.trim(),
                  text: text.trim(),
                  createdAt: serverTimestamp(),
                } satisfies MessageDoc);
                setText("");
                alert("Отправлено");
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy ? "Отправка…" : "Отправить"}
          </Button>
        </div>
      </Card>

      {rows.length === 0 ? (
        <Card title="Демо‑переписки" right={<div className="text-xs text-slate-500">по умолчанию</div>}>
          <div className="text-sm text-slate-600">
            Пока сообщений нет — показываем примеры переписок.
          </div>
        </Card>
      ) : null}

      <div className="space-y-3">
        {(rows.length === 0 ? (demoChats as any[]) : (rows as any[]))
          .filter((m) => {
            const q = search.trim().toLowerCase();
            if (!q) return true;
            return (
              (m.text ?? "").toLowerCase().includes(q) ||
              (m.toUserId ?? "").toLowerCase().includes(q)
            );
          })
          .map((m) => (
          <Card
            key={m.id}
            title={m.toUserId ? `Кому: ${m.toUserId}` : "Сообщение"}
            right={<div className="text-xs text-slate-500">{m.when ?? formatWhen(m.createdAt as any)}</div>}
          >
            <div className="text-sm">{m.text}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

