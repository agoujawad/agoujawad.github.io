// PF'Assist – interface (hors ligne, sans collecte de données, français).
function L(o) { if (o == null) return ""; if (typeof o === "string") return o; return o.fr; }
function $(s) { return document.querySelector(s); }
function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
function ul(arr) { return arr && arr.length ? "<ul>" + arr.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : ""; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

// ---------- icônes (traits, 24×24) ----------
var IC = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  pill: '<path d="M10.5 20.5a5 5 0 0 1-7-7l7-7a5 5 0 0 1 7 7z"/><path d="m8.5 8.5 7 7"/>',
  shield: '<path d="M12 3 4.5 6v6c0 4.6 3.2 7.9 7.5 9 4.3-1.1 7.5-4.4 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
  tools: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14.5h4"/>',
  baby: '<circle cx="12" cy="8" r="4"/><path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/><path d="M10.5 7.5h.01M13.5 7.5h.01"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 2.5h5M12 2.5V6"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h3"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="M15 18 9 12l6-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  alert: '<path d="M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4.5M12 17h.01"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  howto: '<path d="M9 5h11M9 12h11M9 19h11"/><path d="M4 5h.01M4 12h.01M4 19h.01"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  wave: '<path d="M3 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
  power: '<path d="M12 3v8"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  send: '<path d="M21 3 10.5 13.5"/><path d="M21 3 14.5 21l-4-7.5L3 9.5z"/>',
  updown: '<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>',
  tick: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
};
function icon(n, cls) { return '<svg class="i ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + "</svg>"; }
function ico(n, style) { return '<span class="ico"' + (style ? ' style="' + style + '"' : "") + ">" + icon(n) + "</span>"; }
function panel(title, body, opt) {
  opt = opt || {};
  return '<section class="panel ' + (opt.cls || "") + '"' + (opt.id ? ' id="' + opt.id + '"' : "") + ">" + (title ? "<h3>" + (opt.icon ? ico(opt.icon) : "") + title + "</h3>" : "") + body + "</section>";
}

// ---------- métadonnées d'affichage des méthodes ----------
var MMETA = {
  coc: { h: "#6366F1", typ: 7, dur: "Quotidienne", fert: "Rapide", kind: ["hormonal", "court"] },
  pop: { h: "#8B5CF6", typ: 7, typTxt: "1–7", dur: "Quotidienne", fert: "Immédiat", kind: ["hormonal", "court"] },
  dmpa: { h: "#0EA5E9", typ: 4, dur: "3 mois", fert: "Retardé", kind: ["hormonal", "court"] },
  diu: { h: "#10B981", typ: 0.8, dur: "10 ans", fert: "Immédiat", kind: ["longue", "sans"] },
  imp: { h: "#F59E0B", typ: 0.1, dur: "3–5 ans", fert: "Rapide", kind: ["longue", "hormonal"] },
  condom: { h: "#14B8A6", typ: 13, dur: "Chaque rapport", fert: "—", kind: ["sans", "court"] },
  mama: { h: "#EC4899", typ: 2, dur: "≤ 6 mois", fert: "Variable", kind: ["sans", "court"] },
  pcu: { h: "#EF4444", typ: null, dur: "Ponctuelle", fert: "Aucun effet", kind: ["urgence"] },
  ster: { h: "#64748B", typ: 0.5, dur: "Permanente", fert: "Permanente", kind: ["longue", "sans"] }
};
function effN(m) { var t = MMETA[m.id].typ; return t == null ? 0 : t < 1 ? 5 : t < 5 ? 4 : t < 10 ? 3 : 2; }
function effDots(m) {
  var n = effN(m), h = "";
  for (var i = 0; i < 5; i++) h += '<i class="' + (i < n ? "on" : "") + '"></i>';
  return '<span class="meter" title="Efficacité">' + h + "</span>";
}
function effTxt(m) { var t = MMETA[m.id].typ; return t == null ? "Après un rapport" : t < 1 ? "Très efficace" : t < 10 ? "Efficace" : "Efficacité modérée"; }
function mdot(m) { return '<span class="mdot" style="--h:' + MMETA[m.id].h + '">' + m.tag + "</span>"; }
function tint(c, n) { return ico(n, "background:" + c); }
function row(href, lead, title, sub, extra) { return '<a class="item" href="' + href + '">' + lead + '<div class="txt"><b>' + title + "</b>" + (sub ? "<small>" + sub + "</small>" : "") + "</div>" + (extra || "") + icon("chev", "chev") + "</a>"; }

// ---------- utilitaires de date ----------
function fmtDate(d) { if (!d || isNaN(d)) return "—"; return d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); }
function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
function addMonths(d, n) { var x = new Date(d.getTime()); x.setMonth(x.getMonth() + n); return x; }
function parseD(v) { if (!v) return null; var p = v.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function isoToday() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
function daysBetween(a, b) { return Math.round((b - a) / 86400000); }

var APP_VERSION = "1.0";
var DESIGNER_BIO = "Pensée par « JawaDev » pour simplifier la mission des prestataires de la planification familiale au Maroc, PF'Assist allie rapidité d'accès, fiabilité des sources officielles et disponibilité totale sans Internet.";
var JD_WM = '<span class="jd">Jawa<span class="jd-d">D<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20 L17 7" stroke="#22C55E" stroke-width="4.2" stroke-linecap="square" fill="none"/><path d="M9 4 H20 V15 Z" fill="#22C55E"/></svg></span>ev</span>';
var DISCLAIMER = "PF'Assist est un aide-mémoire personnel, NON officiel, non validé par le Ministère de la Santé et de la Protection Sociale ni par l'OMS. Il résume des documents officiels (Ministère de la Santé du Maroc, OMS) cités dans « Références ». Il ne remplace ni ces documents, ni le jugement clinique, ni les directives et circulaires en vigueur. Aucune donnée n'est collectée ; l'application fonctionne sans Internet.";

// ---------- routes ----------
var R = {};
var TITLES = { home: "PF'Assist", methods: "Méthodes", m: "", mec: "Éligibilité", tools: "Outils", pp: "Post-partum / post-abortum", calc: "Oubli et retard", follow: "Rendez-vous de suivi", counsel: "Counseling", refs: "Références", about: "À propos" };
var TAB_OF = { home: "home", methods: "methods", m: "methods", mec: "mec", tools: "tools", pp: "tools", calc: "tools", follow: "tools", counsel: "counsel", refs: "home", about: "home" };
var PARENT = { m: "methods", pp: "tools", calc: "tools", follow: "tools", refs: "home", about: "home" };

var TOOLC = { calc: "#F59E0B", pp: "#EC4899", follow: "#3B82F6", counsel: "#8B5CF6", refs: "#64748B" };
// Accueil inspiré de Nusuk : grand en-tête granuleux, raccourcis, tuiles d'outils, repère du jour, carrousel des méthodes.
var FACTS = [
  ["14 jours", "Retard toléré pour l'injection d'AMPR (7 jours pour NET-EN) sans protection supplémentaire, selon le guide national 2019. OMS : 4 semaines."],
  ["> 3 heures", "Retard de prise de la pilule progestative = comprimé oublié : 7 jours de protection supplémentaire (guide national 2019)."],
  ["≥ 3 comprimés", "Pilule combinée oubliée : 7 jours de protection supplémentaire (guide national 2019 et OMS)."],
  ["6 semaines", "Pose du DIU après un accouchement selon le guide national 2019 (3 mois après une césarienne). OMS : < 48 h ou ≥ 4 semaines."],
  ["120 heures", "Délai maximal de la contraception d'urgence (guide national 2019 et OMS), efficacité décroissante avec le temps."]
];
var factIdx = Math.floor(Date.now() / 864e5) % FACTS.length;
var HOME_MARK = '<svg class="nh-mark" viewBox="120 110 290 300" aria-hidden="true"><defs><mask id="nhm"><rect width="512" height="512" fill="#fff"/><circle cx="300" cy="226" r="104" fill="#000"/></mask></defs><circle cx="250" cy="270" r="124" fill="#fff" mask="url(#nhm)"/><circle cx="290" cy="238" r="24" fill="#FFCE6B"/><path d="M250 306 C250 278 268 268 290 268 C312 268 330 278 330 306 Z" fill="#FFCE6B"/></svg>';
// En-tête des pages principales, dans le style de l'accueil.
function pageHead(ic, title, sub, extra) {
  return '<header class="nh ph"><div class="nh-grain"></div><div class="ph-t"><span class="nh-ring">' + icon(ic) + "</span><div><h1>" + title + "</h1><p>" + sub + "</p></div></div>" + (extra ? '<div class="ph-x">' + extra + "</div>" : "") + "</header>";
}
function headLinks(list) {
  return '<div class="nh-sc ph-sc">' + list.map(function (x) { return '<a href="' + x[0] + '">' + icon(x[1]) + "<span>" + x[2] + "</span></a>"; }).join("") + "</div>";
}
function shortName(m) { return L(m.name).replace(/\s*\(.*\)\s*$/, ""); }
function factHTML() {
  var f = FACTS[factIdx];
  return "<p><b>" + f[0] + "</b> : " + f[1] + '</p><div class="nh-bars">' + FACTS.map(function (x, i) { return '<i class="' + (i === factIdx ? "on" : "") + '"></i>'; }).join("") + "</div>";
}
var SITE_ICON = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMGQyNDM4Ii8+PHN0b3Agb2Zmc2V0PSIuNTUiIHN0b3AtY29sb3I9IiMxMDQwNWEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwYjZmNzgiLz48L2xpbmVhckdyYWRpZW50Pgo8cmFkaWFsR3JhZGllbnQgaWQ9InIiIGN4PSIxIiBjeT0iMCIgcj0iLjkiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzE0YTNhOCIgc3RvcC1vcGFjaXR5PSIuNTUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxNGEzYTgiIHN0b3Atb3BhY2l0eT0iMCIvPjwvcmFkaWFsR3JhZGllbnQ+CjxsaW5lYXJHcmFkaWVudCBpZD0ibCIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZmZmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2UzZjdmNSIvPjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0idXJsKCNnKSIvPjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiByeD0iMTEyIiBmaWxsPSJ1cmwoI3IpIi8+PHBhdGggZD0iTTEzNiA0MDQgMjU2IDEwOCAzNzYgNDA0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMzAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxwYXRoIGQ9Ik05NiAzMDBoOTZsMjgtNTIgMzYgOTYgMzItNzAgMTggMjZoMTEwIiBmaWxsPSJub25lIiBzdHJva2U9IiM1ZmQ2Y2YiIHN0cm9rZS13aWR0aD0iMjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==';
R.home = function () {
  var h = '<header class="nh" aria-label="PF\'Assist"><div class="nh-grain"></div>' +
    '<div class="nh-top"><span class="nh-logo">' + HOME_MARK + '<span class="nh-lt"><b>PF<span class="ap">’</span><span>Assist</span></b><small>Version ' + APP_VERSION + "</small></span></span>" +
    '<button type="button" class="nh-c" id="actSearch" aria-label="Rechercher">' + icon("search") + "</button>" +
    '<button type="button" class="nh-c" id="actShare" aria-label="Partager">' + icon("share") + "</button>" +
    '<a class="nh-c w" href="#about" aria-label="À propos">' + icon("info") + "</a>" +
    (WEB ? "" : '<button type="button" class="nh-c" id="actQuit" aria-label="Quitter">' + icon("power") + "</button>") + "</div>" +
    '<div class="nh-sc">' + [["#methods", "pill", "Méthodes"], ["#mec", "shield", "Éligibilité"], ["#counsel", "chat", "Counseling"], ["#refs", "book", "Références"]].map(function (x) {
      return '<a href="' + x[0] + '">' + icon(x[1]) + "<span>" + x[2] + "</span></a>";
    }).join("") + "</div>" +
    '<a class="nh-info" href="#mec"><span class="nh-ring">' + icon("shield") + "</span><span><b>Questionnaire MEC</b><small>" + MEC_Q.length + " situations · catégories 1 à 4 en direct</small></span>" + icon("chev") + "</a></header>";
  h += '<section class="nh-sheet"><div class="nh-tiles">' + [["#calc", "timer", "Oubli"], ["#pp", "baby", "Post-partum"], ["#follow", "cal", "Suivi"], ["#counsel/test", "check", "Test"], ["#counsel/rumeurs", "wave", "Rumeurs"]].map(function (x) {
    return '<a href="' + x[0] + '"><span>' + icon(x[1]) + "</span>" + x[2] + "</a>";
  }).join("") + "</div></section>";
  h += '<section class="nh-fact"><span class="nh-badge">' + icon("star") + "Repère du jour</span><div id=\"fact\">" + factHTML() + '</div><button type="button" class="nh-cta" id="factNext">Repère suivant' + icon("chev") + "</button></section>";
  h += '<div class="nh-h2"><h2>Méthodes</h2><a href="#methods">Tout voir</a></div><div class="nh-car" id="mcar">' + METHODS.map(function (m) {
    return '<a class="nh-mc" href="#m/' + m.id + '" style="--h:' + MMETA[m.id].h + '"><span class="tag">' + esc(m.tag) + "</span><b>" + esc(shortName(m)) + "</b><small>" + effTxt(m) + " · " + MMETA[m.id].dur + "</small></a>";
  }).join("") + '</div><div class="nh-dots" id="mdots">' + METHODS.map(function (m, i) { return '<i class="' + (i ? "" : "on") + '"></i>'; }).join("") + "</div>";
  h += '<a class="site-link" href="https://assist-apps.ma/" target="_blank" rel="noopener"><img class="sl-i" src="' + SITE_ICON + '" alt=""><b>Nouveautés, documents et autres applications sur <span style="white-space:nowrap">assist-apps.ma</span></b><span class="sl-go">Visiter</span></a>';
  h += '<a class="credit" href="#about">Conçu et développé par ' + JD_WM + "</a>";
  return h;
};

// Distribution : "apk" (envoi du fichier), "play" (Google Play, envoi du lien) ou "web" (site assist-apps.ma, build-web.sh).
// build.sh DIST=play et build-web.sh basculent ce réglage.
var DIST = "web";
var PLAY_URL = "https://play.google.com/store/apps/details?id=ma.pfassist";
var WEB = DIST === "web", SITE_URL = "https://assist-apps.ma/", WEB_URL = SITE_URL + "pfassist/";
var SHARE_INTRO = "PF'Assist · Décider juste, conseiller mieux\n\nAide-mémoire de poche, hors ligne, pour les prestataires de planification familiale au Maroc (références du Ministère de la Santé et de l'OMS). Application non officielle, version " + APP_VERSION + ", conçue par JawaDev.";
var SHARE_TXT = WEB ? SHARE_INTRO + "\n\nÀ ouvrir puis installer depuis :\n" + WEB_URL + "\n(Android : menu ⋮ › Installer l'application · iPhone : Partager › Sur l'écran d'accueil). Fonctionne ensuite sans Internet."
  : DIST === "play" ? SHARE_INTRO + "\n\nÀ installer depuis Google Play :\n" + PLAY_URL
  : SHARE_INTRO + "\n\nPour l'installer :\n1. Ouvrez le fichier PF'Assist que je vous envoie.\n2. Si Android le demande, autorisez l'installation depuis cette source, puis touchez « Installer ».";
// Taille du fichier d'installation, affichée dans la feuille de partage (Android seulement).
function apkSizeTxt() {
  try { var n = window.PFNative && PFNative.apkSize ? PFNative.apkSize() : 0; if (n > 0) return " · " + (n / 1048576).toFixed(1).replace(".", ",") + " Mo"; } catch (e) {}
  return "";
}
function copyTxt(t) {
  try { if (window.PFNative && PFNative.copy) return PFNative.copy(t); } catch (e) {}
  try { var ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); var ok = document.execCommand("copy"); ta.remove(); return ok; } catch (e) { return false; }
}
function openShare() {
  if (WEB) return openShareWeb();
  var play = DIST === "play";
  openSheet('<div class="shr-head"><img src="img/icon.png" alt=""><div><h2>Partager PF\'Assist</h2><p>Version ' + APP_VERSION + (play ? " · Google Play" : apkSizeTxt()) + "</p></div></div>" +
    '<button class="btn block" id="shsend">' + icon("send") + (play ? "Envoyer le lien Google Play" : "Envoyer l'application") + "</button>" +
    '<p class="shr-via">Par WhatsApp, e-mail, SMS' + (play ? "…" : ", Quick Share, Bluetooth…") + "</p>" +
    (play ? "" : '<div class="shr-steps"><small>Pour votre collègue</small><ol><li>Ouvrir le fichier reçu.</li><li>Si Android le demande, autoriser l\'installation depuis cette source, puis « Installer ».</li></ol></div>') +
    '<p class="shr-tip">' + icon("info") + "<span><b>Sans Internet ?</b> " + (play ? "Dans Play Store, icône du profil › Gérer les applications et l'appareil › Partager : l'envoi par Quick Share fonctionne sans connexion." : "Quick Share et Bluetooth fonctionnent sans connexion.") + "</span></p>" +
    '<button class="btn ghost block" id="shcopy">' + icon("link") + "<span>Copier le message</span></button>", { cls: "shr" });
  $("#shsend").onclick = function () {
    hap();
    if (window.PFNative && PFNative.share) { if (play) PFNative.sendText("PF'Assist", SHARE_TXT, ""); else PFNative.share(SHARE_TXT); return; }
    if (navigator.share) navigator.share({ title: "PF'Assist", text: SHARE_TXT }).catch(function () {});
  };
  $("#shcopy").onclick = function () {
    hap();
    var b = this, ok = copyTxt(SHARE_TXT);
    b.lastChild.textContent = ok ? "Message copié" : "Copie impossible";
    b.classList.toggle("done", ok);
    setTimeout(function () { if (b.isConnected) { b.lastChild.textContent = "Copier le message"; b.classList.remove("done"); } }, 2000);
  };
}
// Version web : on partage le lien du site, pas un fichier.
function openShareWeb() {
  openSheet('<div class="shr-head"><img src="img/icon.png" alt=""><div><h2>Partager PF\'Assist</h2><p>Version ' + APP_VERSION + " · " + WEB_URL.replace("https://", "").replace(/\/$/, "") + "</p></div></div>" +
    '<button class="btn block" id="shsend">' + icon("send") + "Envoyer le lien</button>" +
    '<p class="shr-via">Par WhatsApp, e-mail, SMS…</p>' +
    '<div class="shr-steps"><small>Pour votre collègue</small><ol><li>Ouvrir le lien reçu.</li><li>Android : menu ⋮ › « Installer l\'application ». iPhone : Partager › « Sur l\'écran d\'accueil ».</li></ol></div>' +
    '<p class="shr-tip">' + icon("info") + "<span><b>Sans Internet ?</b> Après la première ouverture, l'application fonctionne hors ligne.</span></p>" +
    '<button class="btn ghost block" id="shcopy">' + icon("link") + "<span>Copier le message</span></button>", { cls: "shr" });
  $("#shsend").onclick = function () {
    hap();
    if (navigator.share) navigator.share({ title: "PF'Assist", text: SHARE_TXT }).catch(function () {});
    else $("#shcopy").onclick();
  };
  $("#shcopy").onclick = function () {
    hap();
    var b = $("#shcopy"), ok = copyTxt(SHARE_TXT);
    b.lastChild.textContent = ok ? "Message copié" : "Copie impossible";
    b.classList.toggle("done", ok);
    setTimeout(function () { if (b.isConnected) { b.lastChild.textContent = "Copier le message"; b.classList.remove("done"); } }, 2000);
  };
}
function homeBind() {
  $("#factNext").onclick = function () { hap(); factIdx = (factIdx + 1) % FACTS.length; $("#fact").innerHTML = factHTML(); };
  var car = $("#mcar"), dots = $$("#mdots i");
  car.onscroll = function () {
    var max = car.scrollWidth - car.clientWidth, k = max > 0 ? Math.round(car.scrollLeft / max * (dots.length - 1)) : 0;
    dots.forEach(function (d, i) { d.classList.toggle("on", i === k); });
  };
  $("#actSearch").onclick = function () { hap(); openSearch(); };
  $("#actShare").onclick = function () { hap(); openShare(); };
  var qt = $("#actQuit");
  if (qt) qt.onclick = function () {
    hap();
    openSheet('<div class="bye-top"></div><img class="bye-ic" src="img/icon.png" alt=""><h2>À bientôt !</h2><p>Voulez-vous vraiment quitter PF\'Assist ?</p><div class="sh-row"><button class="btn ghost" id="qno">Non</button><button class="btn" id="qyes">Oui</button></div>', { cls: "bye" });
    $("#qno").onclick = closeSheet;
    $("#qyes").onclick = function () { try { if (window.PFNative) PFNative.quit(); else closeSheet(); } catch (e) {} };
  };
}
// Recherche plein écran : n'apparaît qu'à la demande (bouton Rechercher).
var SUGG = ["Saignements", "Pilule oubliée", "DIU", "Injection", "Allaitement", "Migraine", "Grossesse"];
function searchHits(s) {
  var hits = [];
  METHODS.forEach(function (m) {
    if (L(m.name).toLowerCase().indexOf(s) >= 0 || m.tag.toLowerCase().indexOf(s) >= 0) hits.push({ href: "#m/" + m.id, t: L(m.name), d: "Fiche méthode", m: m });
    m.se.forEach(function (x) { if (L(x).toLowerCase().indexOf(s) >= 0 || L(x.todo).toLowerCase().indexOf(s) >= 0) hits.push({ href: "#m/" + m.id, t: L(x), d: L(m.name) + " · effet secondaire", m: m }); });
  });
  var tools = [["#calc", "Pilule oubliée", "oubli pilule comprimé coc pop"], ["#calc", "Injection en retard", "retard injection piqûre dmpa net-en grâce"], ["#follow", "Date de la prochaine injection", "rendez-vous prochaine injection suivi date"], ["#follow", "Contrôle du DIU / retrait de l'implant", "contrôle diu stérilet implant retrait suivi"], ["#pp", "Début après accouchement ou avortement", "post-partum post-abortum allaitement accouchement avortement"], ["#counsel", "Être sûr qu'elle n'est pas enceinte", "grossesse enceinte test exclure"], ["#counsel", "Rumeurs et idées fausses", "rumeur mythe idée fausse"], ["#mec", "Éligibilité médicale OMS", "éligibilité contre-indication catégorie hta migraine tabac"]];
  tools.forEach(function (t) { if ((t[1] + " " + t[2]).toLowerCase().indexOf(s) >= 0) hits.push({ href: t[0], t: t[1], d: "Outil" }); });
  return hits;
}
var searchOpen = false;
function openSearch() {
  var el = document.createElement("div");
  el.id = "searchlayer";
  el.innerHTML = '<div class="sl-bar"><label class="search" for="q">' + icon("search") + '<input id="q" type="search" placeholder="Saignements, oubli, DIU…" autocomplete="off" enterkeyhint="search"></label><button type="button" class="sl-cancel" id="qx">Annuler</button></div>' +
    '<div class="sl-body"><div id="qres"></div></div>';
  document.body.appendChild(el);
  searchOpen = true;
  var q = $("#q"), out = $("#qres");
  function idle() {
    out.innerHTML = '<div class="section-label">Suggestions</div><div class="sugg">' + SUGG.map(function (x) { return '<button type="button">' + x + "</button>"; }).join("") + "</div>";
    $$(".sugg button").forEach(function (b) { b.onclick = function () { hap(); q.value = b.textContent; q.oninput(); }; });
  }
  q.oninput = function () {
    var s = q.value.trim().toLowerCase();
    if (s.length < 2) { idle(); return; }
    var hits = searchHits(s);
    out.innerHTML = hits.length ? '<div class="section-label">' + hits.length + " résultat" + (hits.length > 1 ? "s" : "") + '</div><div class="group">' + hits.slice(0, 12).map(function (x) {
      return row(x.href, x.m ? mdot(x.m) : ico("tools"), esc(x.t), esc(x.d));
    }).join("") + "</div>" : '<p class="note">Aucun résultat pour « ' + esc(q.value) + " ».</p>";
    $$("#qres a").forEach(function (a) { a.addEventListener("click", function () { closeSearch(true); }); });
  };
  $("#qx").onclick = function () { hap(); closeSearch(); };
  idle();
  setTimeout(function () { q.focus(); }, 60);
}
function closeSearch(now) {
  var el = $("#searchlayer");
  if (!el) return;
  searchOpen = false;
  if (now) { el.parentNode.removeChild(el); return; }
  el.classList.add("out");
  setTimeout(function () { el.parentNode && el.parentNode.removeChild(el); }, 220);
}

