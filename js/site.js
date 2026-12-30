/* =====================================================================
 * SiteCore — Global i18n (PT | EN), path helpers & navigation
 * ===================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "brunollago_lang";
  const THEME_STORAGE_KEY = "brunollago_theme";
  const DEFAULT_LANG = "pt";
  const DEFAULT_THEME = "light";

  const PAGE_TITLES = {
    home: {
      pt: "Prof. Bruno L. Lago — Física & cosmIArt",
      en: "Prof. Bruno L. Lago — Physics & cosmIArt"
    },
    courses: {
      pt: "Disciplinas 2026/02 — Prof. Bruno L. Lago",
      en: "Courses 2026/02 — Prof. Bruno L. Lago"
    },
    cosmiart: {
      pt: "cosmIArt — Divulgação Científica & Música | Bruno L. Lago",
      en: "cosmIArt — Science Outreach & Music | Bruno L. Lago"
    },
    links: {
      pt: "Links Úteis — Prof. Bruno L. Lago",
      en: "Useful Links — Prof. Bruno L. Lago"
    },
    "404": {
      pt: "Página não encontrada — Prof. Bruno L. Lago",
      en: "Page not found — Prof. Bruno L. Lago"
    }
  };

  const DICT = {
    pt: {
      "skip.content": "Ir para o conteúdo principal",
      "nav.home": "Início",
      "nav.courses": "Disciplinas",
      "nav.links": "Links Úteis",
      "nav.menuAria": "Abrir menu de navegação",
      "nav.langAria": "Idioma do site",
      "nav.mainAria": "Navegação principal",
      "theme.toDark": "Ativar modo escuro",
      "theme.toLight": "Ativar modo claro",

      "footer.role": "UFCIRJ — Campus Petrópolis",
      "footer.updated": "Última atualização em 29/12/2026",

      /* Home */
      "home.eyebrow": "Docente & Pesquisador em Física",
      "home.role": "<strong>Curso de Licenciatura em Física</strong> • UFCIRJ — Campus Petrópolis",
      "home.lattes": "Currículo Lattes",
      "home.email": "Enviar e-mail",
      "home.coursesCta": "Ver disciplinas",
      "home.address": "Rua do Imperador, 971 - Centro, Petrópolis/RJ — CEP: 25620-003",
      "home.phone": "Tel.: (24) 2292-9700",
      "home.instAlt": "Logo da UFCIRJ — Campus Petrópolis",
      "home.instTitle": "UFCIRJ — Campus Petrópolis",
      "home.profileAlt": "Foto do Prof. Bruno L. Lago",

      "home.cosmiart.sectionAria": "Projeto cosmIArt",
      "home.cosmiart.platformsAria": "Plataformas do cosmIArt",
      "home.cosmiart.eyebrow": "Divulgação Científica & Música",
      "home.cosmiart.pitch": "Astrofísica, raios cósmicos e cosmologia transformados em música autoral bilíngue — unindo ciência, arte e educação.",
      "home.cosmiart.cta": "Explorar o cosmIArt",

      "home.courses.title": "Disciplinas 2026/02",
      "home.courses.sub": "Licenciatura em Física e Pós-Graduação (PPGIO) • UFCIRJ — Campus Petrópolis",
      "home.courses.allLink": "Ver todas e cronogramas →",
      "home.courses.viewDetails": "Bibliografia e cronograma →",
      "home.courses.viewInfo": "Ver informações →",
      "home.courses.level.ug": "Licenciatura em Física",
      "home.courses.level.pg": "Pós-Graduação • PPGIO",
      "home.courses.ondulatoria.title": "Ondulatória e Física Moderna",
      "home.courses.ondulatoria.desc": "Oscilações, ondas mecânicas e eletromagnéticas, óptica física, relatividade restrita e introdução à física quântica.",
      "home.courses.cosmologia.title": "Introdução à Cosmologia",
      "home.courses.cosmologia.desc": "Expansão do universo, métrica FLRW, radiação cósmica de fundo, nucleossíntese primordial e modelo cosmológico padrão.",
      "home.courses.eqdif.title": "Eq. Dif. Aplicadas à Física",
      "home.courses.eqdif.desc": "Equações diferenciais ordinárias e parciais, séries de Fourier, problemas de valor de contorno e aplicações físicas.",
      "home.courses.estat.title": "Métodos Estatísticos para Análise de Dados (PPGIO)",
      "home.courses.estat.desc": "Fundamentos de probabilidade, inferência estatística, ajuste de modelos e análise exploratória aplicados a dados experimentais.",

      /* Courses page */
      "courses.eyebrow": "Ensino • Semestre 2026/02",
      "courses.title": "Disciplinas",
      "courses.lead": "Disciplinas ministradas na UFCIRJ — Campus Petrópolis (antigo CEFET/RJ), com bibliografia básica, complementar e cronogramas atualizados.",
      "courses.navAria": "Ir para disciplina",
      "courses.loading": "Carregando disciplinas...",
      "courses.error": "Não foi possível carregar os dados das disciplinas. Se você abriu este arquivo localmente via file://, execute um servidor local (ex.: python -m http.server).",

      /* cosmIArt page */
      "cosmiart.tagline": "Ciência transformada em música",
      "cosmiart.intro": "Criado por Bruno L. Lago (professor e pesquisador em Física), o <strong>cosmIArt</strong> transforma conceitos reais de astrofísica, raios cósmicos e cosmologia em música autoral bilíngue (português e inglês), com letras, lyric videos e divulgação científica.",
      "cosmiart.platformsAria": "Plataformas oficiais do cosmIArt",
      "cosmiart.pl.spSub": "Perfil do artista",
      "cosmiart.pl.bcSub": "Áudio completo & letras",
      "cosmiart.players.title": "Ouça e Assista",
      "cosmiart.players.sub": "Streaming no Spotify e playlists oficiais em PT e EN no YouTube",
      "cosmiart.spotify.sectionAria": "Player do Spotify",
      "cosmiart.spotify.iframeTitle": "cosmIArt no Spotify",
      "cosmiart.spotify.badge": "Streaming",
      "cosmiart.spotify.note": "Logado no Spotify: faixas completas • Sem login: prévia de 30s (ouça completo no YouTube ou Bandcamp).",
      "cosmiart.yt.sectionAria": "Playlist do YouTube",
      "cosmiart.yt.langAria": "Idioma da playlist do YouTube",
      "cosmiart.yt.channel": "Canal @cosmIArt",
      "cosmiart.yt.plPt": "Playlist PT",
      "cosmiart.yt.plEn": "Playlist EN",
      "cosmiart.tracks.title": "Histórias Cósmicas",
      "cosmiart.tracks.loading": "Carregando faixas...",
      "cosmiart.booklets.title": "Livretos Científicos & Letras",
      "cosmiart.booklets.desc": "Cada música ganhará um livreto ilustrado em PDF com a física por trás da letra, notas de criação e material de apoio para estudantes e curiosos — gratuito para download direto nesta seção.",
      "cosmiart.backHome": "← Voltar à página acadêmica",

      /* Links page */
      "links.eyebrow": "Recursos Selecionados",
      "links.title": "Links Úteis",
      "links.lead": "Ferramentas de simulação e periódicos para o ensino de Física, além de links institucionais e acadêmicos.",
      "links.teaching.title": "Ensino & Simulações",
      "links.teaching.sub": "Softwares interativos e periódicos para sala de aula e pesquisa em ensino de Física",
      "links.cat.simulation": "Simulação",
      "links.cat.periodical": "Periódico",
      "links.cat.institution": "Instituição",
      "links.cat.campus": "Campus",
      "links.cat.academic": "Currículo",
      "links.cat.outreach": "Divulgação & Música",
      "links.algodoo.desc": "Programa para criação de simulações e animações interativas voltadas ao ensino de Física.",
      "links.geogebra.desc": "Ferramenta excelente para ilustrar funções e criar animações e simulações (mais avançada que o Algodoo).",
      "links.rbef.desc": "Revista Brasileira de Ensino de Física — publicação oficial da Sociedade Brasileira de Física (SBF).",
      "links.access": "Acessar →",
      "links.inst.title": "Institucional & Acadêmico",
      "links.inst.sub": "Canais oficiais da UFCIRJ (antigo CEFET/RJ), trajetória acadêmica e projeto cosmIArt",
      "links.cefet.desc": "Portal oficial da Universidade Federal de Ciência e Inovação do Rio de Janeiro (UFCIRJ, antigo CEFET/RJ).",
      "links.petropolis.title": "UFCIRJ — Campus Petrópolis",
      "links.petropolis.desc": "Página oficial do Campus Petrópolis da UFCIRJ (antiga UnED Petrópolis / CEFET/RJ).",
      "links.lattes.desc": "Currículo acadêmico completo na Plataforma Lattes (CNPq): formação, pesquisa, ensino e publicações.",
      "links.cosmiart.desc": "Astrofísica, raios cósmicos e cosmologia transformados em música autoral bilíngue e livretos científicos.",
      "links.open": "Visitar página →",

      /* 404 */
      "notfound.title": "Página não encontrada",
      "notfound.desc": "O endereço que você acessou não existe ou foi movido após a migração do site. Use um dos atalhos abaixo para voltar.",
      "notfound.home": "Ir para o Início",
      "notfound.courses": "Ver Disciplinas",
      "notfound.cosmiart": "Explorar cosmIArt"
    },
    en: {
      "skip.content": "Skip to main content",
      "nav.home": "Home",
      "nav.courses": "Courses",
      "nav.links": "Useful Links",
      "nav.menuAria": "Toggle navigation menu",
      "nav.langAria": "Site language",
      "nav.mainAria": "Main navigation",
      "theme.toDark": "Switch to dark mode",
      "theme.toLight": "Switch to light mode",

      "footer.role": "UFCIRJ — Petrópolis Campus",
      "footer.updated": "Last updated on Dec 29, 2026",

      /* Home */
      "home.eyebrow": "Physics Professor & Researcher",
      "home.role": "<strong>Undergraduate Physics Teaching Degree</strong> • UFCIRJ — Petrópolis Campus",
      "home.lattes": "Lattes CV",
      "home.email": "Send email",
      "home.coursesCta": "View courses",
      "home.address": "Rua do Imperador, 971 - Centro, Petrópolis/RJ — Brazil, 25620-003",
      "home.phone": "Phone: +55 (24) 2292-9700",
      "home.instAlt": "UFCIRJ — Petrópolis Campus logo",
      "home.instTitle": "UFCIRJ — Petrópolis Campus",
      "home.profileAlt": "Photo of Prof. Bruno L. Lago",

      "home.cosmiart.sectionAria": "cosmIArt project",
      "home.cosmiart.platformsAria": "cosmIArt platforms",
      "home.cosmiart.eyebrow": "Science Outreach & Music",
      "home.cosmiart.pitch": "Astrophysics, cosmic rays, and cosmology transformed into original bilingual music — bridging science, art, and outreach.",
      "home.cosmiart.cta": "Explore cosmIArt",

      "home.courses.title": "Courses 2026/02",
      "home.courses.sub": "Undergraduate Physics & Graduate Program (PPGIO) • UFCIRJ — Petrópolis Campus",
      "home.courses.allLink": "View all & schedules →",
      "home.courses.viewDetails": "Bibliography & schedule →",
      "home.courses.viewInfo": "View details →",
      "home.courses.level.ug": "Undergraduate • Physics",
      "home.courses.level.pg": "Graduate • PPGIO",
      "home.courses.ondulatoria.title": "Waves and Modern Physics",
      "home.courses.ondulatoria.desc": "Oscillations, mechanical and electromagnetic waves, physical optics, special relativity, and introduction to quantum physics.",
      "home.courses.cosmologia.title": "Introduction to Cosmology",
      "home.courses.cosmologia.desc": "Expansion of the universe, FLRW metric, cosmic microwave background, primordial nucleosynthesis, and the standard cosmological model.",
      "home.courses.eqdif.title": "Differential Equations Applied to Physics",
      "home.courses.eqdif.desc": "Ordinary and partial differential equations, Fourier series, boundary value problems, and applications in physics.",
      "home.courses.estat.title": "Statistical Methods for Data Analysis (PPGIO)",
      "home.courses.estat.desc": "Foundations of probability, statistical inference, model fitting, and exploratory analysis applied to experimental data.",

      /* Courses page */
      "courses.eyebrow": "Teaching • Semester 2026/02",
      "courses.title": "Courses",
      "courses.lead": "Courses taught at UFCIRJ — Petrópolis Campus (formerly CEFET/RJ), with basic and complementary bibliography and up-to-date schedules.",
      "courses.navAria": "Jump to course",
      "courses.loading": "Loading courses...",
      "courses.error": "Could not load course data. If you opened this file locally via file://, run a local HTTP server (e.g., python -m http.server).",

      /* cosmIArt page */
      "cosmiart.tagline": "Science turned into music",
      "cosmiart.intro": "Created by Bruno L. Lago (physics professor and researcher), <strong>cosmIArt</strong> turns real astrophysics, cosmic rays, and cosmology into original bilingual music (English and Portuguese), complete with lyric videos and science outreach.",
      "cosmiart.platformsAria": "Official cosmIArt platforms",
      "cosmiart.pl.spSub": "Artist profile",
      "cosmiart.pl.bcSub": "Full audio & lyrics",
      "cosmiart.players.title": "Listen & Watch",
      "cosmiart.players.sub": "Streaming on Spotify and official EN/PT playlists on YouTube",
      "cosmiart.spotify.sectionAria": "Spotify player",
      "cosmiart.spotify.iframeTitle": "cosmIArt on Spotify",
      "cosmiart.spotify.badge": "Streaming",
      "cosmiart.spotify.note": "Logged in to Spotify: full tracks • Not logged in: 30s preview (listen in full on YouTube or Bandcamp).",
      "cosmiart.yt.sectionAria": "YouTube playlist",
      "cosmiart.yt.langAria": "YouTube playlist language",
      "cosmiart.yt.channel": "@cosmIArt Channel",
      "cosmiart.yt.plPt": "PT Playlist",
      "cosmiart.yt.plEn": "EN Playlist",
      "cosmiart.tracks.title": "Cosmic Stories",
      "cosmiart.tracks.loading": "Loading tracks...",
      "cosmiart.booklets.title": "Science Booklets & Lyrics",
      "cosmiart.booklets.desc": "Each song will include an illustrated PDF booklet explaining the physics behind the lyrics, creative notes, and study references for students and curious minds — free to download right here.",
      "cosmiart.backHome": "← Back to academic page",

      /* Links page */
      "links.eyebrow": "Curated Resources",
      "links.title": "Useful Links",
      "links.lead": "Simulation tools and journals for physics education, alongside institutional and academic links.",
      "links.teaching.title": "Teaching & Simulations",
      "links.teaching.sub": "Interactive software and journals for the classroom and physics education research",
      "links.cat.simulation": "Simulation",
      "links.cat.periodical": "Journal",
      "links.cat.institution": "Institution",
      "links.cat.campus": "Campus",
      "links.cat.academic": "CV",
      "links.cat.outreach": "Outreach & Music",
      "links.algodoo.desc": "Software for creating interactive simulations and animations for physics teaching.",
      "links.geogebra.desc": "Excellent tool for illustrating functions and building animations and simulations (more advanced than Algodoo).",
      "links.rbef.desc": "Brazilian Journal of Physics Education — official journal of the Brazilian Physical Society (SBF).",
      "links.access": "Open →",
      "links.inst.title": "Institutional & Academic",
      "links.inst.sub": "Official UFCIRJ channels (formerly CEFET/RJ), academic profile, and the cosmIArt project",
      "links.cefet.desc": "Official portal of the Federal University of Science and Innovation of Rio de Janeiro (UFCIRJ, formerly CEFET/RJ).",
      "links.petropolis.title": "UFCIRJ — Petrópolis Campus",
      "links.petropolis.desc": "Official page of the UFCIRJ Petrópolis Campus (formerly UnED Petrópolis / CEFET/RJ).",
      "links.lattes.desc": "Full academic CV on the Lattes Platform (CNPq): education, research, teaching, and publications.",
      "links.cosmiart.desc": "Astrophysics, cosmic rays, and cosmology transformed into original bilingual music and science booklets.",
      "links.open": "Visit page →",

      /* 404 */
      "notfound.title": "Page not found",
      "notfound.desc": "The URL you visited does not exist or has moved after the site migration. Use one of the links below to get back.",
      "notfound.home": "Go to Home",
      "notfound.courses": "View Courses",
      "notfound.cosmiart": "Explore cosmIArt"
    }
  };

  function getRoot() {
    return (document.body && document.body.dataset.root) || "";
  }

  function resolvePath(relPath) {
    if (!relPath) return "";
    if (/^(https?:|mailto:|tel:|#|\/)/i.test(relPath)) return relPath;
    return getRoot() + relPath.replace(/^\.?\//, "");
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[ch];
    });
  }

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("lang") || "").toLowerCase();
      if (q === "en" || q === "pt") return q;
    } catch (_) {}

    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (saved === "en" || saved === "pt") return saved;
    } catch (_) {}

    return DEFAULT_LANG;
  }

  function detectInitialTheme() {
    try {
      const attr = document.documentElement.getAttribute("data-theme");
      if (attr === "dark" || attr === "light") return attr;
    } catch (_) {}

    try {
      const saved = (localStorage.getItem(THEME_STORAGE_KEY) || "").toLowerCase();
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}

    return DEFAULT_THEME;
  }

  let currentLang = detectInitialLang();
  let currentTheme = detectInitialTheme();

  function updateThemeButton(theme, lang) {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const isDark = theme === "dark";
    const label = t(isDark ? "theme.toLight" : "theme.toDark", lang);
    btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    if (label) {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    updateThemeButton(theme, currentLang);
  }

  function setTheme(theme, options) {
    const next = theme === "dark" ? "dark" : "light";
    currentTheme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch (_) {}
    applyTheme(next);
    if (!options || !options.silent) {
      document.dispatchEvent(new CustomEvent("site:themechange", { detail: { theme: next } }));
    }
  }

  function t(key, lang) {
    const l = lang || currentLang;
    const bundle = DICT[l] || DICT.pt;
    return bundle[key] !== undefined ? bundle[key] : (DICT.pt[key] || "");
  }

  function applyTranslations(lang) {
    const page = (document.body && document.body.dataset.page) || "home";
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";

    if (PAGE_TITLES[page] && PAGE_TITLES[page][lang]) {
      document.title = PAGE_TITLES[page][lang];
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = t(key, lang);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key, lang);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      const val = t(key, lang);
      if (val) el.setAttribute("aria-label", val);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      const val = t(key, lang);
      if (val) el.setAttribute("alt", val);
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      const val = t(key, lang);
      if (val) el.setAttribute("title", val);
    });

    document.querySelectorAll(".global-lang-btn").forEach(function (btn) {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    updateThemeButton(currentTheme, lang);
  }

  function setLang(lang, options) {
    const next = lang === "en" ? "en" : "pt";
    currentLang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {}

    applyTranslations(next);

    if (!options || !options.silent) {
      document.dispatchEvent(new CustomEvent("site:langchange", { detail: { lang: next } }));
    }
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function closeMenu() {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("open")) return;
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  function init() {
    document.querySelectorAll(".global-lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.dataset.lang);
      });
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        setTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }

    initMobileMenu();
    applyTheme(currentTheme);
    applyTranslations(currentLang);
  }

  window.SiteCore = {
    getLang: function () { return currentLang; },
    setLang: setLang,
    getTheme: function () { return currentTheme; },
    setTheme: setTheme,
    resolvePath: resolvePath,
    escapeHtml: escapeHtml,
    t: t
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
