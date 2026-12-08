{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

/* ---------- progression, gardée sur cet appareil ---------- */
const KEY = "revision-management-ach-v1";
let S = { it: {}, days: {}, check: {}, drafts: {} };
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- banque d'items ---------- */
const WHERE = [
  ["Catégorie déduite des 170 salariés de Phenix", 7], ["Siège social à Paris", 8], ["Phenix SAS", 4],
  ["Une petite vingtaine de millions d’euros de chiffre d’affaires", 5], ["Clients dans toute la France, présence en Europe", 6],
  ["Lutte contre le gaspillage : 75 millions de repas sauvés par an", 1], ["15 000 commerces clients, concurrent Too Good To Go", 3],
  ["Vend des paniers anti-gaspi via une application (services)", 2], ["Entreprise privée à but lucratif créée en 2014", 0],
  ["Brevets sur les tissus recyclés, marque forte", 5], ["Reverse 1 % de son chiffre d’affaires à des ONG", 1],
  ["Siège social aux États-Unis", 8], ["Sous-traitants asiatiques, ONG bénéficiaires", 3], ["Conçoit et vend des vêtements de plein air", 2],
  ["Fondée en 1972 par Yvon Chouinard, PDG Ryan Gellert", 0], ["Vend dans le monde entier", 6],
  ["Syndicats CGT et CFDT, riverains, préfecture", 3], ["Usine qui produit de l’acier", 2], ["Catégorie déduite d’environ 3 700 salariés", 7],
  ["Association reconnue d’utilité publique", 4], ["Bien-être des salariés : crèche et horaires libres", 1],
];
const ITEMS = [];
QCM.forEach((x, i) => ITEMS.push({ id: "q" + i, k: "qcm", th: x.th, x }));
VF.forEach((x, i) => ITEMS.push({ id: "v" + i, k: "vf", th: x.th, x }));
CARDS.forEach((x, i) => ITEMS.push({ id: "c" + i, k: "card", th: x.th, x }));
PFACT.forEach((x, i) => ITEMS.push({ id: "p" + i, k: "pf", th: "pestel", x }));
ORTHO.forEach((x, i) => ITEMS.push({ id: "o" + i, k: "or", th: "ortho", x }));
WHERE.forEach((x, i) => ITEMS.push({ id: "w" + i, k: "where", th: "fiche", x }));
QUEST.forEach((x, i) => ITEMS.push({ id: "k" + i, k: "quest", th: x.th, x }));
Object.keys(SORTS).forEach(g => SORTS[g].it.forEach((x, i) => ITEMS.push({ id: "s-" + g + "-" + i, k: "sort", th: SORTS[g].th, x: { g, q: x[0], a: x[1] } })));
Object.keys(BLANKS).forEach(k => ITEMS.push({ id: "b-" + k, k: "blank", th: "schemas", x: k }));
const LEX = []; { const seen = new Set(); CARDS.forEach(c => { if (!seen.has(c.f)) { seen.add(c.f); LEX.push(c); } }); LEX.sort((a, b) => a.f.localeCompare(b.f, "fr")); }
LEX.forEach((x, i) => ITEMS.push({ id: "d-" + x.f, k: "def", th: x.th, x }));
CASES.forEach(c => FICHE.forEach((f, j) => ITEMS.push({ id: "f-" + c.id + "-" + j, k: "rub", th: "fiche", c, j })));
const byId = Object.fromEntries(ITEMS.map(t => [t.id, t]));

const lvl = id => (S.it[id] && S.it[id].l) || 0;
const mastery = th => { const xs = ITEMS.filter(t => t.th === th); return xs.length ? Math.round(100 * xs.reduce((a, t) => a + lvl(t.id), 0) / (4 * xs.length)) : 0; };
const grade = (id, ok) => {
  const o = S.it[id] || { l: 0, n: 0 };
  o.l = ok ? (o.l === 0 ? 2 : Math.min(4, o.l + 1)) : 1; o.n++; o.t = Date.now();
  S.it[id] = o; const d = today(); S.days[d] = (S.days[d] || 0) + 1; save();
};
const pick = (pool, n) => shuffle(pool.map(t => [lvl(t.id) + Math.random() * 1.6, t]).sort((a, b) => a[0] - b[0]).slice(0, n).map(p => p[1]));
const theme = id => THEMES.find(t => t.id === id);

/* ---------- vues ---------- */
const view = $("#view");
const meter = p => `<div class="meter" role="img" aria-label="${p} % maîtrisé"><i style="width:${p}%"></i></div>`;

function home() {
  const exam = THEMES.filter(t => t.exam);
  const sub = { fiche: ["Les 9 rubriques de la fiche du TD2, sur un cas", "1ʳᵉ question"], pestel: ["Facteurs externes : opportunités et menaces", "Au partiel"], ortho: ["Une copie claire et sans fautes", "1 point"] };
  const week = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); week.push([k, S.days[k] || 0, "lmmjvsd"[(d.getDay() + 6) % 7], i === 0]); }
  const mx = Math.max(10, ...week.map(w => w[1]));
  const done = S.days[today()] || 0;
  view.innerHTML = `
  <section class="hero">
    <h1>Ton partiel de management</h1>
    <p class="lead">Trois choses comptent au partiel. Chaque réponse juste remplit ta maîtrise.</p>
    <div class="today">
      <button class="btn pri" data-daily>Session du jour</button>
      <span class="streak">${done ? `<b>${done}</b> réponse${done > 1 ? "s" : ""} aujourd’hui` : "15 questions, priorité à ce qui tombe au partiel"}</span>
    </div>
    <table class="reg" style="margin-top:22px">
      <thead><tr><th>Ce qui tombe</th><th class="mt">Ta maîtrise</th><th></th></tr></thead>
      <tbody>${exam.map(t => { const m = mastery(t.id); return `<tr class="go" data-go="${t.id}">
        <td><div class="nm">${esc(t.t)} <span class="tag">${esc(sub[t.id][1])}</span><small>${esc(sub[t.id][0])}</small></div></td>
        <td class="mt"><div class="pts">${m} %</div>${meter(m)}</td>
        <td class="full"><button class="btn sm" data-train="${t.id}">Réviser</button></td></tr>`; }).join("")}</tbody>
    </table>
  </section>
  <section class="sec">
    <h2>Toutes les notions</h2>
    <table class="reg">
      <thead><tr><th>Thème</th><th class="mt">Maîtrise</th><th></th></tr></thead>
      <tbody>${THEMES.map(t => { const m = mastery(t.id); return `<tr class="go" data-chap="${t.id}">
        <td><div class="nm" style="font-size:17px">${esc(t.t)}<small>${esc(t.s)}</small></div></td>
        <td class="mt"><span class="pct">${m} %</span>${meter(m)}</td>
        <td class="full" style="text-align:right"><button class="btn sm" data-train="${t.id}">S’entraîner</button></td></tr>`; }).join("")}</tbody>
    </table>
  </section>
  <section class="sec">
    <h2>Ta semaine</h2>
    <div class="panel"><div class="week">${week.map(w => `<div class="${w[3] ? "now" : ""}"><i style="height:${Math.round(100 * w[1] / mx)}%"></i>${w[2]}</div>`).join("")}</div></div>
  </section>
  <div class="foot"><span>Ta progression reste sur cet appareil.</span><button class="btn ghost sm" data-reset>Remettre à zéro</button></div>`;
}

