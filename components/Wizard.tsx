"use client";

import { useMemo, useState } from "react";
import { QUESTIONS, SECTIONS } from "@/lib/assessment/questionBank";
import { supabaseBrowser } from "@/lib/supabase/client";

export function Wizard({ assessmentId, initialAnswers }: { assessmentId: string; initialAnswers: Record<string, { answer_value: string; notes?: string }> }) {
  const supabase = supabaseBrowser();
  const [sectionIndex, setSectionIndex] = useState(0);
  const section = SECTIONS[sectionIndex];
  const questions = useMemo(() => QUESTIONS.filter((q) => q.section === section), [section]);

  const [local, setLocal] = useState(() => {
    const map: Record<string, { v: string; n: string }> = {};
    for (const q of QUESTIONS) map[q.id] = { v: initialAnswers[q.id]?.answer_value || "unknown", n: initialAnswers[q.id]?.notes || "" };
    return map;
  });

  async function saveOne(questionId: string) {
    const row = local[questionId];
    const { error } = await supabase.from("assessment_answers").upsert({ assessment_id: assessmentId, question_id: questionId, answer_value: row.v, notes: row.n });
    if (error) alert(error.message);
  }

  async function markComplete() {
    const { error } = await supabase.from("assessments").update({ status: "completed", completed_at: new Date().toISOString() }).eq("id", assessmentId);
    if (error) alert(error.message);
    else window.location.href = `/assessments/${assessmentId}/report`;
  }

  return (
    <div className="grid gap-4">
      <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{section}</h3>
          <div className="text-sm text-[rgb(var(--muted))]">Section {sectionIndex + 1} / {SECTIONS.length}</div>
        </div>
      </div>

      <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6 shadow-sm">
        <div className="grid gap-6">
          {questions.map((q) => (
            <div key={q.id} className="rounded-xl border border-[rgb(var(--border))] bg-white p-4">
              <div className="font-medium">{q.prompt}</div>

              {q.type === "text" && (
                <input className="mt-3 w-full rounded-xl border border-[rgb(var(--border))] p-2" value={local[q.id]?.v ?? ""} onChange={(e) => setLocal((s) => ({ ...s, [q.id]: { ...s[q.id], v: e.target.value } }))} onBlur={() => saveOne(q.id)} />
              )}

              {q.type === "number" && (
                <input type="number" className="mt-3 w-full rounded-xl border border-[rgb(var(--border))] p-2" value={local[q.id]?.v ?? ""} onChange={(e) => setLocal((s) => ({ ...s, [q.id]: { ...s[q.id], v: e.target.value } }))} onBlur={() => saveOne(q.id)} />
              )}

              {(q.type === "yesno" || q.type === "yesno-unknown") && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {["yes", "no", ...(q.type === "yesno-unknown" ? ["unknown"] : [])].map((opt) => (
                    <button
                      key={opt}
                      className={`rounded-xl border border-[rgb(var(--border))] px-3 py-1 text-sm ${local[q.id]?.v === opt ? "bg-[rgb(var(--accent))] text-slate-900 font-semibold neon-glow" : "bg-white"}`}
                      onClick={async () => {
                        setLocal((s) => ({ ...s, [q.id]: { ...s[q.id], v: opt } }));
                        const { error } = await supabase.from("assessment_answers").upsert({ assessment_id: assessmentId, question_id: q.id, answer_value: opt, notes: local[q.id]?.n || "" });
                        if (error) alert(error.message);
                      }}
                      type="button"
                    >
                      {opt.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}

              <label className="mt-3 block text-sm">Notes (optional)</label>
              <textarea className="mt-1 w-full rounded-xl border border-[rgb(var(--border))] p-2" rows={2} value={local[q.id]?.n ?? ""} onChange={(e) => setLocal((s) => ({ ...s, [q.id]: { ...s[q.id], n: e.target.value } }))} onBlur={() => saveOne(q.id)} />
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button className="rounded-xl border border-[rgb(var(--border))] bg-white px-4 py-2 hover:bg-[rgb(var(--card))] disabled:opacity-50" disabled={sectionIndex === 0} onClick={() => setSectionIndex((i) => Math.max(0, i - 1))}>
            Back
          </button>

          {sectionIndex < SECTIONS.length - 1 ? (
            <button className="rounded-xl bg-[rgb(var(--accent))] px-4 py-2 font-semibold text-slate-900 neon-glow hover:opacity-95" onClick={() => setSectionIndex((i) => Math.min(SECTIONS.length - 1, i + 1))}>
              Next
            </button>
          ) : (
            <button className="rounded-xl bg-[rgb(var(--accent))] px-4 py-2 font-semibold text-slate-900 neon-glow hover:opacity-95" onClick={markComplete}>
              Complete & Generate Report
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
