import { Document, Page, Text, View, Image, StyleSheet } from "@react-pdf/renderer";
import { formatMoney } from "@/lib/format";
import { coTotals, lineAmount, type CoData } from "@/lib/tools/change-order/model";
import { getThemeAccent } from "@/lib/design/themes";

/** Same family name as server PDFs; registered client-side from /public/fonts. */
const DOC_FONT = "Doc";

export interface CoLabels {
  docTitle: string;
  number: string;
  date: string;
  project: string;
  address: string;
  contractor: string;
  owner: string;
  contractNumber: string;
  originalPrice: string;
  previousChanges: string;
  itemDesc: string;
  reason: string;
  amount: string;
  changeTotal: string;
  revisedPrice: string;
  scheduleChange: string;
  days: string;
  currentCompletion: string;
  revisedCompletion: string;
  notes: string;
  contractorSig: string;
  ownerSig: string;
  signature: string;
}

const ACCENT = "#4f46e5";
const INK = "#111827";
const MUTED = "#6b7280";
const LINE = "#e5e7eb";

const s = StyleSheet.create({
  page: { fontFamily: DOC_FONT, fontSize: 10, color: INK, paddingTop: 48, paddingBottom: 56, paddingHorizontal: 48, position: "relative" },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 },
  headerLeft: { flex: 1, paddingRight: 16 },
  docTitle: { fontSize: 20, fontWeight: "bold", color: ACCENT, letterSpacing: 0.5 },
  logo: { maxWidth: 160, maxHeight: 60, marginBottom: 10, objectFit: "contain" },
  metaLabel: { color: MUTED, fontSize: 9 },
  metaValue: { fontWeight: "bold", marginBottom: 6, textAlign: "right" },
  projectBlock: { marginBottom: 16 },
  projectLabel: { color: MUTED, fontSize: 9, textTransform: "uppercase", marginBottom: 4, letterSpacing: 0.5 },
  projectName: { fontWeight: "bold", fontSize: 12, marginBottom: 2 },
  projectAddr: { color: MUTED, lineHeight: 1.4 },
  parties: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  partyBlock: { width: "48%" },
  partyLabel: { color: MUTED, fontSize: 9, textTransform: "uppercase", marginBottom: 4, letterSpacing: 0.5 },
  partyName: { fontWeight: "bold", fontSize: 12, marginBottom: 3 },
  partyDetails: { color: MUTED, lineHeight: 1.4 },
  contractRow: { marginBottom: 14, color: MUTED, fontSize: 9 },
  contractValue: { color: INK, fontWeight: "bold" },
  tableHead: { flexDirection: "row", backgroundColor: "#f9fafb", borderTopWidth: 1, borderBottomWidth: 1, borderColor: LINE, paddingVertical: 6, paddingHorizontal: 6 },
  th: { color: MUTED, fontSize: 9, fontWeight: "bold", textTransform: "uppercase" },
  row: { flexDirection: "row", borderBottomWidth: 1, borderColor: LINE, paddingVertical: 7, paddingHorizontal: 6 },
  cDesc: { width: "42%" },
  cReason: { width: "36%" },
  cAmount: { width: "22%", textAlign: "right" },
  totals: { marginTop: 16, marginLeft: "auto", width: "55%" },
  totalRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 4 },
  grandRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8, marginTop: 4, borderTopWidth: 2, borderColor: INK },
  grandLabel: { fontWeight: "bold", fontSize: 12 },
  grandValue: { fontWeight: "bold", fontSize: 12, color: ACCENT },
  schedule: { marginTop: 18, paddingTop: 10, borderTopWidth: 1, borderColor: LINE },
  scheduleRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 3 },
  notes: { marginTop: 22, paddingTop: 10, borderTopWidth: 1, borderColor: LINE },
  notesLabel: { color: MUTED, fontSize: 9, textTransform: "uppercase", marginBottom: 4 },
  notesText: { lineHeight: 1.5, color: "#1f2937" },
  sigWrap: { flexDirection: "row", justifyContent: "space-between", marginTop: 42 },
  sigCol: { width: "45%" },
  sigLabel: { color: MUTED, fontSize: 9, textTransform: "uppercase", marginBottom: 22 },
  sigLine: { borderTopWidth: 1, borderColor: INK, paddingTop: 4, fontSize: 9, color: MUTED },
  footer: { position: "absolute", bottom: 24, left: 48, right: 48, textAlign: "center", color: MUTED, fontSize: 8, borderTopWidth: 1, borderColor: LINE, paddingTop: 8 },
  watermark: { position: "absolute", top: "42%", left: 0, right: 0, textAlign: "center", color: "#eef2ff", fontSize: 84, fontWeight: "bold", transform: "rotate(-24deg)" },
});

