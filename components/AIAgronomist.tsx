"use client";

import { useMemo, useState } from "react";
import { Button, Card, cn, TextField } from "@/components/ui";

type ChatMsg = { from: "user" | "ai"; text: string };

function getStaticAnswer(q: string) {
  const s = q.toLowerCase();
  if (s.includes("maize") || s.includes("corn")) {
    return "For maize: prioritize soil moisture consistency, apply nitrogen in split doses, and scout weekly for fall armyworm. If you tell me your region + planting date, I can tailor it.";
  }
  if (s.includes("tomato")) {
    return "For tomatoes: avoid overhead watering, keep consistent irrigation, and use preventive measures for blight (spacing + airflow). Share symptoms if you’re diagnosing.";
  }
  if (s.includes("fertil") || s.includes("npk")) {
    return "A safe baseline is soil-test-driven NPK. Without a soil test: start conservative, monitor leaf color and growth, and avoid over-nitrogen (more pests + weak stems).";
  }
  return "I’m a static MVP agronomist for now. Ask about a crop, pest, irrigation, or fertilizer, and I’ll reply with general guidance. (Placeholder for future API key + model call.)";
}

export function AIAgronomist() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<ChatMsg[]>([
    { from: "ai", text: "Hi — I’m Rootex AI Agronomist (static MVP). How can I help today?" },
  ]);

  const apiKeyHint = useMemo(
    () =>
      "Placeholder: add an API key later (e.g. NEXT_PUBLIC_AI_API_KEY) and replace static answers with a real model call.",
    []
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-20 left-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--rx-secondary)] text-slate-900 shadow-lg active:scale-[0.98]"
        aria-label="AI Agronomist"
      >
        AI
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 bg-black/40 px-3 py-6">
          <div className="rx-container mx-auto flex h-full flex-col">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-extrabold text-white">AI Agronomist</div>
              <Button variant="ghost" className="bg-white/90" onClick={() => setOpen(false)}>
                Close
              </Button>
            </div>

            <div className="rx-card rx-shadow flex flex-1 flex-col overflow-hidden">
              <div className="border-b border-black/10 bg-white px-4 py-3">
                <div className="text-xs text-slate-600">{apiKeyHint}</div>
              </div>

              <div className="border-b border-black/10 bg-white px-4 py-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    "Как понять, что у томатов фитофтора?",
                    "Чем лечить мучнистую росу?",
                    "Схема полива для кукурузы",
                    "Безопасная NPK схема без анализа",
                  ].map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="rounded-full bg-black/5 px-3 py-1 text-xs font-semibold text-slate-700"
                      onClick={() => {
                        setMsgs((prev) => [
                          ...prev,
                          { from: "user", text: q },
                          { from: "ai", text: getStaticAnswer(q) },
                        ]);
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 space-y-2 overflow-auto p-4">
                {msgs.map((m, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
                      m.from === "user"
                        ? "ml-auto bg-[var(--rx-primary)] text-white"
                        : "mr-auto bg-black/5 text-slate-800"
                    )}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              <div className="border-t border-black/10 bg-white p-3">
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <TextField
                      label="Message"
                      placeholder="Ask about crops, pests, irrigation…"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          const q = input.trim();
                          if (!q) return;
                          setMsgs((prev) => [
                            ...prev,
                            { from: "user", text: q },
                            { from: "ai", text: getStaticAnswer(q) },
                          ]);
                          setInput("");
                        }
                      }}
                    />
                  </div>
                  <Button
                    className="mb-1"
                    onClick={() => {
                      const q = input.trim();
                      if (!q) return;
                      setMsgs((prev) => [
                        ...prev,
                        { from: "user", text: q },
                        { from: "ai", text: getStaticAnswer(q) },
                      ]);
                      setInput("");
                    }}
                  >
                    Send
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-3">
              <Card>
                <div className="text-xs text-slate-600">
                  Tip: This is a static MVP. Replace `getStaticAnswer()` with a real API call when you add a backend or secure route.
                </div>
              </Card>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

