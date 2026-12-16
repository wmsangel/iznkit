import { Document, Page, Text, View, Image, StyleSheet } from "@react-pdf/renderer";
import { formatMoney } from "@/lib/format";
import { computeProgress, type ProgressInvoiceData } from "@/lib/tools/progress-invoice/model";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getThemeAccent } from "@/lib/design/themes";

const DOC_FONT = "Doc";
export type ProgressInvoiceLabels = ReturnType<typeof getDictionary>["progInv"];

const INK = "#111827";
const MUTED = "#6b7280";
const LINE = "#e5e7eb";

const s = StyleSheet.create({
  page: { fontFamily: DOC_FONT, fontSize: 10, color: INK, paddingTop: 48, paddingBottom: 56, paddingHorizontal: 40 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 },
  headerLeft: { flex: 1, paddingRight: 16 },
  docTitle: { fontSize: 19, fontWeight: "bold", letterSpacing: 0.5 },
  logo: { maxWidth: 160, maxHeight: 60, marginBottom: 10, objectFit: "contain" },
  metaLabel: { color: MUTED, fontSize: 9 },
  metaValue: { fontWeight: "bold", marginBottom: 5, textAlign: "right" },
  projectName: { fontWeight: "bold", fontSize: 14, marginBottom: 3 },
  period: { color: MUTED, marginBottom: 12, fontSize: 9 },
  parties: { flexDirection: "row", justifyContent: "space-between", marginBottom: 14 },
  partyBlock: { width: "48%" },
  label: { color: MUTED, fontSize: 9, textTransform: "uppercase", marginBottom: 3, letterSpacing: 0.5 },
  partyName: { fontWeight: "bold", fontSize: 11, marginBottom: 2 },
  muted: { color: MUTED, lineHeight: 1.4 },
  tableHead: { flexDirection: "row", backgroundColor: "#f9fafb", borderTopWidth: 1, borderBottomWidth: 1, borderColor: LINE, paddingVertical: 5, paddingHorizontal: 5 },
  th: { color: MUTED, fontSize: 8, fontWeight: "bold", textTransform: "uppercase", textAlign: "right" },
  row: { flexDirection: "row", borderBottomWidth: 1, borderColor: LINE, paddingVertical: 6, paddingHorizontal: 5 },
  cDesc: { width: "28%", paddingRight: 6, textAlign: "left" },
  cContract: { width: "16%", textAlign: "right" },
  cPrev: { width: "12%", textAlign: "right" },
  cDone: { width: "14%", textAlign: "right" },
  cDoneAmt: { width: "14%", textAlign: "right" },
  cThis: { width: "16%", textAlign: "right" },
  sumWrap: { marginTop: 14, alignSelf: "flex-end", width: "56%" },
  sumRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 3 },
  sumMuted: { color: MUTED },
  totalRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8, marginTop: 4, borderTopWidth: 2, borderColor: INK },
  section: { marginTop: 14 },
  sectionTitle: { fontSize: 11, fontWeight: "bold", marginBottom: 4 },
  body: { lineHeight: 1.5, color: "#1f2937" },
  footer: { position: "absolute", bottom: 24, left: 40, right: 40, textAlign: "center", color: MUTED, fontSize: 8, borderTopWidth: 1, borderColor: LINE, paddingTop: 8 },
  watermark: { position: "absolute", top: "42%", left: 0, right: 0, textAlign: "center", color: "#eef2ff", fontSize: 84, fontWeight: "bold", transform: "rotate(-24deg)" },
});

export interface ProgressInvoiceDocProps {
  data: ProgressInvoiceData;
  labels: ProgressInvoiceLabels;
  brand: string;
  watermark?: boolean;
}

