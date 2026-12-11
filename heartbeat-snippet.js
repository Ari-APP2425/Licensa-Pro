// Vendose te aplikacioni i klientit (pasi licensa është verifikuar si e vlefshme).
// Dërgon vetëm hash-in e çelësit (të njëjtin që përdor për listën e çaktivizuarave), asnjë emër.
const PING_URL = 'https://EMRI-IT.WORKERS.DEV/ping';   // <-- ndrysho me adresën e Worker-it tënd

async function licensePing(licenseKey) {
  try {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(licenseKey));
    const h = Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 32);
    await fetch(PING_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ h }), keepalive: true });
  } catch (e) { /* pa internet: injoroje */ }
}
// licensePing(licenseKey); setInterval(() => licensePing(licenseKey), 10 * 60 * 1000);