var mFilter = "all";
R.methods = function () {
  var f = [["all", "Toutes"], ["longue", "Longue durée"], ["hormonal", "Hormonales"], ["sans", "Sans hormone"], ["urgence", "Urgence"]];
  var h = pageHead("pill", "Méthodes", "Disponibles dans le programme national de planification familiale.",
    '<div class="filters">' + f.map(function (x) { return '<button data-f="' + x[0] + '" class="' + (mFilter === x[0] ? "on" : "") + '">' + x[1] + "</button>"; }).join("") + "</div>");
  h += '<div class="mgrid">' + METHODS.filter(function (m) { return mFilter === "all" || MMETA[m.id].kind.indexOf(mFilter) >= 0; }).map(function (m) {
    return '<a class="nh-mc" href="#m/' + m.id + '" style="--h:' + MMETA[m.id].h + '"><span class="tag">' + esc(m.tag) + "</span><b>" + esc(shortName(m)) + "</b><small>" + effTxt(m) + " · " + MMETA[m.id].dur + "</small>" + effDots(m) + "</a>";
  }).join("") + "</div>";
  return h;
};
function methodsBind() { $$(".filters button").forEach(function (b) { b.onclick = function () { mFilter = b.getAttribute("data-f"); hap(); render(true); }; }); }

