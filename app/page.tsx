"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function Home() {
  const router = useRouter();
  const { user, userDoc, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/onboarding");
      return;
    }
    const role = userDoc?.role ?? "farmer";
    router.replace(role === "buyer" ? "/buyer/home" : "/farmer/home");
  }, [loading, router, user, userDoc?.role]);

  return (
    <div className="flex flex-1 items-center justify-center px-4">
      <div className="rx-card rx-shadow w-full rx-container p-6 text-center">
        <div className="text-sm text-slate-600">Загрузка Rootex…</div>
      </div>
    </div>
  );
}
