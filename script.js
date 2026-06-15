/* ═══════════════════════════════════════════
   PROJEKTE – hier nur befüllen, fertig.
   ═══════════════════════════════════════════

   Jedes Objekt ist eine Projekt-Card.
   Felder:
     name      – Projektname (wird als Überschrift angezeigt)
     desc      – kurze Beschreibung (1–2 Sätze)
     detail    – längerer Text, warum / was gelernt (optional, "" lassen wenn nicht gebraucht)
     time      – Arbeitszeit, z.B. "ca. 3 Tage"
     tags      – Array von Technologien/Labels, z.B. ["html", "css", "js"]
     link      – URL zu GitHub / Live-Demo (optional, "" lassen wenn kein Link)
     linkLabel – Text des Links, z.B. "GitHub" oder "Live Demo" (nur wenn link gesetzt)

   Beispiel-Eintrag (einfach kopieren & anpassen):
   ─────────────────────────────────────────────
   {
     name:      "mein projekt",
     desc:      "was das projekt macht in einem satz.",
     detail:    "was ich dabei gelernt hab oder was die größte challenge war.",
     time:      "ca. 2 tage",
     tags:      ["python", "flask", "sqlite"],
     link:      "https://github.com/dein-name/mein-projekt",
     linkLabel: "GitHub",
   },
   ═══════════════════════════════════════════ */

const PROJECTS = [
  {
    name:      "fynnfolio",
    desc:      "diese portfolio-seite.",
    detail:    "die größte herausforderung war das finden eines designs, das mir langfristig gefällt.",
    time:      "ca. 1 tag (verteilt über einen monat)",
    tags:      ["html", "css", "js"],
    link:      "https://fynnfolio.netlify.app/",
    linkLabel: "Fynnfolio",
  },
  {
    name:      "spanisch vokabeltrainer",
    desc:      "ein lern-tool für spanische vokabeln.",
    detail:    "",
    time:      "ca. 1 woche",
    tags:      ["html", "css", "js"],
    link:      "https://quepasa.netlify.app/",
    linkLabel: "Spanisch Vokabeltrainer",
  },
  /* ── weiteres Projekt einfach hier einfügen ── */
];

/* ════════════════════════════════════════════════════════
   AB HIER NICHTS MEHR ÄNDERN
   ════════════════════════════════════════════════════════ */

/* ── Dark Mode ── */
const toggleMode = document.getElementById("toggleMode");

const savedMode = localStorage.getItem("theme");
if (savedMode === "dark") {
  document.body.classList.add("dark");
  toggleMode.classList.replace("fa-moon", "fa-sun");
}

toggleMode.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  toggleMode.classList.toggle("fa-moon", !isDark);
  toggleMode.classList.toggle("fa-sun", isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

/* ── Typewriter ── */
const phrases = [
"baut dinge, die funktionieren.",
"stackoverflow ist auch programmieren.",
"zockt wenn der build läuft.",
"mag es wenn code sauber ist.",
"liest manga statt dokumentation.",
"lernt. baut. wiederholt.",
];
const tw = document.getElementById("typewriter");
let pi = 0, li = 0, deleting = false;
function tick() {
  const p = phrases[pi];
  tw.textContent = p.slice(0, li);
  if (!deleting && li < p.length)        { li++;  setTimeout(tick, 130);  }
  else if (!deleting && li === p.length) {         setTimeout(tick, 1400); deleting = true; }
  else if (deleting && li > 0)           { li--;  setTimeout(tick, 70);   }
  else { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 400); }
}
tick();

/* ── Projekte rendern ── */
function renderProjects() {
  const container = document.getElementById("projects-list");
  if (!container) return;

  if (PROJECTS.length === 0) {
    container.innerHTML = '<p style="opacity:0.5">keine projekte bisher.</p>';
    return;
  }

  container.innerHTML = PROJECTS.map((p, i) => `
    <div class="project-card" data-index="${i}">
      <div class="project-card-header">
        <div>
          <h3>${p.name}</h3>
          <p class="project-desc">${p.desc}</p>
        </div>
        <i class="fa-solid fa-chevron-right project-arrow"></i>
      </div>
      <div class="project-tags">
        ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
      const proj = PROJECTS[+card.dataset.index];
      openProjectDetail(proj);
    });
  });
}

function openProjectDetail(proj) {
  document.getElementById("detail-name").textContent   = proj.name;
  document.getElementById("detail-desc").textContent   = proj.desc;
  document.getElementById("detail-time").textContent   = proj.time || "–";
  document.getElementById("detail-detail").textContent = proj.detail || "";
  document.getElementById("detail-detail").style.display = proj.detail ? "block" : "none";

  const tagsEl = document.getElementById("detail-tags");
  tagsEl.innerHTML = proj.tags.map(t => `<span class="tag">${t}</span>`).join("");

  const linkEl = document.getElementById("detail-link");
  if (proj.link) {
    linkEl.href        = proj.link;
    linkEl.textContent = proj.linkLabel || proj.link;
    linkEl.style.display = "inline-flex";
  } else {
    linkEl.style.display = "none";
  }

  document.getElementById("project-detail-view").classList.add("open");
}

/* ── Sheet System ── */
const overlay = document.getElementById("overlay");
let activeSheet = null;

function openSheet(name) {
  const sheet = document.getElementById("sheet-" + name);
  if (!sheet) return;

  if (name === "projects") renderProjects();

  activeSheet = sheet;
  overlay.classList.add("visible");
  sheet.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeSheet() {
  if (!activeSheet) return;

  const detail = document.getElementById("project-detail-view");
  if (detail) detail.classList.remove("open");

  activeSheet.classList.remove("open");
  overlay.classList.remove("visible");
  document.body.style.overflow = "";
  activeSheet = null;
}

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => openSheet(card.dataset.tab));
});
document.querySelectorAll(".closeSheet").forEach(btn => {
  btn.addEventListener("click", closeSheet);
});
overlay.addEventListener("click", e => {
  if (e.target === overlay) closeSheet();
});

const backBtn = document.getElementById("back-to-projects");
if (backBtn) {
  backBtn.addEventListener("click", () => {
    document.getElementById("project-detail-view").classList.remove("open");
  });
}

/* ── Tab Title Easter Egg ── */
let siteTitle = "Fynnfolio";
window.addEventListener("blur",  () => { siteTitle = document.title; document.title = "Come back! :c"; });
window.addEventListener("focus", () => { document.title = siteTitle; });

/* ── Console Easter Egg ── */
console.log(
  "%c hey.",
  "font-size: 2rem; font-weight: bold; color: #8b7355;"
);
console.log(
  "%c neugierig? ich auch.\n – fynn",
  "font-size: 0.9rem; color: #8b7355; opacity: 0.8;"
);