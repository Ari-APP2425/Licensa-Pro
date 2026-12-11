<!DOCTYPE html>
<html lang="sq">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gjeneratori i licensave</title>
<style>
  :root { --bg:#f5f6f8; --card:#fff; --text:#1b1f27; --muted:#6b7280; --line:#e5e7eb; --accent:#185FA5; --ok:#15803d; --bad:#b91c1c; --warn:#b45309; }
  @media (prefers-color-scheme: dark) { :root { --bg:#12151b; --card:#1b1f27; --text:#e6e8ec; --muted:#9aa1ad; --line:#2b313c; --accent:#5aa2e6; --ok:#4ade80; --bad:#f87171; --warn:#fbbf24; } }
  * { box-sizing:border-box; }
  body { margin:0; font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif; background:var(--bg); color:var(--text); }
  .wrap { max-width:1700px; width:100%; margin:0 auto; padding:16px; }
  @media (min-width:1200px) { .wrap { width:96vw; } }
  h1 { font-size:20px; margin:0 0 14px; }
  .card { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:14px; margin-bottom:14px; }
  .row { display:flex; flex-wrap:wrap; gap:10px; align-items:flex-end; }
  label { display:flex; flex-direction:column; font-size:12px; color:var(--muted); gap:3px; }
  input, select, textarea { font:inherit; padding:7px 9px; border:1px solid var(--line); border-radius:7px; background:var(--bg); color:var(--text); }
  textarea { width:100%; font-family:ui-monospace,Consolas,monospace; font-size:12px; }
  button { font:inherit; padding:7px 12px; border:1px solid var(--line); border-radius:7px; background:var(--card); color:var(--text); cursor:pointer; }
  button.primary { background:var(--accent); border-color:var(--accent); color:#fff; }
  button.danger { color:var(--bad); }
  .tabs { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; }
  .tab { padding:6px 12px; border-radius:99px; font-size:13px; }
  .tab .n { opacity:.65; margin-left:4px; font-size:12px; }
  .tab.on { background:var(--accent); border-color:var(--accent); color:#fff; }
  .tab.zero { opacity:.55; }
  .chk { flex-direction:row; align-items:center; gap:6px; font-size:13px; color:var(--text); }
  .tablewrap { overflow-x:auto; }
  table { width:100%; border-collapse:collapse; }
  th, td { text-align:left; padding:8px 6px; border-bottom:1px solid var(--line); vertical-align:top; }
  td.nw, th.nw { white-space:nowrap; }
  td.dev { font-family:ui-monospace,Consolas,monospace; font-size:12px; white-space:nowrap; }
  td.namecell { min-width:150px; cursor:pointer; }
  td.namecell:hover b { text-decoration:underline; }
  td.actions { width:1%; }
  .acts { display:grid; grid-template-columns:32px 78px 68px 88px 32px; gap:4px; align-items:center; }
  .acts button { height:30px; padding:0 6px; font-size:12px; display:inline-flex; align-items:center; justify-content:center; white-space:nowrap; }
  .acts button svg { width:16px; height:16px; display:block; }
  .acts .wa { color:#25D366; }
  .acts button:disabled { opacity:.35; cursor:not-allowed; }
  tr.off td:not(.actions) { opacity:.5; }
  th { font-size:12px; color:var(--muted); }
  .keycell { font-family:ui-monospace,Consolas,monospace; font-size:11px; max-width:150px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; cursor:pointer; }
  .badge { padding:2px 8px; border-radius:99px; font-size:12px; border:1px solid currentColor; white-space:nowrap; }
  .ok { color:var(--ok); } .bad { color:var(--bad); } .warn { color:var(--warn); }
  .muted { color:var(--muted); }
  .result { margin-top:10px; padding:10px; border:1px dashed var(--accent); border-radius:8px; font-family:ui-monospace,Consolas,monospace; font-size:12px; word-break:break-all; cursor:pointer; }
  .hidden { display:none; }
  dialog { background:var(--card); color:var(--text); border:1px solid var(--line); border-radius:10px; padding:16px; max-width:340px; }
  dialog::backdrop { background:rgba(0,0,0,.4); }
  .toast { position:fixed; bottom:16px; left:50%; transform:translateX(-50%); background:var(--text); color:var(--bg); padding:8px 14px; border-radius:8px; opacity:0; transition:opacity .2s; pointer-events:none; }
  .toast.show { opacity:1; }
  #lock { position:fixed; inset:0; z-index:9999; background:var(--bg); display:flex; align-items:center; justify-content:center; padding:16px; }
  #lock .box { background:var(--card); border:1px solid var(--line); border-radius:12px; padding:22px; width:100%; max-width:320px; display:flex; flex-direction:column; gap:10px; }
  #lock h2 { margin:0; font-size:17px; } #lock input { text-align:center; font-size:18px; letter-spacing:4px; }
  #lockBtn { position:fixed; top:10px; right:12px; z-index:50; font-size:12px; padding:4px 10px; }
  #setTabs .tab { cursor:pointer; }
  #setBox .panel { display:none; margin-top:12px; padding-top:10px; border-top:1px solid var(--line); }
  #setBox .panel.on { display:block; }
</style>
</head>
<body>
<div id="lock"><div class="box">
  <h2 id="lockTitle">Hyrje</h2>
  <p class="muted" id="lockMsg" style="margin:0;font-size:12px"></p>
  <input id="pin1" type="password" inputmode="numeric" autocomplete="off" placeholder="PIN">
  <input id="pin2" type="password" inputmode="numeric" autocomplete="off" placeholder="Përsërite PIN" style="display:none">
  <button class="primary" id="pinGo">Hyr</button>
</div></div>
<button id="lockBtn" style="display:none">🔒 Kyç</button>
<div class="wrap">
  <h1>Gjeneratori i licensave</h1>

  <div class="card">
    <b>Gjenero licencë</b>
    <div class="row" style="margin-top:10px">
      <label>Aplikacioni
        <select id="product"></select>
      </label>
      <label>Klienti<input id="client" placeholder="Emri i klientit"></label>
      <label>Biznesi<input id="business" placeholder="Emri i biznesit"></label>
      <label>Shënim (opsional)<input id="note" placeholder="Telefon, adresë, koment..."></label>
      <label>Afati
        <select id="months">
          <option value="1">1 muaj</option><option value="3">3 muaj</option><option value="6">6 muaj</option>
          <option value="12" selected>1 vit</option><option value="24">2 vite</option>
        </select>
      </label>
      <label>ID e kompjuterit të klientit (e detyrueshme)<input id="device" placeholder="PC-XXXX-XXXX-XXXX" style="min-width:210px"></label>
      <button class="primary" id="gen">Gjenero</button>
    </div>
    <div id="out" class="result hidden" title="Kliko për ta kopjuar"></div>
  </div>

  <div class="card">
    <div class="row" style="margin-bottom:10px; justify-content:space-between">
      <b>Licensat e lëshuara</b>
      <div class="row">
        <label class="chk"><input type="checkbox" id="hideOff"> Fshih të vjetrat</label>
        <input id="q" placeholder="Kërko...">
        <button id="dedupe" title="Heq rreshtat e çaktivizuar që kanë një licencë aktive për të njëjtën PC, aplikacion dhe afat">Pastro dublikatet</button>
      </div>
    </div>
    <div class="tabs" id="tabs"></div>
    <div class="tablewrap">
      <table>
        <thead><tr><th class="nw">Data</th><th class="nw">Aplikacioni</th><th>Klienti / Biznesi</th><th class="nw">Skadon</th><th class="nw">Pajisja</th><th class="nw">Statusi</th><th class="nw">Online</th><th>Çelësi</th><th></th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </div>
  </div>

  <div class="card" id="setBox">
    <b>Cilësimet</b>
    <div class="tabs" id="setTabs" style="margin:10px 0 0">
      <button class="tab" data-p="on">📊 Online</button>
      <button class="tab" data-p="apps">📱 Aplikacionet</button>
      <button class="tab" data-p="sup">📞 Suporti</button>
      <button class="tab" data-p="gh">☁️ GitHub</button>
      <button class="tab" data-p="key">🔑 Çelësi &amp; kopja rezervë</button>
    </div>
    <div class="panel" data-p="on">
      <p class="muted" style="margin:0 0 4px;font-size:12px">Shfaq cilat licensa janë aktive tani (Cloudflare Worker).</p>
    <div class="row" style="margin-top:10px">
      <label>Adresa e Worker-it<input id="onUrl" placeholder="https://licensa-online.xxxx.workers.dev" style="width:300px"></label>
      <label>ADMIN_TOKEN<input id="onToken" type="password" autocomplete="off" style="width:200px"></label>
      <button class="primary" id="onSave">Ruaj</button>
      <span id="onStatus" class="muted" style="font-size:12px"></span>
    </div>
    <p class="muted" style="font-size:12px;margin:6px 0 0">Ruhet vetëm në këtë shfletues dhe nuk përfshihet në kopjen rezervë. Online = sinjal brenda 20 minutave të fundit. Përditësohet çdo minutë.</p>
    <div class="row" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line)">
      <b style="font-size:13px">☁️ Kopja në cloud</b>
      <button id="cloudPush">Ruaj në cloud tani</button>
      <button id="cloudPull">Rikthe nga cloud</button>
      <span id="cloudStatus" class="muted" style="font-size:12px"></span>
    </div>
    <p class="muted" style="font-size:12px;margin:6px 0 0">Licensat dhe çelësi privat ruhen automatikisht të koduara (AES) te Cloudflare sa herë që ndryshon diçka. Në shfletues ose pajisje të re: vendos Worker-in dhe ADMIN_TOKEN, kliko Ruaj, pastaj <b>Rikthe nga cloud</b>. <b>Ruaje ADMIN_TOKEN diku të sigurt</b> — pa të kopja nuk hapet.</p>
    </div>
    <div class="panel" data-p="apps">
      <p class="muted" style="margin:0 0 4px;font-size:12px">Shto, riemërto ose fshi aplikacione.</p>
    <div class="tablewrap" style="margin-top:10px">
      <table>
        <thead><tr><th>Kodi</th><th>Emri</th><th>Licensa</th><th></th></tr></thead>
        <tbody id="appRows"></tbody>
      </table>
    </div>
    <div class="row" style="margin-top:10px">
      <label>Kodi i ri (2–6 shkronja/numra)<input id="newCode" placeholder="p.sh. BAR" maxlength="6" style="width:150px;text-transform:uppercase"></label>
      <label>Emri i aplikacionit<input id="newName" placeholder="p.sh. BarPro" style="min-width:200px"></label>
      <button class="primary" id="addApp">Shto aplikacion</button>
    </div>
    <p class="muted" style="margin-bottom:0;font-size:12px"><b>Emri</b> ndryshohet lirisht kurdo. <b>Kodi</b> nuk ndryshohet pasi të ketë licensa, sepse është i firmosur brenda çelësit; aplikacioni i ri duhet të pranojë të njëjtin kod kur kontrollon licencën. Aplikacioni fshihet vetëm kur nuk ka asnjë licencë.</p>
    </div>
    <div class="panel" data-p="sup">
      <p class="muted" style="margin:0 0 4px;font-size:12px">Kontaktet që shfaqen te aplikacioni, të ruajtura në support.json.</p>
    <div class="row" style="margin-top:10px">
      <label>Telefoni kryesor<input id="spPhone" placeholder="+355..." style="width:170px"></label>
      <label>Telefona shtesë (me presje)<input id="spExtra" placeholder="+355..., +355..." style="width:230px"></label>
      <label>Instagram<input id="spIg" placeholder="@emri ose link" style="width:200px"></label>
      <label>Facebook<input id="spFb" placeholder="link" style="width:200px"></label>
    </div>
    <div class="row" style="margin-top:10px">
      <label>WhatsApp (numër ose link; bosh = merret nga telefoni kryesor)<input id="spWa" placeholder="+355... ose link wa.me" style="width:260px"></label>
      <label>Viber (numër ose link)<input id="spViber" placeholder="+355..." style="width:170px"></label>
      <label>Telegram (@përdorues, numër ose link)<input id="spTg" placeholder="@emri ose +355..." style="width:210px"></label>
      <label>TikTok (@përdorues ose link)<input id="spTt" placeholder="@emri ose link" style="width:200px"></label>
    </div>
    <label style="margin-top:10px">Mesazh për klientët (opsional, shfaqet te aplikacioni)<input id="spMsg" placeholder="p.sh. Na kontaktoni për rinovim"></label>
    <div class="row" style="margin-top:10px">
      <button class="primary" id="dlJson">Shkarko support.json</button>
      <span class="muted" style="font-size:12px">Licensa të çaktivizuara që përfshihen: <b id="revCount">0</b></span>
    </div>
    </div>
    <div class="panel" data-p="gh">
      <p class="muted" style="margin:0 0 4px;font-size:12px">Publikim automatik i support.json te GitHub.</p>
    <div class="row" style="margin-top:14px">
      <label>GitHub repository<input id="ghRepo" placeholder="Ari-APP2425/Licensa-Pro" style="width:220px"></label>
      <label>Branch<input id="ghBranch" style="width:80px"></label>
      <label>Skedari<input id="ghPath" style="width:130px"></label>
      <label>Token GitHub (fine-grained)<input id="ghToken" type="password" autocomplete="off" style="width:250px"></label>
    </div>
    <div class="row" style="margin-top:8px">
      <label class="chk"><input type="checkbox" id="ghAuto"> Publiko automatikisht pas ndryshimeve</label>
      <button id="ghPub">Publiko tani</button>
      <span id="ghStatus" class="muted" style="font-size:12px"></span>
    </div>
    <p class="muted" style="font-size:12px;margin:6px 0 0">Token-i ruhet vetëm në këtë shfletues dhe <b>nuk përfshihet në kopjen rezervë</b>. Krijoje te GitHub → Settings → Developer settings → Fine-grained tokens, me <b>Only select repositories → Licensa-Pro</b> dhe <b>Contents: Read and write</b> (asgjë tjetër).</p>
    <p class="muted" style="margin-bottom:0;font-size:12px">Ngarkoje <code>support.json</code> në GitHub (Upload files) çdo herë që ndryshon kontaktet ose çaktivizon licensa. Çaktivizimet ruhen si <b>hash</b> (SHA-256, 32 karakteret e para të çelësit), pa emra klientësh. Kontaktet ruhen automatikisht këtu dhe përdoren edhe te <b>Shkarko license-config.js</b>.</p>
    </div>
    <div class="panel" data-p="key">
      <p class="muted" style="margin:0 0 4px;font-size:12px">Çelësi publik për aplikacionet dhe kopja rezervë e licensave.</p>
    <b>Çelësi publik</b> <span class="muted">— kliko <b>Shkarko license-config.js</b> dhe vendose skedarin te <code>public\</code> e aplikacionit (një herë; i njëjti për të gjitha aplikacionet)</span>
    <textarea id="pub" rows="4" readonly></textarea>
    <div class="row" style="margin-top:8px">
      <button class="primary" id="dlCfg">Shkarko license-config.js</button>
      <button id="copyPub">Kopjo çelësin publik</button>
      <button id="exportBtn">Ruaj kopje rezervë (JSON)</button>
      <button id="importBtn">Rikthe kopjen rezervë</button>
      <input type="file" id="importFile" accept=".json" class="hidden">
    </div>
    <p class="muted" style="margin-bottom:0">Çelësi privat ruhet vetëm në këtë shfletues. <b>Ruaj kopjen rezervë dhe mos e humb</b> — pa të nuk mund të lëshosh më licensa që pranohen nga aplikacionet e instaluara. Mos e jep skedarin e rezervës askujt.</p>
    </div>
  </div>
</div>
<dialog id="rnDlg">
  <b>Rinovo licencën</b>
  <p id="rnInfo" class="muted"></p>
  <div class="row" id="rnOpts">
    <button class="primary" data-rnm="1">+1 muaj</button>
    <button class="primary" data-rnm="3">+3 muaj</button>
    <button class="primary" data-rnm="6">+6 muaj</button>
    <button class="primary" data-rnm="12">+1 vit</button>
  </div>
  <p id="rnNew" class="muted"></p>
  <button id="rnCancel">Anulo</button>
</dialog>
<dialog id="edDlg" style="max-width:440px;width:92%">
  <b>Ndrysho të dhënat</b>
  <div style="display:flex;flex-direction:column;gap:10px;margin-top:10px">
    <label>Klienti<input id="edClient"></label>
    <label>Biznesi<input id="edBusiness"></label>
    <label>Shënim<textarea id="edNote" rows="3" style="font-family:inherit;font-size:14px"></textarea></label>
    <label>ID e kompjuterit (e pandryshueshme)<input id="edDevice" disabled></label>
    <label>Çelësi i licencës (i pandryshueshëm)<textarea id="edKey" rows="3" readonly disabled></textarea></label>
  </div>
  <p class="muted" style="font-size:12px">Emri i klientit, biznesi dhe shënimi ndryshohen lirisht sa herë të duash (ruhen në listën këtu). Çelësi, ID e kompjuterit, aplikacioni dhe afati nuk ndryshojnë (janë të nënshkruara brenda çelësit). Për afat të ri përdor <b>Rinovo</b>, për kompjuter tjetër <b>Transfero</b> (aty mund t'i ndryshosh edhe emrat).</p>
  <div class="row"><button class="primary" id="edSave">Ruaj</button><button id="edCancel">Anulo</button></div>
</dialog>
<dialog id="trDlg" style="max-width:440px;width:92%">
  <b>Transfero licencën</b>
  <p id="trInfo" class="muted"></p>
  <div style="display:flex;flex-direction:column;gap:10px">
    <label>ID e kompjuterit të ri<input id="trDevice" placeholder="PC-XXXX-XXXX-XXXX"></label>
    <label>Klienti<input id="trClient"></label>
    <label>Biznesi<input id="trBusiness"></label>
    <p id="trHint" class="ok" style="margin:0;font-size:12px"></p>
    <label>Shënim<textarea id="trNote" rows="2" style="font-family:inherit;font-size:14px"></textarea></label>
  </div>
  <p class="muted" style="font-size:12px">Emrat janë të plotësuar me ato të vjetrat — ndryshoji nëse licenca shkon te një person ose biznes tjetër. Gjenerohet çelës i ri me emrat e rinj; aplikacioni dhe afati mbeten të njëjtë. Licenca transferohet vetëm brenda të njëjtit aplikacion. Licenca e vjetër çaktivizohet automatikisht; e reja mund të transferohet ose rinovohet përsëri.</p>
  <div class="row"><button class="primary" id="trSave">Transfero</button><button id="trCancel">Anulo</button></div>
</dialog>
<div class="toast" id="toast"></div>

<script>
const $ = id => document.getElementById(id);
const NAMES = { SOF:'SofraPro', ARK:'ArkaPro', DYQ:'DyqanPro', PHA:'PharmaPro', TRV:'TravelPro', HOT:'HotelPro' }; // fillohet nga state.apps
let curProd = '';
const appName = k => NAMES[k] || k;
function syncApps() {
  Object.keys(NAMES).forEach(k => delete NAMES[k]);
  Object.assign(NAMES, state.apps);
  if (curProd && !NAMES[curProd]) curProd = '';
  const sel = $('product'), prev = sel.value || 'PHA';
  sel.innerHTML = Object.entries(NAMES).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('');
  if (NAMES[prev]) sel.value = prev;
}
function renderApps() {
  const cnt = k => state.issued.filter(l => l.product === k).length;
  $('appRows').innerHTML = Object.entries(NAMES).map(([k, v]) =>
    `<tr><td class="dev">${esc(k)}</td><td><input data-appname="${esc(k)}" value="${esc(v)}" style="width:100%;min-width:140px"></td><td class="nw muted">${cnt(k)}</td>
     <td class="nw"><button data-appsave="${esc(k)}">Ruaj emrin</button>
     <button class="danger" data-appdel="${esc(k)}" ${cnt(k) ? 'disabled title="Ka licensa — nuk fshihet"' : ''}>Fshi</button></td></tr>`).join('');
}
// --- Kontakte suporti + lista e çaktivizuarave (online) ---
const SUPPORT_IDS = { spPhone:'contact', spIg:'instagram', spFb:'facebook', spWa:'whatsapp', spViber:'viber', spTg:'telegram', spTt:'tiktok', spMsg:'message' };
function loadSupport() {
  const u = state.support;
  $('spPhone').value = u.contact || ''; $('spExtra').value = (u.extraPhones || []).join(', ');
  $('spIg').value = u.instagram || ''; $('spFb').value = u.facebook || ''; $('spMsg').value = u.message || '';
  $('spWa').value = u.whatsapp || ''; $('spViber').value = u.viber || ''; $('spTg').value = u.telegram || ''; $('spTt').value = u.tiktok || '';
}
function readSupport() {
  state.support = { contact: $('spPhone').value.trim(), extraPhones: $('spExtra').value.split(',').map(x => x.trim()).filter(Boolean),
    instagram: $('spIg').value.trim(), facebook: $('spFb').value.trim(), message: $('spMsg').value.trim(),
    whatsapp: $('spWa').value.trim(), viber: $('spViber').value.trim(), telegram: $('spTg').value.trim(), tiktok: $('spTt').value.trim() };
  save();
}
const revoke = k => { if (!state.revoked.includes(k)) state.revoked.push(k); };
const unrevoke = k => { state.revoked = state.revoked.filter(x => x !== k); };
async function keyHash(k) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k));
  return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
}
// --- Publikim automatik në GitHub ---
// Kthen numrin/përdoruesin në link të gatshëm (aplikacionet marrin gjithmonë linkun e plotë)
const onlyDigits = v => String(v || '').replace(/\D/g, '');
const isUrl = v => /^https?:\/\//i.test(v);
function linkWa(v) { v = (v || '').trim(); if (!v) return ''; if (isUrl(v)) return v; const d = onlyDigits(v); return d ? 'https://wa.me/' + d : ''; }
function linkViber(v) { v = (v || '').trim(); if (!v) return ''; if (isUrl(v) || /^viber:\/\//i.test(v)) return v; const d = onlyDigits(v); return d ? 'viber://chat?number=%2B' + d : ''; }
function linkTg(v) { v = (v || '').trim(); if (!v) return ''; if (isUrl(v)) return v; if (/^\+?[\d\s]+$/.test(v)) return 'https://t.me/+' + onlyDigits(v); return 'https://t.me/' + v.replace(/^@/, ''); }
function linkTt(v) { v = (v || '').trim(); if (!v) return ''; if (isUrl(v)) return v; return 'https://www.tiktok.com/@' + v.replace(/^@/, ''); }
function supportLinks(u) {
  const o = { contact: u.contact, extraPhones: u.extraPhones, instagram: u.instagram, facebook: u.facebook };
  const wa = linkWa(u.whatsapp), vb = linkViber(u.viber), tg = linkTg(u.telegram), tt = linkTt(u.tiktok);
  if (wa) o.whatsapp = wa; // bosh = aplikacioni e ndërton nga telefoni kryesor
  if (vb) o.viber = vb; if (tg) o.telegram = tg; if (tt) o.tiktok = tt;
  return o;
}
async function buildSupport() {
  const u = state.support;
  return { updated: new Date().toISOString(),
    support: supportLinks(u),
    message: u.message,
    revokedFormat: 'sha256(licenseKey) hex, first 32 chars',
    revoked: await Promise.all(state.revoked.map(keyHash)) };
}
function loadGh() {
  const g = state.gh;
  $('ghRepo').value = g.repo; $('ghBranch').value = g.branch; $('ghPath').value = g.path; $('ghToken').value = g.token; $('ghAuto').checked = !!g.auto;
}
function readGh() {
  state.gh = { repo: $('ghRepo').value.trim(), branch: $('ghBranch').value.trim() || 'main', path: $('ghPath').value.trim() || 'support.json',
    token: $('ghToken').value.trim(), auto: $('ghAuto').checked };
  save();
}
function ghStatus(t, bad) { const e = $('ghStatus'); e.textContent = t; e.className = bad ? 'bad' : 'muted'; e.style.fontSize = '12px'; }
async function publish(silent) {
  const g = state.gh;
  if (!g.repo || !g.token) { if (!silent) toast('Plotëso repository dhe token-in'); return; }
  try {
    ghStatus('Po publikohet...');
    const api = 'https://api.github.com/repos/' + g.repo + '/contents/' + g.path.split('/').map(encodeURIComponent).join('/');
    const headers = { Authorization: 'Bearer ' + g.token, Accept: 'application/vnd.github+json' };
    let sha;
    const r = await fetch(api + '?ref=' + encodeURIComponent(g.branch), { headers, cache: 'no-store' });
    if (r.ok) sha = (await r.json()).sha;
    else if (r.status !== 404) throw new Error(r.status === 401 || r.status === 403 ? 'Token i pavlefshëm ose pa leje (' + r.status + ')' : 'GitHub ' + r.status);
    const text = JSON.stringify(await buildSupport(), null, 2);
    const body = { message: 'Update ' + g.path, content: btoa(unescape(encodeURIComponent(text))), branch: g.branch };
    if (sha) body.sha = sha;
    const put = await fetch(api, { method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!put.ok) throw new Error(put.status === 401 || put.status === 403 ? 'Token i pavlefshëm ose pa leje (' + put.status + ')' : put.status === 404 ? 'Repository ose branch nuk u gjet' : 'GitHub ' + put.status);
    ghStatus('Publikuar më ' + new Date().toLocaleTimeString('sq-AL') + ' (mund të vonojë disa minuta te klientët)');
    if (!silent) toast('U publikua në GitHub');
  } catch (e) { ghStatus('Dështoi: ' + e.message, true); if (!silent) toast('Publikimi dështoi'); }
}
let pubTimer = null;
function autoPublish() {
  if (!state.gh.auto || !state.gh.token || !state.gh.repo) return;
  clearTimeout(pubTimer); ghStatus('Publikim pas disa sekondash...');
  pubTimer = setTimeout(() => publish(true), 2000);
}
function saveApps(msg) { save(); syncApps(); renderApps(); render(); if (msg) toast(msg); }
const STORE = 'lic_gen_v1';
let state = JSON.parse(localStorage.getItem(STORE) || 'null'); // {priv, pub, issued:[]}
let privKey = null;

const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 1800); }
function save() { localStorage.setItem(STORE, JSON.stringify(state)); if (typeof cloudSchedule === 'function') cloudSchedule(); }
async function copy(t) { try { await navigator.clipboard.writeText(t); toast('U kopjua'); } catch (e) { prompt('Kopjo:', t); } }

async function init() {
  if (!state) {
    const kp = await crypto.subtle.generateKey({ name:'ECDSA', namedCurve:'P-256' }, true, ['sign','verify']);
    state = { priv: await crypto.subtle.exportKey('jwk', kp.privateKey), pub: await crypto.subtle.exportKey('jwk', kp.publicKey), issued: [] };
    save();
  }
  if (!state.apps) state.apps = { ...NAMES };
  if (!state.support) state.support = { contact:'', extraPhones:[], instagram:'', facebook:'', whatsapp:'', viber:'', telegram:'', tiktok:'', message:'' };
  if (!state.revoked) state.revoked = [];
  state.gh = Object.assign({ repo:'Ari-APP2425/Licensa-Pro', branch:'main', path:'support.json', token:'', auto:false }, state.gh || {});
  state.issued.forEach(l => { if (l.transferred) revoke(l.key); else unrevoke(l.key); });
  save();
  privKey = await crypto.subtle.importKey('jwk', state.priv, { name:'ECDSA', namedCurve:'P-256' }, false, ['sign']);
  const pub = { kty: state.pub.kty, crv: state.pub.crv, x: state.pub.x, y: state.pub.y };
  $('pub').value = JSON.stringify(pub);
  syncApps(); renderApps(); loadSupport(); loadGh();
  render();
}

function fmtDate(d) { return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
function expiryDate(months, base) {
  const now = base || new Date(), day = now.getDate();
  const t = new Date(now.getFullYear(), now.getMonth() + months, 1);
  const last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  t.setDate(Math.min(day, last));
  return fmtDate(t);
}

async function createLicense({ product, client, business, expires, device, note }) {
  const payload = { p: product, c: client, b: business, e: expires, d: device, n: Date.now().toString(36) };
  const payloadB64 = b64u(new TextEncoder().encode(JSON.stringify(payload)));
  const signed = product + '.' + payloadB64;
  const sig = await crypto.subtle.sign({ name:'ECDSA', hash:'SHA-256' }, privKey, new TextEncoder().encode(signed));
  const key = signed + '.' + b64u(sig);
  const rec = { key, product, client, business, expires, device, note: note || '', created: new Date().toISOString() };
  state.issued.unshift(rec);
  save();
  return rec;
}

function waMessage(l) {
  return 'Çelësi i licencës ' + appName(l.product) + ' (vlen deri më ' + l.expires + '):\n\n' + l.key +
    '\n\nHape ' + appName(l.product) + ' → ngjite çelësin te ekrani "Aktivizo Licencën" → kliko Aktivizo.';
}

function showOut(rec) {
  $('out').textContent = rec.key; $('out').classList.remove('hidden');
  copy(waMessage(rec));
  toast('U kopjua mesazhi për WhatsApp (me çelësin brenda)');
}

function validDevice(d) { return /^PC-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(d); }

async function generate() {
  const device = $('device').value.trim().toUpperCase();
  const client = $('client').value.trim(), business = $('business').value.trim();
  if (!client && !business) { toast('Shkruaj klientin ose biznesin'); return; }
  if (!validDevice(device)) { toast('ID e kompjuterit duhet të jetë si PC-XXXX-XXXX-XXXX'); return; }
  const rec = await createLicense({ product: $('product').value, client, business, expires: expiryDate(+$('months').value), device, note: $('note').value.trim() });
  $('device').value = ''; $('note').value = '';
  showOut(rec); render();
}

let trIdx = null;
function transfer(i) {
  const old = state.issued[i];
  if (old.expires && new Date(old.expires + 'T23:59:59') < Date.now()) { alert('Kjo licencë ka skaduar — nuk ka kohë të mbetur për ta transferuar.'); return; }
  if (old.transferred) { alert('Kjo licencë është çaktivizuar (është transferuar tashmë).'); return; }
  trIdx = i;
  $('trInfo').textContent = appName(old.product) + ' — nga ' + (old.device || 'çdo pajisje') + (old.expires ? ', skadon ' + old.expires : '');
  $('trDevice').value = ''; $('trClient').value = old.client || ''; $('trBusiness').value = old.business || ''; $('trNote').value = old.note || '';
  $('trHint').textContent = '';
  $('trDlg').showModal(); $('trDevice').focus();
}
// Licencë e çaktivizuar më parë për të njëjtën PC, aplikacion dhe afat -> riaktivizohet në vend që të krijohet e re
function findReusable(old, dev) {
  return state.issued.find(o => o !== old && o.transferred && o.product === old.product && o.device === dev && o.expires === old.expires && !o.renewed);
}
function updateTrHint() {
  const old = state.issued[trIdx]; if (!old) return;
  const dev = $('trDevice').value.trim().toUpperCase();
  $('trHint').textContent = (validDevice(dev) && dev !== old.device && findReusable(old, dev))
    ? 'Kjo PC ka pasur këtë licencë më parë — do të riaktivizohet licenca ekzistuese (i njëjti çelës) dhe kjo aktuale çaktivizohet.' : '';
}
async function doTransfer() {
  const old = state.issued[trIdx]; if (!old || old.transferred) return;
  const dev = $('trDevice').value.trim().toUpperCase();
  const client = $('trClient').value.trim(), business = $('trBusiness').value.trim();
  if (!validDevice(dev)) { toast('ID duhet të jetë si PC-XXXX-XXXX-XXXX'); return; }
  const product = old.product;
  if (dev === old.device) { toast('Kjo është e njëjta ID'); return; }
  if (!client && !business) { toast('Shkruaj klientin ose biznesin'); return; }
  const note = $('trNote').value.trim();
  const back = findReusable(old, dev);
  let rec;
  if (back) {
    // Kthim te PC-ja e mëparshme: riaktivizohet licenca ekzistuese (i njëjti çelës), s'krijohet e re
    delete back.transferred; unrevoke(back.key);
    back.client = client; back.business = business; back.note = note;
    back.reactivated = new Date().toISOString();
    rec = back;
  } else {
    rec = await createLicense({ product, client, business, expires: old.expires, device: dev, note });
  }
  old.transferred = { to: dev, at: new Date().toISOString() }; revoke(old.key);
  save(); $('trDlg').close(); showOut(rec); render(); autoPublish();
  if (back) toast('U riaktivizua licenca ekzistuese e ' + dev);
}

// Riaktivizim manual: licenca bëhet aktive dhe ajo ku ishte transferuar (nëse ekziston) çaktivizohet
function activate(i) {
  const l = state.issued[i]; if (!l || !l.transferred) return;
  const to = l.transferred.to;
  // çaktivizohen TË GJITHA licencat aktive të kësaj aplikacioni që janë për PC-në ku ishte transferuar (jo vetëm e para)
  const others = state.issued.filter(o => o !== l && !o.transferred && !o.renewed && o.product === l.product && o.device === to);
  delete l.transferred; unrevoke(l.key); l.reactivated = new Date().toISOString();
  others.forEach(o => { o.transferred = { to: l.device, at: new Date().toISOString() }; revoke(o.key); });
  save(); render(); autoPublish();
  toast('U aktivizua ' + l.device + (others.length ? ' — u çaktivizua ' + to + (others.length > 1 ? ' (' + others.length + ' rreshta)' : '') : ''));
}
let edIdx = null;
function openEdit(i) {
  const l = state.issued[i]; if (!l) return;
  edIdx = i;
  $('edClient').value = l.client || ''; $('edBusiness').value = l.business || ''; $('edNote').value = l.note || '';
  $('edDevice').value = l.device || ''; $('edKey').value = l.key;
  $('edDlg').showModal();
}
function saveEdit() {
  const l = state.issued[edIdx]; if (!l) return;
  const c = $('edClient').value.trim(), b = $('edBusiness').value.trim();
  if (!c && !b) { toast('Shkruaj klientin ose biznesin'); return; }
  l.client = c; l.business = b; l.note = $('edNote').value.trim();   // key dhe device NUK preken kurrë
  l.edited = new Date().toISOString();
  save(); $('edDlg').close(); render(); toast('U ruajt');
}

let rnIdx = null;
function renewBase(old) {
  if (old.expires && new Date(old.expires + 'T23:59:59') > Date.now()) return new Date(old.expires + 'T00:00:00');
  return new Date();
}
function renew(i) {
  const old = state.issued[i];
  rnIdx = i;
  const active = old.expires && new Date(old.expires + 'T23:59:59') > Date.now();
  $('rnInfo').textContent = appName(old.product) + ' — ' + (old.client || old.business) + '. ' +
    (active ? 'Skadon më ' + old.expires + '; afati shtohet mbi këtë datë.' : 'Ka skaduar; afati llogaritet nga sot.');
  $('rnDlg').showModal();
}
async function doRenew(months) {
  const old = state.issued[rnIdx]; if (!old) return;
  const expires = expiryDate(months, renewBase(old));
  const rec = await createLicense({ product: old.product, client: old.client, business: old.business, expires, device: old.device, note: old.note });
  old.renewed = { to: expires, at: new Date().toISOString() };
  save(); $('rnDlg').close(); showOut(rec); render();
}

const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
const DEL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2m2 0l-1 14a1 1 0 01-1 1H7a1 1 0 01-1-1L5 6m5 5v6m4-6v6"/></svg>';
function renderTabs() {
  const live = l => !l.transferred && !l.renewed;
  const cnt = k => state.issued.filter(l => live(l) && (!k || l.product === k)).length;
  $('tabs').innerHTML = [['', 'Të gjitha'], ...Object.entries(NAMES)].map(([k, v]) =>
    `<button class="tab${curProd === k ? ' on' : ''}${cnt(k) ? '' : ' zero'}" data-tab="${k}">${v}<span class="n">${cnt(k)}</span></button>`).join('');
}
function render() {
  renderTabs();
  $('revCount').textContent = state.revoked.length;
  const fp = curProd, hide = $('hideOff').checked, q = $('q').value.trim().toLowerCase();
  const list = state.issued.map((l, i) => ({ ...l, i })).filter(l => (!fp || l.product === fp) && !(hide && (l.transferred || l.renewed)) && (!q || [l.client, l.business, l.note, l.device, l.key].join(' ').toLowerCase().includes(q)));
  $('rows').innerHTML = list.map(l => {
    let st = '<span class="badge ok">Aktive</span>';
    const left = l.expires ? Math.ceil((new Date(l.expires + 'T23:59:59') - Date.now()) / 86400000) : null;
    if (l.transferred) st = '<span class="badge bad">Çaktivizuar</span>';
    else if (l.renewed) st = `<span class="badge muted">Rinovuar → ${l.renewed.to}</span>`;
    else if (left !== null && left < 0) st = '<span class="badge bad">Skaduar</span>';
    else if (left !== null && left <= 7) st = `<span class="badge warn">Skadon (${left}d)</span>`;
    const rem = left === null ? '' : (left < 0 ? '' : `<br><span class="muted">${left} ditë të mbetura</span>`);
    const off = !!l.transferred, dis = off ? ' disabled' : '';
    return `<tr class="${off ? 'off' : ''}"><td class="nw">${new Date(l.created).toLocaleDateString('sq-AL')}</td><td class="nw">${appName(l.product)}</td>
      <td class="namecell" ${off ? '' : `data-ed="${l.i}" title="Kliko për të ndryshuar emrin / biznesin / shënimin"`}><b>${esc(l.client)}</b><br><span class="muted">${esc(l.business)}</span>${l.note ? '<br><span class="muted" style="font-size:12px">' + esc(l.note) + '</span>' : ''}</td>
      <td class="nw">${l.expires || 'Pa afat'}${rem}</td>
      <td class="dev muted">${esc(l.device) || 'Çdo pajisje'}${l.transferred ? '<br>→ ' + esc(l.transferred.to) : ''}</td><td class="nw">${st}</td><td class="nw">${onlineCell(l)}</td>
      <td class="keycell" ${off ? '' : `data-copy="${l.i}" title="Kliko për ta kopjuar"`}>${l.key}</td>
      <td class="actions"><div class="acts">
        <button class="wa" data-wa="${l.i}"${dis} title="Kopjo për WhatsApp" aria-label="Kopjo për WhatsApp">${WA_ICON}</button>
        <button data-ed="${l.i}"${dis}>Ndrysho</button>
        ${(l.renewed || !l.expires) ? '<span></span>' : `<button data-rn="${l.i}"${dis}>Rinovo</button>`}
        ${l.renewed ? '<span></span>' : (off ? `<button class="primary" data-act="${l.i}">Aktivizo</button>` : `<button data-tr="${l.i}">Transfero</button>`)}
        <button class="danger" data-del="${l.i}" title="Fshi" aria-label="Fshi">${DEL_ICON}</button></div></td></tr>`;
  }).join('') || '<tr><td colspan="9" class="muted">Asnjë licencë ende.</td></tr>';
}

document.addEventListener('click', e => {
  const as = e.target.closest('[data-appsave]');
  if (as) { const k = as.dataset.appsave, v = document.querySelector(`[data-appname="${k}"]`).value.trim(); if (!v) return toast('Shkruaj emrin'); state.apps[k] = v; return saveApps('U ruajt emri'); }
  const ad = e.target.closest('[data-appdel]');
  if (ad) { const k = ad.dataset.appdel; if (state.issued.some(l => l.product === k)) return toast('Ka licensa — nuk fshihet'); if (Object.keys(state.apps).length < 2) return toast('Duhet të mbetet të paktën një aplikacion'); delete state.apps[k]; return saveApps('U fshi aplikacioni'); }
  const tb = e.target.closest('[data-tab]'); if (tb) { curProd = tb.dataset.tab; if (curProd) $('product').value = curProd; return render(); }
  const c = e.target.closest('[data-copy]'); if (c) return copy(state.issued[c.dataset.copy].key);
  const ed = e.target.closest('[data-ed]'); if (ed) return openEdit(+ed.dataset.ed);
  const w = e.target.closest('[data-wa]'); if (w) return copy(waMessage(state.issued[w.dataset.wa]));
  const r = e.target.closest('[data-rn]'); if (r) return renew(+r.dataset.rn);
  const rm = e.target.closest('[data-rnm]'); if (rm) return doRenew(+rm.dataset.rnm);
  const ac = e.target.closest('[data-act]'); if (ac) return activate(+ac.dataset.act);
  const t = e.target.closest('[data-tr]'); if (t) return transfer(+t.dataset.tr);
  const d = e.target.closest('[data-del]');
  if (d && confirm('Ta heq nga lista? (Licenca e dhënë mbetet e vlefshme te klienti.)')) { state.issued.splice(+d.dataset.del, 1); save(); render(); }
});
$('dedupe').onclick = () => {
  const act = state.issued.filter(o => !o.transferred && !o.renewed);
  const seen = new Set();
  const dups = state.issued.filter(o => {
    if (!o.transferred) return false;
    // 1) e çaktivizuar, por ka një licencë aktive për të njëjtën PC/aplikacion/afat
    if (act.some(a => a.product === o.product && a.device === o.device && a.expires === o.expires)) return true;
    // 2) kopje identike e çaktivizuar (e njëjta PC, aplikacion, afat dhe destinacion) — mbahet vetëm e para
    const k = [o.product, o.device, o.expires, o.transferred.to].join('|');
    if (seen.has(k)) return true;
    seen.add(k); return false;
  });
  if (!dups.length) { toast('Nuk ka dublikate'); return; }
  state.issued = state.issued.filter(o => !dups.includes(o));
  save(); render(); toast('U hoqën ' + dups.length + ' dublikate');
};
$('addApp').onclick = () => {
  const code = $('newCode').value.trim().toUpperCase(), name = $('newName').value.trim();
  if (!/^[A-Z0-9]{2,6}$/.test(code)) return toast('Kodi: 2–6 shkronja ose numra, pa hapësira');
  if (state.apps[code]) return toast('Ky kod ekziston');
  if (!name) return toast('Shkruaj emrin e aplikacionit');
  state.apps[code] = name; $('newCode').value = ''; $('newName').value = '';
  saveApps('U shtua ' + name);
};
$('rnCancel').onclick = () => $('rnDlg').close();
$('edCancel').onclick = () => $('edDlg').close();
$('edSave').onclick = saveEdit;
$('trCancel').onclick = () => $('trDlg').close();
$('trSave').onclick = doTransfer;
$('trDevice').oninput = updateTrHint;
$('out').onclick = () => copy($('out').textContent);
$('gen').onclick = generate;
$('q').oninput = render; $('hideOff').onchange = render;
$('copyPub').onclick = () => copy($('pub').value);
$('dlCfg').onclick = () => {
  readSupport(); const u = state.support;
  const txt = 'const LIC_PUBLIC_JWK = ' + $('pub').value + ';\n\n' +
    'const LIC_SUPPORT = ' + JSON.stringify(supportLinks(u), null, 2) + ';\n';
  download('license-config.js', txt, 'text/javascript');
};
$('dlJson').onclick = async () => {
  readSupport();
  const cfg = await buildSupport();
  download('support.json', JSON.stringify(cfg, null, 2), 'application/json');
  toast('support.json u shkarkua (' + cfg.revoked.length + ' të çaktivizuara)');
};
['spPhone','spExtra','spIg','spFb','spWa','spViber','spTg','spTt','spMsg'].forEach(id => $(id).oninput = () => { readSupport(); autoPublish(); });
['ghRepo','ghBranch','ghPath','ghToken','ghAuto'].forEach(id => $(id).onchange = readGh);
$('ghPub').onclick = () => { readGh(); publish(false); };
$('exportBtn').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ ...state, gh: undefined })], { type:'application/json' }));
  a.download = 'licensa-rezerve-' + new Date().toISOString().slice(0,10) + '.json'; a.click();
};
$('importBtn').onclick = () => $('importFile').click();
$('importFile').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const s = JSON.parse(await f.text());
    if (!s.priv || !s.pub || !Array.isArray(s.issued)) throw 0;
    if (!confirm('Kjo zëvendëson çelësat dhe listën aktuale. Të vazhdoj?')) return;
    s.gh = state.gh; state = s; save(); await init(); toast('U rikthye');
  } catch (err) { toast('Skedar i pavlefshëm'); }
};
// --- Statusi Online (Cloudflare Worker) ---
const ONK = 'lic_online_v1';
let on = {}; try { on = JSON.parse(localStorage.getItem(ONK) || '{}'); } catch (e) {}
let seen = {}; const hcache = {};
const ONLINE_MS = 20 * 60 * 1000;
function agoText(ms) {
  const m = Math.floor(ms / 60000);
  if (m < 1) return 'tani'; if (m < 60) return m + ' min';
  const h = Math.floor(m / 60); return h < 24 ? h + ' orë' : Math.floor(h / 24) + ' ditë';
}
function onlineCell(l) {
  if (!on.url || l.transferred || l.renewed) return '<span class="muted">—</span>';
  const h = hcache[l.key]; if (!h) return '<span class="muted">…</span>';
  const t = seen[h]; if (!t) return '<span class="badge muted">Asnjëherë</span>';
  const d = Date.now() - t;
  return d < ONLINE_MS ? '<span class="badge ok">Online</span>' : `<span class="badge bad">Offline</span><br><span class="muted" style="font-size:12px">para ${agoText(d)}</span>`;
}
async function refreshOnline() {
  if (!on.url || !on.token) return;
  try {
    for (const l of state.issued) if (!hcache[l.key]) hcache[l.key] = await keyHash(l.key);
    const r = await fetch(on.url.replace(/\/+$/, '') + '/status', { headers: { Authorization: 'Bearer ' + on.token }, cache: 'no-store' });
    if (!r.ok) throw new Error(r.status === 401 ? 'ADMIN_TOKEN i gabuar' : 'HTTP ' + r.status);
    seen = await r.json(); render();
    $('onStatus').textContent = 'Përditësuar ' + new Date().toLocaleTimeString('sq-AL');
  } catch (e) { $('onStatus').textContent = 'Gabim: ' + e.message; }
}
$('onUrl').value = on.url || ''; $('onToken').value = on.token || '';
$('onSave').onclick = () => {
  on = { url: $('onUrl').value.trim(), token: $('onToken').value.trim() };
  try { localStorage.setItem(ONK, JSON.stringify(on)); } catch (e) {}
  render(); refreshOnline();
};

