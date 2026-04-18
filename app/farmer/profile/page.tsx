"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onSnapshot, collection, orderBy, query, where } from "firebase/firestore";
import { useAuth } from "@/lib/auth-context";
import { db } from "@/lib/firebase";
import type { ListingDoc, UserRole } from "@/lib/types";
import { formatWhen } from "@/lib/time";
import { Button, Card, Pill, TextField, cn } from "@/components/ui";
import { EmptyState } from "@/components/EmptyState";

type ListingRow = { id: string } & ListingDoc;

const roles: UserRole[] = ["farmer", "buyer", "logistics"];

export default function FarmerProfilePage() {
  const router = useRouter();
  const { user, userDoc, updateProfile, updateRole, signOut } = useAuth();
  const [name, setName] = useState(userDoc?.name ?? "");
  const [address, setAddress] = useState(userDoc?.address ?? "");
  const [busy, setBusy] = useState(false);
  const [listings, setListings] = useState<ListingRow[]>([]);

  useEffect(() => {
    setName(userDoc?.name ?? "");
    setAddress(userDoc?.address ?? "");
  }, [userDoc?.address, userDoc?.name]);

  useEffect(() => {
    if (!user?.uid) return;
    const q = query(
      collection(db, "listings"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setListings(snap.docs.map((d) => ({ id: d.id, ...(d.data() as ListingDoc) })));
    });
    return () => unsub();
  }, [user?.uid]);

  return (
    <div className="space-y-3">
      <Card title="Profile" right={<Pill tone="primary">{userDoc?.role ?? "—"}</Pill>}>
        <div className="space-y-3">
          <div className="text-sm text-slate-600">
            Вы вошли как <span className="font-semibold">{user?.email ?? ""}</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {roles.map((r) => (
              <button
                key={r}
                type="button"
                className={cn(
                  "rounded-full px-3 py-2 text-xs font-extrabold",
                  userDoc?.role === r
                    ? "bg-[var(--rx-primary)] text-white"
                    : "bg-black/5 text-slate-700"
                )}
                onClick={async () => {
                  setBusy(true);
                  try {
                    await updateRole(r);
                    if (r === "buyer") router.replace("/buyer/home");
                    if (r === "logistics") alert("Logistics is in development.");
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                {r}
              </button>
            ))}
          </div>

          <TextField
            label="Имя"
            placeholder="Любое значение"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label="Адрес"
            placeholder="Любое значение"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <Button
            className="w-full py-3"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await updateProfile({ name: name.trim(), address: address.trim() });
                alert("Сохранено");
              } finally {
                setBusy(false);
              }
            }}
          >
            Сохранить профиль
          </Button>

          <Button
            variant="ghost"
            className="w-full py-3"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await signOut();
                router.replace("/login");
              } finally {
                setBusy(false);
              }
            }}
          >
            Выйти
          </Button>
        </div>
      </Card>

      <Card title="Ваши объявления" right={<Pill>{listings.length}</Pill>}>
        <div className="text-sm text-slate-600">Ваши объявления из Firestore `listings`.</div>
      </Card>

      {listings.length === 0 ? (
        <EmptyState title="Пока нет объявлений" description="Создайте объявление во вкладке “Плюс”." />
      ) : null}

      <div className="space-y-3">
        {listings.map((l) => (
          <Card
            key={l.id}
            title={l.name}
            right={<div className="text-xs text-slate-500">{formatWhen(l.createdAt as any)}</div>}
          >
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div>
                <div className="text-xs font-semibold text-slate-500">Price</div>
                <div className="font-bold">{l.price}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500">Qty</div>
                <div className="font-bold">{l.quantity}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500">Category</div>
                <div className="font-bold">{l.category}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

