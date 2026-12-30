/* =====================================================================
 * cosmIArt dynamic loader — reads data/cosmiart_tracks.json
 * Hydrates Home spotlight card and full /cosmiart/ page
 * ===================================================================== */
(function () {
  "use strict";

  const UI = {
    pt: {
      tracksSub: function (n) { return n + " temas de astrofísica • " + (n * 2) + " faixas (PT & EN)"; },
      altLabel: "EN",
      playHere: "Ouvir aqui",
      hidePlayer: "Fechar player",
      bookletRead: "Ler livreto",
      bookletSoon: "Livreto em breve",
      bookletsPillSoon: "Em preparação",
      bookletsPillReady: function (n) { return n + (n > 1 ? " disponíveis" : " disponível"); },
      roadmap: [
        ["Física decodificada", "Explicações acessíveis, gráficos e equações comentadas de cada fenômeno."],
        ["Letras bilíngues", "Versões em português e inglês lado a lado com anotações de tradução."],
        ["Bastidores criativos", "Como a narrativa científica guiou a harmonia, os arranjos e a arte."]
      ],
      dlPdf: "Abrir / Baixar PDF →",
      loadError: "Não foi possível carregar os dados do cosmIArt (data/cosmiart_tracks.json). Se você abriu este arquivo localmente via file://, execute um servidor local (ex.: python -m http.server)."
    },
    en: {
      tracksSub: function (n) { return n + " astrophysics stories • " + (n * 2) + " tracks (EN & PT)"; },
      altLabel: "PT",
      playHere: "Play full",
      hidePlayer: "Hide player",
      bookletRead: "Read booklet",
      bookletSoon: "Booklet soon",
      bookletsPillSoon: "Coming soon",
      bookletsPillReady: function (n) { return n + " available"; },
      roadmap: [
        ["Physics decoded", "Accessible explanations, diagrams, and commented equations for each phenomenon."],
        ["Bilingual lyrics", "English and Portuguese versions side by side with adaptation notes."],
        ["Creative notes", "How the science shaped the harmony, arrangement, and cover artwork."]
      ],
      dlPdf: "Open / Download PDF →",
      loadError: "Could not load cosmIArt track data (data/cosmiart_tracks.json). If you opened this file locally via file://, run a local HTTP server (e.g., python -m http.server)."
    }
  };

  let dataset = null;
  let ytLang = null;
  const openBandcamp = new Set();

  function getLang() {
    return window.SiteCore ? window.SiteCore.getLang() : "pt";
  }

  function getTheme() {
    return window.SiteCore && typeof window.SiteCore.getTheme === "function"
      ? window.SiteCore.getTheme()
      : (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
  }

  function resolvePath(p) {
    return window.SiteCore ? window.SiteCore.resolvePath(p) : p;
  }

  function esc(s) {
    return window.SiteCore ? window.SiteCore.escapeHtml(s) : String(s);
  }

  function applyPlatformLinks(platforms) {
    if (!platforms) return;
    const map = {
      "data-cosmiart-sp": platforms.spotifyArtistUrl,
      "data-cosmiart-yt": platforms.youtubeChannelUrl,
      "data-cosmiart-bc": platforms.bandcampUrl,
      "data-cosmiart-ig": platforms.instagramUrl
    };

    Object.keys(map).forEach(function (attr) {
      if (!map[attr]) return;
      document.querySelectorAll("[" + attr + "]").forEach(function (el) {
        el.setAttribute("href", map[attr]);
      });
    });

    document.querySelectorAll("[data-cosmiart-emblem]").forEach(function (img) {
      const localSrc = platforms.emblemLocal ? resolvePath(platforms.emblemLocal) : "";
      const fallbackSrc = platforms.emblemCdnUrl || "";
      if (localSrc && img.getAttribute("src") !== localSrc) {
        img.src = localSrc;
      }
      if (fallbackSrc) {
        img.addEventListener("error", function onErr() {
          img.removeEventListener("error", onErr);
          img.src = fallbackSrc;
        });
      }
    });

    const spFrame = document.getElementById("spotify-iframe");
    if (spFrame && platforms.spotifyEmbedUrl && spFrame.getAttribute("src") !== platforms.spotifyEmbedUrl) {
      spFrame.src = platforms.spotifyEmbedUrl;
    }

    updateSpotifyTheme();

    if (platforms.youtubePlaylists) {
      const plPt = document.getElementById("yt-pl-pt");
      const plEn = document.getElementById("yt-pl-en");
      if (plPt && platforms.youtubePlaylists.pt) {
        plPt.href = "https://www.youtube.com/playlist?list=" + encodeURIComponent(platforms.youtubePlaylists.pt);
      }
      if (plEn && platforms.youtubePlaylists.en) {
        plEn.href = "https://www.youtube.com/playlist?list=" + encodeURIComponent(platforms.youtubePlaylists.en);
      }
    }
  }

  function updateSpotifyTheme() {
    if (!dataset || !dataset.platforms || !dataset.platforms.spotifyEmbedUrl) return;
    const spFrame = document.getElementById("spotify-iframe");
    if (!spFrame) return;
    const base = dataset.platforms.spotifyEmbedUrl;
    const isDark = getTheme() === "dark";
    const targetSrc = isDark
      ? base + (base.indexOf("?") === -1 ? "?" : "&") + "theme=0"
      : base;
    if (spFrame.getAttribute("src") !== targetSrc) {
      spFrame.src = targetSrc;
    }
  }

  function updateYoutubePlaylist(lang) {
    if (!dataset || !dataset.platforms || !dataset.platforms.youtubePlaylists) return;
    const key = lang === "en" ? "en" : "pt";
    ytLang = key;
    const listId = dataset.platforms.youtubePlaylists[key];
    const iframe = document.getElementById("yt-iframe");
    if (iframe && listId) {
      const targetSrc = "https://www.youtube.com/embed/videoseries?list=" + encodeURIComponent(listId);
      if (iframe.getAttribute("src") !== targetSrc) {
        iframe.src = targetSrc;
      }
      iframe.title = key === "en" ? "cosmIArt on YouTube (English Playlist)" : "cosmIArt no YouTube (Playlist Português)";
    }

    document.querySelectorAll(".yt-lang-btn").forEach(function (btn) {
      const active = btn.dataset.ytLang === key;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const plPt = document.getElementById("yt-pl-pt");
    const plEn = document.getElementById("yt-pl-en");
    if (plPt) plPt.classList.toggle("active-pl", key === "pt");
    if (plEn) plEn.classList.toggle("active-pl", key === "en");
  }

  function renderTracks() {
    const grid = document.getElementById("tracks-grid");
    if (!grid || !dataset || !Array.isArray(dataset.tracks)) return;

    const lang = getLang();
    const otherLang = lang === "pt" ? "en" : "pt";
    const t = UI[lang] || UI.pt;
    const tracks = dataset.tracks;

    const sub = document.getElementById("tracks-sub");
    if (sub) sub.textContent = t.tracksSub(tracks.length);

    grid.innerHTML = tracks.map(function (track) {
      const isOpen = openBandcamp.has(track.num);
      const isDark = getTheme() === "dark";
      const bcBg = isDark ? "0f172a" : "ffffff";
      const bcLink = isDark ? "2dd4bf" : "13735d";
      const bcTrackId = track.bandcampTrackId && track.bandcampTrackId[lang];
      const trackParam = bcTrackId ? "/track=" + encodeURIComponent(bcTrackId) : "";
      const bcSrc = "https://bandcamp.com/EmbeddedPlayer/album=" +
        encodeURIComponent(track.bandcampAlbumId) +
        "/size=small/bgcol=" + bcBg + "/linkcol=" + bcLink +
        trackParam +
        "/transparent=true/";

      const drawerHtml = isOpen
        ? '<div class="bc-drawer open">' +
            '<iframe src="' + bcSrc + '" title="' + esc(track.title[lang]) + ' — Bandcamp" seamless loading="lazy"></iframe>' +
          '</div>'
        : "";

      const bookletHref = track.bookletUrl && track.bookletUrl.trim() ? resolvePath(track.bookletUrl.trim()) : "";
      const bookletBtn = bookletHref
        ? '<a class="t-btn booklet-active" href="' + esc(bookletHref) + '" target="_blank" rel="noopener noreferrer">' + esc(t.bookletRead) + '</a>'
        : '<span class="t-btn booklet-soon">' + esc(t.bookletSoon) + '</span>';

      return (
        '<article class="track-card" style="--accent: ' + esc(track.accent || "#0284c7") + ';">' +
          '<div class="track-top">' +
            '<div class="cover-wrap">' +
              '<img class="cover-img" src="' + esc(track.cover) + '" alt="' + esc(track.title[lang]) + '" loading="lazy">' +
              '<span class="track-num">' + esc(track.num) + '</span>' +
            '</div>' +
            '<div class="track-info">' +
              '<span class="science-tag">' + esc(track.tag[lang]) + '</span>' +
              '<h3 class="track-title">' + esc(track.title[lang]) + '</h3>' +
              '<div class="track-alt">' + esc(t.altLabel) + ': ' + esc(track.title[otherLang]) + '</div>' +
            '</div>' +
          '</div>' +
          '<p class="track-desc">' + esc(track.desc[lang]) + '</p>' +
          '<blockquote class="track-quote">' + esc(track.quote[lang]) + '</blockquote>' +
          '<div class="track-actions">' +
            '<button type="button" class="t-btn play-full ' + (isOpen ? "open" : "") + '" data-toggle-bc="' + esc(track.num) + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
              (isOpen ? "&#9632; " + esc(t.hidePlayer) : "&#9654; " + esc(t.playHere)) +
            '</button>' +
            '<a class="t-btn yt" href="' + esc(track.youtube[lang]) + '" target="_blank" rel="noopener noreferrer">YouTube</a>' +
            '<a class="t-btn sp" href="' + esc(track.spotify[lang]) + '" target="_blank" rel="noopener noreferrer">Spotify</a>' +
            '<a class="t-btn bc" href="' + esc(track.bandcampUrl) + '" target="_blank" rel="noopener noreferrer">Bandcamp</a>' +
            bookletBtn +
          '</div>' +
          drawerHtml +
        '</article>'
      );
    }).join("");

    grid.querySelectorAll("[data-toggle-bc]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const num = btn.getAttribute("data-toggle-bc");
        if (openBandcamp.has(num)) openBandcamp.delete(num);
        else openBandcamp.add(num);
        renderTracks();
      });
    });
  }

  function renderBooklets() {
    const container = document.getElementById("booklets-dynamic");
    const pill = document.getElementById("booklets-pill");
    if (!container || !pill || !dataset || !Array.isArray(dataset.tracks)) return;

    const lang = getLang();
    const t = UI[lang] || UI.pt;
    const ready = dataset.tracks.filter(function (tr) {
      return tr.bookletUrl && tr.bookletUrl.trim().length > 0;
    });

    if (ready.length > 0) {
      pill.textContent = t.bookletsPillReady(ready.length);
      container.innerHTML = '<div class="booklets-grid">' +
        ready.map(function (tr) {
          const href = resolvePath(tr.bookletUrl.trim());
          return (
            '<a class="booklet-dl" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' +
              '<strong>' + esc(tr.num) + ' — ' + esc(tr.title[lang]) + '</strong>' +
              '<span>' + esc(t.dlPdf) + '</span>' +
            '</a>'
          );
        }).join("") +
      '</div>';
    } else {
      pill.textContent = t.bookletsPillSoon;
      container.innerHTML = '<div class="booklets-roadmap">' +
        t.roadmap.map(function (pair) {
          return (
            '<div class="roadmap-item">' +
              '<strong>' + esc(pair[0]) + '</strong>' +
              esc(pair[1]) +
            '</div>'
          );
        }).join("") +
      '</div>';
    }
  }

  function renderError() {
    const lang = getLang();
    const t = UI[lang] || UI.pt;
    const grid = document.getElementById("tracks-grid");
    if (grid) {
      grid.innerHTML = '<div class="inline-fallback">' + esc(t.loadError) + '</div>';
    }
  }

  function bindYoutubeSwitcher() {
    document.querySelectorAll(".yt-lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        updateYoutubePlaylist(btn.dataset.ytLang);
      });
    });
  }

  function loadData() {
    const hasSpotlight = !!document.getElementById("cosmiart-spotlight");
    const hasPage = !!document.getElementById("cosmiart-page");
    if (!hasSpotlight && !hasPage) return;

    bindYoutubeSwitcher();

    fetch(resolvePath("data/cosmiart_tracks.json"))
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        dataset = data;
        applyPlatformLinks(data.platforms);
        if (hasPage) {
          updateYoutubePlaylist(ytLang || getLang());
          renderTracks();
          renderBooklets();
        }
      })
      .catch(function () {
        if (hasPage) renderError();
      });

    document.addEventListener("site:langchange", function (e) {
      const lang = (e.detail && e.detail.lang) || getLang();
      if (!dataset) return;
      if (hasPage) {
        updateYoutubePlaylist(lang);
        renderTracks();
        renderBooklets();
      }
    });

    document.addEventListener("site:themechange", function () {
      if (!dataset) return;
      if (hasPage) {
        updateSpotifyTheme();
        renderTracks();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadData);
  } else {
    loadData();
  }
})();
