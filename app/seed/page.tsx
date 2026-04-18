"use client";

import { useState } from "react";
import { addDoc, collection, serverTimestamp, setDoc, doc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Button, Card } from "@/components/ui";

export default function SeedPage() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-10">
      <div className="rx-container w-full space-y-3">
        <Card title="Seed dummy data">
          <div className="space-y-3 text-sm text-slate-600">
            <div>
              This will create a few documents in Firestore: `requests`, `listings`, and your `users/{"{uid}"}` profile.
            </div>
            {status ? (
              <div className="rounded-2xl border border-black/10 bg-black/5 px-4 py-3 text-sm">
                {status}
              </div>
            ) : null}
            <Button
              className="w-full py-3"
              disabled={busy}
              onClick={async () => {
                const u = auth.currentUser;
                if (!u) {
                  setStatus("Please login first.");
                  return;
                }
                setBusy(true);
                setStatus(null);
                try {
                  await setDoc(
                    doc(db, "users", u.uid),
                    {
                      userId: u.uid,
                      email: u.email,
                      name: "Demo User",
                      address: "Demo Address",
                      updatedAt: serverTimestamp(),
                      createdAt: serverTimestamp(),
                    },
                    { merge: true }
                  );

                  await addDoc(collection(db, "requests"), {
                    userId: u.uid,
                    product: "Potatoes",
                    quantity: 1000,
                    location: "Almaty region",
                    createdAt: serverTimestamp(),
                  });
                  await addDoc(collection(db, "requests"), {
                    userId: u.uid,
                    product: "Tomatoes",
                    quantity: 500,
                    location: "Shymkent",
                    createdAt: serverTimestamp(),
                  });

                  await addDoc(collection(db, "listings"), {
                    userId: u.uid,
                    name: "Fresh carrots",
                    price: 1.2,
                    quantity: 800,
                    category: "Vegetables",
                    createdAt: serverTimestamp(),
                  });
                  await addDoc(collection(db, "listings"), {
                    userId: u.uid,
                    name: "Maize (corn)",
                    price: 0.9,
                    quantity: 5000,
                    category: "Grains",
                    createdAt: serverTimestamp(),
                  });

                  setStatus("Seed data created successfully.");
                } catch (e) {
                  setStatus((e as Error).message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              {busy ? "Seeding…" : "Create seed data"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