R.m = function (id) {
  var m = METHODS.filter(function (x) { return x.id === id; })[0];
  if (!m) return R.methods();
  var me = MMETA[m.id];
  TITLES.m = L(m.name);
  var typ = me.typ == null ? "—" : (me.typTxt || String(me.typ).replace(".", ","));
  var h = '<section class="mhero">' + mdot(m) + "<h1>" + L(m.name) + "</h1><p>" + L(m.short) + "</p></section>";
  h += '<div class="stats"><div class="stat"><small>Grossesses</small><b class="num">' + typ + "</b><span>/100 femmes/an</span></div>" +
    '<div class="stat"><small>Durée</small><b>' + me.dur + '</b></div><div class="stat"><small>Fertilité</small><b>' + me.fert + "</b></div></div>";
  h += panel("Efficacité", "<p>" + L(m.eff) + "</p>", { icon: "star" });
  h += panel("Mode d'emploi", ul(m.use.fr), { icon: "howto" });
  h += panel("Avantages", ul(m.adv.fr), { icon: "check" });
  h += panel("Effets secondaires et conduite à tenir", m.se.map(function (s, i) {
    return '<details class="acc"' + (i === 0 ? " open" : "") + "><summary>" + L(s) + '</summary><div class="body">' + L(s.todo) + "</div></details>";
  }).join(""), { icon: "wave" });
  if (m.alert.fr.length) h += panel("Signes d'alarme", ul(m.alert.fr), { icon: "alert", cls: "warn" });
  h += panel("Retour de la fertilité", "<p>" + L(m.fert) + "</p>", { icon: "heart" });
  h += panel("Suivi", "<p>" + L(m.follow) + "</p>", { icon: "cal" });
  h += panel("Sources", ul(m.src.map(function (r) { return L(REFS[r]); })), { cls: "src" });
  return h;
};