function coursList() {
  view.innerHTML = `<h1 style="font-size:clamp(30px,5vw,44px)">Cours et méthodes</h1>
  <p class="lead">Les cours, les TD et les fiches méthode, réécrits pour réviser. Les ajouts hors cours sont signalés.</p>
  <div class="trainbar"><a class="btn" href="#lexique">Lexique : ${LEX.length} définitions</a><a class="btn" href="#outils">Schémas et tableaux</a></div>
  <table class="reg" style="margin-top:20px"><thead><tr><th>Chapitre</th><th class="mt">Maîtrise</th></tr></thead><tbody>
  ${CHAPS.map(c => { const m = mastery(c.id); const ex = theme(c.id)?.exam; return `<tr class="go" data-chap="${c.id}"><td><div class="nm" style="font-size:17px">${esc(c.t)} ${ex ? '<span class="tag">Au partiel</span>' : ""}<small>${esc(c.s)}</small></div></td><td class="mt"><span class="pct">${m} %</span>${meter(m)}</td></tr>`; }).join("")}
  </tbody></table>`;
}

function block(b) {
  const [k] = b;
  if (k === "p") return `<p class="${b[2] ? "cp" : ""}">${esc(b[1])}${b[2] ? " <span class=\"tag\" style=\"background:var(--soft);color:var(--mute)\">complément</span>" : ""}</p>`;
  if (k === "def") return `<p class="def"><b>${esc(b[1])}</b> : ${esc(b[2])}</p>`;
  if (k === "who") return `<p class="who"><b>${esc(b[1])}</b> ${esc(b[2])}</p>`;
  if (k === "exam") return `<p class="ex"><b>Au partiel.</b> ${esc(b[1])}</p>`;
  if (k === "li") return `<ul>${b[1].map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  if (k === "ol") return `<ol>${b[1].map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
  if (k === "tab") return `<div><table class="ttab stack"><thead><tr>${b[1].map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b[2].map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(b[1][i])}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  if (k === "svg") return `<figure class="sch">${SCHEMAS[b[1]].svg}</figure>`;
  if (k === "fiche") return `<table class="ttab pairs"><thead><tr><th>Rubrique</th><th>Ce qu’il faut écrire</th></tr></thead><tbody>${FICHE.map(f => `<tr><td data-l="Rubrique">${esc(f.k)}</td><td data-l="À écrire">${esc(f.d)}</td></tr>`).join("")}</tbody></table>`;
  if (k === "pestel") return `<div class="letters">${PESTEL.map(p => `<div class="letter"><b>${p.l}</b><h3>${esc(p.n)}</h3><p>${esc(p.d)}</p><p class="e">Ex. : ${esc(p.ex)}</p></div>`).join("")}</div>`;
  return "";
}
function chapter(id) {
  const c = CHAPS.find(x => x.id === id); if (!c) return coursList();
  const extra = id === "fiche" ? `<button class="btn" data-sess="rub">Faire une fiche sur un cas</button><button class="btn" data-sess="where">Où va cette info ?</button>` : id === "pestel" ? `<button class="btn" data-sess="pf">Classer des facteurs</button>` : "";
  view.innerHTML = `<a class="back" href="#cours">Tous les chapitres</a>
  <div class="chead"><h1>${esc(c.t)}</h1><p class="lead">${esc(c.s)}</p></div>
  <nav class="jump" aria-label="Sections">${c.sec.map((s, i) => `<a href="#cours-${c.id}" data-jump="s${i}">${esc(s.h)}</a>`).join("")}</nav>
  ${c.sec.map((s, i) => `<section class="csec" id="s${i}"><h2>${esc(s.h)}</h2>${s.b.map(block).join("")}</section>`).join("")}
  <div class="trainbar"><button class="btn pri" data-train="${c.id}">S’entraîner sur ce chapitre</button>${extra}</div>`;
}

function train() {
  const sel = S.sel || THEMES.map(t => t.id);
  view.innerHTML = `<h1 style="font-size:clamp(30px,5vw,44px)">S’entraîner</h1>
  <p class="lead">Les questions ratées reviennent plus souvent. Une session dure 5 minutes environ.</p>
  <div class="presets" style="margin-top:20px">
    <button class="preset" data-daily><b>Session du jour</b><span>15 questions, tout le programme, priorité au partiel</span><span class="tag">Recommandé</span></button>
    <button class="preset" data-sess="rub"><b>Fiche d’identité guidée</b><span>Phenix, Patagonia, ArcelorMittal : rubrique par rubrique</span><span class="tag">Q1 du partiel</span></button>
    <button class="preset" data-sess="pf"><b>Tri PESTEL</b><span>Range chaque facteur dans sa lettre, puis opportunité ou menace</span><span class="tag">Au partiel</span></button>
    <button class="preset" data-sess="where"><b>Où va cette info ?</b><span>Une information du texte, à quelle rubrique de la fiche ?</span><span class="tag">Q1 du partiel</span></button>
    <button class="preset" data-sess="or"><b>Orthographe</b><span>Les mots du cours qu’on écrit mal</span><span class="tag">1 point</span></button>
    <button class="preset" data-sess="def"><b>Définitions</b><span>Le terme et sa définition, dans les deux sens (${LEX.length} termes)</span><span class="tag">Nouveau</span></button>
    <button class="preset" data-sess="sort"><b>Remplir des tableaux</b><span>SWOT, parties prenantes, Porter, Ansoff : range chaque élément dans sa case</span><span class="tag">Nouveau</span></button>
    <button class="preset" data-sess="blank"><b>Compléter des schémas</b><span>Replace les étiquettes manquantes</span><span class="tag">Nouveau</span></button>
    <button class="preset" data-sess="quest"><b>Questions de cours</b><span>Définitions et questions type à rédiger, puis le corrigé</span><span class="tag">Nouveau</span></button>
    <button class="preset" data-train="schemas"><b>Schémas de mémoire</b><span>Dessine-les sur une feuille, puis compare au corrigé</span></button>
    <button class="preset" data-train="prod"><b>Production (CM4)</b><span>Taylor, Ford, toyotisme, qualité, brevets : cours du 07/12 et TD5</span><span class="tag">Nouveau</span></button>
    <button class="preset" data-sess="vf"><b>Vrai ou faux</b><span>Les vrai/faux des TD1, TD2, TD4 et TD5, justifiés</span></button>
    <button class="preset" data-sess="card"><b>Flashcards</b><span>Définitions et auteurs : Drucker, Ansoff, Crozier, Schumpeter…</span></button>
  </div>
  <section class="sec"><h2>Session sur mesure</h2>
    <div class="panel">
      <p style="margin:0 0 10px;font-weight:600">Thèmes</p>
      <div class="chips" id="thchips">${THEMES.map(t => `<button class="chip" data-th="${t.id}" aria-pressed="${sel.includes(t.id)}">${esc(t.t)}</button>`).join("")}</div>
      <p style="margin:18px 0 10px;font-weight:600">Nombre de questions</p>
      <div class="chips" id="nchips">${[10, 20, 30].map(n => `<button class="chip" data-n="${n}" aria-pressed="${(S.n || 10) === n}">${n}</button>`).join("")}</div>
      <div style="margin-top:20px"><button class="btn blk" data-custom>Lancer la session</button></div>
    </div>
  </section>`;
}

function exam() {
  view.innerHTML = `<h1 style="font-size:clamp(30px,5vw,44px)">Le partiel</h1>
  <p class="lead">Ce que tu sais du sujet, une méthode pour chaque partie et un partiel blanc pour t’entraîner en conditions réelles.</p>
  <div class="bareme">
    <a href="#cours-fiche"><b>1ʳᵉ question</b><span>Caractériser une organisation</span></a>
    <a href="#cours-pestel"><b>Analyse</b><span>PESTEL</span></a>
    <a href="#partiel" data-jump="jj"><b>1 point</b><span>Présentation et orthographe</span></a>
  </div>
  <section class="sec"><h2>Partiel blanc</h2>
    <p class="muted" style="margin:-4px 0 12px">Lis le cas, rédige la fiche d’identité puis le PESTEL, et compare avec le corrigé.</p>
    <div class="cases">${CASES.map(c => `<button class="cbtn" data-blanc="${c.id}"><b>${esc(c.nom)}</b><span>${esc(c.src)}</span></button>`).join("")}</div>
  </section>
  <section class="sec"><h2>Fiche d’identité guidée</h2>
    <p class="muted" style="margin:-4px 0 12px">Les 9 rubriques une par une, avec le corrigé après chaque réponse.</p>
    <div class="cases">${CASES.map(c => `<button class="cbtn" data-rubcase="${c.id}"><b>${esc(c.nom)}</b><span>${mastery2(c.id)} % maîtrisé</span></button>`).join("")}</div>
  </section>
  <section class="sec"><h2>Questions de cours et schémas</h2>
    <p class="muted" style="margin:-4px 0 12px">Au cas où le sujet demande une définition, une comparaison ou un schéma : rédige, puis compare au corrigé.</p>
    <div class="cases"><button class="cbtn" data-sess="quest"><b>Questions de cours</b><span>${QUEST.filter(q => q.th !== "schemas").length} questions type</span></button><button class="cbtn" data-train="schemas"><b>Schémas</b><span>${Object.keys(SCHEMAS).length} schémas à refaire</span></button></div>
  </section>
  <section class="sec" id="jj"><h2>Checklist du jour J</h2>
    <div class="check">${CHECK.map((t, i) => `<label><input type="checkbox" data-ck="${i}" ${S.check[i] ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>
    <div class="trainbar"><button class="btn" data-sess="or">Réviser l’orthographe</button><button class="btn ghost sm" data-ckreset>Tout décocher</button></div>
  </section>`;
}
const mastery2 = cid => { const xs = ITEMS.filter(t => t.k === "rub" && t.c.id === cid); return Math.round(100 * xs.reduce((a, t) => a + lvl(t.id), 0) / (4 * xs.length)); };

function tools() {
  const n = TOOLS.length;
  view.innerHTML = `<h1 style="font-size:clamp(30px,5vw,44px)">Schémas et tableaux</h1>
  <p class="lead">Les ${n} outils du cours à savoir remplir, dessiner ou expliquer, classés selon leurs chances de tomber au partiel.</p>
  <div class="presets" style="margin-top:18px">
    <button class="preset" data-sess="blank"><b>Compléter des schémas</b><span>Replace les étiquettes manquantes sur 5 schémas</span><span class="tag">Visuel</span></button>
    <button class="preset" data-sess="sort"><b>Remplir des tableaux</b><span>SWOT, parties prenantes, Porter, Ansoff… : range chaque élément dans sa case</span><span class="tag">Visuel</span></button>
  </div>
  <div class="legend">${Object.keys(STATUS).map(k => `<p><span class="tag s-${k}">${esc(STATUS[k].t)}</span> ${esc(STATUS[k].d)}</p>`).join("")}</div>
  ${Object.keys(STATUS).map(st => { const ts = TOOLS.filter(x => x.st === st); return ts.length ? `<section class="sec"><h2>${esc(STATUS[st].t)}</h2><div class="tools">${ts.map(x => {
    const sorts = x.sort ? [].concat(x.sort) : [];
    const m = Math.round(100 * (() => { const its = ITEMS.filter(i => (x.schema && i.k === "blank" && i.x === x.schema) || (i.k === "sort" && sorts.includes(i.x.g)) || (x.sess === "rub" && i.k === "rub") || (x.sess === "pf" && i.k === "pf")); return its.length ? its.reduce((a, i) => a + lvl(i.id), 0) / (4 * its.length) : 0; })());
    return `<div class="tool"><div class="tool-h"><b>${esc(x.t)}</b><span class="pct">${m} %</span></div>
      <p class="tool-ty"><span class="tag s-${st}">${esc(STATUS[st].t)}</span> ${esc(TYPES[x.ty])}</p><p class="tool-w">${esc(x.why)}</p>
      <div class="tool-b">${x.schema ? `<button class="btn sm" data-see="${x.schema}">Voir</button><button class="btn sm" data-blank="${x.schema}">Compléter</button>` : ""}${sorts.length ? `<button class="btn sm" data-sortg="${sorts.join(",")}">Ranger</button>` : ""}${x.sess ? `<button class="btn sm pri" data-sess="${x.sess}">S’entraîner</button>` : ""}<a class="btn sm ghost" href="#cours-${x.chap}">Cours</a></div></div>`; }).join("")}</div></section>` : ""; }).join("")}`;
}
function lexique() {
  view.innerHTML = `<a class="back" href="#cours">Cours</a><h1 style="font-size:clamp(30px,5vw,44px)">Lexique</h1>
  <p class="lead">Les ${LEX.length} définitions et auteurs du cours, à connaître mot pour mot.</p>
  <div class="trainbar"><button class="btn pri" data-sess="def">Quiz définitions</button><button class="btn" data-sess="card">Flashcards</button></div>
  <input id="lexq" type="search" placeholder="Chercher un terme…" aria-label="Chercher un terme" style="width:100%;margin-top:18px;min-height:48px;padding:10px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);font-size:16px">
  <div class="lex" id="lexl">${LEX.map(c => `<div class="lexi" data-s="${esc((c.f + " " + c.b).toLowerCase())}"><b>${esc(c.f)}</b> <span class="tag s-connaitre">${esc(theme(c.th)?.t || "")}</span><p>${esc(c.b)}</p></div>`).join("")}</div>`;
}
const TABS = { accueil: home, cours: coursList, entrainement: train, partiel: exam, outils: tools, lexique };
function route() {
  const h = (location.hash || "#accueil").slice(1);
  let tab = h, fn = TABS[h];
  if (h.startsWith("cours-")) { tab = "cours"; fn = () => chapter(h.slice(6)); }
  if (h === "lexique") tab = "cours";
  if (!fn) { tab = "accueil"; fn = home; }
  document.querySelectorAll(".tabs a").forEach(a => { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  fn(); window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

/* ---------- sessions ---------- */
const sess = $("#sess");
let R = null;
const PRIO = { fiche: 3, pestel: 3, ortho: 2 };
function startDaily() {
  const pool = ITEMS.filter(t => t.k !== "rub" && t.k !== "quest" && t.k !== "blank");
  const scored = pool.map(t => [lvl(t.id) - (PRIO[t.th] || 0) * 0.5 + Math.random() * 1.8, t]).sort((a, b) => a[0] - b[0]).slice(0, 15).map(p => p[1]);
  open("Session du jour", shuffle(scored));
}
function startKind(k, cid) {
  const names = { rub: "Fiche d’identité", pf: "Tri PESTEL", where: "Où va cette info ?", or: "Orthographe", vf: "Vrai ou faux", card: "Flashcards", quest: "Questions de cours", sort: "Tableaux à remplir", def: "Définitions", blank: "Compléter les schémas" };
  let pool = ITEMS.filter(t => t.k === k);
  if (k === "rub") { const c = cid || CASES.map(c => c.id).sort((a, b) => mastery2(a) - mastery2(b))[0]; pool = pool.filter(t => t.c.id === c); return open("Fiche : " + CASES.find(x => x.id === c).nom, pool); }
  open(names[k], pick(pool, k === "pf" ? 14 : k === "quest" ? 8 : k === "blank" ? 5 : k === "def" ? 15 : 12));
}
function startThemes(ths, n) {
  const pool = ITEMS.filter(t => ths.includes(t.th) && t.k !== "rub");
  if (!pool.length) return;
  open(ths.length === 1 ? theme(ths[0]).t : "Session sur mesure", pick(pool, n || 12));
}
function open(title, items) {
  R = { title, items, i: 0, ok: 0, ko: 0, miss: [], ans: false };
  document.body.classList.add("lock"); sess.classList.add("on"); render();
}
function close() { sess.classList.remove("on"); document.body.classList.remove("lock"); sess.innerHTML = ""; R = null; route(); }

const X = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 6l12 12M18 6 6 18"/></svg>`;
function bar() {
  const n = R.items.length, p = Math.round(100 * R.i / n);
  return `<div class="sbar"><button class="x" data-close aria-label="Quitter la session">${X}</button><div class="pw"><div class="t">${esc(R.title)}</div><div class="prog"><i style="width:${p}%"></i></div></div><div class="cnt">${Math.min(R.i + 1, n)}/${n}</div></div>`;
}
function render() {
  if (R.blanc) return renderBlanc();
  if (R.i >= R.items.length) return renderEnd();
  const t = R.items[R.i]; R.ans = false; R.cur = t; t.revealed = false; t.flipped = false;
  const th = theme(t.th);
  const kind = `<div class="kind"><span>${esc(th.t)}</span>${th.exam ? '<span class="tag">Au partiel</span>' : ""}</div>`;
  let body = "";
  if (t.k === "qcm") {
    t.o = shuffle(t.x.o.map((o, i) => [o, i]));
    body = `<div class="q ${t.x.q.length > 70 ? "long" : ""}">${esc(t.x.q)}</div><div class="opts final">${t.o.map((o, i) => `<button class="opt" data-o="${i}">${esc(o[0])}</button>`).join("")}</div>`;
  } else if (t.k === "vf") {
    body = `<div class="q long">${esc(t.x.q)}</div><div class="opts two">${["Vrai", "Faux"].map((o, i) => `<button class="opt big" data-o="${i}">${o}</button>`).join("")}</div>`;
  } else if (t.k === "or") {
    t.o = shuffle(t.x[1].map((o, i) => [o, i]));
    body = `<div class="q long">${esc(t.x[0]).replace("___", '<span class="blank"></span>')}</div><div class="opts">${t.o.map((o, i) => `<button class="opt big" data-o="${i}">${esc(o[0])}</button>`).join("")}</div>`;
  } else if (t.k === "where") {
    const others = shuffle(FICHE.map((f, i) => i).filter(i => i !== t.x[1])).slice(0, 3);
    t.o = shuffle([t.x[1], ...others].map(i => [FICHE[i].k, i]));
    body = `<p class="rub" style="margin:0 0 8px">Dans quelle rubrique de la fiche d’identité ?</p><div class="q">${esc(t.x[0])}</div><div class="opts">${t.o.map((o, i) => `<button class="opt" data-o="${i}">${esc(o[0])}</button>`).join("")}</div>`;
  } else if (t.k === "pf") {
    t.step = 0;
    const cn = CASES.find(c => c.id === t.x[0])?.nom || "";
    body = `<p class="rub" style="margin:0 0 8px">${esc(cn)} : quelle lettre du PESTEL ?</p><div class="q">${esc(t.x[1])}</div>
      <div id="pfz"><div class="opts six">${PESTEL.map((p, i) => `<button class="opt let" data-l="${i}"><b>${p.l}</b><span>${esc(p.n)}</span></button>`).join("")}</div></div>`;
  } else if (t.k === "card") {
    body = `<button class="flash" data-flip><div class="q">${esc(t.x.f)}</div><div class="hint">Récite la définition dans ta tête, puis touche la carte.</div></button>`;
  } else if (t.k === "sort") {
    const G = SORTS[t.x.g];
    body = `<p class="rub" style="margin:0 0 8px">${esc(G.t)} : ${esc(G.ask)}</p><div class="q ${t.x.q.length > 60 ? "long" : ""}">${esc(t.x.q)}</div><div class="opts ${G.cats.length === 2 || (G.cats.length === 4 && G.cats.every(c => c.length <= 12)) ? "two" : ""}">${G.cats.map((c, i) => `<button class="opt ${G.cats.length <= 3 ? "big" : ""}" data-o="${i}">${esc(c)}</button>`).join("")}</div>`;
  } else if (t.k === "def") {
    t.rev = Math.random() < 0.4;
    const same = shuffle(LEX.filter(c => c !== t.x && c.th === t.x.th)), other = shuffle(LEX.filter(c => c !== t.x && c.th !== t.x.th));
    const wrong = same.concat(other).slice(0, 3);
    t.o = shuffle([[t.x, true], ...wrong.map(c => [c, false])]);
    body = t.rev
      ? `<p class="rub" style="margin:0 0 8px">Quel terme correspond à cette définition ?</p><div class="q long">${esc(t.x.b)}</div><div class="opts">${t.o.map((o, i) => `<button class="opt" data-o="${i}">${esc(o[0].f)}</button>`).join("")}</div>`
      : `<p class="rub" style="margin:0 0 8px">Quelle est la bonne définition ?</p><div class="q">${esc(t.x.f)}</div><div class="opts">${t.o.map((o, i) => `<button class="opt" data-o="${i}" style="font-size:15px">${esc(o[0].b)}</button>`).join("")}</div>`;
  } else if (t.k === "blank") {
    const keys = BLANKS[t.x]; t.bi = 0; t.bok = 0; t.bopt = shuffle(keys.map((k, i) => i));
    body = `<p class="rub" style="margin:0 0 8px">Touche l’étiquette qui va à la place du <b style="color:var(--br)">?</b> rouge.</p><div class="q">${esc(SCHEMAS[t.x].t)}</div>
      <figure class="sch blankfig" id="bfig">${SCHEMAS[t.x].svg}</figure>
      <div class="bopts" id="bopts">${t.bopt.map(i => `<button class="chip" data-bk="${i}">${esc(keys[i])}</button>`).join("")}</div>`;
  } else if (t.k === "quest") {
    const key = "q-" + t.id;
    body = `<div class="q ${t.x.q.length > 70 ? "long" : ""}">${esc(t.x.q)}</div>
      <label for="draft" class="rub" style="display:block;margin-top:14px">${t.x.s && t.th === "schemas" ? "Dessine-le sur une feuille, ou note les éléments ici" : "Ta réponse (facultatif, gardée sur cet appareil)"}</label>
      <textarea id="draft" data-key="${esc(key)}" placeholder="Écris ce que tu mettrais sur ta copie">${esc(S.drafts[key] || "")}</textarea>
      <div class="acts"><button class="btn blk" data-reveal>Voir le corrigé</button></div>`;
  } else if (t.k === "rub") {
    const f = FICHE[t.j], key = t.c.id + "-" + t.j;
    body = `<details class="case" ${t.j === 0 ? "open" : ""}><summary>Le cas : ${esc(t.c.nom)}</summary><p>${esc(t.c.texte)}</p></details>
      <div class="q">${esc(f.k)}</div><p class="rub">${esc(f.d)}</p>
      <label for="draft" class="rub" style="display:block;margin-top:14px">Ta réponse (facultatif, gardée sur cet appareil)</label>
      <textarea id="draft" data-key="${esc(key)}" placeholder="Écris ce que tu mettrais sur ta copie">${esc(S.drafts[key] || "")}</textarea>
      <div class="acts"><button class="btn blk" data-reveal>Voir le corrigé</button></div>`;
  }
  sess.innerHTML = bar() + `<div class="stage"><div class="qc">${kind}${body}<div id="fb"></div></div></div>`;
  if (t.k === "blank") setupBlank(t);
  sess.scrollTop = 0;
  const first = sess.querySelector(".opt,.flash,textarea"); if (first && first.tagName !== "TEXTAREA") first.focus({ preventScroll: true });
}
function feedback(ok, html, mid) {
  if (!mid) { grade(R.cur.id, ok); ok ? R.ok++ : (R.ko++, R.miss.push(R.cur)); }
  R.ans = true;
  const last = R.i + 1 >= R.items.length;
  $("#fb").innerHTML = `<div class="fb ${mid ? "mid" : ok ? "ok" : "ko"}">${mid ? "" : `<div class="v">${ok ? "Juste" : "Pas tout à fait"}</div>`}${html}</div>
    <div class="acts"><button class="btn pri" data-next>${last ? "Voir le bilan" : "Continuer"}</button></div>`;
  $("#fb [data-next]").focus({ preventScroll: true });
}
function answer(i) {
  const t = R.cur; if (R.ans) return;
  const btns = [...sess.querySelectorAll(".opt[data-o]")];
  let ok, good;
  if (t.k === "vf") { ok = (i === 0) === t.x.a; good = t.x.a ? 0 : 1; }
  else if (t.k === "qcm") { good = t.o.findIndex(o => o[1] === t.x.a); ok = i === good; }
  else if (t.k === "or") { good = t.o.findIndex(o => o[1] === t.x[2]); ok = i === good; }
  else if (t.k === "where") { good = t.o.findIndex(o => o[1] === t.x[1]); ok = i === good; }
  else if (t.k === "sort") { good = t.x.a; ok = i === good; }
  else if (t.k === "def") { good = t.o.findIndex(o => o[1]); ok = i === good; }
  btns.forEach((b, j) => { b.disabled = true; if (j === good) b.classList.add("good"); else if (j === i) b.classList.add("bad"); });
  const x = t.k === "sort" ? `<div>Case : <b>${esc(SORTS[t.x.g].cats[t.x.a])}</b></div>` : t.k === "def" ? `<div><b>${esc(t.x.f)}</b> : ${esc(t.x.b)}</div>` : t.k === "vf" ? `<div><b>${t.x.a ? "Vrai" : "Faux"}.</b> ${esc(t.x.x)}</div>` : t.k === "qcm" ? (t.x.x ? `<div>${esc(t.x.x)}</div>` : "") : t.k === "where" ? `<div>${esc(FICHE[t.x[1]].k)} : ${esc(FICHE[t.x[1]].d)}</div>` : "";
  feedback(ok, x);
}
function setupBlank(t) {
  const keys = BLANKS[t.x], texts = [...sess.querySelectorAll("#bfig svg text")];
  t.nodes = keys.map(k => { const n = texts.find(x => x.textContent === k && !x.dataset.bk); if (n) { n.dataset.bk = "1"; n.textContent = "?"; n.classList.add("bq"); } return n; });
  const hide = BLANKHIDE[t.x] || []; texts.forEach(x => { if (!x.dataset.bk && hide.includes(x.textContent)) x.textContent = ""; });
  markBlank(t);
}
function markBlank(t) { t.nodes.forEach((n, i) => n && n.classList.toggle("cur", i === t.bi)); }
function blankPick(i) {
  const t = R.cur; if (R.ans || t.k !== "blank") return;
  const keys = BLANKS[t.x], cur = t.bi, ok = i === cur, n = t.nodes[cur];
  if (n) { n.textContent = keys[cur]; n.classList.remove("bq", "cur"); n.classList.add(ok ? "bok" : "bko"); }
  if (ok) t.bok++;
  const b = sess.querySelector(`[data-bk="${cur}"]`); if (b) { b.disabled = true; b.classList.add(ok ? "good" : "fixed"); }
  if (!ok) { const w = sess.querySelector(`[data-bk="${i}"]`); if (w) { w.classList.add("bad"); setTimeout(() => w.classList.remove("bad"), 500); } }
  t.bi++; markBlank(t);
  if (t.bi >= keys.length) {
    const p = t.bok / keys.length;
    sess.querySelectorAll("[data-bk]").forEach(x => x.disabled = true);
    feedback(p >= 0.8, `<div><b>${t.bok}/${keys.length}</b> étiquettes placées du premier coup. ${p >= 0.8 ? "" : "Les étiquettes en rouge sont à revoir."}</div><ol style="margin:6px 0 0;padding-left:20px;font-size:15px">${SCHEMAS[t.x].how.map(h => `<li>${esc(h)}</li>`).join("")}</ol>`);
  }
}
function pfLetter(i) {
  const t = R.cur; if (t.step !== 0) return;
  t.step = 1; t.pick = i;
  sess.querySelectorAll(".opt.let").forEach((b, j) => { b.disabled = true; if (j === i) b.classList.add("sel"); });
  $("#pfz").insertAdjacentHTML("beforeend", `<p class="step">Et pour l’entreprise, c’est…</p><div class="opts two"><button class="opt big" data-om="1">Une opportunité</button><button class="opt big" data-om="0">Une menace</button></div>`);
  sess.querySelector("[data-om]").scrollIntoView({ block: "nearest", behavior: "smooth" });
}
function pfOM(o) {
  const t = R.cur; if (t.step !== 1) return; t.step = 2;
  const okL = t.pick === t.x[2], okO = (o === 1) === t.x[3];
  sess.querySelectorAll(".opt.let").forEach((b, j) => { if (j === t.x[2]) b.classList.add("good"); else if (j === t.pick) b.classList.add("bad"); });
  sess.querySelectorAll("[data-om]").forEach(b => { b.disabled = true; const v = b.dataset.om === "1"; if (v === t.x[3]) b.classList.add("good"); else if (+b.dataset.om === o) b.classList.add("bad"); });
  const p = PESTEL[t.x[2]];
  feedback(okL && okO, `<div><b>${p.l} : ${esc(p.n)}</b>, ${t.x[3] ? "opportunité" : "menace"}.${!okL && okO ? " Bon sens, mauvaise lettre." : okL && !okO ? " Bonne lettre, mais pense à l’effet sur l’entreprise." : ""}</div>`);
}
function flip() {
  const t = R.cur; if (R.ans || t.flipped) return; t.flipped = true;
  sess.querySelector(".flash .hint").outerHTML = `<div class="ans">${esc(t.x.b)}</div>`;
  $("#fb").innerHTML = `<div class="acts"><button class="btn" data-self="0">À revoir</button><button class="btn pri" data-self="1">Je savais</button></div>`;
}
function reveal() {
  const t = R.cur; if (t.revealed) return; t.revealed = true;
  sess.querySelector("[data-reveal]").parentElement.remove();
  const mod = t.k === "quest" ? esc(t.x.r) + (t.x.s ? `<figure class="sch" style="margin-top:12px">${SCHEMAS[t.x.s].svg}</figure>` : "") : esc(t.c.r[t.j]);
  $("#fb").innerHTML = `<div class="model"><small>Corrigé</small>${mod}</div>
    <div class="acts"><button class="btn" data-self="0">À revoir</button><button class="btn pri" data-self="1">J’avais l’essentiel</button></div>`;
  $("#fb .model").scrollIntoView({ block: "nearest", behavior: "smooth" });
}
function selfGrade(ok) { const t = R.cur; grade(t.id, ok); ok ? R.ok++ : (R.ko++, R.miss.push(t)); R.i++; render(); }
const label = t => t.k === "sort" ? t.x.q : t.k === "def" ? t.x.f : t.k === "blank" ? "Schéma : " + SCHEMAS[t.x].t : t.k === "quest" ? t.x.q : t.k === "qcm" ? t.x.q : t.k === "vf" ? t.x.q : t.k === "card" ? t.x.f : t.k === "pf" ? t.x[1] : t.k === "or" ? t.x[0].replace("___", t.x[1][t.x[2]]) : t.k === "where" ? t.x[0] : FICHE[t.j].k + " (" + t.c.nom + ")";
const sol = t => t.k === "sort" ? SORTS[t.x.g].cats[t.x.a] : t.k === "def" ? t.x.b : t.k === "blank" ? "À refaire dans Schémas et tableaux" : t.k === "quest" ? t.x.r : t.k === "qcm" ? t.x.o[t.x.a] : t.k === "vf" ? (t.x.a ? "Vrai" : "Faux") : t.k === "card" ? t.x.b : t.k === "pf" ? PESTEL[t.x[2]].n + ", " + (t.x[3] ? "opportunité" : "menace") : t.k === "or" ? t.x[1][t.x[2]] : t.k === "where" ? FICHE[t.x[1]].k : t.c.r[t.j];
function renderEnd() {
  const n = R.items.length, p = Math.round(100 * R.ok / n);
  const msg = p >= 85 ? "Très solide." : p >= 60 ? "Bien, encore un tour sur les ratés." : "Ça rentre, refais une session sur les ratés.";
  sess.innerHTML = bar() + `<div class="stage"><div class="qc end"><h2>${msg}</h2>
    <div class="endst"><div><b>${R.ok}/${n}</b><span>réponses justes</span></div><div><b>${p} %</b><span>de réussite</span></div></div>
    ${R.miss.length ? `<p style="font-weight:700;margin:0 0 8px">À revoir</p><ul class="miss">${R.miss.map(t => `<li><b>${esc(label(t))}</b>${esc(sol(t))}</li>`).join("")}</ul>` : ""}
    <div class="acts">${R.miss.length ? `<button class="btn" data-redo>Refaire les ratés</button>` : ""}<button class="btn pri" data-close>Terminer</button></div></div></div>`;
  sess.scrollTop = 0;
}

/* partiel blanc */
function openBlanc(cid) {
  const c = CASES.find(x => x.id === cid);
  R = { blanc: c, title: "Partiel blanc : " + c.nom, items: [1], i: 0, shown: false };
  document.body.classList.add("lock"); sess.classList.add("on"); render();
}
function renderBlanc() {
  const c = R.blanc, k1 = "blanc-" + c.id + "-1", k2 = "blanc-" + c.id + "-2";
  const pf = PFACT.filter(f => f[0] === c.id);
  sess.innerHTML = `<div class="sbar"><button class="x" data-close aria-label="Quitter">${X}</button><div class="pw"><div class="t">${esc(R.title)}</div><div class="prog"><i style="width:${R.shown ? 100 : 0}%"></i></div></div></div>
  <div class="stage exam-sheet"><div class="qc">
    <div class="case" style="padding:14px 16px"><p style="margin:0"><b>Document.</b> ${esc(c.texte)}</p><p class="muted" style="margin:8px 0 0;font-size:13px">${esc(c.src)}</p></div>
    <h3>1. Caractérisez cette organisation à l’aide de la fiche méthode.</h3>
    <textarea data-key="${k1}" style="min-height:200px" placeholder="Type d’organisation, finalités, nature de l’activité…">${esc(S.drafts[k1] || "")}</textarea>
    <h3>2. Réalisez l’analyse PESTEL de son environnement.</h3>
    <textarea data-key="${k2}" style="min-height:180px" placeholder="Politique, économique, socio-culturel…">${esc(S.drafts[k2] || "")}</textarea>
    ${R.shown ? `<h3>Corrigé : fiche d’identité</h3><table class="ttab pairs"><thead><tr><th>Rubrique</th><th>Corrigé</th></tr></thead><tbody>${FICHE.map((f, j) => `<tr><td data-l="Rubrique">${esc(f.k)}</td><td data-l="Corrigé">${esc(c.r[j])}</td></tr>`).join("")}</tbody></table>
    <h3>Corrigé : PESTEL</h3>${c.id === "patagonia" ? `<p class="muted" style="margin:4px 0">Le corrigé complet de la classe est dans Cours › PESTEL.</p>` : ""}
    <table class="ttab stack"><thead><tr><th>Facteur</th><th>Opportunités</th><th>Menaces</th></tr></thead><tbody>${PESTEL.map((p, i) => { const o = pf.filter(f => f[2] === i && f[3]).map(f => f[1]).join(" ; "), m = pf.filter(f => f[2] === i && !f[3]).map(f => f[1]).join(" ; "); return `<tr><td data-l="Facteur">${p.n}</td><td data-l="Opportunités">${esc(o)}</td><td data-l="Menaces">${esc(m)}</td></tr>`; }).join("")}</tbody></table>
    <h3>Avant de rendre</h3><div class="check">${CHECK.map((t, i) => `<label><input type="checkbox" data-ck="${i}" ${S.check[i] ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>
    <div class="acts"><button class="btn pri" data-close>Terminer</button></div>`
    : `<div class="acts"><button class="btn pri" data-showblanc>Voir le corrigé</button></div>`}
  </div></div>`;
}

/* ---------- événements ---------- */
document.addEventListener("click", e => {
  const el = e.target.closest("button,tr.go,a[data-jump]"); if (!el) return;
  const d = el.dataset;
  if (d.jump) { e.preventDefault(); document.getElementById(d.jump)?.scrollIntoView({ behavior: "smooth" }); return; }
  if (d.train) { e.stopPropagation(); return startThemes([d.train], 12); }
  if (d.go) return startThemes([d.go], 12);
  if (d.chap) { location.hash = CHAPS.some(c => c.id === d.chap) ? "cours-" + d.chap : "partiel"; return; }
  if ("daily" in d) return startDaily();
  if (d.sess) return startKind(d.sess);
  if (d.blank) { $("#modal").classList.remove("on"); return open("Compléter : " + SCHEMAS[d.blank].t, [byId["b-" + d.blank]]); }
  if (d.sortg) { const gs = d.sortg.split(","); return open(SORTS[gs[0]].t, shuffle(ITEMS.filter(t => t.k === "sort" && gs.includes(t.x.g)))); }
  if (d.see) { const S2 = SCHEMAS[d.see]; $("#mbox").innerHTML = `<h2>${esc(S2.t)}</h2><figure class="sch" style="background:var(--card)">${S2.svg}</figure><ol style="padding-left:20px;font-size:15px">${S2.how.map(h => `<li>${esc(h)}</li>`).join("")}</ol><div class="acts" style="position:static"><button class="btn" data-mclose>Fermer</button><button class="btn pri" data-mclose data-blank="${d.see}">Le compléter</button></div>`; $("#modal").classList.add("on"); return; }
  if (d.rubcase) return startKind("rub", d.rubcase);
  if (d.blanc) return openBlanc(d.blanc);
  if (d.th) { el.setAttribute("aria-pressed", el.getAttribute("aria-pressed") !== "true"); S.sel = [...document.querySelectorAll("#thchips [aria-pressed=true]")].map(b => b.dataset.th); save(); return; }
  if (d.n) { S.n = +d.n; save(); document.querySelectorAll("#nchips .chip").forEach(b => b.setAttribute("aria-pressed", b === el)); return; }
  if ("custom" in d) { const ths = S.sel || THEMES.map(t => t.id); return ths.length ? startThemes(ths, S.n || 10) : null; }
  if ("ckreset" in d) { S.check = {}; save(); return exam(); }
  if ("reset" in d) { $("#mbox").innerHTML = `<h2>Remettre à zéro ?</h2><p class="muted">Toute ta progression et tes brouillons sur cet appareil seront effacés.</p><div class="acts" style="position:static"><button class="btn" data-mclose>Annuler</button><button class="btn pri" data-mreset>Effacer</button></div>`; $("#modal").classList.add("on"); return; }
  if ("mclose" in d) return $("#modal").classList.remove("on");
  if ("mreset" in d) { S = { it: {}, days: {}, check: {}, drafts: {} }; save(); $("#modal").classList.remove("on"); return route(); }
  if (!R) return;
  if ("close" in d) return close();
  if (d.o !== undefined) return answer(+d.o);
  if (d.bk !== undefined) return blankPick(+d.bk);
  if (d.l !== undefined) return pfLetter(+d.l);
  if (d.om !== undefined) return pfOM(+d.om);
  if ("flip" in d) return flip();
  if ("reveal" in d) return reveal();
  if (d.self !== undefined) return selfGrade(d.self === "1");
  if ("next" in d) { R.i++; return render(); }
  if ("redo" in d) return open("Les ratés", shuffle(R.miss));
  if ("showblanc" in d) { R.shown = true; renderBlanc(); sess.querySelectorAll("h3")[2]?.scrollIntoView({ behavior: "smooth" }); return; }
});
document.addEventListener("change", e => { const c = e.target.closest("[data-ck]"); if (c) { S.check[c.dataset.ck] = c.checked; save(); } });
document.addEventListener("input", e => { if (e.target.id !== "lexq") return; const q = e.target.value.trim().toLowerCase(); document.querySelectorAll("#lexl .lexi").forEach(x => x.hidden = q && !x.dataset.s.includes(q)); });
let tm; document.addEventListener("input", e => { const t = e.target.closest("textarea[data-key]"); if (!t) return; S.drafts[t.dataset.key] = t.value; clearTimeout(tm); tm = setTimeout(save, 300); });
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") $("#modal").classList.remove("on"); });
document.addEventListener("keydown", e => {
  if (!R || R.blanc || e.target.tagName === "TEXTAREA") return;
  if (e.key === "Escape") return close();
  const t = R.cur;
  if (R.ans && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); R.i++; return render(); }
  const n = parseInt(e.key, 10);
  if (t && !R.ans && n >= 1) {
    if (t.k === "pf") { if (t.step === 0 && n <= 6) pfLetter(n - 1); else if (t.step === 1 && n <= 2) pfOM(n === 1 ? 1 : 0); }
    else if (["qcm", "vf", "or", "where", "sort", "def"].includes(t.k)) { const b = sess.querySelectorAll(".opt[data-o]")[n - 1]; if (b) answer(+b.dataset.o); }
  }
});

try { if ("serviceWorker" in navigator && /github\.io$/.test(location.hostname)) navigator.serviceWorker.register("sw.js"); } catch (e) {}
route();
}
