import { describe, expect, it } from "vitest";
import { buildZip, crc32 } from "@/lib/zip";
import { fileNames, parseTable, parseTeam, teamSignatureHtml } from "@/lib/tools/sig/team";

const D = { company: "Acme", website: "acme.test", linkedin: "", accent: "#112233" };

describe("team table parsing", () => {
  it("reads comma CSV with a header and quoted cells", () => {
    const r = parseTeam('name,role,phone,email\n"Doe, Jane","Head of Sales, EMEA",+1 555 0100,jane@acme.test\nSam Lee,Dev,,sam@acme.test');
    expect(r.hadHeader).toBe(true);
    expect(r.rows).toHaveLength(2);
    expect(r.rows[0].name).toBe("Doe, Jane");
    expect(r.rows[0].role).toBe("Head of Sales, EMEA");
    expect(r.rows[1].phone).toBeUndefined();
  });

  it("detects tab (pasted from a spreadsheet) and semicolon delimiters", () => {
    expect(parseTable("a\tb\n1\t2")).toEqual([["a", "b"], ["1", "2"]]);
    expect(parseTable("a;b\n1;2")).toEqual([["a", "b"], ["1", "2"]]);
  });

  it("understands Russian headers in any order", () => {
    const r = parseTeam("Email;ФИО;Должность\nanna@x.test;Анна Петрова;Бухгалтер");
    expect(r.rows[0]).toMatchObject({ name: "Анна Петрова", role: "Бухгалтер", email: "anna@x.test" });
  });

  it("falls back to name, role, phone, email without a header", () => {
    const r = parseTeam("Jane Doe,CEO,+1 555,jane@x.test");
    expect(r.hadHeader).toBe(false);
    expect(r.rows[0]).toMatchObject({ name: "Jane Doe", role: "CEO", phone: "+1 555", email: "jane@x.test" });
  });

  it("skips rows with no name and caps at 200", () => {
    const big = "name\n" + Array.from({ length: 205 }, (_, i) => `P${i}`).join("\n") + "\n,\n";
    const r = parseTeam(big);
    expect(r.rows).toHaveLength(200);
    expect(r.truncated).toBe(true);
    expect(parseTeam("name,role\n,CEO").skipped).toBe(1);
  });
});

describe("team signatures", () => {
  it("uses shared values only where the row has none and escapes HTML", () => {
    const own = teamSignatureHtml({ name: "A <b>", company: "Own Co" }, D);
    expect(own).toContain("Own Co");
    expect(own).not.toContain("Acme");
    expect(own).toContain("A &lt;b&gt;");
    expect(teamSignatureHtml({ name: "B" }, D)).toContain("Acme");
  });

  it("makes unique safe file names", () => {
    expect(fileNames([{ name: "Jane Doe" }, { name: "jane doe" }, { name: "../etc/passwd" }, { name: "Анна П." }])).toEqual([
      "Jane-Doe.html",
      "jane-doe-2.html",
      "etc-passwd.html",
      "Анна-П.html",
    ]);
  });
});

describe("zip writer", () => {
  it("matches the CRC-32 check value", () => {
    expect(crc32(new TextEncoder().encode("123456789"))).toBe(0xcbf43926);
  });

  it("writes a readable archive with all entries", () => {
    const enc = new TextEncoder();
    const zip = buildZip([
      { name: "a.html", data: enc.encode("<p>one</p>") },
      { name: "Анна.html", data: enc.encode("<p>два</p>") },
    ]);
    const v = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
    expect(v.getUint32(zip.length - 22, true)).toBe(0x06054b50);
    expect(v.getUint16(zip.length - 22 + 10, true)).toBe(2);
    expect(v.getUint32(0, true)).toBe(0x04034b50);
  });
});