// ----- Éligibilité -----
var mecAns = {}, MECPREV = {};
function mecDefaults() { mecAns = {}; MEC_Q.forEach(function (q) { mecAns[q.id] = q.t === "sel" ? q.def : "no"; }); }
mecDefaults();
var CAT_TXT = { 1: "Utiliser sans restriction", 2: "Avantages supérieurs aux risques : utiliser en général", 3: "Risques supérieurs aux avantages : déconseillé sauf absence d'alternative, avec suivi rapproché (avis médical)", 4: "Risque inacceptable : ne pas utiliser" };

R.mec = function () {
  var h = pageHead("shield", "Éligibilité", "Répondez aux questions : la catégorie du guide national 2019 s'affiche en direct pour chaque méthode, avec la catégorie OMS si elle diffère.", '<div class="ph-stats"><span><b>' + MEC_Q.length + "</b>situations</span><span><b>2019</b>guide national</span><span><b>" + METHODS.length + "</b>méthodes</span></div>") + '<div class="mecbar" id="mecbar"></div>';
  MEC_GROUPS.forEach(function (g) {
    h += panel(L(g), MEC_Q.filter(function (q) { return q.g === g.id; }).map(function (q) {
      var hide = q.show && mecAns[Object.keys(q.show)[0]] !== q.show[Object.keys(q.show)[0]];
      if (q.t === "yn") return '<div class="qrow' + (hide ? " hidden" : "") + '" data-q="' + q.id + '"><span class="ql">' + L(q) + (q.nn || (q.opts.yes && q.opts.yes.nn) ? ' <span class="nn">OMS</span>' : "") + '</span><button class="switch' + (mecAns[q.id] === "yes" ? " on" : "") + '" role="switch" aria-checked="' + (mecAns[q.id] === "yes") + '" aria-label="' + esc(L(q)) + '"></button></div>';
      return '<div class="qrow col' + (hide ? " hidden" : "") + '" data-q="' + q.id + '"><label class="ql" for="s_' + q.id + '">' + L(q) + '</label><select id="s_' + q.id + '">' + Object.keys(q.opts).map(function (k) {
        return '<option value="' + k + '"' + (mecAns[q.id] === k ? " selected" : "") + ">" + L(q.opts[k]) + (q.opts[k].nn ? " (OMS)" : "") + "</option>";
      }).join("") + "</select></div>";
    }).join(""));
  });
  h += '<div id="mecdet"></div>';
  h += panel("Lecture des catégories", '<div class="legend">' + [1, 2, 3, 4].map(function (k) { return '<span class="badge k' + k + '">' + k + "</span><span>" + CAT_TXT[k] + "</span>"; }).join("") + "</div>" +
    '<p class="note">Le grand chiffre = catégorie du guide national 2019 ; <span class="oms">OMS 2</span> = catégorie OMS quand elle diffère. Situation marquée <span class="nn">OMS</span> : non traitée par le guide national, la catégorie OMS est reprise. I = initiation, C = continuation. ★ = mise à jour OMS MEC 6e édition (2025).</p>', { icon: "info" });
  h += '<p class="note">Préservatif et MAMA : catégorie 1 (sauf allergie au latex ; MAMA seulement si les 3 critères). PCU : aucune condition ne la contre-indique. Ligature : classement OMS A/C/D/S, avis spécialisé.</p>';
  h += '<p class="note">Catégories du « Guide de planification familiale » du Ministère de la Santé (2019, adaptation de l\'OMS MEC 2015), comparées à l\'OMS MEC 5e éd. (2015) et aux mises à jour de la 6e éd. (2025). Après césarienne, le DIU n\'est classé 1 qu\'à partir de 3 mois (guide national). À vérifier avec le document officiel.</p>';
  h += panel("Sources", ul([L(REFS.ms2019), L(REFS.mec5), L(REFS.mec6)]), { cls: "src" });
  h += '<button class="btn ghost block" id="mecreset">' + icon("refresh") + "Réinitialiser le questionnaire</button>";
  return h;
};
function mecBind() {
  $$(".qrow").forEach(function (r) {
    var id = r.getAttribute("data-q"), sw = r.querySelector(".switch"), s = r.querySelector("select");
    if (sw) sw.onclick = function () { var on = !sw.classList.contains("on"); hap(); mecAns[id] = on ? "yes" : "no"; sw.classList.toggle("on", on); sw.setAttribute("aria-checked", on); mecUpdate(); };
    if (s) s.onchange = function () { mecAns[id] = s.value; mecUpdate(); };
  });
  $("#mecreset").onclick = function () { mecDefaults(); render(); window.scrollTo(0, 0); };
  mecUpdate();
}
function mecUpdate() {
  MEC_Q.forEach(function (q) {
    if (!q.show) return;
    var k = Object.keys(q.show)[0], r = $('.qrow[data-q="' + q.id + '"]');
    if (r) r.classList.toggle("hidden", mecAns[k] !== q.show[k]);
  });
  var out = mecCompute(mecAns), bar = $("#mecbar"), det = $("#mecdet");
  if (out.preg) {
    bar.innerHTML = '<div class="preg k4">Grossesse : aucune méthode indiquée</div>';
    det.innerHTML = panel("Résultat", "<p>Aucune méthode contraceptive n'est indiquée. Orienter vers la consultation prénatale.</p>", { icon: "alert", cls: "warn" });
    return;
  }
  var pills = "", rows = "";
  MEC_METHODS.forEach(function (m) {
    var r = out.res[m], v = Math.ceil(r.v), diff = mecFmt(r.who) !== mecFmt(r.cat);
    var oms = diff ? '<span class="oms">OMS ' + mecFmt(r.who) + "</span>" : "";
    var bump = MECPREV[m] != null && MECPREV[m] !== mecFmt(r.cat); MECPREV[m] = mecFmt(r.cat);
    pills += '<button class="pill k' + v + (bump ? " bump" : "") + '" data-go="mecdet"><small>' + L(MEC_LABEL[m]) + '</small><b class="num">' + mecFmt(r.cat) + "</b>" + (diff ? '<i class="pw">OMS ' + mecFmt(r.who) + "</i>" : "") + "</button>";
    rows += '<div class="mres"><div class="top"><b>' + L(MEC_LABEL[m]) + '</b><span class="bx">' + oms + '<span class="badge k' + v + '">' + mecFmt(r.cat) + "</span></span></div><p>" + CAT_TXT[v] + "</p>" +
      (r.why.length ? ul(r.why.map(function (w) {
        var d = mecFmt(w.who) !== mecFmt(w.cat);
        return L(w) + " → <b>" + mecFmt(w.cat) + "</b>" + (d ? ' <span class="oms">OMS ' + mecFmt(w.who) + "</span>" : "") + (w.nn ? ' <span class="nn">OMS</span>' : "") + (w.mec6 ? " ★" : "");
      })) : "") + "</div>";
  });
  bar.innerHTML = '<div class="pills">' + pills + "</div>";
  det.innerHTML = panel("Résultat détaillé", rows, { icon: "shield" });
  $$(".pill").forEach(function (p) { p.onclick = function () { det.scrollIntoView({ behavior: "smooth", block: "start" }); }; });
}

// ----- Outils -----
R.tools = function () {
  var h = pageHead("tools", "Outils", "Délais de début, conduite en cas d'oubli ou de retard, dates de rendez-vous.");
  h += '<div class="tgrid">' + [["#calc", TOOLC.calc, "timer", "Oubli et retard", "Pilule oubliée, injection en retard"], ["#pp", TOOLC.pp, "baby", "Post-partum et post-abortum", "Quand débuter chaque méthode"], ["#follow", TOOLC.follow, "cal", "Rendez-vous de suivi", "Injection, DIU, implant, pilule"]].map(function (t) {
    return '<a class="nh-mc tc" href="' + t[0] + '" style="--h:' + t[1] + '"><span class="ti">' + icon(t[2]) + "</span><b>" + t[3] + "</b><small>" + t[4] + "</small>" + icon("chev", "go") + "</a>";
  }).join("") + "</div>";
  h += '<p class="note">Lorsque le guide national (2019) et l\'OMS diffèrent, les deux sont affichés : <span class="lbl">OMS</span> <span class="lbl ma">National 2019</span></p>';
  return h;
};

var ppTab = "bf";
R.pp = function () {
  function cell(c) {
    if (!c) return "";
    return (c.ma ? '<div class="ma"><span class="lbl ma">National 2019</span><div>' + L(c.ma) + "</div></div>" : "") + '<div class="who"><span class="lbl">OMS</span><div>' + L(c.who) + "</div></div>";
  }
  var h = '<h1 class="h1">Post-partum et post-abortum</h1><p class="sub">Quand débuter chaque méthode.</p>';
  h += segHTML("pp", [["bf", "Allaitante"], ["nbf", "Non allaitante"], ["ab", "Post-abortum"]], ppTab);
  h += TIMING.map(function (r) { return panel(L(r.m), cell(r[ppTab])); }).join("");
  h += panel("À retenir", ul(TIMING_NOTES.fr), { icon: "info" });
  h += panel("Sources", ul([L(REFS.ms2019), L(REFS.ms2011), L(REFS.mec6), L(REFS.ghb)]), { cls: "src" });
  return h;
};
function ppBind() { $$(".seg button").forEach(function (b) { b.onclick = function () { ppTab = b.getAttribute("data-t"); hap(); render(true); }; }); }

