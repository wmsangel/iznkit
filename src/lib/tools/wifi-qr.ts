export type Enc = "WPA" | "WEP" | "nopass";

/** Escape per the Wi-Fi Network config QR spec: \ ; , " : must be backslash-escaped. */
function esc(s: string): string {
  return s.replace(/([\\;,":])/g, "\\$1");
}

export function buildPayload(ssid: string, password: string, enc: Enc, hidden: boolean): string {
  const parts = [`T:${enc}`, `S:${esc(ssid)}`];
  if (enc !== "nopass") parts.push(`P:${esc(password)}`);
  if (hidden) parts.push("H:true");
  return `WIFI:${parts.join(";")};;`;
}
