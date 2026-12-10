/**
 * Regions where Google Consent Mode starts with everything denied until the visitor
 * agrees: the 27 EU states + Iceland, Liechtenstein, Norway (EEA) + the UK + Switzerland.
 * Google applies the most specific `default`, so a region-less default covers everyone
 * else (https://developers.google.com/tag-platform/security/guides/consent — "region").
 */
export const REGULATED_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT",
  "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "IS", "LI", "NO", "GB", "CH",
] as const;

export const CONSENT_KEY = "iznkit:consent";

/**
 * Inline script text: two defaults in a row, then the saved choice.
 *  - everywhere except REGULATED_REGIONS: granted, unless the browser sends Global Privacy
 *    Control (then denied);
 *  - REGULATED_REGIONS: denied, wait_for_update 500 ms for the saved choice;
 *  - a saved "denied" is always respected; GPC always wins over a saved "granted".
 * The visitor can change the choice any time via "Cookie settings" in the footer.
 */
export function consentDefaultScript(): string {
  const regions = JSON.stringify(REGULATED_REGIONS);
  return (
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;" +
    "var _gpc=navigator.globalPrivacyControl===true;" +
    "var _o=_gpc?'denied':'granted';" +
    "gtag('consent','default',{ad_storage:_o,ad_user_data:_o,ad_personalization:_o,analytics_storage:_o});" +
    `gtag('consent','default',{region:${regions},ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});` +
    `try{var _c=localStorage.getItem('${CONSENT_KEY}');if(_gpc)_c='denied';` +
    "if(_c==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}" +
    "else if(_c==='denied'){gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});}}catch(e){}"
  );
}