var calcTab = "coc";
function sel(id, label, opts) { return '<div class="field"><label for="' + id + '">' + label + '</label><select id="' + id + '">' + opts.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + "</option>"; }).join("") + "</select></div>"; }
function dateF(id, label, v) { return '<div class="field"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="date"' + (v ? ' value="' + v + '"' : "") + "></div>"; }
var YN = [["no", "Non"], ["yes", "Oui"]];
R.calc = function () {
  var h = '<h1 class="h1">Oubli et retard</h1><p class="sub">Conduite à tenir selon le guide national 2019 et l\'OMS.</p>';
  h += segHTML("calc", [["coc", "Combinée"], ["pop", "Progestative"], ["inj", "Injection"]], calcTab);
  var f;
  if (calcTab === "coc") f = sel("cn", "Comprimés actifs oubliés d'affilée (ou jours de retard pour débuter la plaquette)", [["1", "1 comprimé"], ["2", "2 comprimés"], ["3", "3 comprimés"], ["4", "4 ou plus"]]) +
    sel("cd", "Dosage de la pilule", [["30", "30–35 µg d'éthinylestradiol"], ["20", "≤ 20 µg d'éthinylestradiol"]]) + sel("cw", "Semaine de la plaquette", [["1", "Semaine 1 (cp 1–7) ou début de plaquette en retard"], ["2", "Semaine 2 (cp 8–14)"], ["3", "Semaine 3 (cp 15–21)"]]) + sel("cs", "Rapport non protégé dans les 5 derniers jours ?", YN);
  else if (calcTab === "pop") f = '<div class="field"><label for="ph">Retard de prise (heures)</label><input id="ph" type="number" min="0" step="1" value="4" inputmode="numeric"></div>' + sel("pb", "Allaitante en aménorrhée ?", YN) + sel("ps", "Rapport non protégé depuis l'oubli ?", YN);
  else f = sel("ip", "Produit", [["dmpa", "AMPR / DMPA (IM 150 mg ou SC 104 mg) – 3 mois"], ["net", "NET-EN 200 mg – 2 mois"]]) + dateF("il", "Date de la dernière injection", "") + dateF("it", "Date de la visite", isoToday()) + sel("is", "Rapport non protégé dans les 5 derniers jours ?", YN);
  h += panel("", f);
  h += '<div id="calcres"></div>';
  h += panel("Sources", ul([L(REFS.ms2019), L(REFS.spr), L(REFS.ghb)]), { cls: "src" });
  return h;
};
function calcCOC() {
  var n = +$("#cn").value, w = +$("#cw").value, sex = $("#cs").value === "yes", low = $("#cd").value === "20", who = [];
  var st, few = low ? n <= 1 : n <= 2;
  if (few) {
    st = { k: 1, t: "Pas de protection supplémentaire", s: low ? "1 comprimé oublié (pilule ≤ 20 µg)" : "1 ou 2 comprimés oubliés" };
    who.push("Prendre un comprimé actif dès que possible (même 2 le même jour), puis continuer 1 par jour à l'heure habituelle.");
    who.push("Aucune protection supplémentaire nécessaire.");
    who.push("PCU en général non nécessaire (à envisager si d'autres oublis dans la même plaquette ou la dernière semaine de la précédente).");
  } else {
    st = { k: 3, t: "Protection 7 jours", s: low ? "2 comprimés oubliés ou plus (pilule ≤ 20 µg)" : "3 comprimés oubliés ou plus" };
    who.push("Prendre un comprimé actif dès que possible, puis continuer 1 par jour.");
    who.push("Préservatif ou abstinence pendant 7 jours.");
    if (w === 3) who.push("Oubli en semaine 3 : finir les comprimés actifs puis enchaîner directement une nouvelle plaquette, SANS pause (jeter les comprimés inactifs).");
    if (w === 1 && sex) { who.push("<b>Oubli en semaine 1 avec rapport non protégé : envisager la contraception d'urgence (PCU).</b>"); st = { k: 4, t: "Envisager la PCU", s: "Oubli en semaine 1 + rapport non protégé" }; }
  }
  var ma = few ? ["Prendre une pilule active dès que possible (2 le même jour si besoin), puis 1 par jour ; les autres pilules oubliées peuvent être jetées.", "Aucune protection supplémentaire."] :
    ["Prendre une pilule active dès que possible, puis 1 par jour.", "Préservatifs ou abstinence jusqu'à 7 jours de suite de pilules actives."].concat(w === 3 ? ["Semaine 3 : terminer les pilules actives et commencer une nouvelle plaquette le lendemain, sans prendre les 7 pilules inactives."] : []).concat(w === 1 && sex ? ["Semaine 1 avec rapport non protégé : contraception d'urgence."] : []);
  ma.push("Pilule ≤ 20 µg : dès 2 pilules oubliées, appliquer la conduite « 3 pilules ou plus ».");
  ma.push("Pilules inactives oubliées : les jeter et continuer 1 par jour. Vomissement dans les 2 h : reprendre une pilule ; vomissements ou diarrhée sévère ≥ 2 jours : conduite des oublis.");
  return { st: st, who: who, ma: ma };
}
function calcPOP() {
  var h = +$("#ph").value || 0, bf = $("#pb").value === "yes", sex = $("#ps").value === "yes", who = [], st;
  if (h <= 3) { st = { k: 1, t: "Pas d'oubli", s: "Retard ≤ 3 heures" }; who.push("Prendre le comprimé et continuer normalement. Pas de protection supplémentaire."); }
  else {
    st = { k: 3, t: "Comprimé oublié", s: "Retard de " + h + " heures" };
    who.push("Prendre un comprimé dès que possible, puis continuer 1 par jour à l'heure habituelle.");
    who.push(bf ? "Allaitante en aménorrhée < 6 mois : protection encore élevée ; protection supplémentaire 2 jours si les 3 critères MAMA ne sont pas réunis." : "Préservatif ou abstinence pendant 2 jours (48 h).");
    if (sex) { who.push("<b>Rapport non protégé depuis l'oubli : envisager la PCU.</b>"); st = { k: 4, t: "Envisager la PCU", s: "Retard > 3 h + rapport non protégé" }; }
  }
  var ma = h <= 3 ? ["Retard ≤ 3 h : continuer normalement."] : [bf ? "Allaitement exclusif, aménorrhée, accouchement < 6 mois : prendre 1 pilule dès que possible puis 1 par jour ; aucun autre moyen de contraception nécessaire." : "Cycles réguliers (y compris allaitante) et retard > 3 h : prendre 1 pilule dès que possible puis 1 par jour, et abstinence ou protection supplémentaire pendant 7 jours.", "Contraception d'urgence si besoin."];
  return { st: st, who: who, ma: ma };
}
function calcINJ() {
  var p = $("#ip").value, last = parseD($("#il").value), today = parseD($("#it").value);
  if (!last || !today) return { info: "Saisissez la date de la dernière injection pour calculer le retard." };
  var interval = p === "dmpa" ? 91 : 56, grace = p === "dmpa" ? 28 : 14, ng = p === "dmpa" ? 14 : 7;
  var due = addDays(last, interval), d = daysBetween(due, today), sex = $("#is").value === "yes", who = [], st;
  var dates = '<ul class="dates"><li><span>Date prévue</span><b>' + fmtDate(due) + "</b></li><li><span>Au plus tôt</span><b>" + fmtDate(addDays(due, -14)) + "</b></li><li><span>Au plus tard (national 2019)</span><b>" + fmtDate(addDays(due, ng)) + "</b></li><li><span>Au plus tard (OMS)</span><b>" + fmtDate(addDays(due, grace)) + "</b></li></ul>";
  if (d < -14) { st = { k: 2, t: "Trop tôt", s: "Plus de 2 semaines avant la date prévue" }; who.push("Revenir à partir du " + fmtDate(addDays(due, -14)) + "."); }
  else if (d <= 0) { st = { k: 1, t: "À temps", s: d === 0 ? "Jour prévu" : (-d) + " jour(s) avant la date prévue" }; who.push("Faire l'injection. Pas de protection supplémentaire."); }
  else if (d <= ng) { st = { k: 2, t: "Retard de " + d + " jour(s)", s: "Dans le délai national (" + ng + " jours) et OMS" }; who.push("Injecter sans protection supplémentaire ni test de grossesse."); }
  else if (d <= grace) { st = { k: 3, t: "Retard de " + d + " jours", s: "Au-delà du délai national (" + ng + " j), dans le délai OMS (" + grace / 7 + " sem.)" }; who.push("OMS : injecter sans protection supplémentaire ni test de grossesse (délai de grâce de " + grace / 7 + " semaines)."); }
  else {
    st = { k: 4, t: "Retard de " + d + " jours", s: "Au-delà du délai de grâce OMS" };
    who.push("Injecter si l'on est raisonnablement sûr qu'elle n'est pas enceinte (liste dans Counseling), avec protection supplémentaire 7 jours.");
    who.push("Si la grossesse ne peut être exclue : préservatif, test de grossesse ou réévaluation ultérieure.");
    if (sex) who.push("<b>Rapport non protégé dans les 5 jours : envisager la PCU.</b>");
  }
  var ma = [d > ng ? "Retard de plus de " + ng + " jours (" + (p === "dmpa" ? "AMPR" : "NET-EN") + ") : éliminer une grossesse avant d'administrer l'injection ; préservatifs en attendant." : "Retard ≤ " + ng + " jours (" + (p === "dmpa" ? "AMPR" : "NET-EN") + ") ou injection anticipée (jusqu'à 2 semaines) : injecter sans protection supplémentaire.", "Ne pas alterner AMPR et NET-EN ; si changement nécessaire, le faire à la date du renouvellement."];
  return { st: st, who: who, ma: ma, dates: dates };
}
var ST_ICON = { 1: "check", 2: "info", 3: "alert", 4: "alert" };
function calcUpdate() {
  var r = calcTab === "coc" ? calcCOC() : calcTab === "pop" ? calcPOP() : calcINJ(), box = $("#calcres");
  if (r.info) { box.innerHTML = '<p class="note">' + r.info + "</p>"; return; }
  box.innerHTML = '<div class="status st-' + r.st.k + '">' + ico(ST_ICON[r.st.k]) + "<div><b>" + r.st.t + "</b><span>" + r.st.s + "</span></div></div>" +
    panel("Conduite à tenir", (r.dates || "") + '<div class="ma"><span class="lbl ma">Guide national 2019</span>' + ul(r.ma) + '</div><div class="who"><span class="lbl">OMS</span>' + ul(r.who) + "</div>");
}
function calcBind() {
  $$(".seg button").forEach(function (b) { b.onclick = function () { calcTab = b.getAttribute("data-t"); hap(); render(true); }; });
  $$("#view select, #view input").forEach(function (i) { i.oninput = calcUpdate; i.onchange = calcUpdate; });
  calcUpdate();
}

