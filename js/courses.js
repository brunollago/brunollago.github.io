/* =====================================================================
 * Courses dynamic loader — reads data/courses.json on /disciplinas/
 * Renders bibliography & lazy-loaded Google Sheets schedule tabs
 * ===================================================================== */
(function () {
  "use strict";

  const UI = {
    pt: {
      tabBib: "Bibliografia",
      tabSchedule: "Cronograma",
      openSheet: "Abrir no Google Sheets ↗",
      basicTitle: "Bibliografia Básica",
      compTitle: "Bibliografia Complementar",
      sheetHint: "Caso a planilha não carregue ou fique cortada no seu dispositivo, use o botão \"Abrir no Google Sheets\" acima.",
      loadError: "Não foi possível carregar os dados das disciplinas (data/courses.json). Se você abriu este arquivo localmente via file://, execute um servidor local (ex.: python -m http.server)."
    },
    en: {
      tabBib: "Bibliography",
      tabSchedule: "Schedule",
      openSheet: "Open in Google Sheets ↗",
      basicTitle: "Basic Bibliography",
      compTitle: "Complementary Bibliography",
      sheetHint: "If the spreadsheet does not load or appears cropped on your device, use the \"Open in Google Sheets\" button above.",
      loadError: "Could not load course data (data/courses.json). If you opened this file locally via file://, run a local HTTP server (e.g., python -m http.server)."
    }
  };

  let dataset = null;
  const activeTabByCourse = {};

  function getLang() {
    return window.SiteCore ? window.SiteCore.getLang() : "pt";
  }

  function resolvePath(p) {
    return window.SiteCore ? window.SiteCore.resolvePath(p) : p;
  }

  function esc(s) {
    return window.SiteCore ? window.SiteCore.escapeHtml(s) : String(s);
  }

  function renderBibItems(items, lang) {
    return items.map(function (item) {
      let html = '<strong>' + esc(item.authors) + '</strong> ' +
        '<em>' + esc(item.title) + '</em>. ' +
        esc(item.details);

      if (item.url) {
        html += ' <a href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">' +
          esc(item.urlLabel || item.url) + '</a>.';
      }
      if (item.accessNote && item.accessNote[lang]) {
        html += ' ' + esc(item.accessNote[lang]);
      }
      return '<li class="bib-item">' + html + '</li>';
    }).join("");
  }

  function renderNav() {
    const nav = document.getElementById("courses-nav");
    if (!nav || !dataset || !Array.isArray(dataset.courses)) return;
    const lang = getLang();

    nav.innerHTML = dataset.courses.map(function (course) {
      return (
        '<a class="jump-pill" href="#' + esc(course.id) + '">' +
          '<span class="jump-dot" style="background:' + esc(course.accent || "#13735d") + ';"></span>' +
          esc(course.title[lang]) +
        '</a>'
      );
    }).join("");
  }

  function renderCourses() {
    const list = document.getElementById("courses-list");
    if (!list || !dataset || !Array.isArray(dataset.courses)) return;

    const lang = getLang();
    const t = UI[lang] || UI.pt;
    const semester = dataset.semester || "2026/02";

    list.innerHTML = dataset.courses.map(function (course) {
      const hasSheet = !!(course.sheetId && course.sheetId.trim());
      const hasBib = course.bibliography &&
        ((course.bibliography.basic && course.bibliography.basic.length) ||
         (course.bibliography.complementary && course.bibliography.complementary.length));
      const activeTab = activeTabByCourse[course.id] || "bib";

      let bodyHtml = "";

      if (!hasBib && !hasSheet) {
        const noteText = (course.note && course.note[lang]) || "";
        bodyHtml = noteText ? '<div class="course-note">' + esc(noteText) + '</div>' : "";
      } else {
        const sheetEditUrl = hasSheet
          ? "https://docs.google.com/spreadsheets/d/" + encodeURIComponent(course.sheetId) + "/edit"
          : "";
        const sheetEmbedUrl = hasSheet
          ? "https://docs.google.com/spreadsheets/d/" + encodeURIComponent(course.sheetId) + "/htmlembed"
          : "";

        const tabsBar = hasSheet
          ? '<div class="course-tabs-bar">' +
              '<div class="course-tabs" role="tablist" aria-label="' + esc(course.title[lang]) + '">' +
                '<button type="button" class="course-tab-btn ' + (activeTab === "bib" ? "active" : "") + '" role="tab" aria-selected="' + (activeTab === "bib" ? "true" : "false") + '" data-course-tab="' + esc(course.id) + '" data-tab="bib">' + esc(t.tabBib) + '</button>' +
                '<button type="button" class="course-tab-btn ' + (activeTab === "schedule" ? "active" : "") + '" role="tab" aria-selected="' + (activeTab === "schedule" ? "true" : "false") + '" data-course-tab="' + esc(course.id) + '" data-tab="schedule">' + esc(t.tabSchedule) + ' (' + esc(semester) + ')</button>' +
              '</div>' +
              '<a class="sheet-ext-link" href="' + esc(sheetEditUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t.openSheet) + '</a>' +
            '</div>'
          : "";

        const bibHtml =
          '<div class="bib-grid">' +
            '<div>' +
              '<h3 class="bib-group-title">' + esc(t.basicTitle) + '</h3>' +
              '<ul class="bib-list">' + renderBibItems(course.bibliography.basic || [], lang) + '</ul>' +
            '</div>' +
            '<div>' +
              '<h3 class="bib-group-title">' + esc(t.compTitle) + '</h3>' +
              '<ul class="bib-list">' + renderBibItems(course.bibliography.complementary || [], lang) + '</ul>' +
            '</div>' +
          '</div>';

        const scheduleHtml = hasSheet
          ? '<div>' +
              '<div class="sheet-frame-wrap">' +
                '<iframe src="' + esc(sheetEmbedUrl) + '" title="' + esc(t.tabSchedule) + ' — ' + esc(course.title[lang]) + '" loading="lazy"></iframe>' +
              '</div>' +
              '<p class="sheet-hint">' + esc(t.sheetHint) + '</p>' +
            '</div>'
          : "";

        bodyHtml = tabsBar + (activeTab === "schedule" && hasSheet ? scheduleHtml : bibHtml);
      }

      return (
        '<article class="course-card" id="' + esc(course.id) + '" style="--accent: ' + esc(course.accent || "#13735d") + ';">' +
          '<div class="course-card-head">' +
            '<div>' +
              '<div class="course-badges">' +
                '<span class="course-badge">' + esc(course.level[lang]) + '</span>' +
                '<span class="semester-pill">' + esc(semester) + '</span>' +
              '</div>' +
              '<h2 class="course-title">' + esc(course.title[lang]) + '</h2>' +
            '</div>' +
          '</div>' +
          '<p class="course-desc">' + esc(course.shortDesc[lang]) + '</p>' +
          bodyHtml +
        '</article>'
      );
    }).join("");

    list.querySelectorAll("[data-course-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const courseId = btn.getAttribute("data-course-tab");
        const tab = btn.getAttribute("data-tab");
        activeTabByCourse[courseId] = tab;
        renderCourses();
      });
    });
  }

  function scrollToHash() {
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function init() {
    const list = document.getElementById("courses-list");
    if (!list) return;

    fetch(resolvePath("data/courses.json"))
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        dataset = data;
        renderNav();
        renderCourses();
        scrollToHash();
      })
      .catch(function () {
        const t = UI[getLang()] || UI.pt;
        list.innerHTML = '<div class="inline-fallback">' + esc(t.loadError) + '</div>';
      });

    document.addEventListener("site:langchange", function () {
      if (!dataset) return;
      renderNav();
      renderCourses();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
