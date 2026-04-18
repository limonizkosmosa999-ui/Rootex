"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import type { UserRole } from "@/lib/types";
import { Button, Card, Pill, TextField, cn } from "@/components/ui";

const roles: UserRole[] = ["buyer", "farmer", "logistics"];

export default function BuyerProfilePage() {
  const router = useRouter();
  const { user, userDoc, updateProfile, updateRole, signOut } = useAuth();
  const [name, setName] = useState(userDoc?.name ?? "");
  const [address, setAddress] = useState(userDoc?.address ?? "");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setName(userDoc?.name ?? "");
    setAddress(userDoc?.address ?? "");
  }, [userDoc?.address, userDoc?.name]);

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
                    if (r === "farmer") router.replace("/farmer/home");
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
    </div>
  );
}