var folTab = "inj";
R.follow = function () {
  var h = '<h1 class="h1">Rendez-vous de suivi</h1><p class="sub">Calcul des dates à reporter sur la carte de la cliente.</p>';
  h += segHTML("fol", [["inj", "Injection"], ["iud", "DIU"], ["imp", "Implant"], ["pill", "Pilule"]], folTab);
  var t = isoToday(), f;
  if (folTab === "inj") f = sel("fp", "Produit", [["dmpa", "AMPR / DMPA – 3 mois (13 semaines)"], ["net", "NET-EN – 2 mois (8 semaines)"]]) + dateF("fd", "Date de l'injection", t);
  if (folTab === "iud") f = dateF("fd", "Date d'insertion", t);
  if (folTab === "imp") f = sel("fp", "Type d'implant", [["5", "Lévonorgestrel (Jadelle) – 5 ans"], ["3", "Étonogestrel (Implanon) – 3 ans"]]) + dateF("fd", "Date de pose", t);
  if (folTab === "pill") f = dateF("fd", "Date de début / de remise des plaquettes", t) + sel("fp", "Plaquettes remises", [["3", "3 plaquettes"], ["1", "1"], ["2", "2"], ["6", "6"]]);
  h += panel("", f) + '<div id="folres"></div>';
  h += '<p class="note">Aucune donnée n\'est enregistrée par l\'application.</p>';
  h += panel("Sources", ul([L(REFS.ms2019), L(REFS.ms2011), L(REFS.spr), L(REFS.ghb)]), { cls: "src" });
  return h;
};
function tl(items) { return '<ul class="timeline">' + items.map(function (i) { return "<li><b>" + i[0] + "</b><span>" + i[1] + "</span></li>"; }).join("") + "</ul>"; }
function folUpdate() {
  var d = parseD($("#fd").value), h = "";
  if (!d) { $("#folres").innerHTML = ""; return; }
  if (folTab === "inj") {
    var dm = $("#fp").value === "dmpa", due = addDays(d, dm ? 91 : 56);
    h = panel("Prochaine injection", '<ul class="dates"><li><span>Date prévue</span><b>' + fmtDate(due) + "</b></li><li><span>Au plus tôt</span><b>" + fmtDate(addDays(due, -14)) + "</b></li><li><span>Au plus tard sans protection (national 2019)</span><b>" + fmtDate(addDays(due, dm ? 14 : 7)) + "</b></li><li><span>Au plus tard sans protection (OMS)</span><b>" + fmtDate(addDays(due, dm ? 28 : 14)) + "</b></li><li><span>Examen général</span><b>Tous les 3 mois</b></li><li><span>Examen complet (gynécologique)</span><b>" + fmtDate(addMonths(d, 6)) + "</b></li></ul>" +
      '<div class="ma"><span class="lbl ma">Guide national 2019</span><div>Injection possible 2 semaines avant la date. Retard toléré sans protection : 14 jours (AMPR), 7 jours (NET-EN) ; au-delà, éliminer une grossesse avant d\'injecter. Examen général tous les 3 mois, examen clinique complet tous les 6 mois.</div></div>', { icon: "cal" });
  } else if (folTab === "iud") {
    h = panel("Calendrier national (guide 2019)", tl([[fmtDate(addMonths(d, 1)), "Contrôle après les premières règles (≈ 1 mois)"], [fmtDate(addMonths(d, 3)), "Examen clinique complet (3 mois)"], [fmtDate(addMonths(d, 9)), "Puis tous les 6 mois"], [fmtDate(addMonths(d, 15)), "Contrôle"], [fmtDate(addMonths(d, 120)), "Retrait / remplacement (TCu380A, 10 ans)"]]), { icon: "cal" }) +
      '<div class="who"><span class="lbl">OMS</span><div>Une visite entre le ' + fmtDate(addDays(d, 21)) + " et le " + fmtDate(addDays(d, 42)) + " (3–6 semaines), puis à tout moment en cas de problème. TCu380A efficace jusqu'à 12 ans.</div></div>";
  } else if (folTab === "imp") {
    var y = +$("#fp").value;
    h = panel("Calendrier national (guide 2019)", tl([[fmtDate(addDays(d, 7)), "Contrôle du point d'insertion (1 semaine)"], [fmtDate(addMonths(d, 3)), "Examen clinique complet (3 mois)"], [fmtDate(addMonths(d, 6)), "Examen clinique complet (6 mois)"], [fmtDate(addMonths(d, 12)), "Examen clinique complet (1 an), puis chaque année"], [fmtDate(addMonths(d, 12 * y)), "Retrait / remplacement"]]), { icon: "cal" }) +
      '<div class="who"><span class="lbl">OMS</span><div>Pas de visite systématique : revenir en cas d\'infection, de douleur, de saignements gênants ou de désir de grossesse. Retrait possible à tout moment.</div></div>';
  } else {
    var n = +$("#fp").value;
    h = panel("Pilule", '<ul class="dates"><li><span>Retour réapprovisionnement</span><b>' + fmtDate(addDays(d, 28 * (n - 1))) + "</b></li><li><span>Fin des plaquettes</span><b>" + fmtDate(addDays(d, 28 * n - 1)) + "</b></li><li><span>Examen général (3 mois)</span><b>" + fmtDate(addMonths(d, 3)) + "</b></li><li><span>Examen complet, y compris gynécologique (6 mois)</span><b>" + fmtDate(addMonths(d, 6)) + "</b></li></ul>", { icon: "cal" });
  }
  $("#folres").innerHTML = h;
}
function folBind() {
  $$(".seg button").forEach(function (b) { b.onclick = function () { folTab = b.getAttribute("data-t"); hap(); render(true); }; });
  $$("#view select, #view input").forEach(function (i) { i.oninput = folUpdate; i.onchange = folUpdate; });
  folUpdate();
}