// --- Kopja e koduar në cloud (Cloudflare D1): licensat nuk humbasin nëse ndërron shfletuesin ---
const cloudUi = m => { const e = $('cloudStatus'); if (e) e.textContent = m; };
const toB64 = buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
const fromB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function cloudKey() {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(on.token), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: new TextEncoder().encode('licensa-pro-cloud-v1'), iterations: 250000, hash: 'SHA-256' },
    k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function cloudEncrypt() {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plain = new TextEncoder().encode(JSON.stringify({ ...state, gh: undefined, cloudTs: undefined }));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await cloudKey(), plain);
  return JSON.stringify({ v: 1, iv: toB64(iv), ct: toB64(ct) });
}
async function cloudDecrypt(text) {
  const o = JSON.parse(text);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(o.iv) }, await cloudKey(), fromB64(o.ct));
  return JSON.parse(new TextDecoder().decode(plain));
}
const cloudReq = (method, path, body) => fetch(on.url.replace(/\/+$/, '') + path, {
  method, headers: { Authorization: 'Bearer ' + on.token, 'Content-Type': 'text/plain' }, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' });

let cloudBusy = false, cloudTimer;
function cloudSchedule() {   // thirret nga save(): ruan automatikisht pas 3 sekondash (vetëm nëse ka licensa)
  if (!on.url || !on.token || !state || !state.issued || !state.issued.length) return;
  clearTimeout(cloudTimer); cloudTimer = setTimeout(() => cloudPush(false), 3000);
}
async function cloudPush(manual) {
  if (!on.url || !on.token) { if (manual) cloudUi('Vendos adresën e Worker-it dhe ADMIN_TOKEN më sipër, pastaj Ruaj.'); return; }
  if (state.issued.length === 0 && !confirm('KUJDES: kjo faqe nuk ka asnjë licensë. Ruajtja do ta zëvendësojë kopjen në cloud me një kopje BOSHE. Të vazhdoj?')) return;
  if (cloudBusy) return; cloudBusy = true;
  try {
    const data = await cloudEncrypt();
    let r = await cloudReq('PUT', '/state', { data, since: state.cloudTs || 0 });
    if (r.status === 409 && manual) {
      const j = await r.json();
      if (confirm('Në cloud ka një version tjetër (nga një shfletues tjetër ose më i ri). Ta zëvendësoj me këtë? Versioni i mëparshëm mbahet si rezervë.'))
        r = await cloudReq('PUT', '/state', { data, since: j.ts });
    }
    if (r.status === 409) { cloudUi('⚠️ Cloud ka një version tjetër — nuk u mbishkrua. Kliko "Rikthe nga cloud" ose "Ruaj në cloud tani".'); return; }
    if (r.status === 401) throw new Error('ADMIN_TOKEN i gabuar');
    if (!r.ok) { let m = ''; try { m = (await r.json()).error || ''; } catch (e) {} throw new Error('HTTP ' + r.status + (m ? ' — ' + m : '')); }
    state.cloudTs = (await r.json()).ts;
    localStorage.setItem(STORE, JSON.stringify(state));
    cloudUi('☁️ U ruajt ' + new Date().toLocaleTimeString('sq-AL'));
  } catch (e) { cloudUi('Gabim cloud: ' + e.message); } finally { cloudBusy = false; }
}
async function cloudPull() {
  if (!on.url || !on.token) return cloudUi('Vendos adresën e Worker-it dhe ADMIN_TOKEN më sipër, pastaj Ruaj.');
  try {
    const r = await cloudReq('GET', '/state');
    if (r.status === 401) throw new Error('ADMIN_TOKEN i gabuar');
    if (!r.ok) { let m = ''; try { m = (await r.json()).error || ''; } catch (e) {} throw new Error('HTTP ' + r.status + (m ? ' — ' + m : '')); }
    const j = await r.json();
    if (!j.data) return cloudUi('Në cloud nuk ka ende kopje.');
    let s; try { s = await cloudDecrypt(j.data); } catch (e) { throw new Error('nuk hapet — ADMIN_TOKEN është ndryshe nga ai me të cilin u ruajt'); }
    if (!s.priv || !s.pub || !Array.isArray(s.issued)) throw new Error('kopje e dëmtuar');
    if (!confirm('Rikthen ' + s.issued.length + ' licensa nga cloud dhe zëvendëson çelësat dhe listën aktuale. Të vazhdoj?')) return;
    s.gh = state.gh; s.cloudTs = j.ts; state = s;
    localStorage.setItem(STORE, JSON.stringify(state)); await init();
    cloudUi('U rikthyen ' + s.issued.length + ' licensa nga cloud'); toast('U rikthye nga cloud');
  } catch (e) { cloudUi('Gabim cloud: ' + e.message); }
}
$('cloudPush').onclick = () => cloudPush(true);
$('cloudPull').onclick = cloudPull;

// --- Kyçja me PIN ---
const PINK = 'lic_pin_v1', FAILK = 'lic_pin_fail_v1', IDLE_MS = 5 * 60 * 1000, ITER = 250000;
const hex = b => Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
async function pinHash(pin, saltHex) {
  const salt = Uint8Array.from(saltHex.match(/../g).map(h => parseInt(h, 16)));
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, k, 256));
}
const SESK = 'lic_sess_v1'; // sesioni mbetet pas refresh-it (vetëm në këtë skedë, fshihet kur mbyllet)
function startApp() {
  $('lock').style.display = 'none'; $('lockBtn').style.display = '';
  const touch = () => { try { sessionStorage.setItem(SESK, String(Date.now())); } catch (e) {} };
  const lockNow = () => { try { sessionStorage.removeItem(SESK); } catch (e) {} location.reload(); };
  touch();
  let t, last = 0; const reset = () => { clearTimeout(t); t = setTimeout(lockNow, IDLE_MS); const n = Date.now(); if (n - last > 5000) { last = n; touch(); } };
  ['click', 'keydown', 'touchstart', 'mousemove'].forEach(e => addEventListener(e, reset, { passive: true })); reset();
  $('lockBtn').onclick = lockNow;
  init().then(() => { refreshOnline(); setInterval(refreshOnline, 60000); });
}
(function lockScreen() {
  let pinData = null; try { pinData = JSON.parse(localStorage.getItem(PINK) || 'null'); } catch (e) {}
  const setup = !pinData;
  $('lockTitle').textContent = setup ? 'Krijo PIN-in e adminit' : 'Hyrje admin';
  $('lockMsg').textContent = setup ? 'Të paktën 6 shifra. Do të kërkohet çdo herë që hap faqen në këtë pajisje.' : 'Shkruaj PIN-in.';
  $('pin2').style.display = setup ? '' : 'none'; $('pinGo').textContent = setup ? 'Ruaj PIN-in' : 'Hyr';
  const getFail = () => { try { return JSON.parse(localStorage.getItem(FAILK) || '{"n":0,"until":0}'); } catch (e) { return { n: 0, until: 0 }; } };
  async function go() {
    const pin = $('pin1').value.trim();
    if (setup) {
      if (!/^\d{6,}$/.test(pin)) { $('lockMsg').textContent = 'PIN duhet të ketë vetëm shifra, minimumi 6.'; return; }
      if (pin !== $('pin2').value.trim()) { $('lockMsg').textContent = 'PIN-et nuk përputhen.'; return; }
      const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      localStorage.setItem(PINK, JSON.stringify({ salt, hash: await pinHash(pin, salt) }));
      return startApp();
    }
    const f = getFail();
    if (Date.now() < f.until) { $('lockMsg').textContent = 'Shumë tentativa. Provo pas ' + Math.ceil((f.until - Date.now()) / 1000) + ' sek.'; return; }
    if (await pinHash(pin, pinData.salt) === pinData.hash) { localStorage.removeItem(FAILK); return startApp(); }
    const n = f.n + 1, wait = n >= 5 ? Math.min(30 * 2 ** (n - 5), 3600) * 1000 : 0;
    localStorage.setItem(FAILK, JSON.stringify({ n, until: Date.now() + wait }));
    $('pin1').value = ''; $('lockMsg').textContent = 'PIN i gabuar.' + (wait ? ' Prit ' + wait / 1000 + ' sek.' : '');
  }
  $('pinGo').onclick = go;
  ['pin1', 'pin2'].forEach(id => $(id).addEventListener('keydown', e => { if (e.key === 'Enter') go(); }));
  $('pin1').focus();
  // Pas refresh-it: nëse sesioni është i freskët (< IDLE_MS pa aktivitet), hyn pa PIN
  try { const ts = +sessionStorage.getItem(SESK); if (pinData && ts && Date.now() - ts < IDLE_MS) startApp(); } catch (e) {}
})();

