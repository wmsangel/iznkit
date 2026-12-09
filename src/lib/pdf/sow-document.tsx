import { Document, Page, Text, View, Image, StyleSheet } from "@react-pdf/renderer";
import { formatMoney } from "@/lib/format";
import { durationDays, milestoneAmount, sowTotals, type SowData } from "@/lib/tools/sow/model";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getThemeAccent } from "@/lib/design/themes";

/** Same family name as the other documents; registered client-side from /public/fonts. */
const DOC_FONT = "Doc";
export type SowLabels = ReturnType<typeof getDictionary>["sow"];

const INK = "#111827";
const MUTED = "#6b7280";
const LINE = "#e5e7eb";

const s = StyleSheet.create({
  page: { fontFamily: DOC_FONT, fontSize: 10, color: INK, paddingTop: 48, paddingBottom: 56, paddingHorizontal: 48 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 },
  headerLeft: { flex: 1, paddingRight: 16 },
  docTitle: { fontSize: 19, fontWeight: "bold", letterSpacing: 0.5 },
  logo: { maxWidth: 160, maxHeight: 60, marginBottom: 10, objectFit: "contain" },
  metaLabel: { color: MUTED, fontSize: 9 },
  metaValue: { fontWeight: "bold", marginBottom: 6, textAlign: "right" },
  projectName: { fontWeight: "bold", fontSize: 14, marginBottom: 4 },
  period: { color: MUTED, marginBottom: 14, fontSize: 9 },
  parties: { flexDirection: "row", justifyContent: "space-between", marginBottom: 14 },
  partyBlock: { width: "48%" },
  label: { color: MUTED, fontSize: 9, textTransform: "uppercase", marginBottom: 3, letterSpacing: 0.5 },
  partyName: { fontWeight: "bold", fontSize: 11, marginBottom: 2 },
  muted: { color: MUTED, lineHeight: 1.4 },
  section: { marginTop: 12 },
  sectionTitle: { fontSize: 11, fontWeight: "bold", marginBottom: 4 },
  body: { lineHeight: 1.5, color: "#1f2937" },
  tableHead: { flexDirection: "row", backgroundColor: "#f9fafb", borderTopWidth: 1, borderBottomWidth: 1, borderColor: LINE, paddingVertical: 5, paddingHorizontal: 6 },
  th: { color: MUTED, fontSize: 8.5, fontWeight: "bold", textTransform: "uppercase" },
  row: { flexDirection: "row", borderBottomWidth: 1, borderColor: LINE, paddingVertical: 6, paddingHorizontal: 6 },
  cName: { width: "30%", paddingRight: 6 },
  cDesc: { width: "50%", paddingRight: 6 },
  cDue: { width: "20%", textAlign: "right" },
  mName: { width: "46%", paddingRight: 6 },
  mDate: { width: "18%" },
  mShare: { width: "12%", textAlign: "right" },
  mAmount: { width: "24%", textAlign: "right" },
  totalRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8, marginTop: 4, borderTopWidth: 2, borderColor: INK },
  sigWrap: { flexDirection: "row", justifyContent: "space-between", marginTop: 40 },
  sigCol: { width: "45%" },
  sigLabel: { color: MUTED, fontSize: 9, textTransform: "uppercase", marginBottom: 22 },
  sigLine: { borderTopWidth: 1, borderColor: INK, paddingTop: 4, fontSize: 9, color: MUTED },
  footer: { position: "absolute", bottom: 24, left: 48, right: 48, textAlign: "center", color: MUTED, fontSize: 8, borderTopWidth: 1, borderColor: LINE, paddingTop: 8 },
  watermark: { position: "absolute", top: "42%", left: 0, right: 0, textAlign: "center", color: "#eef2ff", fontSize: 84, fontWeight: "bold", transform: "rotate(-24deg)" },
});

export interface SowDocProps {
  data: SowData;
  labels: SowLabels;
  brand: string;
  watermark?: boolean;
}

function Block({ title, text }: { title: string; text: string }) {
  if (!text.trim()) return null;
  return (
    <View style={s.section} wrap={false}>
      <Text style={s.sectionTitle}>{title}</Text>
      <Text style={s.body}>{text}</Text>
    </View>
  );
}