// ----- Counseling -----
R.counsel = function () {
  var h = pageHead("chat", "Counseling", "Étapes de la prise en charge, critères du guide national 2019 pour éliminer une grossesse, et repères pour le dialogue.",
    headLinks([["#counsel/etapes", "howto", "Étapes"], ["#counsel/test", "check", "Test"], ["#counsel/dialogue", "chat", "Dialogue"], ["#counsel/rumeurs", "wave", "Rumeurs"]]));
  h += COUNSEL.steps.map(function (s, i) {
    return '<section class="panel"><h3><span class="stepnum">' + (i + 1) + "</span>" + L(s.t).replace(/^\d+\.\s*/, "") + "</h3>" + ul(s.p.fr) + "</section>";
  }).join("");
  h += panel("Éliminer une grossesse : est-elle enceinte ?", "<p>" + L(PREG_CHECK.intro) + '</p><ol class="chk">' + PREG_CHECK.q.map(function (q, i) {
    return '<li><label for="pc' + i + '"><input type="checkbox" class="pc" id="pc' + i + '">' + L(q) + "</label></li>";
  }).join("") + '</ol><div id="pcres"></div><p class="note"><span class="lbl">OMS</span> ' + L(PREG_CHECK.who) + "</p>", { icon: "check" });
  h += panel("Conseils pour le dialogue", ul(COUNSEL.tips.fr), { icon: "chat" });
  h += panel("Rumeurs et idées fausses", COUNSEL.myths.map(function (m) {
    return '<div class="myth"><p><span class="f">FAUX</span> ' + L(m.f) + '</p><p><span class="v">VRAI</span> ' + L(m.v) + "</p></div>";
  }).join(""), { icon: "info" });
  h += panel("Sources", ul([L(REFS.ms2011), L(REFS.ms2019), L(REFS.ms2007), L(REFS.ghb)]), { cls: "src" });
  return h;
};
function counselBind() {
  var sub = (location.hash.split("/")[1] || "");
  if (sub) setTimeout(function () {
    var key = { test: "enceinte", rumeurs: "Rumeurs", dialogue: "Conseils pour" }[sub];
    var t = sub === "etapes" ? $("#view .panel h3") : $$("#view .panel h3").filter(function (h) { return key && h.textContent.indexOf(key) >= 0; })[0];
    if (t) window.scrollTo({ top: t.parentNode.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
  }, 380);
  function up() {
    var any = $$(".pc").some(function (c) { return c.checked; });
    $("#pcres").innerHTML = any ? '<p class="ok">Grossesse éliminée (en l\'absence de symptômes ou signes de grossesse).</p>' : '<p class="ko">' + L(PREG_CHECK.no) + "</p>";
  }
  $$(".pc").forEach(function (c) { c.onchange = up; });
  up();
}

// ----- Références -----
R.refs = function () {
  function refList(keys) { return '<ol class="refs">' + keys.map(function (k) { var r = REFS[k]; return "<li>" + r.fr + (r.url ? "<br><small>" + r.url + "</small>" : "") + "</li>"; }).join("") + "</ol>"; }
  var h = '<h1 class="h1">Références</h1><p class="sub">Documents officiels sur lesquels repose le contenu de l\'application.</p>';
  h += panel("Ministère de la Santé – Maroc", refList(["ms2007", "ms2011", "ms2019"]), { icon: "book" });
  h += panel("Organisation mondiale de la Santé", refList(["mec5", "mec6", "spr", "ghb"]), { icon: "book" });
  return h;
};

// ----- À propos -----
var FEEDBACK_EMAIL = "agou.jawad@gmail.com", FEEDBACK_WA = "212662594206", FEEDBACK_WA_TXT = "+212 662 594 206";
var fbType = "sug";
R.about = function () {
  var h = '<header class="nh ph"><div class="nh-grain"></div><div class="ph-t"><img class="ph-ic" src="img/icon.png" alt=""><div><h1>À propos</h1><p>PF\'Assist · Version ' + APP_VERSION + " · hors ligne</p></div></div>" +
    '<div class="ph-x">' + headLinks([["#about/app", "info", "L'application"], ["#about/dev", "star", "Développeur"], ["#about/avis", "mail", "Suggestions"], ["#refs", "book", "Références"]]) + "</div></header>";
  h += '<section class="nh-fact ab-note"><span class="nh-badge">' + icon("alert") + "Important · non officielle</span><p>" + DISCLAIMER + "</p></section>";
  h += panel("L'application", "<p>PF'Assist est un aide-mémoire de poche pour les prestataires de planification familiale au Maroc. Il rassemble, sans connexion Internet, l'essentiel des documents officiels du Ministère de la Santé et de l'OMS :</p>" +
    ul(["les fiches des méthodes du programme national ;", "les critères de recevabilité médicale du guide national 2019 (catégories 1 à 4), comparés à ceux de l'OMS ;", "les délais de début après accouchement ou avortement ;", "la conduite à tenir en cas d'oubli ou de retard ;", "le calcul des rendez-vous de suivi ;", "le counseling, le test de grossesse et les rumeurs."]) +
    "", { icon: "info", id: "ab-app" });
  h += '<section class="panel dev" id="ab-dev"><small>Conçu et développé par</small><div class="dev-hz"><img src="img/jawadev-bust.jpg" alt="Jawad (JawaDev)"><div>' + JD_WM + '<span class="dev-role">Software developer &amp; creative</span><div class="contact"><span>' + icon("mail") + FEEDBACK_EMAIL + "</span><span>" + icon("chat") + FEEDBACK_WA_TXT + '</span></div></div></div>' +
    "<p>" + DESIGNER_BIO + "</p></section>";
  h += panel("Suggestions et remarques", '<p>Une idée, une erreur dans le contenu, une méthode à ajouter ? Écrivez-la ici.</p>' +
    segHTML("fb", [["sug", "Suggestion"], ["err", "Erreur"], ["autre", "Autre"]], fbType) +
    '<div class="field"><label for="fbn">Votre nom et fonction (facultatif)</label><input id="fbn" type="text" placeholder="Ex. : sage-femme, CSU…" autocomplete="off"></div>' +
    '<div class="field"><label for="fbt">Message</label><textarea id="fbt" rows="5" placeholder="Votre message…"></textarea></div>' +
    '<div class="sh-row"><button class="btn" id="fbmail">' + icon("mail") + 'E-mail</button><button class="btn wa" id="fbwa">' + icon("chat") + "WhatsApp</button></div>" +
    '<p class="note" style="margin:10px 2px 0">Rien n\'est envoyé automatiquement : le message s\'ouvre dans l\'application de votre choix (e-mail, WhatsApp…), et vous décidez de l\'envoyer.</p>', { icon: "chat", id: "ab-fb" });
  h += '<div class="group" style="margin-top:10px">' + row("#refs", tint(TOOLC.refs, "book"), "Références officielles", "Ministère de la Santé, OMS") +
    (WEB ? row(SITE_URL, tint(TOOLC.refs, "link"), "Assist Apps", "Toutes les applications de JawaDev").replace("<a ", '<a target="_blank" rel="noopener" ') +
      row(SITE_URL + "vaccinassist/", tint(TOOLC.refs, "link"), "Vaccin'Assist", "Vaccination, PNI").replace("<a ", '<a target="_blank" rel="noopener" ') : "") + "</div>";
  return h;
};
var FB_LABEL = { sug: "Suggestion", err: "Erreur de contenu", autre: "Remarque" };
function aboutBind() {
  var sub = { app: "#ab-app", dev: "#ab-dev", avis: "#ab-fb" }[location.hash.split("/")[1]];
  if (sub) setTimeout(function () { var t = $(sub); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" }); }, 380);
  $$(".seg button").forEach(function (b) { b.onclick = function () { hap(); fbType = b.getAttribute("data-t"); var keep = { n: $("#fbn").value, t: $("#fbt").value }; render(true); $("#fbn").value = keep.n; $("#fbt").value = keep.t; }; });
  function compose() {
    var t = $("#fbt").value.trim(), n = $("#fbn").value.trim();
    if (!t) { $("#fbt").focus(); $("#fbt").classList.add("shake"); setTimeout(function () { $("#fbt").classList.remove("shake"); }, 400); return null; }
    hap();
    var subj = "PF'Assist " + APP_VERSION + " – " + FB_LABEL[fbType];
    return { subj: subj, body: t + (n ? "\n\n— " + n : "") + "\n\n(PF'Assist " + APP_VERSION + ")" };
  }
  function preview(m, how) {
    openSheet('<h3 class="sh-title">Message prêt</h3><p class="sh-p" style="white-space:pre-wrap">' + esc(m.subj + "\n\n" + m.body) + '</p><p class="sh-p">Dans l\'application Android, ce bouton ouvre ' + how + ' avec ce message.</p><button class="btn block" id="fbok">Fermer</button>');
    $("#fbok").onclick = closeSheet;
  }
  $("#fbmail").onclick = function () {
    var m = compose(); if (!m) return;
    if (window.PFNative && PFNative.sendEmail) PFNative.sendEmail(FEEDBACK_EMAIL, m.subj, m.body); else preview(m, "l'e-mail vers " + FEEDBACK_EMAIL);
  };
  $("#fbwa").onclick = function () {
    var m = compose(); if (!m) return;
    if (window.PFNative && PFNative.sendWhatsApp) PFNative.sendWhatsApp(FEEDBACK_WA, m.subj + "\n\n" + m.body); else preview(m, "WhatsApp vers " + FEEDBACK_WA_TXT);
  };

}

var BIND = { about: aboutBind, home: homeBind, methods: methodsBind, mec: mecBind, pp: ppBind, calc: calcBind, follow: folBind, counsel: counselBind };
var TABS = [["home", "home", "Accueil"], ["methods", "pill", "Méthodes"], ["mec", "shield", "Éligibilité"], ["tools", "tools", "Outils"], ["counsel", "chat", "Conseil"]];

// ---------- infrastructure d'interface ----------
function hap() { try { if (window.PFNative) PFNative.tap(); } catch (e) {} }

// Onglets segmentés : le curseur glisse depuis la position précédente.
var SEGPREV = {};
function segHTML(key, items, cur) {
  var idx = 0;
  items.forEach(function (t, i) { if (t[0] === cur) idx = i; });
  var from = SEGPREV[key] != null ? SEGPREV[key] : idx;
  SEGPREV[key] = idx;
  return '<div class="seg" style="--n:' + items.length + ";--i:" + from + '" data-i="' + idx + '"><span class="seg-ind"></span>' + items.map(function (t) {
    return '<button type="button" data-t="' + t[0] + '" class="' + (cur === t[0] ? "on" : "") + '">' + t[1] + "</button>";
  }).join("") + "</div>";
}
function segAnimate() {
  $$(".seg").forEach(function (el) {
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.style.setProperty("--i", el.getAttribute("data-i")); }); });
  });
}