export interface CoDocProps {
  data: CoData;
  labels: CoLabels;
  brand: string;
  watermark?: boolean;
}

export function ChangeOrderDocument({ data, labels, brand, watermark }: CoDocProps) {
  const totals = coTotals(data);
  const cur = data.currency;
  const accent = getThemeAccent(data.theme);
  const daysLabel =
    data.scheduleDaysChange === 0
      ? "0"
      : `${data.scheduleDaysChange > 0 ? "+" : ""}${data.scheduleDaysChange} ${labels.days}`;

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

        <View style={s.projectBlock}>
          <Text style={s.projectLabel}>{labels.project}</Text>
          <Text style={s.projectName}>{data.projectName || "—"}</Text>
          <Text style={s.projectAddr}>
            {labels.address}: {data.projectAddress || "—"}
          </Text>
        </View>

        <View style={s.parties}>
          <View style={s.partyBlock}>
            <Text style={s.partyLabel}>{labels.contractor}</Text>
            <Text style={s.partyName}>{data.contractorName || "—"}</Text>
            <Text style={s.partyDetails}>{data.contractorDetails}</Text>
          </View>
          <View style={s.partyBlock}>
            <Text style={s.partyLabel}>{labels.owner}</Text>
            <Text style={s.partyName}>{data.ownerName || "—"}</Text>
            <Text style={s.partyDetails}>{data.ownerDetails}</Text>
          </View>
        </View>

        <Text style={s.contractRow}>
          {labels.contractNumber}: <Text style={s.contractValue}>{data.contractNumber || "—"}</Text>
          {"  ·  "}
          {labels.originalPrice}:{" "}
          <Text style={s.contractValue}>{formatMoney(data.originalContractPrice, cur)}</Text>
          {"  ·  "}
          {labels.previousChanges}:{" "}
          <Text style={s.contractValue}>{formatMoney(data.previousChangesTotal, cur)}</Text>
        </Text>

        <View style={s.tableHead}>
          <Text style={[s.th, s.cDesc]}>{labels.itemDesc}</Text>
          <Text style={[s.th, s.cReason]}>{labels.reason}</Text>
          <Text style={[s.th, s.cAmount]}>{labels.amount}</Text>
        </View>
        {data.lines.map((line, i) => (
          <View style={s.row} key={i} wrap={false}>
            <Text style={s.cDesc}>{line.description || "—"}</Text>
            <Text style={s.cReason}>{line.reason || "—"}</Text>
            <Text style={s.cAmount}>{formatMoney(lineAmount(line), cur)}</Text>
          </View>
        ))}

        <View style={s.totals}>
          <View style={s.totalRow}>
            <Text style={{ color: MUTED }}>{labels.changeTotal}</Text>
            <Text>{formatMoney(totals.changeTotal, cur)}</Text>
          </View>
          <View style={s.grandRow}>
            <Text style={s.grandLabel}>{labels.revisedPrice}</Text>
            <Text style={[s.grandValue, { color: accent }]}>
              {formatMoney(totals.revisedContractPrice, cur)}
            </Text>
          </View>
        </View>

        <View style={s.schedule}>
          <View style={s.scheduleRow}>
            <Text style={{ color: MUTED }}>{labels.scheduleChange}</Text>
            <Text>{daysLabel}</Text>
          </View>
          <View style={s.scheduleRow}>
            <Text style={{ color: MUTED }}>{labels.currentCompletion}</Text>
            <Text>{data.currentCompletionDate || "—"}</Text>
          </View>
          <View style={s.scheduleRow}>
            <Text style={{ fontWeight: "bold" }}>{labels.revisedCompletion}</Text>
            <Text style={{ fontWeight: "bold" }}>{totals.revisedCompletionDate || "—"}</Text>
          </View>
        </View>

        {data.notes ? (
          <View style={s.notes}>
            <Text style={s.notesLabel}>{labels.notes}</Text>
            <Text style={s.notesText}>{data.notes}</Text>
          </View>
        ) : null}

        <View style={s.sigWrap}>
          <View style={s.sigCol}>
            <Text style={s.sigLabel}>{labels.contractorSig}</Text>
            <Text style={s.sigLine}>{labels.signature}</Text>
          </View>
          <View style={s.sigCol}>
            <Text style={s.sigLabel}>{labels.ownerSig}</Text>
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