// --- Butoni "shfaq/fshih" për fushat me fjalëkalim ---
document.querySelectorAll('input[type=password]').forEach(inp => {
  const host = inp.parentElement; host.style.position = 'relative';
  inp.style.paddingRight = '34px';
  const b = document.createElement('button'); b.type = 'button'; b.textContent = '👁'; b.title = 'Shfaq / fshih';
  b.style.cssText = 'position:absolute;right:3px;bottom:3px;padding:2px 6px;border:0;background:transparent;font-size:15px;line-height:1.4';
  b.onclick = () => { const h = inp.type === 'password'; inp.type = h ? 'text' : 'password'; b.style.opacity = h ? '.5' : '1'; };
  inp.insertAdjacentElement('afterend', b);
});

// --- Skedat e Cilësimeve ---
(function () {
  const tabs = [...document.querySelectorAll('#setTabs .tab')], panels = [...document.querySelectorAll('#setBox .panel')];
  tabs.forEach(t => t.onclick = () => {
    const was = t.classList.contains('on');
    tabs.forEach(x => x.classList.remove('on')); panels.forEach(p => p.classList.remove('on'));
    if (!was) { t.classList.add('on'); document.querySelector('#setBox .panel[data-p="' + t.dataset.p + '"]').classList.add('on'); }
  });
})();
</script>
</body>
</html>
