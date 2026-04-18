"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button, Card, TextField, cn } from "@/components/ui";
import type { UserRole } from "@/lib/types";

function coerceEmail(raw: string) {
  const s = raw.trim();
  if (!s) return `user${Math.floor(Math.random() * 1e6)}@rootex.local`;
  if (s.includes("@")) return s;
  return `${s.replace(/\s+/g, "")}@rootex.local`;
}

export default function RegisterByRolePage() {
  const params = useParams<{ role: string }>();
  const role = (params.role as UserRole) ?? "farmer";
  const router = useRouter();
  const { signUp, updateRole, updateProfile, updateUserDoc } = useAuth();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Shared
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Farmer fields
  const [inn, setInn] = useState("");
  const [city, setCity] = useState("");
  const [village, setVillage] = useState("");
  const [zip, setZip] = useState("");
  const [hectares, setHectares] = useState("");
  const [crops, setCrops] = useState<string[]>([]);

  // Buyer fields
  const [companyName, setCompanyName] = useState("");
  const [position, setPosition] = useState("");
  const [cities, setCities] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [license, setLicense] = useState("");

  // Logistics fields
  const [countries, setCountries] = useState("");
  const [transportType, setTransportType] = useState("");

  const cropsOptions = useMemo(
    () => ["Зерновые", "Овощи", "Фрукты", "Бобовые", "Кормовые", "Теплица"],
    []
  );

  const title =
    role === "buyer" ? "Регистрация покупателя" : role === "logistics" ? "Регистрация логиста" : "Регистрация фермера";

  const subtitle =
    role === "buyer"
      ? "Заполните данные компании (можно любые значения)"
      : role === "logistics"
        ? "Укажите географию и тип перевозки (можно любые значения)"
        : "Укажите информацию о хозяйстве (можно любые значения)";

  return (
    <div className="relative min-h-[100dvh] bg-[var(--rx-neutral)]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,78,59,0.92) 0%, rgba(6,78,59,0.72) 40%, rgba(248,248,255,1) 100%)",
        }}
      />

      <div className="relative px-4 pt-10 pb-10">
        <div className="rx-container">
          <div className="flex items-center justify-center">
            <Image src="/rootex-logo.png" alt="Rootex" width={180} height={180} priority />
          </div>

          <div className="mt-4 text-center text-white">
            <div className="text-xl font-extrabold tracking-tight">{title}</div>
            <div className="mt-1 text-sm text-white/90">{subtitle}</div>
          </div>

          <div className="mt-6">
            <Card>
              <div className="space-y-3">
                <TextField label="ФИО" placeholder="Любое значение" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                <TextField label="Номер" placeholder="Любое значение" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <TextField label="Email (если есть)" placeholder="Можно без @" value={email} onChange={(e) => setEmail(e.target.value)} />
                <TextField label="Пароль" placeholder="Любой" value={password} onChange={(e) => setPassword(e.target.value)} />

                {role === "farmer" ? (
                  <>
                    <div className="h-px w-full bg-black/10" />
                    <TextField label="ИНН" placeholder="Любое значение" value={inn} onChange={(e) => setInn(e.target.value)} />
                    <TextField label="Город" placeholder="Любое значение" value={city} onChange={(e) => setCity(e.target.value)} />
                    <TextField label="Село" placeholder="Любое значение" value={village} onChange={(e) => setVillage(e.target.value)} />
                    <TextField label="Индекс" placeholder="Любое значение" value={zip} onChange={(e) => setZip(e.target.value)} />
                    <TextField label="Гектаров" placeholder="Любое число" value={hectares} onChange={(e) => setHectares(e.target.value)} />
                    <div>
                      <div className="mb-1 text-xs font-semibold text-slate-700">Что выращиваете</div>
                      <div className="flex flex-wrap gap-2">
                        {cropsOptions.map((o) => {
                          const on = crops.includes(o);
                          return (
                            <button
                              key={o}
                              type="button"
                              className={cn(
                                "rounded-full px-3 py-2 text-xs font-extrabold",
                                on ? "bg-[var(--rx-primary)] text-white" : "bg-black/5 text-slate-700"
                              )}
                              onClick={() =>
                                setCrops((prev) => (prev.includes(o) ? prev.filter((x) => x !== o) : [...prev, o]))
                              }
                            >
                              {o}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : null}

                {role === "buyer" ? (
                  <>
                    <div className="h-px w-full bg-black/10" />
                    <TextField label="Название компании" placeholder="Любое значение" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
                    <TextField label="Должность" placeholder="Любое значение" value={position} onChange={(e) => setPosition(e.target.value)} />
                    <TextField label="Город(а)" placeholder="Любое значение" value={cities} onChange={(e) => setCities(e.target.value)} />
                    <TextField label="Тип бизнеса" placeholder="Любое значение" value={businessType} onChange={(e) => setBusinessType(e.target.value)} />
                    <TextField label="Документ / лицензия" placeholder="Любое значение" value={license} onChange={(e) => setLicense(e.target.value)} />
                  </>
                ) : null}

                {role === "logistics" ? (
                  <>
                    <div className="h-px w-full bg-black/10" />
                    <TextField label="Должность" placeholder="Любое значение" value={position} onChange={(e) => setPosition(e.target.value)} />
                    <TextField label="Города / страны" placeholder="Любое значение" value={countries} onChange={(e) => setCountries(e.target.value)} />
                    <TextField label="Тип перевозки" placeholder="Любое значение" value={transportType} onChange={(e) => setTransportType(e.target.value)} />
                    <TextField label="Документ / лицензия" placeholder="Любое значение" value={license} onChange={(e) => setLicense(e.target.value)} />
                  </>
                ) : null}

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
                      // Firebase требует валидный email → “смягчаем” ввод
                      const realEmail = coerceEmail(email);
                      const realPassword = password || "123456";

                      await signUp(realEmail, realPassword);
                      await updateRole(role);

                      const address =
                        role === "farmer"
                          ? [city, village, zip].filter(Boolean).join(", ")
                          : role === "buyer"
                            ? cities
                            : countries;

                      const extra =
                        role === "farmer"
                          ? {
                              inn,
                              phone,
                              city,
                              village,
                              zip,
                              hectares,
                              crops,
                            }
                          : role === "buyer"
                            ? {
                                companyName,
                                position,
                                cities,
                                businessType,
                                license,
                                phone,
                              }
                            : {
                                position,
                                countries,
                                transportType,
                                license,
                                phone,
                              };

                      await updateProfile({
                        name: fullName || "Rootex user",
                        address: address || "—",
                        // Store extra as “avatarUrl” placeholder is not ideal, but we keep schema minimal for MVP.
                      });

                      await updateUserDoc(extra);

                      if (role === "buyer") router.replace("/buyer/home");
                      else if (role === "logistics") router.replace("/in-development");
                      else router.replace("/farmer/home");
                    } catch (e) {
                      setError((e as Error).message);
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  {busy ? "Создаём…" : "Создать аккаунт"}
                </Button>

                <div className="text-center text-sm text-slate-600">
                  Уже есть аккаунт?{" "}
                  <a className="font-bold text-[var(--rx-primary)] hover:underline" href="/login">
                    Войти
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

