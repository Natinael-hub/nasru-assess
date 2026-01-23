import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { buildReportSummary } from "@/lib/assessment/report";
import { Document, Page, Text, View, StyleSheet, pdf } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 28, fontSize: 11, backgroundColor: "#ffffff" },
  h1: { fontSize: 18, marginBottom: 4 },
  h2: { fontSize: 13, marginTop: 14, marginBottom: 6 },
  rule: { height: 2, backgroundColor: "#22D3EE", marginTop: 6, marginBottom: 10 },
  box: { border: "1 solid #E2E8F0", padding: 10, borderRadius: 6, marginTop: 8 },
  muted: { color: "#475569" },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 10 },
  badge: { fontSize: 10, padding: 4, border: "1 solid #CBD5E1", borderRadius: 10 },
});

function ReportPDF({ summary }: { summary: any }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.h1}>Nasru Technologies LLC</Text>
        <Text>IT & Cybersecurity Assessment Report</Text>
        <View style={styles.rule} />

        <View style={styles.box}>
          <Text>Client: {summary.meta.clientName}</Text>
          <Text>Date: {summary.meta.dateISO}</Text>
          <Text>Assessor: {summary.meta.assessorName || "—"}</Text>
          <Text>Scope: {summary.meta.scope || "High-level IT & security assessment"}</Text>
        </View>

        <Text style={styles.h2}>Overall Risk Rating</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text>Score: {summary.rating.score}/100</Text>
            <Text>Level: {summary.rating.level}</Text>
          </View>
        </View>

        <Text style={styles.h2}>Key Findings</Text>
        {summary.findings.map((f: any) => (
          <View key={f.id} style={styles.box}>
            <View style={styles.row}>
              <Text>{f.title}</Text>
              <Text style={styles.badge}>{f.severity}</Text>
            </View>
            <Text style={styles.muted}>Why it matters: {f.whyItMatters}</Text>
            <Text>Recommendation: {f.recommendation}</Text>
          </View>
        ))}

        <Text style={styles.h2}>Next Steps</Text>
        {summary.nextSteps.map((s: string, i: number) => (
          <Text key={i}>• {s}</Text>
        ))}

        <Text style={styles.h2}>Scope & Limitations</Text>
        <Text style={styles.muted}>{summary.disclaimer}</Text>
      </Page>
    </Document>
  );
}

export async function GET(request: Request, context: any) {
  const assessmentId = context.params.assessmentId as string;

  const supabase = supabaseServer();
  const assessmentId = params.assessmentId;

  const { data: assessment } = await supabase.from("assessments").select("id, client_id, assessor_name, scope, created_at").eq("id", assessmentId).single();
  const { data: client } = await supabase.from("clients").select("name").eq("id", assessment!.client_id).single();
  const { data: answers } = await supabase.from("assessment_answers").select("question_id, answer_value").eq("assessment_id", assessmentId);

  const map: Record<string, string> = {};
  for (const a of answers || []) map[a.question_id] = a.answer_value;

  const summary = buildReportSummary(map, {
    clientName: client!.name,
    assessorName: assessment!.assessor_name,
    scope: assessment!.scope,
    dateISO: new Date(assessment!.created_at).toISOString().slice(0, 10),
  });

  const blob = await pdf(<ReportPDF summary={summary} />).toBlob();
  const arrayBuffer = await blob.arrayBuffer();

  const safeName = summary.meta.clientName.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_\-]/g, "");
  return new NextResponse(arrayBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="Nasru_Assessment_${safeName}.pdf"`,
    },
  });
}
