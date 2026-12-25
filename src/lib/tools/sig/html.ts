/** Email-safe signature HTML, shared by the single-person and team modes. */

export interface SigData {
  name: string;
  role: string;
  company: string;
  phone: string;
  email: string;
  website: string;
  linkedin: string;
  avatar: string | null;
  /** Hosted https image: the only photo form Gmail and most clients keep in a signature. */
  avatarUrl: string;
  accent: string;
}

export function empty(): SigData {
  return {
    name: "",
    role: "",
    company: "",
    phone: "",
    email: "",
    website: "",
    linkedin: "",
    avatar: null,
    avatarUrl: "",
    accent: "#4f46e5",
  };
}

export function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Email-safe, table-based HTML signature with inline styles. */
export function buildHtml(d: SigData): string {
  const a = d.accent || "#4f46e5";
  const url = d.website && !/^https?:\/\//i.test(d.website) ? `https://${d.website}` : d.website;
  const rows: string[] = [];
  if (d.role || d.company) {
    rows.push(
      `<div style="font-size:13px;color:#555;margin-top:2px;">${esc(d.role)}${d.role && d.company ? " · " : ""}<span style="color:${a};font-weight:600;">${esc(d.company)}</span></div>`,
    );
  }
  const contacts: string[] = [];
  if (d.phone) contacts.push(`<a href="tel:${esc(d.phone.replace(/[^+\d]/g, ""))}" style="color:#555;text-decoration:none;">${esc(d.phone)}</a>`);
  if (d.email) contacts.push(`<a href="mailto:${esc(d.email)}" style="color:#555;text-decoration:none;">${esc(d.email)}</a>`);
  if (url) contacts.push(`<a href="${esc(url)}" style="color:${a};text-decoration:none;">${esc(d.website)}</a>`);
  if (d.linkedin) contacts.push(`<a href="${esc(d.linkedin)}" style="color:${a};text-decoration:none;">LinkedIn</a>`);
  if (contacts.length) {
    rows.push(`<div style="font-size:12px;color:#555;margin-top:8px;line-height:1.7;">${contacts.join('<span style="color:#ccc;"> &nbsp;|&nbsp; </span>')}</div>`);
  }

  const photo = /^https:\/\//i.test(d.avatarUrl.trim()) ? d.avatarUrl.trim() : d.avatar;
  const avatarCell = photo
    ? `<td style="padding-right:16px;vertical-align:top;"><img src="${esc(photo)}" width="64" height="64" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover;display:block;border:0;" /></td>`
    : "";
  const border = `<td style="border-left:3px solid ${a};padding-left:16px;vertical-align:top;">`;

  return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,Helvetica,sans-serif;color:#111;"><tr>${avatarCell}${border}<div style="font-size:16px;font-weight:700;color:#111;">${esc(d.name) || "&nbsp;"}</div>${rows.join("")}</td></tr></table>`;
}