export function SowDocument({ data, labels, brand, watermark }: SowDocProps) {
  const totals = sowTotals(data);
  const cur = data.currency;
  const accent = getThemeAccent(data.theme);
  const days = durationDays(data.startDate, data.endDate);
  const deliverables = data.deliverables.filter((d) => d.name.trim() || d.description.trim());
  const milestones = data.milestones.filter((m, i) => m.name.trim() || m.amount || m.date || i === 0);

  return (
    <Document title={`${labels.docTitle} ${data.number}`}>
      <Page size="A4" style={s.page}>
        {watermark ? <Text style={s.watermark} fixed>PREVIEW</Text> : null}
        <View style={s.headerRow}>
          <View style={s.headerLeft}>
            {data.logo ? (
              /* eslint-disable-next-line jsx-a11y/alt-text */
              <Image style={s.logo} src={data.logo} />
            ) : null}
            <Text style={[s.docTitle, { color: accent }]}>{labels.docTitle}</Text>
          </View>
          <View>
            <Text style={s.metaLabel}>{labels.number}</Text>
            <Text style={s.metaValue}>{data.number || "—"}</Text>
            <Text style={s.metaLabel}>{labels.date}</Text>
            <Text style={s.metaValue}>{data.date || "—"}</Text>
          </View>
        </View>

        <Text style={s.projectName}>{data.projectTitle || "—"}</Text>
        <Text style={s.period}>
          {labels.startDate}: {data.startDate || "—"} · {labels.endDate}: {data.endDate || "—"}
          {days ? ` · ${labels.duration}: ${days} ${labels.days}` : ""}
        </Text>

        <View style={s.parties}>
          <View style={s.partyBlock}>
            <Text style={s.label}>{labels.provider}</Text>
            <Text style={s.partyName}>{data.providerName || "—"}</Text>
            <Text style={s.muted}>{data.providerDetails}</Text>
          </View>
          <View style={s.partyBlock}>
            <Text style={s.label}>{labels.client}</Text>
            <Text style={s.partyName}>{data.clientName || "—"}</Text>
            <Text style={s.muted}>{data.clientDetails}</Text>
          </View>
        </View>

        <Block title={labels.background} text={data.background} />
        <Block title={labels.objectives} text={data.objectives} />

        {deliverables.length ? (
          <View style={s.section}>
            <Text style={s.sectionTitle}>{labels.deliverables}</Text>
            <View style={s.tableHead}>
              <Text style={[s.th, s.cName]}>{labels.deliverableName}</Text>
              <Text style={[s.th, s.cDesc]}>{labels.deliverableDesc}</Text>
              <Text style={[s.th, s.cDue]}>{labels.deliverableDue}</Text>
            </View>
            {deliverables.map((d, i) => (
              <View style={s.row} key={i} wrap={false}>
                <Text style={s.cName}>{d.name || "—"}</Text>
                <Text style={s.cDesc}>{d.description || "—"}</Text>
                <Text style={s.cDue}>{d.due || "—"}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <Block title={labels.outOfScope} text={data.outOfScope} />
        <Block title={labels.acceptance} text={data.acceptance} />
        <Block title={labels.assumptions} text={data.assumptions} />

        <View style={s.section}>
          <Text style={s.sectionTitle}>{labels.milestones}</Text>
          <View style={s.tableHead}>
            <Text style={[s.th, s.mName]}>{labels.milestoneName}</Text>
            <Text style={[s.th, s.mDate]}>{labels.milestoneDate}</Text>
            <Text style={[s.th, s.mShare]}>{labels.share}</Text>
            <Text style={[s.th, s.mAmount]}>{labels.milestoneAmount}</Text>
          </View>
          {milestones.map((m, i) => (
            <View style={s.row} key={i} wrap={false}>
              <Text style={s.mName}>{m.name || "—"}</Text>
              <Text style={s.mDate}>{m.date || "—"}</Text>
              <Text style={s.mShare}>{totals.shares[data.milestones.indexOf(m)] ?? 0}%</Text>
              <Text style={s.mAmount}>{formatMoney(milestoneAmount(m), cur)}</Text>
            </View>
          ))}
          <View style={s.totalRow}>
            <Text style={{ fontWeight: "bold", fontSize: 12 }}>{labels.total}</Text>
            <Text style={{ fontWeight: "bold", fontSize: 12, color: accent }}>{formatMoney(totals.total, cur)}</Text>
          </View>
        </View>

        <Block title={labels.paymentTerms} text={data.paymentTerms} />
        {data.includeChangeClause ? <Block title={labels.changeClauseTitle} text={labels.changeClauseText} /> : null}

        <View style={s.sigWrap} wrap={false}>
          <View style={s.sigCol}>
            <Text style={s.sigLabel}>{labels.providerSig}</Text>
            <Text style={s.sigLine}>{labels.signature}</Text>
          </View>
          <View style={s.sigCol}>
            <Text style={s.sigLabel}>{labels.clientSig}</Text>
            <Text style={s.sigLine}>{labels.signature}</Text>
          </View>
        </View>

        <Text style={s.footer} fixed>
          {brand}
        </Text>
      </Page>
    </Document>
  );
}
