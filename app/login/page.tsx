"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button, Card, TextField } from "@/components/ui";

export default function LoginPage() {
  const router = useRouter();
  const { signIn, updateRole } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function coerceEmail(raw: string) {
    const s = raw.trim();
    if (!s) return `user${Math.floor(Math.random() * 1e6)}@rootex.local`;
    if (s.includes("@")) return s;
    return `${s.replace(/\s+/g, "")}@rootex.local`;
  }

  return (
    <div className="relative min-h-[100dvh] bg-[var(--rx-neutral)] px-4 py-10">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,78,59,0.92) 0%, rgba(6,78,59,0.72) 40%, rgba(248,248,255,1) 100%)",
        }}
      />
      <div className="relative rx-container w-full pt-2">
        <div className="mb-5 flex items-center justify-center">
          <Image src="/rootex-logo.png" alt="Rootex" width={180} height={180} priority />
        </div>

        <div className="mb-4 text-center text-white">
          <div className="text-xl font-extrabold tracking-tight">Вход</div>
          <div className="mt-1 text-sm text-white/90">Можно вводить любые данные</div>
        </div>

        <Card title="Войти в аккаунт">
          <div className="space-y-3">
            <TextField
              label="Email (можно без @)"
              placeholder="Любое значение"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label="Пароль"
              placeholder="Любой"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            ) : null}

            <Button
              className="w-full py-3"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                setError(null);
                try {
                  // По запросу: логин всегда ведёт в аккаунт фермера
                  await signIn(coerceEmail(email), password || "123456");
                  await updateRole("farmer");
                  router.replace("/farmer/home");
                } catch (e) {
                  setError((e as Error).message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              {busy ? "Входим…" : "Войти"}
            </Button>

            <div className="text-center text-sm text-slate-600">
              Нет аккаунта?{" "}
              <a className="font-bold text-[var(--rx-primary)] hover:underline" href="/onboarding">
                Регистрация
              </a>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