// Feuilles glissantes (avertissement, listes de choix).
var sheetOpen = null;
function openSheet(html, opt) {
  opt = opt || {};
  var m = $("#modal");
  m.innerHTML = '<div class="scrim"></div><div class="sheet ' + (opt.cls || "") + '" role="dialog" aria-modal="true"><span class="grab"></span>' + html + "</div>";
  m.className = "show";
  sheetOpen = opt;
  if (!opt.locked) m.querySelector(".scrim").onclick = closeSheet;
  return m.querySelector(".sheet");
}
function closeSheet() {
  var m = $("#modal");
  if (!sheetOpen) return;
  sheetOpen = null;
  m.className = "show closing";
  setTimeout(function () { if (!sheetOpen) { m.className = ""; m.innerHTML = ""; } }, 260);
}
// Appelé par le bouton retour Android : ferme d'abord la feuille ouverte.
window.pfBack = function () {
  if (sheetOpen) { if (!sheetOpen.locked) closeSheet(); return true; }
  if (searchOpen) { closeSearch(); return true; }
  return false;
};

// Remplace chaque <select> par un bouton qui ouvre une liste en feuille.
function enhanceSelects() {
  $$("#view select").forEach(function (s) {
    var lab = document.querySelector('label[for="' + s.id + '"]'), title = lab ? lab.textContent : "";
    var b = document.createElement("button");
    b.type = "button";
    b.className = "picker";
    b.setAttribute("aria-haspopup", "listbox");
    function sync() { b.innerHTML = "<span>" + esc(s.options[s.selectedIndex].text) + "</span>" + icon("updown"); }
    sync();
    s.addEventListener("change", sync);
    b.onclick = function () {
      hap();
      var sh = openSheet('<h3 class="sh-title">' + esc(title) + '</h3><div class="opts" role="listbox">' + Array.prototype.map.call(s.options, function (o, i) {
        return '<button type="button" role="option" aria-selected="' + (i === s.selectedIndex) + '" data-v="' + esc(o.value) + '" class="opt' + (i === s.selectedIndex ? " on" : "") + '"><span>' + esc(o.text) + "</span>" + icon("tick") + "</button>";
      }).join("") + "</div>", { cls: "picksheet" });
      $$(".opt").forEach(function (o) {
        o.onclick = function () {
          hap();
          s.value = o.getAttribute("data-v");
          s.dispatchEvent(new Event("change", { bubbles: true }));
          closeSheet();
        };
      });
    };
    s.classList.add("native");
    s.parentNode.insertBefore(b, s.nextSibling);
  });
}

// Thème : suit le téléphone (pont natif) ou le navigateur ; colore les barres système.
function applyTheme() {
  try { if (window.PFNative) document.documentElement.setAttribute("data-theme", PFNative.isNight() ? "dark" : "light"); } catch (e) {}
}
// Barre d'état : pont natif dans l'APK, balise theme-color dans le navigateur.
function setBars(hex, dark) {
  try {
    if (window.PFNative) { PFNative.setBars(hex, dark); return; }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", hex);
  } catch (e) {}
}
function applyBars() {
  try {
    var cs = getComputedStyle(document.documentElement);
    setBars(cs.getPropertyValue("--sys").trim(), cs.getPropertyValue("--sys-dark").trim() === "1");
  } catch (e) {}
}

var DEPTH = { home: 0, methods: 0, mec: 0, tools: 0, counsel: 0, m: 1, pp: 1, calc: 1, follow: 1, refs: 1, about: 1 };
var lastRoute = null;
function render(soft) {
  var parts = (location.hash || "#home").slice(1).split("/"), r = R[parts[0]] ? parts[0] : "home";
  var view = $("#view");
  view.innerHTML = R[r](parts[1]);
  if (!soft) {
    var dir = lastRoute == null ? "fade" : DEPTH[r] > DEPTH[lastRoute] ? "push" : DEPTH[r] < DEPTH[lastRoute] ? "pop" : "fade";
    view.className = "";
    void view.offsetWidth;
    view.className = "enter " + dir;
  }
  lastRoute = r;
  $("#abtitle").innerHTML = r === "home" ? '<img class="logo" src="img/icon.png" alt="">PF\'Assist' : esc(TITLES[r] || "PF'Assist");
  $("#appbar").classList.toggle("home", r === "home");
  $("#appbar").classList.toggle("onhead", !!HEAD_ROUTES[r]);
  var back = $("#backbtn");
  back.hidden = !PARENT[r];
  if (PARENT[r]) back.innerHTML = icon("back") + "<span>" + esc(TITLES[PARENT[r]]) + "</span>";
  back.onclick = function () { hap(); if (history.length > 1 && lastNav === PARENT[r]) history.back(); else location.hash = PARENT[r]; };
  var tab = TAB_OF[r];
  $("#tabbar").innerHTML = TABS.map(function (t) {
    return '<a href="#' + t[0] + '" class="' + (tab === t[0] ? "on" : "") + '" aria-label="' + t[2] + '"' + (tab === t[0] ? ' aria-current="page"' : "") + '><span class="ti">' + icon(t[1]) + "</span><span class=\"tl\">" + t[2] + "</span></a>";
  }).join("");
  $$("#tabbar a").forEach(function (a) { a.onclick = hap; });
  if (BIND[r]) BIND[r]();
  enhanceSelects();
  segAnimate();
  onScroll();
}
var lastNav = null;
var barsOnHero = null;
var HEAD_ROUTES = { home: 1, methods: 1, mec: 1, tools: 1, counsel: 1, about: 1 };
function onScroll() {
  $("#appbar").classList.toggle("scrolled", window.scrollY > 36);
  // Sur l'accueil, la barre d'état prend la couleur de la bannière tant qu'elle est visible.
  var onHero = !!HEAD_ROUTES[lastRoute] && window.scrollY < 150 && !$("#splash");
  document.body.classList.toggle("on-hero", onHero);
  if (onHero !== barsOnHero) {
    barsOnHero = onHero;
    if (onHero) setBars("#FF8A65", true);
    else applyBars();
  }
}

window.addEventListener("hashchange", function (e) {
  lastNav = (e.oldURL.split("#")[1] || "home").split("/")[0];
  render();
  window.scrollTo(0, 0);
});
window.addEventListener("scroll", onScroll, { passive: true });
// Page de démarrage : animation courte, puis l'application (et l'avertissement à la première ouverture).
function hideSplash() {
  var sp = $("#splash");
  if (!sp || sp.classList.contains("out")) return;
  // Le panneau corail remonte jusqu'à la hauteur de l'en-tête de l'accueil, puis la page de démarrage s'efface.
  var pan = sp.querySelector(".sp-pan"), nh = $("#view .nh");
  pan.style.height = pan.offsetHeight + "px";
  pan.style.animation = "none";
  void pan.offsetHeight;
  sp.classList.add("out");
  pan.style.height = (nh ? Math.round(nh.getBoundingClientRect().bottom) : 0) + "px";
  pan.style.borderRadius = "0 0 28px 28px";
  setTimeout(function () { sp.classList.add("gone"); applyBars(); }, 560);
  setTimeout(function () { sp.parentNode && sp.parentNode.removeChild(sp); barsOnHero = null; onScroll(); }, 820);
}
document.addEventListener("DOMContentLoaded", function () {
  applyTheme();
  setBars("#FF8A65", true);
  render();
  var sv = $("#spVer");
  if (sv) sv.textContent = "Version " + APP_VERSION;
  var sp = $("#splash");
  if (sp && WEB) {
    // Version web : la page de démarrage attend « Commencer ».
    var ldr = sp.querySelector(".sp-ldr");
    sp.classList.add("has-go");
    ldr.outerHTML = '<button type="button" class="sp-go" id="spGo">Commencer' + icon("chev") + "</button>";
    $("#spGo").onclick = function () { hap(); hideSplash(); };
  } else if (sp) { sp.onclick = hideSplash; setTimeout(hideSplash, 5200); }
  if (WEB) webInit();
});

// Version web : fonctionnement hors ligne (service worker) et avis de mise à jour.
function webInit() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  var reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", function () { if (!reloading) { reloading = true; location.reload(); } });
  navigator.serviceWorker.register("sw.js").then(function (reg) {
    function offer(w) {
      if (!w || !navigator.serviceWorker.controller || $("#upd")) return;
      var d = document.createElement("div");
      d.id = "upd"; d.className = "upd";
      d.innerHTML = "<span><b>Nouvelle version disponible</b></span><button type=\"button\" id=\"updLater\">Plus tard</button><button type=\"button\" class=\"go\" id=\"updGo\">Mettre à jour</button>";
      document.body.appendChild(d);
      $("#updLater").onclick = function () { d.remove(); };
      $("#updGo").onclick = function () { w.postMessage("skipWaiting"); };
    }
    if (reg.waiting) offer(reg.waiting);
    reg.addEventListener("updatefound", function () {
      var w = reg.installing;
      w.addEventListener("statechange", function () { if (w.state === "installed") offer(w); });
    });
  }).catch(function () {});
}
