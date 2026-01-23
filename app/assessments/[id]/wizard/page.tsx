import { Nav } from "@/components/Nav";
import { supabaseServer } from "@/lib/supabase/server";
import { Wizard } from "@/components/Wizard";

export default async function WizardPage({ params }: { params: any }) {
  const supabase = supabaseServer();
  const assessmentId = params.id as string;

  const { data: answers } = await supabase
    .from("assessment_answers")
    .select("question_id, answer_value, notes")
    .eq("assessment_id", assessmentId);

  const map: Record<string, { answer_value: string; notes?: string }> = {};
  for (const a of answers || []) {
    map[a.question_id] = { answer_value: a.answer_value, notes: a.notes || "" };
  }

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-5xl p-6">
        <Wizard assessmentId={assessmentId} initialAnswers={map} />
      </main>
    </>
  );
}
