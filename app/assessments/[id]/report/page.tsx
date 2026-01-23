import { Nav } from "@/components/Nav";
import { supabaseServer } from "@/lib/supabase/server";
import { buildReportSummary } from "@/lib/assessment/report";
import { ReportPreview } from "@/components/ReportPreview";
import { requireUser } from "@/lib/auth/requireUser";

export default async function ReportPage({ params }: { params: { id: string } }) {
  await requireUser();

  const supabase = await supabaseServer();
  const assessmentId = params.id;

  const { data: assessment } = await supabase
    .from("assessments")
    .select("id, client_id, assessor_name, scope, created_at")
    .eq("id", assessmentId)
    .single();

  const { data: client } = await supabase
    .from("clients")
    .select("name")
    .eq("id", assessment!.client_id)
    .single();

  const { data: answers } = await supabase
    .from("assessment_answers")
    .select("question_id, answer_value")
    .eq("assessment_id", assessmentId);

  const map: Record<string, string> = {};
  for (const a of answers || []) map[a.question_id] = a.answer_value;

  const summary = buildReportSummary(map, {
    clientName: client!.name,
    assessorName: assessment!.assessor_name,
    scope: assessment!.scope,
    dateISO: new Date(assessment!.created_at).toISOString().slice(0, 10),
  });

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-5xl p-6">
        <div className="nasru-card p-6">
          <ReportPreview summary={summary} assessmentId={assessmentId} />
        </div>
      </main>
    </>
  );
}
