import { buildHtml, type SigData } from "./html";

/** Fields a team row can carry. */
export type TeamField = "name" | "role" | "company" | "phone" | "email" | "website" | "linkedin" | "avatarUrl";
export interface TeamRow extends Partial<Record<TeamField, string>> {
  name: string;
}
export const MAX_TEAM_ROWS = 200;

const ALIASES: Record<TeamField, string[]> = {
  name: ["name", "full name", "fullname", "employee", "имя", "фио", "сотрудник", "фамилия имя", "имя и фамилия"],
  role: ["role", "title", "job title", "position", "job", "должность", "позиция"],
  company: ["company", "organization", "organisation", "компания", "организация"],
  phone: ["phone", "tel", "telephone", "mobile", "телефон", "тел", "мобильный"],
  email: ["email", "e-mail", "mail", "почта", "эл. почта", "электронная почта"],
  website: ["website", "site", "url", "web", "сайт"],
  linkedin: ["linkedin", "linkedin url", "линкедин"],
  avatarUrl: ["photo", "photo url", "avatar", "image", "picture", "фото", "ссылка на фото"],
};

/** Parses CSV or text pasted from Excel / Google Sheets (comma, semicolon or tab). */
export function parseTable(text: string): string[][] {
  const clean = text.replace(/^\uFEFF/, "");
  const firstLine = clean.split(/\r?\n/).find((l) => l.trim()) ?? "";
  const counts: Record<string, number> = { "\t": 0, ";": 0, ",": 0 };
  let q = false;
  for (const ch of firstLine) {
    if (ch === '"') q = !q;
    else if (!q && ch in counts) counts[ch]++;
  }
  const delim = counts["\t"] > 0 ? "\t" : counts[";"] > counts[","] ? ";" : ",";

  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQ = false;
  const endCell = () => {
    row.push(cell.trim());
    cell = "";
  };
  const endRow = () => {
    endCell();
    if (row.some((c) => c !== "")) rows.push(row);
    row = [];
  };
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQ) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          cell += '"';
          i++;
        } else inQ = false;
      } else cell += ch;
    } else if (ch === '"') inQ = true;
    else if (ch === delim) endCell();
    else if (ch === "\n") endRow();
    else if (ch === "\r") {
      /* handled with \n */
    } else cell += ch;
  }
  endCell();
  if (row.some((c) => c !== "")) rows.push(row);
  return rows;
}

function fieldFor(header: string): TeamField | null {
  const h = header.trim().toLowerCase();
  for (const f of Object.keys(ALIASES) as TeamField[]) if (ALIASES[f].includes(h)) return f;
  return null;
}

export interface TeamParse {
  rows: TeamRow[];
  /** Fields found in the header (or assumed by position when there is none). */
  fields: TeamField[];
  hadHeader: boolean;
  /** Data rows dropped because there was no name. */
  skipped: number;
  truncated: boolean;
}

const DEFAULT_ORDER: TeamField[] = ["name", "role", "phone", "email"];

export function parseTeam(text: string): TeamParse {
  const table = parseTable(text);
  if (!table.length) return { rows: [], fields: [], hadHeader: false, skipped: 0, truncated: false };
  const mapped = table[0].map(fieldFor);
  const hadHeader = mapped.includes("name");
  const fields = (hadHeader ? mapped : table[0].map((_, i) => DEFAULT_ORDER[i] ?? null)) as (TeamField | null)[];
  const body = hadHeader ? table.slice(1) : table;
  const rows: TeamRow[] = [];
  let skipped = 0;
  for (const r of body) {
    const o: TeamRow = { name: "" };
    r.forEach((v, i) => {
      const f = fields[i];
      if (f && v) o[f] = v;
    });
    if (!o.name) {
      skipped++;
      continue;
    }
    rows.push(o);
  }
  const truncated = rows.length > MAX_TEAM_ROWS;
  return {
    rows: rows.slice(0, MAX_TEAM_ROWS),
    fields: [...new Set(fields.filter((f): f is TeamField => !!f))],
    hadHeader,
    skipped,
    truncated,
  };
}

/** Shared settings applied to everyone; a value in the row wins over a shared one. */
export interface TeamDefaults {
  company: string;
  website: string;
  linkedin: string;
  accent: string;
}

export function rowToSig(row: TeamRow, defaults: TeamDefaults): SigData {
  return {
    name: row.name,
    role: row.role ?? "",
    company: row.company ?? defaults.company,
    phone: row.phone ?? "",
    email: row.email ?? "",
    website: row.website ?? defaults.website,
    linkedin: row.linkedin ?? defaults.linkedin,
    avatar: null,
    avatarUrl: row.avatarUrl ?? "",
    accent: defaults.accent,
  };
}

/** Safe, unique file names (keeps letters of any alphabet, drops path characters). */
export function fileNames(rows: TeamRow[]): string[] {
  const used = new Set<string>();
  return rows.map((r, i) => {
    let base = r.name
      .normalize("NFKC")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);
    if (!base) base = `signature-${i + 1}`;
    let name = base;
    let n = 2;
    while (used.has(name.toLowerCase())) name = `${base}-${n++}`;
    used.add(name.toLowerCase());
    return `${name}.html`;
  });
}

export function teamSignatureHtml(row: TeamRow, defaults: TeamDefaults): string {
  return buildHtml(rowToSig(row, defaults));
}

/** Count bucket for analytics, so no exact team size is reported. */
export function sizeBucket(n: number): string {
  return n <= 5 ? "1-5" : n <= 20 ? "6-20" : n <= 50 ? "21-50" : "51+";
}