export function ProgressInvoiceDocument({ data, labels, brand, watermark }: ProgressInvoiceDocProps) {
  const totals = computeProgress(data);
  const cur = data.currency;
  const accent = getThemeAccent(data.theme);
  const rows = data.lines
    .map((l, i) => ({ l, r: totals.lines[i] }))
    .filter(({ l }, i) => l.description.trim() || l.contractAmount || i === 0);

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
            <Text style={s.metaLabel}>{labels.dueDate}</Text>
            <Text style={s.metaValue}>{data.dueDate || "—"}</Text>
          </View>
        </View>

        <Text style={s.projectName}>{data.projectTitle || "—"}</Text>
        <Text style={s.period}>
          {labels.contractRef}: {data.contractRef || "—"} · {labels.periodEnd}: {data.periodEnd || "—"}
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

        <View style={s.tableHead}>
          <Text style={[s.th, s.cDesc, { textAlign: "left" }]}>{labels.lineDesc}</Text>
          <Text style={[s.th, s.cContract]}>{labels.lineContract}</Text>
          <Text style={[s.th, s.cPrev]}>{labels.linePrev}</Text>
          <Text style={[s.th, s.cDone]}>{labels.lineToDate}</Text>
          <Text style={[s.th, s.cDoneAmt]}>{labels.completedToDate}</Text>
          <Text style={[s.th, s.cThis]}>{labels.lineThis}</Text>
        </View>
        {rows.map(({ l, r }, i) => (
          <View style={s.row} key={i} wrap={false}>
            <Text style={s.cDesc}>{l.description || "—"}</Text>
            <Text style={s.cContract}>{formatMoney(r.contract, cur)}</Text>
            <Text style={s.cPrev}>{Number(l.percentPrevious) || 0}%</Text>
            <Text style={s.cDone}>{Number(l.percentToDate) || 0}%</Text>
            <Text style={s.cDoneAmt}>{formatMoney(r.completedToDate, cur)}</Text>
            <Text style={s.cThis}>{formatMoney(r.thisInvoice, cur)}</Text>
          </View>
        ))}

        <View style={s.sumWrap} wrap={false}>
          <View style={s.sumRow}>
            <Text style={s.sumMuted}>{labels.contractTotal}</Text>
            <Text>{formatMoney(totals.contractTotal, cur)}</Text>
          </View>
          <View style={s.sumRow}>
            <Text style={s.sumMuted}>{labels.previouslyBilled}</Text>
            <Text>{formatMoney(totals.previouslyBilled, cur)}</Text>
          </View>
          <View style={s.sumRow}>
            <Text style={s.sumMuted}>{labels.thisInvoice}</Text>
            <Text>{formatMoney(totals.thisInvoice, cur)}</Text>
          </View>
          {data.taxRate ? (
            <View style={s.sumRow}>
              <Text style={s.sumMuted}>{labels.tax} ({data.taxRate}%)</Text>
              <Text>{formatMoney(totals.tax, cur)}</Text>
            </View>
          ) : null}
          {data.retainageRate ? (
            <View style={s.sumRow}>
              <Text style={s.sumMuted}>{labels.retainage} ({data.retainageRate}%)</Text>
              <Text>-{formatMoney(totals.retainage, cur)}</Text>
            </View>
          ) : null}
          <View style={s.totalRow}>
            <Text style={{ fontWeight: "bold", fontSize: 12 }}>{labels.totalDue}</Text>
            <Text style={{ fontWeight: "bold", fontSize: 12, color: accent }}>{formatMoney(totals.totalDue, cur)}</Text>
          </View>
          <View style={s.sumRow}>
            <Text style={s.sumMuted}>{labels.balanceToFinish}</Text>
            <Text>{formatMoney(totals.balanceToFinish, cur)}</Text>
          </View>
        </View>

        {data.paymentTerms.trim() ? (
          <View style={s.section} wrap={false}>
            <Text style={s.sectionTitle}>{labels.paymentTerms}</Text>
            <Text style={s.body}>{data.paymentTerms}</Text>
          </View>
        ) : null}
        {data.notes.trim() ? (
          <View style={s.section} wrap={false}>
            <Text style={s.sectionTitle}>{labels.notes}</Text>
            <Text style={s.body}>{data.notes}</Text>
          </View>
        ) : null}

        <Text style={s.footer} fixed>
          {brand}
        </Text>
      </Page>
    </Document>
  );
}
