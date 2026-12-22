(() => {
  "use strict";

  const THEME_KEY = "ankit_portfolio_theme";
  const SOUND_KEY = "ankit_portfolio_sound";

  const CALENDAR_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';

  const SHARE_ICON =
    '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>';

  const CHECK_ICON =
    '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

  const SUN_ICON =
    '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>';
  const MOON_ICON =
    '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  const SOUND_ON_ICON =
    '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  const SOUND_OFF_ICON =
    '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

  const PLATFORM_ICONS = {
    youtube:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z"/></svg>',
    github:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.8c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z"/></svg>',
    itchio:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3.13 1.34C2.08 1.96 1.02 3.85 1 4.94v1.18c0 1.52 1.42 2.86 2.71 2.86 1.55 0 2.84-1.29 2.84-2.8 0 1.51 1.24 2.8 2.79 2.8 1.55 0 2.74-1.29 2.74-2.8 0 1.51 1.3 2.8 2.85 2.8 1.55 0 2.72-1.29 2.72-2.8 0 1.51 1.29 2.8 2.84 2.8 1.29 0 2.51-1.34 2.51-2.86V4.94c-.02-1.09-1.08-2.98-2.13-3.6C17.41 1 6.59 1 3.13 1.34ZM8.47 9.93c-.8.42-1.7.65-2.66.65-.45 0-.89-.06-1.31-.16-.17.9-.24 2.02-.24 3.45 0 4.65.43 6.23 1.02 6.86.6.63 2.13.92 6.72.92 4.59 0 6.12-.29 6.72-.92.59-.63 1.02-2.21 1.02-6.86 0-1.43-.07-2.55-.24-3.45-.42.1-.86.16-1.31.16-.96 0-1.86-.23-2.66-.65a4.2 4.2 0 0 1-3.53 0 4.2 4.2 0 0 1-3.53 0Zm1.83 2.3h3.4l1.11 1.5h1.5v3.26h-2v-1.26H9.69v1.26h-2v-3.26h1.5l1.11-1.5Z"/></svg>',
    discord:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A18.7 18.7 0 0 0 15.7 3l-.6 1.3a17 17 0 0 0-6.2 0L8.3 3a18.7 18.7 0 0 0-4.6 1.4C.8 8.8 0 13.1.4 17.3a18.9 18.9 0 0 0 5.7 2.9l1.2-2a12 12 0 0 1-1.9-.9l.5-.4a13.4 13.4 0 0 0 12.2 0l.5.4a12 12 0 0 1-1.9.9l1.2 2a18.9 18.9 0 0 0 5.7-2.9c.5-4.9-.8-9.1-3.3-12.9ZM8.5 14.7c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2 1 2 2.2-.9 2.2-2 2.2Zm7 0c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2 1 2 2.2-.9 2.2-2 2.2Z"/></svg>',
    x:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.6L6.1 22H3l7.3-8.4L1 2h6.4l4.4 6L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z"/></svg>',
    instagram:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>',
    threads:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.19 2C6.47 2 2.5 5.95 2.5 11.96 2.5 17.99 6.45 22 12.19 22c3.52 0 6.13-1.26 7.72-3.71l-1.7-1.16c-1.24 1.88-3.27 2.83-6.02 2.83-4.53 0-7.55-3.17-7.55-8 0-4.82 3.04-7.92 7.55-7.92 4.38 0 7.21 2.75 7.21 7.01 0 2.02-.64 3.24-1.71 3.24-.81 0-1.17-.61-1.17-1.99v-5.15h-2.06v1.18c-.64-.83-1.6-1.36-2.79-1.36-2.36 0-4.18 1.95-4.18 4.49 0 2.56 1.8 4.5 4.18 4.5 1.24 0 2.27-.58 2.88-1.52.36 1.01 1.21 1.59 2.38 1.59 2.26 0 3.74-2.03 3.74-5.26C21.37 5.56 17.64 2 12.19 2Zm-.47 12.51c-1.31 0-2.27-1.08-2.27-2.54 0-1.46.96-2.52 2.27-2.52 1.33 0 2.27 1.06 2.27 2.52 0 1.46-.94 2.54-2.27 2.54Z"/></svg>',
    default:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/></svg>'
  };

  const BRAND_DEFAULTS = {
    youtube: { color: "#FF0000", solidIcon: true },
    github: { color: "#24292F", darkColor: "#E6EDF3", solidIcon: true },
    itchio: { color: "#FA5C5C", solidIcon: true },
    discord: { color: "#5865F2", solidIcon: true },
    x: { color: "#14171A", darkColor: "#F3F4F6", solidIcon: true },
    instagram: {
      color: "#DD2A7B",
      gradient: "linear-gradient(135deg, #F58529 0%, #DD2A7B 52%, #8134AF 100%)",
      solidIcon: true
    },
    threads: { color: "#101010", darkColor: "#F3F4F6", solidIcon: true }
  };

  /* ========================
     WebAudio Sound Engine (Auto-On + First Interaction Unlock)
     ======================== */
  const soundEngine = (() => {
    let ctx = null;
    let enabled = true;
    let lastHoverAt = 0;

    try {
      const saved = localStorage.getItem(SOUND_KEY);
      if (saved === "off") enabled = false;
    } catch {
      // ignore
    }

    function ensureContext() {
      if (!enabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) {
        try {
          ctx = new AudioCtx();
        } catch {
          return null;
        }
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function triggerHoverTone(audio) {
      const t = audio.currentTime;
      const osc = audio.createOscillator();
      const filter = audio.createBiquadFilter();
      const gain = audio.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, t);
      osc.frequency.exponentialRampToValueAtTime(540, t + 0.036);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1150, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.075, t + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.048);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audio.destination);
      osc.start(t);
      osc.stop(t + 0.052);
    }

    function triggerClickTone(audio) {
      const t = audio.currentTime;
      const osc = audio.createOscillator();
      const filter = audio.createBiquadFilter();
      const gain = audio.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(240, t);
      osc.frequency.exponentialRampToValueAtTime(98, t + 0.05);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(820, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.15, t + 0.007);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.058);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audio.destination);
      osc.start(t);
      osc.stop(t + 0.062);
    }

    function playHover() {
      const nowMs = performance.now();
      if (!enabled || nowMs - lastHoverAt < 60) return;
      lastHoverAt = nowMs;
      const audio = ensureContext();
      if (!audio) return;
      if (audio.state === "running") {
        triggerHoverTone(audio);
      } else {
        audio.resume().then(() => {
          if (enabled && audio.state === "running") triggerHoverTone(audio);
        }).catch(() => {});
      }
    }

    function playClick() {
      if (!enabled) return;
      const audio = ensureContext();
      if (!audio) return;
      if (audio.state === "running") {
        triggerClickTone(audio);
      } else {
        audio.resume().then(() => {
          if (enabled && audio.state === "running") triggerClickTone(audio);
        }).catch(() => {});
      }
    }

    function isEnabled() {
      return enabled;
    }

    function toggle() {
      enabled = !enabled;
      try {
        localStorage.setItem(SOUND_KEY, enabled ? "on" : "off");
      } catch {
        // ignore
      }
      if (enabled) playClick();
      return enabled;
    }

    return { playHover, playClick, isEnabled, toggle, ensureContext };
  })();

  let soundBound = false;
  function bindGlobalSoundEvents() {
    if (soundBound) return;
    soundBound = true;
    const interactiveSelector =
      ".tab-btn, .nav-icon-btn, .bento-card.is-clickable, .cta-btn, .cta-download-red, .cta-devlog-blue, .cta-github-black, .media-thumb-card, .modal-floating-close";

    // Attempt immediate resume for browsers/contexts that permit audio
    soundEngine.ensureContext();

    // Unlock WebAudio on the very first interaction anywhere on the page
    const unlockOnce = () => {
      const audio = soundEngine.ensureContext();
      if (audio && audio.state === "running") {
        ["pointerdown", "mousedown", "touchstart", "keydown"].forEach((ev) =>
          document.removeEventListener(ev, unlockOnce, true)
        );
      }
    };
    ["pointerdown", "mousedown", "touchstart", "keydown"].forEach((ev) =>
      document.addEventListener(ev, unlockOnce, { capture: true, passive: true })
    );

    document.addEventListener(
      "pointerenter",
      (e) => {
        if (!(e.target instanceof Element)) return;
        const target = e.target.closest(interactiveSelector);
        if (target && e.target === target) {
          soundEngine.playHover();
        }
      },
      true
    );

    document.addEventListener(
      "click",
      (e) => {
        if (!(e.target instanceof Element)) return;
        soundEngine.ensureContext();
        const target = e.target.closest(interactiveSelector);
        if (target && !target.classList.contains("sound-toggle-btn")) {
          soundEngine.playClick();
        }
      },
      true
    );
  }

  /* ========================
     Utility & Color Helpers
     ======================== */
  function hexToRgbTuple(hex) {
    if (typeof hex !== "string") return null;
    const clean = hex.trim().replace("#", "");
    const normalized =
      clean.length === 3
        ? clean
            .split("")
            .map((c) => c + c)
            .join("")
        : clean;
    if (!/^[0-9a-fA-F]{6}$/.test(normalized)) return null;
    return {
      r: parseInt(normalized.slice(0, 2), 16),
      g: parseInt(normalized.slice(2, 4), 16),
      b: parseInt(normalized.slice(4, 6), 16)
    };
  }

  function isColorDark(hex) {
    const rgb = hexToRgbTuple(hex);
    if (!rgb) return true;
    const luma = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
    return luma < 0.56;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function iconSpan(html, className) {
    const span = el("span", className);
    span.innerHTML = html;
    return span;
  }

  let toastTimer = null;
  function showToast(msg) {
    let node = document.getElementById("portfolio-toast");
    if (!node) {
      node = el("div", "portfolio-toast");
      node.id = "portfolio-toast";
      document.body.appendChild(node);
    }
    node.textContent = msg || "Copied!";
    node.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      node.classList.remove("is-visible");
    }, 2000);
  }

  function formatLiveDate() {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric"
      }).format(new Date());
    } catch {
      return new Date().toDateString();
    }
  }

  function safeUrl(raw) {
    if (typeof raw !== "string") return "#";
    const trimmed = raw.trim();
    if (!trimmed) return "#";
    if (trimmed.startsWith("#")) return trimmed;
    try {
      const parsed = new URL(trimmed, window.location.href);
      if (["http:", "https:", "mailto:"].includes(parsed.protocol)) {
        return trimmed;
      }
    } catch {
      return "#";
    }
    return "#";
  }

  function safeDocPath(raw) {
    if (typeof raw !== "string") return "#";
    const trimmed = raw.trim();
    if (!trimmed) return "#";
    if (/^(javascript|data:text\/html)/i.test(trimmed)) return "#";
    return trimmed;
  }

  function safeMediaPath(raw) {
    if (typeof raw !== "string") return "";
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (/^(javascript|data:text\/html)/i.test(trimmed)) return "";
    return trimmed;
  }

  function isVideoSource(path) {
    return /\.(mp4|webm|ogg)(\?.*)?$/i.test(path) || /^data:video\//i.test(path);
  }

  function clampProgress(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(100, Math.round(n)));
  }

  function extractGoogleDriveId(url) {
    if (typeof url !== "string") return "";
    const m =
      url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i) ||
      url.match(/drive\.google\.com\/(?:open|uc)\?[^#]*id=([a-zA-Z0-9_-]+)/i);
    return m && m[1] ? m[1] : "";
  }

  function normalizeResumeUrls(rawUrl, explicitPdfUrl) {
    const clean = safeDocPath(rawUrl || "");
    const customDlRaw = safeDocPath(explicitPdfUrl || "");
    const customDriveId = extractGoogleDriveId(customDlRaw);
    const customDl = customDriveId ? `https://drive.google.com/uc?export=download&id=${customDriveId}` : customDlRaw;

    if (!clean || clean === "#") {
      return { previewUrl: "", downloadUrl: customDl !== "#" ? customDl : "", externalUrl: "" };
    }
    const id = extractGoogleDriveId(clean);

    if (id) {
      return {
        previewUrl: `https://drive.google.com/file/d/${id}/preview`,
        downloadUrl: customDl !== "#" && customDl ? customDl : `https://drive.google.com/uc?export=download&id=${id}`,
        externalUrl: clean
      };
    }

    return {
      previewUrl: clean,
      downloadUrl: customDl !== "#" && customDl ? customDl : clean,
      externalUrl: clean
    };
  }

  function parseYouTubeVideoId(url) {
    if (typeof url !== "string") return "";
    const trimmed = url.trim();
    if (!trimmed) return "";
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/live\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/i
    ];
    for (const p of patterns) {
      const m = trimmed.match(p);
      if (m && m[1]) return m[1];
    }
    return "";
  }

  function applyImageFit(imgEl, fitCfg, defaultPosY = 50) {
    if (!imgEl) return;
    const fit = fitCfg && typeof fitCfg === "object" ? fitCfg : {};
    const mode = fit.mode === "contain" ? "contain" : "cover";
    const zoomNum = Math.max(100, Math.min(200, Number(fit.zoom) || 100));
    const posX = Number.isFinite(Number(fit.posX)) ? Math.max(0, Math.min(100, Number(fit.posX))) : 50;
    const posY = Number.isFinite(Number(fit.posY)) ? Math.max(0, Math.min(100, Number(fit.posY))) : defaultPosY;

    imgEl.style.setProperty("--img-fit", mode);
    imgEl.style.setProperty("--img-pos", `${posX}% ${posY}%`);
    imgEl.style.setProperty("--img-zoom", String((zoomNum / 100).toFixed(2)));
  }

  function applyLiveDotStyle(dotEl, cp) {
    if (!dotEl || !cp) return;
    const custom = (cp.lightColor || "").trim();
    if (custom) {
      const rgb = hexToRgbTuple(custom);
      dotEl.style.setProperty("--custom-dot-color", custom);
      if (rgb) dotEl.style.setProperty("--custom-dot-rgb", `${rgb.r}, ${rgb.g}, ${rgb.b}`);
    }
  }

  function createStyledPill(entry, extraClass = "") {
    const isObj = entry && typeof entry === "object";
    const label = isObj ? String(entry.label ?? "") : String(entry ?? "");
    const pill = el("span", `tag-pill${extraClass ? ` ${extraClass}` : ""}`, label);
    if (isObj) {
      if (entry.bg) pill.style.background = entry.bg;
      const chosenText = getTheme() === "dark" && entry.darkText ? entry.darkText : entry.text;
      if (chosenText) pill.style.color = chosenText;
      if (entry.border) pill.style.borderColor = entry.border;
    }
    return pill;
  }

  function createTagList(tags, cardBrandFallback = null) {
    const wrap = el("div", "tag-list");
    (tags || []).forEach((tag) => {
      const pill = createStyledPill(tag);
      const hasCustomBg = tag && typeof tag === "object" && tag.bg;
      if (!hasCustomBg && cardBrandFallback) {
        if (cardBrandFallback.pillBg) pill.style.background = cardBrandFallback.pillBg;
        if (cardBrandFallback.pillBorder) pill.style.borderColor = cardBrandFallback.pillBorder;
        if (cardBrandFallback.pillText) pill.style.color = cardBrandFallback.pillText;
      }
      wrap.appendChild(pill);
    });
    return wrap;
  }

  function getTabs(data) {
    const t = data?.tabs || {};
    return [
      { id: "home", label: t.home || "Home" },
      { id: "about", label: t.about || "About Me" },
      { id: "projects", label: t.projects || "Projects" },
      { id: "socials", label: t.socials || "Links & Contact" }
    ];
  }

  /* ========================
     Theme, Meta & Favicon
     ======================== */
  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme, persist = false) {
    document.documentElement.setAttribute("data-theme", theme);
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch {
        // ignore
      }
    }
  }

  function updateDynamicFavicon(accentHex, softColor) {
    const link = document.getElementById("site-favicon");
    if (!link) return;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0b0f17"/><path d="M21 47 L28.2 21.8 C29.4 17.6 32.1 16 34.6 16 C37.2 16 39.2 17.6 40.4 21.8 L47.6 47" fill="none" stroke="${accentHex}" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M32.2 16.4 C34.8 16.4 36.6 18.2 37.8 22.4 L43.4 42" fill="none" stroke="#0b0f17" stroke-width="1.5" stroke-linecap="round"/><path d="M23.5 36.2 C26.6 32.8 31.2 33.4 36.4 36.8 L46.8 43.8" fill="none" stroke="${softColor}" stroke-width="6.8" stroke-linecap="round"/><path d="M22.8 35.8 C26.4 32.1 31.2 32.8 36.6 36.4" fill="none" stroke="#0b0f17" stroke-width="1.4" stroke-linecap="round"/></svg>`;
    link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }

  function applyThemeConfig(data) {
    const root = document.documentElement;
    const fontPreset = data.theme?.fontPreset || "studio";
    root.setAttribute("data-font", fontPreset);

    const accentHex = data.theme?.accentColor || "#2563eb";
    const rgb = hexToRgbTuple(accentHex);
    if (rgb) {
      const isDark = getTheme() === "dark";
      const softR = isDark ? Math.min(255, Math.round(rgb.r + (255 - rgb.r) * 0.25)) : rgb.r;
      const softG = isDark ? Math.min(255, Math.round(rgb.g + (255 - rgb.g) * 0.25)) : rgb.g;
      const softB = isDark ? Math.min(255, Math.round(rgb.b + (255 - rgb.b) * 0.25)) : rgb.b;
      const softColor = `rgb(${softR}, ${softG}, ${softB})`;
      root.style.setProperty("--accent-rgb", `${rgb.r}, ${rgb.g}, ${rgb.b}`);
      root.style.setProperty("--accent", accentHex);
      root.style.setProperty("--accent-soft", softColor);
      updateDynamicFavicon(accentHex, softColor);
    }
  }

  function applySeoMeta(data) {
    const seo = data.seo || {};
    const title = (seo.title || "").trim() || `${data.profile?.displayName || "Ankit"} — ${data.profile?.role || ""}`;
    const desc = (seo.description || "").trim() || data.profile?.shortIntro || data.profile?.role || "";
    const ogImg = (seo.ogImage || "").trim() || data.profile?.avatar || "ANKIT.png";
    document.title = title;
    const setMeta = (selector, val) => {
      const elMeta = document.querySelector(selector);
      if (elMeta && val) elMeta.setAttribute("content", val);
    };
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[property="og:image"]', ogImg);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', desc);
    setMeta('meta[name="twitter:image"]', ogImg);
  }

  function getInitialTab(tabs) {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    return tabs.some((t) => t.id === hash) ? hash : "home";
  }

  function bindEditTrigger(cardNode, sectionId, payload, hooks) {
    if (!hooks || !hooks.onSelectSection) return;
    if (hooks.selectedSection === sectionId && hooks.isMatch?.(payload)) {
      cardNode.classList.add("is-editor-selected");
    }
    cardNode.addEventListener("click", (e) => {
      if (hooks.interceptCardClicks) {
        if (e.target.closest("a, button")) return;
      }
      hooks.onSelectSection(sectionId, payload);
    });
  }

  /* ========================
     Navigation & Sections
     ======================== */
  function buildTopNav(data, activeTab, onSelectTab, onToggleTheme, onToggleSound, hooks) {
    const tabs = getTabs(data);
    const row = el("header", "top-nav-row");

    const datePill = el("div", "live-date-pill");
    datePill.setAttribute("aria-label", "Today's Date");
    datePill.appendChild(iconSpan(CALENDAR_ICON, ""));
    datePill.appendChild(el("span", "", formatLiveDate()));
    row.appendChild(datePill);

    const navWrap = el("div", "nav-pill-group");
    const nav = el("nav", "tab-nav");
    nav.setAttribute("aria-label", "Portfolio Navigation");
    nav.setAttribute("role", "tablist");

    tabs.forEach((tab, idx) => {
      const btn = el("button", `tab-btn${activeTab === tab.id ? " is-active" : ""}`, tab.label);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", activeTab === tab.id ? "true" : "false");
      btn.dataset.tab = tab.id;
      btn.title = `${tab.label} (Shortcut: ${idx + 1})`;
      btn.addEventListener("click", () => onSelectTab(tab.id));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          onSelectTab(tabs[(idx + 1) % tabs.length].id);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          onSelectTab(tabs[(idx - 1 + tabs.length) % tabs.length].id);
        }
      });
      nav.appendChild(btn);
    });

    const tools = el("div", "nav-tools");
    tools.setAttribute("aria-label", "Quick Controls");

    const shareBtn = el("button", "nav-icon-btn share-link-btn");
    shareBtn.type = "button";
    shareBtn.innerHTML = SHARE_ICON;
    shareBtn.setAttribute("aria-label", "Copy Portfolio Link");
    shareBtn.title = "Copy Portfolio Link";
    shareBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
      } catch {
        // ignore clipboard block
      }
      showToast("Portfolio link copied!");
      shareBtn.innerHTML = CHECK_ICON;
      shareBtn.classList.add("is-copied");
      setTimeout(() => {
        shareBtn.innerHTML = SHARE_ICON;
        shareBtn.classList.remove("is-copied");
      }, 1500);
    });
    tools.appendChild(shareBtn);

    const soundOn = soundEngine.isEnabled();
    const soundBtn = el("button", `nav-icon-btn sound-toggle-btn${soundOn ? "" : " is-muted"}`);
    soundBtn.type = "button";
    soundBtn.innerHTML = soundOn ? SOUND_ON_ICON : SOUND_OFF_ICON;
    soundBtn.setAttribute("aria-label", soundOn ? "Mute UI Sounds" : "Enable UI Sounds");
    soundBtn.title = soundOn ? "UI Sound: On (Click to Mute)" : "UI Sound: Muted (Click to Enable)";
    soundBtn.addEventListener("click", onToggleSound);
    tools.appendChild(soundBtn);

    const isLight = getTheme() === "light";
    const themeBtn = el("button", "nav-icon-btn theme-toggle-btn");
    themeBtn.type = "button";
    themeBtn.innerHTML = isLight ? MOON_ICON : SUN_ICON;
    themeBtn.setAttribute("aria-label", isLight ? "Switch to Dark Theme" : "Switch to Light Theme");
    themeBtn.title = isLight ? "Switch to Dark Theme" : "Switch to Light Theme";
    themeBtn.addEventListener("click", onToggleTheme);
    tools.appendChild(themeBtn);

    if (hooks?.onOpenEditor) {
      const edBtn = el("button", "nav-icon-btn", "✎");
      edBtn.type = "button";
      edBtn.title = "Open Studio Editor (Ctrl+Shift+E)";
      edBtn.setAttribute("aria-label", "Open Studio Editor");
      edBtn.addEventListener("click", hooks.onOpenEditor);
      tools.appendChild(edBtn);
    }

    navWrap.appendChild(nav);
    navWrap.appendChild(tools);
    row.appendChild(navWrap);
    return row;
  }

  function renderHome(data, onSelectTab, onOpenResume, hooks) {
    const panel = el("section", "tab-panel home-panel");
    panel.setAttribute("role", "tabpanel");

    // Top Row: Photo Card + Intro Card
    const heroRow = el("div", "home-hero-row");

    const photoCard = el("article", "bento-card is-clickable home-photo-card");
    const photoWrap = el("div", "home-photo-wrap");
    const img = document.createElement("img");
    img.src = safeMediaPath(data.profile?.avatar) || "ANKIT.png";
    img.alt = data.profile?.fullName || "Ankit Yadav Portrait";
    applyImageFit(img, data.profile?.avatarFit, 14);
    photoWrap.appendChild(img);
    photoCard.appendChild(photoWrap);
    photoCard.addEventListener("click", () => {
      if (hooks?.onSelectSection) {
        hooks.onSelectSection("home", { subTab: "photo" });
      } else {
        onSelectTab("about");
      }
    });
    if (hooks?.selectedSection === "home" || hooks?.selectedSection === "photo") photoCard.classList.add("is-editor-selected");

    const introCard = el("article", "bento-card is-clickable home-intro-card");
    const nameGroup = el("div", "home-name-group");
    const nameRow = el("div", "home-name-row");
    nameRow.appendChild(el("h1", "home-big-name", data.profile?.displayName || "Ankit"));

    if (data.profile?.availability) {
      const pill = el("span", "status-pill");
      pill.appendChild(el("span", "status-dot"));
      pill.appendChild(document.createTextNode(data.profile.availability));
      nameRow.appendChild(pill);
    }

    nameGroup.appendChild(nameRow);
    nameGroup.appendChild(el("p", "home-role", data.profile?.role || ""));
    nameGroup.appendChild(el("p", "home-short-bio", data.profile?.shortIntro || ""));

    const heroAlign = data.profile?.heroActionsAlign === "left" ? "left" : "right";
    const introFooter = el("div", `card-footer${heroAlign === "left" ? " is-actions-left" : ""}`);
    const heroTags = Array.isArray(data.profile?.homeTags)
      ? data.profile.homeTags
      : ["Unreal Engine 5", "C++", "Blueprints"];
    introFooter.appendChild(createTagList(heroTags));

    const actionWrap = el("div", "card-footer-actions");
    (data.profile?.extraActions || []).forEach((act) => {
      if (!act?.label) return;
      if (act.actionType === "tab") {
        const extraTabBtn = el("button", "cta-btn", `${act.label} →`);
        extraTabBtn.type = "button";
        extraTabBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          onSelectTab(act.target || "home");
        });
        actionWrap.appendChild(extraTabBtn);
      } else {
        const extraLinkBtn = el("a", "cta-btn", `${act.label} ↗`);
        extraLinkBtn.href = safeUrl(act.target || "#");
        extraLinkBtn.target = "_blank";
        extraLinkBtn.rel = "noopener noreferrer";
        extraLinkBtn.addEventListener("click", (e) => e.stopPropagation());
        actionWrap.appendChild(extraLinkBtn);
      }
    });

    const resumeBtn = el("button", "cta-btn", `${data.profile?.resumeLabel || "Resume"} ↗`);
    resumeBtn.type = "button";
    resumeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      onOpenResume();
    });

    const knowMoreBtn = el("button", "cta-btn is-solid", `${data.profile?.knowMoreLabel || "Know More"} →`);
    knowMoreBtn.type = "button";
    knowMoreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      onSelectTab("about");
    });

    actionWrap.append(resumeBtn, knowMoreBtn);
    introFooter.appendChild(actionWrap);
    introCard.append(nameGroup, introFooter);
    introCard.addEventListener("click", (e) => {
      if (hooks?.onSelectSection) {
        if (!e.target.closest("a, button")) hooks.onSelectSection("home");
      } else {
        onSelectTab("about");
      }
    });
    if (hooks?.selectedSection === "home") introCard.classList.add("is-editor-selected");

    heroRow.append(photoCard, introCard);
    panel.appendChild(heroRow);

    // Middle Row: Experience + Optional Current Focus
    const cp = data.currentProject || {};
    const showCurrentOnHome = cp.showOnHome !== false;
    const midRow = el("div", `home-mid-row${showCurrentOnHome ? "" : " is-single"}`);

    const expCard = el("article", "bento-card is-clickable home-experience-card");
    expCard.tabIndex = 0;
    expCard.setAttribute("role", "button");
    const expLeft = el("div", "exp-left");
    const expTitleRow = el("div", "exp-title-row");
    expTitleRow.appendChild(el("span", "card-eyebrow", data.experience?.eyebrow || "Experience"));
    expTitleRow.appendChild(el("h2", "card-title", data.experience?.headline || "Experience"));
    expLeft.append(expTitleRow, el("p", "card-desc", data.experience?.summary || ""));
    const expRight = el("div", "exp-right");
    expRight.appendChild(createTagList(data.experience?.badges || []));
    expCard.append(expLeft, expRight);
    expCard.addEventListener("click", () => {
      if (hooks?.onSelectSection) {
        hooks.onSelectSection("experience");
      } else {
        onSelectTab("about");
      }
    });
    expCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelectTab("about");
      }
    });
    if (hooks?.selectedSection === "experience") expCard.classList.add("is-editor-selected");
    midRow.appendChild(expCard);

    if (showCurrentOnHome) {
      const isInteractiveCurrent = cp.mode !== "simple" && cp.enablePopup !== false;
      const currentCard = el(
        "article",
        `bento-card${isInteractiveCurrent || hooks?.onSelectSection ? " is-clickable" : ""} home-current-card`
      );
      const cpLeft = el("div", "exp-left");
      const cpTitleRow = el("div", "exp-title-row");
      if (cp.showLight !== false) {
        const dot = el("span", "live-yellow-dot");
        applyLiveDotStyle(dot, cp);
        cpTitleRow.appendChild(dot);
      }
      cpTitleRow.appendChild(el("span", "card-eyebrow", cp.eyebrow || "Current Project"));
      cpLeft.appendChild(cpTitleRow);
      cpLeft.appendChild(el("h2", "card-title", cp.title || "Active Project"));
      cpLeft.appendChild(el("p", "card-desc", cp.tagline || ""));
      currentCard.appendChild(cpLeft);

      if (isInteractiveCurrent) {
        currentCard.tabIndex = 0;
        currentCard.setAttribute("role", "button");
        currentCard.setAttribute("aria-label", "Open Current Project in Projects Tab");
        const cpRight = el("div", "exp-right");
        cpRight.appendChild(el("span", "cta-btn", "View Progress →"));
        currentCard.appendChild(cpRight);
      }
      currentCard.addEventListener("click", () => {
        if (hooks?.onSelectSection) {
          hooks.onSelectSection("current");
        } else if (isInteractiveCurrent) {
          onSelectTab("projects");
        }
      });
      if (hooks?.selectedSection === "current") currentCard.classList.add("is-editor-selected");
      midRow.appendChild(currentCard);
    }

    panel.appendChild(midRow);

    // Bottom Row: Adaptive 1-3 Compact Cards (Projects & Socials)
    const homeCards = (data.homeCards || []).filter((c) => c && c.targetTab !== "content");
    const bottomRow = el("div", `home-bottom-row has-${Math.min(3, Math.max(1, homeCards.length))}`);
    homeCards.forEach((item) => {
      const card = el("article", "bento-card is-clickable home-compact-card");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.appendChild(el("h2", "home-compact-title", item.title));
      card.appendChild(el("span", "home-compact-arrow", "→"));
      const go = () => onSelectTab(item.targetTab || "home");
      card.addEventListener("click", go);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
      bottomRow.appendChild(card);
    });
    panel.appendChild(bottomRow);

    return panel;
  }

  function renderAbout(data, onSelectTab, onOpenResume, hooks) {
    const panel = el("section", "tab-panel about-panel");
    panel.setAttribute("role", "tabpanel");

    const storyCard = el("article", "bento-card about-story-card");
    const top = el("div", "card-top");
    top.appendChild(el("span", "card-eyebrow", data.about?.eyebrow || "About Me"));
    top.appendChild(el("h1", "about-big-name", data.about?.bigName || data.profile?.displayName || "Ankit"));
    top.appendChild(el("p", "about-headline", data.about?.headline || ""));
    top.appendChild(el("p", "about-story-text", data.about?.story || ""));

    const journeyList = el("div", "journey-list");
    (data.about?.journey || []).forEach((item) => {
      const box = el("div", "journey-item");
      box.appendChild(el("span", "j-label", item.label));
      box.appendChild(el("strong", "", item.value));
      box.appendChild(el("p", "", item.detail));
      journeyList.appendChild(box);
    });

    const footer = el("div", "card-footer");
    const actionWrap = el("div", "contact-actions");

    const projectsBtn = el("button", "cta-btn cta-about-blue", "Explore Projects →");
    projectsBtn.type = "button";
    projectsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      onSelectTab("projects");
    });

    const resumeBtn = el("button", "cta-btn cta-about-teal", `${data.profile?.resumeLabel || "Resume"} ↗`);
    resumeBtn.type = "button";
    resumeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      onOpenResume();
    });

    const githubEntry = (data.socials?.links || []).find((l) => (l.platform || "").toLowerCase() === "github");
    const githubHref = safeUrl(data.profile?.githubUrl || githubEntry?.url || "");
    actionWrap.append(projectsBtn, resumeBtn);
    if (githubHref !== "#") {
      const githubBtn = el("a", "cta-btn cta-about-github", "GitHub ↗");
      githubBtn.href = githubHref;
      githubBtn.target = "_blank";
      githubBtn.rel = "noopener noreferrer";
      githubBtn.addEventListener("click", (e) => e.stopPropagation());
      actionWrap.appendChild(githubBtn);
    }

    const connectBtn = el("button", "cta-btn cta-about-indigo", `${data.tabs?.socials || "Links & Contact"} →`);
    connectBtn.type = "button";
    connectBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      onSelectTab("socials");
    });

    actionWrap.appendChild(connectBtn);
    footer.appendChild(actionWrap);
    storyCard.append(top, journeyList, footer);
    bindEditTrigger(storyCard, "about", null, hooks);

    const stackCard = el("article", "bento-card about-stack-card");
    const stackTop = el("div", "card-top");
    stackTop.appendChild(el("span", "card-eyebrow", data.about?.stackEyebrow || "Development & QA Stack"));
    stackTop.appendChild(el("h2", "card-title", data.about?.stackTitle || "Hands-On Tools & Workflows"));

    const stackGrid = el("div", "stack-grid");
    (data.about?.stack || []).forEach((s) => {
      const box = el("div", "stack-item");
      box.appendChild(el("strong", "", s.name));
      box.appendChild(el("span", "", s.detail));
      stackGrid.appendChild(box);
    });
    stackCard.append(stackTop, stackGrid);
    bindEditTrigger(stackCard, "aboutStack", null, hooks);

    panel.append(storyCard, stackCard);
    return panel;
  }

  function renderProjects(data, onOpenProject, hooks) {
    const cp = data.currentProject || {};
    const showCurrent = cp.showOnProjects !== false;
    const panel = el("section", `tab-panel projects-panel${showCurrent ? "" : " no-current"}`);
    panel.setAttribute("role", "tabpanel");

    const pHeadCfg = data.projectsHeader || {};
    const headerStrip = el("article", `bento-card section-header-strip${hooks?.onSelectSection ? " is-clickable" : ""}`);
    const headLeft = el("div", "card-top");
    headLeft.appendChild(el("span", "card-eyebrow", pHeadCfg.eyebrow || "Indie Game Portfolio"));
    headLeft.appendChild(
      el(
        "h1",
        "card-title",
        pHeadCfg.title || "Projects — Click any card to view full details, devlog, code & screenshots"
      )
    );
    headerStrip.appendChild(headLeft);
    const badgeText =
      pHeadCfg.badgeText !== undefined ? pHeadCfg.badgeText : `${(data.projects || []).length} Released`;
    if (String(badgeText).trim()) {
      const styleObj = pHeadCfg.badgeStyle || {};
      headerStrip.appendChild(
        createStyledPill({
          label: String(badgeText).trim(),
          bg: styleObj.bg || "",
          text: styleObj.text || "",
          darkText: styleObj.darkText || "",
          border: styleObj.border || ""
        })
      );
    }
    bindEditTrigger(headerStrip, "projectsHeader", null, hooks);
    panel.appendChild(headerStrip);

    // Optional Current Focus Card on Projects Tab
    if (showCurrent) {
      const isSimpleMode = cp.mode === "simple";
      const isInteractiveBanner = !isSimpleMode && cp.enablePopup !== false;
      const cpBanner = el(
        "article",
        `bento-card${isInteractiveBanner || hooks?.onSelectSection ? " is-clickable" : ""} current-project-banner`
      );

      const cpLeft = el("div", "cp-left");
      const cpTitleLine = el("div", "cp-title-line");
      if (cp.showLight !== false) {
        const dot = el("span", "live-yellow-dot");
        applyLiveDotStyle(dot, cp);
        cpTitleLine.appendChild(dot);
      }
      cpTitleLine.appendChild(el("span", "card-eyebrow", cp.eyebrow || "Current Project"));
      if (cp.statusText) {
        cpTitleLine.appendChild(createStyledPill(cp.statusText));
      }
      cpLeft.appendChild(cpTitleLine);
      cpLeft.appendChild(el("h2", "card-title", cp.title || "Current Game"));
      cpLeft.appendChild(el("p", "card-desc", cp.tagline || ""));
      cpBanner.appendChild(cpLeft);

      if (!isSimpleMode) {
        const pct = clampProgress(cp.progress);
        const cpRight = el("div", "cp-progress-wrap");
        const pBlock = el("div", "cp-progress-block");
        const pHead = el("div", "cp-progress-head");
        pHead.appendChild(el("span", "", "Progress"));
        pHead.appendChild(el("span", "", `${pct}%`));
        const pTrack = el("div", "progress-track");
        const pFill = el("div", "progress-fill");
        pFill.style.width = `${pct}%`;
        pTrack.appendChild(pFill);
        pBlock.append(pHead, pTrack);
        cpRight.appendChild(pBlock);
        if (isInteractiveBanner) {
          cpRight.appendChild(el("span", "cta-btn is-solid", "Open Progress →"));
        }
        cpBanner.appendChild(cpRight);
      }

      const currentPayload = {
        id: "current-project",
        isCurrentProject: true,
        status: cp.statusText || "Active Development",
        title: cp.title || "Current Project",
        engine: cp.engine || "Unreal Engine 5",
        language: cp.language || "C++ / Blueprints",
        role: cp.role || "Solo Developer",
        shortDescription: cp.tagline || "",
        fullDescription: cp.fullDescription || cp.tagline || "",
        highlights: cp.upcomingFeatures || [],
        qaMetrics: cp.qaMetrics || [],
        clipMedia: cp.clipMedia || "",
        includeClipSlide: Boolean(cp.includeClipSlide),
        autoSlide: cp.autoSlide !== false,
        autoSlideMs: Number(cp.autoSlideMs) || 2500,
        screenshots: cp.screenshots || [],
        tags: cp.tags || ["In Progress", "UE5"],
        lightColor: cp.lightColor || "",
        showLight: cp.showLight !== false,
        downloadLabel: cp.downloadLabel || "Early Build / itch.io",
        downloadUrl: cp.downloadUrl || "",
        devlogLabel: cp.devlogLabel || "Watch Devlog",
        devlogUrl: cp.devlogUrl || "",
        repoUrl: cp.repoUrl || ""
      };

      if (hooks?.selectedSection === "current") cpBanner.classList.add("is-editor-selected");
      cpBanner.addEventListener("click", () => {
        if (hooks?.onSelectSection) {
          hooks.onSelectSection("current");
        } else if (isInteractiveBanner) {
          onOpenProject(currentPayload);
        }
      });
      if (isInteractiveBanner) {
        cpBanner.tabIndex = 0;
        cpBanner.setAttribute("role", "button");
        cpBanner.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenProject(currentPayload);
          }
        });
      }

      panel.appendChild(cpBanner);
    }

    const grid = el("div", "projects-grid");
    const allProjects = Array.isArray(data.projects) ? data.projects : [];
    let dragGridSrcIdx = -1;

    allProjects.forEach((proj, idx) => {
      if (proj.hidden && !hooks?.showHiddenProjects) return;

      const card = el(
        "article",
        `bento-card is-clickable project-card${proj.featured ? " is-featured" : ""}${proj.hidden ? " is-editor-hidden" : ""}`
      );
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Inspect ${proj.title}`);

      const cover = el("div", "project-cover");
      const coverSrc = safeMediaPath(proj.coverImage);
      if (coverSrc && isVideoSource(coverSrc)) {
        const vid = document.createElement("video");
        vid.src = coverSrc;
        vid.autoplay = true;
        vid.loop = true;
        vid.muted = true;
        vid.playsInline = true;
        cover.appendChild(vid);
      } else if (coverSrc) {
        const img = document.createElement("img");
        img.src = coverSrc;
        img.alt = proj.title;
        applyImageFit(img, proj.coverFit, 50);
        cover.appendChild(img);
      } else {
        const placeholder = el("div", "project-cover-placeholder");
        placeholder.appendChild(el("span", "", proj.status || "Unreal Engine 5"));
        placeholder.appendChild(el("strong", "", proj.title));
        cover.appendChild(placeholder);
      }

      if (proj.hidden && hooks?.showHiddenProjects) {
        cover.appendChild(el("span", "project-hidden-badge", "Hidden Live"));
      } else if (proj.featured) {
        cover.appendChild(el("span", "project-featured-badge", "★ Featured"));
      }

      if (hooks?.onMoveProject) {
        const ordBar = el("div", "editor-card-order-bar");
        const grip = el("span", "editor-order-tag", `⋮⋮ #${idx + 1}`);
        grip.title = "Drag card onto another card to reorder";

        const leftBtn = el("button", "editor-order-btn", "←");
        leftBtn.type = "button";
        leftBtn.title = "Move Earlier";
        leftBtn.disabled = idx === 0;
        leftBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          hooks.onMoveProject(idx, idx - 1);
        });

        const rightBtn = el("button", "editor-order-btn", "→");
        rightBtn.type = "button";
        rightBtn.title = "Move Later";
        rightBtn.disabled = idx === allProjects.length - 1;
        rightBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          hooks.onMoveProject(idx, idx + 1);
        });

        ordBar.append(grip, leftBtn, rightBtn);
        cover.appendChild(ordBar);

        card.draggable = true;
        card.addEventListener("dragstart", (e) => {
          dragGridSrcIdx = idx;
          card.classList.add("is-dragging-card");
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", String(idx));
          }
        });
        card.addEventListener("dragend", () => {
          dragGridSrcIdx = -1;
          card.classList.remove("is-dragging-card");
          grid.querySelectorAll(".project-card").forEach((n) => n.classList.remove("is-drag-over"));
        });
        card.addEventListener("dragover", (e) => {
          e.preventDefault();
          if (dragGridSrcIdx >= 0 && dragGridSrcIdx !== idx) {
            card.classList.add("is-drag-over");
          }
        });
        card.addEventListener("dragleave", () => card.classList.remove("is-drag-over"));
        card.addEventListener("drop", (e) => {
          e.preventDefault();
          card.classList.remove("is-drag-over");
          const from = dragGridSrcIdx >= 0 ? dragGridSrcIdx : Number(e.dataTransfer?.getData("text/plain") ?? -1);
          if (from >= 0 && from !== idx) {
            hooks.onMoveProject(from, idx);
          }
        });
      }

      const body = el("div", "project-card-body");
      body.appendChild(el("h2", "card-title", proj.title));
      body.appendChild(el("p", "card-desc", proj.shortDescription || ""));

      const alignLeft = proj.actionsAlign === "left";
      const footer = el("div", `card-footer${alignLeft ? " is-actions-left" : ""}`);
      footer.appendChild(createTagList(proj.tags));
      const actBtn = el("span", "cta-btn", "Open Game →");
      footer.appendChild(actBtn);

      body.appendChild(footer);
      card.append(cover, body);

      if (hooks?.selectedSection === "projects" && hooks?.selectedProjectIdx === idx) {
        card.classList.add("is-editor-selected");
      }

      const open = () => {
        if (hooks?.onSelectSection) {
          hooks.onSelectSection("projects", { projectIdx: idx, openModal: false });
        } else {
          onOpenProject(proj);
        }
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
      grid.appendChild(card);
    });

    panel.appendChild(grid);
    return panel;
  }

  function computeSocialBrandStyles(item) {
    const plat = (item.platform || "default").toLowerCase();
    const isDarkTheme = getTheme() === "dark";
    const def = BRAND_DEFAULTS[plat] || {};
    let color = (item.brandColor || "").trim() || def.color || "#3b82f6";
    const usesAutoMonoDark = isDarkTheme && def.darkColor && (!item.brandColor || item.brandColor.toLowerCase() === def.color.toLowerCase());
    if (usesAutoMonoDark) {
      color = def.darkColor;
    }
    const gradient = (item.brandGradient || "").trim() || def.gradient || "";
    const rgb = hexToRgbTuple(color) || hexToRgbTuple(def.color || "#3b82f6") || { r: 59, g: 130, b: 246 };
    const contrast = isColorDark(color) ? "#ffffff" : "#0b0f17";
    const iconBg = usesAutoMonoDark ? (plat === "github" ? "#161b22" : "#090b10") : (gradient || color);
    const iconFg = usesAutoMonoDark ? "#ffffff" : contrast;
    const iconBorder = usesAutoMonoDark ? "rgba(255, 255, 255, 0.34)" : "transparent";
    return {
      color,
      rgbTuple: `${rgb.r}, ${rgb.g}, ${rgb.b}`,
      gradient,
      contrast,
      iconBg,
      iconFg,
      iconBorder,
      solidIcon: Boolean(def.solidIcon),
      pillBg: gradient ? gradient : `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.14)`,
      pillBorder: gradient ? "transparent" : `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.36)`,
      pillText: gradient ? "#ffffff" : color
    };
  }

  function renderSocials(data, hooks) {
    const panel = el("section", "tab-panel socials-panel");
    panel.setAttribute("role", "tabpanel");

    const grid = el("div", "socials-grid");
    const links = data.socials?.links || [];
    links.forEach((item, idx) => {
      if (item.hidden === true && !hooks?.showHiddenSocials) return;
      const iconKey = (item.platform || "default").toLowerCase();
      const brand = computeSocialBrandStyles(item);

      const linkCard = el(
        "a",
        `bento-card is-clickable social-brand-card${brand.solidIcon ? " has-solid-brand" : ""}${item.hidden ? " is-hidden-social" : ""}`
      );
      linkCard.href = safeUrl(item.url);
      linkCard.target = "_blank";
      linkCard.rel = "noopener noreferrer";
      linkCard.style.setProperty("--brand-color", brand.color);
      linkCard.style.setProperty("--brand-rgb", brand.rgbTuple);
      linkCard.style.setProperty("--brand-contrast", brand.contrast);
      linkCard.style.setProperty("--brand-icon-bg", brand.iconBg);
      linkCard.style.setProperty("--brand-icon-fg", brand.iconFg);
      linkCard.style.setProperty("--brand-icon-border", brand.iconBorder);
      if (brand.gradient) linkCard.style.setProperty("--brand-gradient", brand.gradient);
      if (item.hidden) linkCard.style.opacity = "0.52";

      const top = el("div", "card-top");
      const headLine = el("div", "card-header-line");
      headLine.appendChild(
        iconSpan(PLATFORM_ICONS[iconKey] || PLATFORM_ICONS.default, "social-icon-wrap")
      );
      headLine.appendChild(el("span", "social-handle", item.handle || ""));
      top.appendChild(headLine);
      top.appendChild(el("h2", "card-title", item.hidden ? `${item.name} (Hidden)` : item.name));
      top.appendChild(el("p", "card-desc", item.description || ""));

      const footer = el("div", "card-footer");
      const pills = Array.isArray(item.pills) && item.pills.length
        ? item.pills
        : [iconKey === "github" ? "Code & Repos" : "Connect"];
      footer.appendChild(createTagList(pills, brand));
      footer.appendChild(el("span", "cta-btn", "Open ↗"));

      linkCard.append(top, footer);

      if (hooks?.selectedSection === "socials" && hooks?.selectedSocialIdx === idx) {
        linkCard.classList.add("is-editor-selected");
      }
      if (hooks?.onSelectSection) {
        linkCard.addEventListener("click", (e) => {
          e.preventDefault();
          hooks.onSelectSection("socials", { socialIdx: idx });
        });
      }
      grid.appendChild(linkCard);
    });
    panel.appendChild(grid);

    const contactStrip = el("article", "bento-card contact-strip");
    const left = el("div", "card-top");
    left.appendChild(el("span", "card-eyebrow", "Direct Contact"));
    left.appendChild(el("p", "card-desc", data.socials?.note || ""));

    const actions = el("div", "contact-actions");
    const email = (data.profile?.contactEmail || "ankit@example.com").trim();
    actions.appendChild(el("span", "email-chip", email));

    const copyBtn = el("button", "cta-btn", "Copy Email");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        // ignore
      }
      showToast("Email copied!");
      copyBtn.textContent = "Copied ✓";
      setTimeout(() => {
        copyBtn.textContent = "Copy Email";
      }, 1500);
    });

    const gmailBtn = el("a", "cta-btn is-solid", "Direct Mail ↗");
    gmailBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
    gmailBtn.target = "_blank";
    gmailBtn.rel = "noopener noreferrer";

    actions.append(copyBtn, gmailBtn);
    contactStrip.append(left, actions);
    bindEditTrigger(contactStrip, "socials", { subTab: "contact" }, hooks);
    panel.appendChild(contactStrip);

    return panel;
  }

  /* ========================
     Resume Preview Modal + Lightbox + Project Modal
     ======================== */
  function createResumeModal() {
    const backdrop = el("div", "project-modal-backdrop");
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    document.body.appendChild(backdrop);

    function close() {
      backdrop.classList.remove("is-open");
      backdrop.innerHTML = "";
    }

    function isOpen() {
      return backdrop.classList.contains("is-open");
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) close();
    });

    function open(data) {
      const urls = normalizeResumeUrls(data.profile?.resumeUrl || "", data.profile?.resumePdfDownloadUrl || "");
      if (!urls.previewUrl && !urls.externalUrl) {
        showToast("Resume link is not configured yet.");
        return;
      }

      backdrop.innerHTML = "";
      const modal = el("div", "resume-modal");
      const closeBtn = el("button", "modal-floating-close", "✕");
      closeBtn.type = "button";
      closeBtn.setAttribute("aria-label", "Close Resume Preview");
      closeBtn.addEventListener("click", close);
      modal.appendChild(closeBtn);

      const head = el("div", "resume-modal-head");
      const titleBox = el("div", "card-top");
      titleBox.appendChild(el("span", "card-eyebrow", "Curriculum Vitae"));
      titleBox.appendChild(el("h2", "card-title", `${data.profile?.fullName || data.profile?.displayName || "Ankit"} — Resume`));

      const btns = el("div", "resume-modal-actions");
      if (urls.downloadUrl) {
        const dl = el("a", "cta-btn is-solid", "Download PDF ↓");
        dl.href = urls.downloadUrl;
        dl.setAttribute("download", "Ankit_Yadav_Resume.pdf");
        btns.appendChild(dl);
      }
      if (urls.externalUrl) {
        const ext = el("a", "cta-btn", "Open Original ↗");
        ext.href = urls.externalUrl;
        ext.target = "_blank";
        ext.rel = "noopener noreferrer";
        btns.appendChild(ext);
      }
      head.append(titleBox, btns);

      const frameWrap = el("div", "resume-iframe-wrap");
      const iframe = document.createElement("iframe");
      iframe.src = urls.previewUrl || urls.externalUrl;
      iframe.title = "Resume Preview";
      iframe.loading = "lazy";
      frameWrap.appendChild(iframe);

      modal.append(head, frameWrap);
      backdrop.appendChild(modal);
      backdrop.classList.add("is-open");
      closeBtn.focus();
    }

    return { open, close, isOpen };
  }

  function createLightbox() {
    const backdrop = el("div", "lightbox-backdrop");
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    document.body.appendChild(backdrop);

    let items = [];
    let idx = 0;

    function close() {
      backdrop.classList.remove("is-open");
      backdrop.innerHTML = "";
    }

    function isOpen() {
      return backdrop.classList.contains("is-open");
    }

    function draw() {
      const current = items[idx];
      if (!current) return;
      backdrop.innerHTML = "";

      const closeBtn = el("button", "modal-floating-close", "✕");
      closeBtn.type = "button";
      closeBtn.setAttribute("aria-label", "Close Fullscreen Screenshot");
      closeBtn.addEventListener("click", close);
      backdrop.appendChild(closeBtn);

      const stage = el("div", "lightbox-stage");
      const img = document.createElement("img");
      img.src = current.src;
      img.alt = current.label || "Screenshot";
      stage.appendChild(img);
      backdrop.appendChild(stage);

      const ctrls = el("div", "lightbox-controls");
      if (items.length > 1) {
        const prev = el("button", "cta-btn", "← Prev");
        prev.type = "button";
        prev.addEventListener("click", (e) => {
          e.stopPropagation();
          idx = (idx - 1 + items.length) % items.length;
          draw();
        });
        ctrls.appendChild(prev);
      }
      ctrls.appendChild(el("span", "lightbox-caption", `${current.label} (${idx + 1}/${items.length})`));
      if (items.length > 1) {
        const next = el("button", "cta-btn", "Next →");
        next.type = "button";
        next.addEventListener("click", (e) => {
          e.stopPropagation();
          idx = (idx + 1) % items.length;
          draw();
        });
        ctrls.appendChild(next);
      }
      backdrop.appendChild(ctrls);
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });

    window.addEventListener("keydown", (e) => {
      if (!isOpen()) return;
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
      } else if (e.key === "ArrowRight" && items.length > 1) {
        e.stopPropagation();
        idx = (idx + 1) % items.length;
        draw();
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        e.stopPropagation();
        idx = (idx - 1 + items.length) % items.length;
        draw();
      }
    }, true);

    function open(imageItems, startIndex = 0) {
      items = (imageItems || []).filter((x) => x && x.src);
      if (!items.length) return;
      idx = Math.max(0, Math.min(items.length - 1, startIndex));
      draw();
      backdrop.classList.add("is-open");
    }

    return { open, close, isOpen };
  }

  function createProjectModal(dataRef, containerEl = document.body, lightbox = null) {
    const backdrop = el("div", "project-modal-backdrop");
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    containerEl.appendChild(backdrop);

    let activeSlideHandler = null;
    let autoSlideTimer = null;

    function stopAutoSlide() {
      if (autoSlideTimer) {
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
      }
    }

    function close() {
      stopAutoSlide();
      backdrop.classList.remove("is-open");
      backdrop.innerHTML = "";
      activeSlideHandler = null;
    }

    function isOpen() {
      return backdrop.classList.contains("is-open");
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });

    window.addEventListener("keydown", (e) => {
      if (!isOpen() || lightbox?.isOpen()) return;
      if (e.key === "Escape") {
        close();
      } else if (e.key === "ArrowRight" && activeSlideHandler) {
        stopAutoSlide();
        activeSlideHandler(1);
      } else if (e.key === "ArrowLeft" && activeSlideHandler) {
        stopAutoSlide();
        activeSlideHandler(-1);
      }
    });

    function open(project) {
      stopAutoSlide();
      const rawScreenshots = Array.isArray(project.screenshots)
        ? project.screenshots
        : [project.screenshot1 || "", project.screenshot2 || ""].filter((x) => x !== undefined);

      const normalizedShots = rawScreenshots
        .map((entry, idx) => {
          if (entry && typeof entry === "object") {
            return {
              label: (entry.label || "").trim() || `SS ${idx + 1}`,
              src: safeMediaPath(entry.src || ""),
              fit: entry.fit || null
            };
          }
          return {
            label: `SS ${idx + 1}`,
            src: safeMediaPath(entry || ""),
            fit: null
          };
        })
        .filter((s) => s.src || rawScreenshots.length === 0);

      const mediaItems = [];
      const clipSrc = safeMediaPath(project.clipMedia || "");
      const showClip = project.includeClipSlide === true || Boolean(clipSrc);
      if (showClip) {
        mediaItems.push({
          label: (project.clipLabel || "").trim() || "GIF / 30s Clip",
          src: clipSrc || safeMediaPath(project.coverImage || ""),
          fit: project.coverFit || null,
          isClip: true
        });
      }
      if (normalizedShots.length) {
        mediaItems.push(...normalizedShots);
      } else if (!mediaItems.length) {
        mediaItems.push({ label: "SS 1", src: "", fit: null }, { label: "SS 2", src: "", fit: null });
      }

      let activeIdx = 0;
      let inlineYtId = "";

      backdrop.innerHTML = "";
      const modal = el("div", "project-modal");

      const closeBtn = el("button", "modal-floating-close", "✕");
      closeBtn.type = "button";
      closeBtn.setAttribute("aria-label", "Close Project Details");
      closeBtn.addEventListener("click", close);
      modal.appendChild(closeBtn);

      const body = el("div", "project-modal-body");

      // Left Column: Media Carousel + Epic/Steam Mini Thumbnail Strip + Action Buttons
      const mediaCol = el("div", "project-media-col");
      const stage = el("div", "media-carousel-stage");
      const track = el("div", "media-slide-track");

      const lightboxImages = mediaItems
        .filter((m) => m.src && !isVideoSource(m.src))
        .map((m) => ({ src: m.src, label: m.label }));

      mediaItems.forEach((m) => {
        const slide = el("div", "media-slide-item");
        if (m.src && isVideoSource(m.src)) {
          const video = document.createElement("video");
          video.src = m.src;
          video.controls = true;
          video.autoplay = true;
          video.loop = true;
          video.muted = true;
          video.playsInline = true;
          slide.appendChild(video);
        } else if (m.src) {
          slide.classList.add("is-zoomable");
          const img = document.createElement("img");
          img.src = m.src;
          img.alt = `${project.title} — ${m.label}`;
          applyImageFit(img, m.fit, 50);
          slide.appendChild(img);
          slide.appendChild(el("span", "media-zoom-hint", "Click to Zoom"));
          slide.addEventListener("click", () => {
            stopAutoSlide();
            const lbIdx = lightboxImages.findIndex((x) => x.src === m.src);
            if (lightbox && lbIdx !== -1) {
              lightbox.open(lightboxImages, lbIdx);
            }
          });
        } else {
          const empty = el("div", "media-empty-state");
          empty.appendChild(el("strong", "", `${project.title} — ${m.label}`));
          empty.appendChild(el("span", "", "Upload your screenshot or clip from Studio Editor."));
          slide.appendChild(empty);
        }
        track.appendChild(slide);
      });
      stage.appendChild(track);

      const inlineBar = el("div", "inline-devlog-bar");
      inlineBar.hidden = true;

      const thumbStrip = el("div", "media-thumb-strip");
      thumbStrip.setAttribute("aria-label", "Screenshot Thumbnail Previews");
      const thumbCards = [];

      function syncActiveThumb() {
        thumbCards.forEach((card, i) => {
          const isAct = !inlineYtId && i === activeIdx;
          card.classList.toggle("is-active", isAct);
          if (isAct && thumbStrip.clientWidth > 0) {
            const targetLeft = card.offsetLeft - (thumbStrip.clientWidth - card.offsetWidth) / 2;
            thumbStrip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
          }
        });
      }

      function exitInlineVideo() {
        if (!inlineYtId) return;
        inlineYtId = "";
        inlineBar.hidden = true;
        inlineBar.innerHTML = "";
        stage.innerHTML = "";
        stage.appendChild(track);
        syncActiveThumb();
      }

      function goToSlide(nextIdx) {
        exitInlineVideo();
        activeIdx = (nextIdx + mediaItems.length) % mediaItems.length;
        track.style.transform = `translateX(-${activeIdx * 100}%)`;
        syncActiveThumb();
      }

      activeSlideHandler = (delta) => {
        soundEngine.playClick();
        goToSlide(activeIdx + delta);
      };

      mediaItems.forEach((m, idx) => {
        const thumbBtn = el("button", `media-thumb-card${idx === 0 ? " is-active" : ""}`);
        thumbBtn.type = "button";
        thumbBtn.title = m.label;
        thumbBtn.setAttribute("aria-label", m.label);
        if (m.src && isVideoSource(m.src)) {
          const v = document.createElement("video");
          v.src = m.src;
          v.muted = true;
          v.playsInline = true;
          thumbBtn.append(v, el("span", "media-thumb-play", "▶"));
        } else if (m.src) {
          const im = document.createElement("img");
          im.src = m.src;
          im.alt = m.label;
          applyImageFit(im, m.fit, 50);
          thumbBtn.appendChild(im);
          if (m.isClip) thumbBtn.appendChild(el("span", "media-thumb-play", "▶"));
        } else {
          thumbBtn.appendChild(el("span", "media-thumb-fallback", m.label));
        }

        thumbBtn.addEventListener("click", () => {
          stopAutoSlide();
          soundEngine.playClick();
          goToSlide(idx);
        });
        thumbCards.push(thumbBtn);
        thumbStrip.appendChild(thumbBtn);
      });
      syncActiveThumb();

      // Start Smart Zero-Clutter Auto-Slide if enabled and >= 2 slides
      if (project.autoSlide !== false && mediaItems.length > 1) {
        const ms = Math.max(1200, Number(project.autoSlideMs) || 2500);
        autoSlideTimer = setInterval(() => {
          if (!isOpen() || lightbox?.isOpen() || inlineYtId) return;
          goToSlide(activeIdx + 1);
        }, ms);
      }

      // Action Buttons (Auto-hide if URL is empty!)
      const downloadRow = el("div", "project-download-row");
      const dlHref = safeUrl(project.downloadUrl || "");
      if (dlHref !== "#") {
        const dlBtn = el("a", "cta-download-red", `${project.downloadLabel || "Download on itch.io"} ↗`);
        dlBtn.href = dlHref;
        dlBtn.target = "_blank";
        dlBtn.rel = "noopener noreferrer";
        downloadRow.appendChild(dlBtn);
      }

      const devlogHref = safeUrl(project.devlogUrl || "");
      if (devlogHref !== "#") {
        const ytId = parseYouTubeVideoId(devlogHref);
        if (ytId) {
          const devBtn = el("button", "cta-devlog-blue", `${project.devlogLabel || "Watch Devlog"} ▶`);
          devBtn.type = "button";
          devBtn.addEventListener("click", () => {
            stopAutoSlide();
            if (inlineYtId === ytId) {
              exitInlineVideo();
              return;
            }
            inlineYtId = ytId;
            stage.innerHTML = "";
            const slideWrap = el("div", "media-slide-item");
            const iframe = document.createElement("iframe");
            iframe.className = "media-video-embed";
            iframe.referrerPolicy = "strict-origin-when-cross-origin";
            iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
            const originParam =
              window.location.origin && window.location.origin.startsWith("http")
                ? `&origin=${encodeURIComponent(window.location.origin)}`
                : "";
            iframe.src = `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0${originParam}`;
            iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
            iframe.allowFullscreen = true;
            slideWrap.appendChild(iframe);
            stage.appendChild(slideWrap);

            inlineBar.innerHTML = "";
            inlineBar.appendChild(el("span", "", "Playing Devlog Preview inside Portfolio"));
            const barActs = el("div", "inline-devlog-actions");
            const extYt = el("a", "cta-btn", "Open on YouTube ↗");
            extYt.href = devlogHref;
            extYt.target = "_blank";
            extYt.rel = "noopener noreferrer";
            const backSs = el("button", "cta-btn", "Back to Screenshots");
            backSs.type = "button";
            backSs.addEventListener("click", exitInlineVideo);
            barActs.append(extYt, backSs);
            inlineBar.appendChild(barActs);
            inlineBar.hidden = false;
            syncActiveThumb();
          });
          downloadRow.appendChild(devBtn);
        } else {
          const devBtn = el("a", "cta-devlog-blue", `${project.devlogLabel || "Watch Devlog"} ↗`);
          devBtn.href = devlogHref;
          devBtn.target = "_blank";
          devBtn.rel = "noopener noreferrer";
          downloadRow.appendChild(devBtn);
        }
      }

      const repoHref = safeUrl(project.repoUrl || "");
      if (repoHref !== "#") {
        const repoBtn = el("a", "cta-github-black", "View Code in GitHub ↗");
        repoBtn.href = repoHref;
        repoBtn.target = "_blank";
        repoBtn.rel = "noopener noreferrer";
        downloadRow.appendChild(repoBtn);
      }

      mediaCol.append(stage, inlineBar, thumbStrip);
      if (downloadRow.childElementCount > 0) mediaCol.appendChild(downloadRow);

      // Right Column: Title + Chips + QA Strip + Highlights
      const detailCol = el("div", "project-detail-col");
      const detailHeader = el("div", "project-detail-header");

      if (project.isCurrentProject) {
        const topLine = el("div", "cp-title-line");
        if (project.showLight !== false) {
          const dot = el("span", "live-yellow-dot");
          applyLiveDotStyle(dot, project);
          topLine.appendChild(dot);
        }
        topLine.appendChild(el("span", "card-eyebrow", project.status || "Active Development"));
        detailHeader.appendChild(topLine);
      } else if (project.status) {
        detailHeader.appendChild(el("span", "card-eyebrow", project.status));
      }

      detailHeader.appendChild(el("h2", "project-detail-title", project.title));

      const metaChips = el("div", "project-meta-chips");
      if (project.engine) metaChips.appendChild(el("span", "meta-chip", `Engine: ${project.engine}`));
      if (project.language) metaChips.appendChild(el("span", "meta-chip", `Code: ${project.language}`));
      if (project.role) metaChips.appendChild(el("span", "meta-chip", `Role: ${project.role}`));
      if (metaChips.childElementCount) detailHeader.appendChild(metaChips);
      detailHeader.appendChild(createTagList(project.tags));

      const detailScroll = el("div", "project-detail-scroll");

      if (project.isCurrentProject) {
        const pct = clampProgress(project.progress);
        const pBox = el("div", "modal-progress-box");
        const pHead = el("div", "cp-progress-head");
        pHead.appendChild(el("span", "", "Current Milestone Progress"));
        pHead.appendChild(el("span", "", `${pct}% Complete`));
        const pTrack = el("div", "progress-track");
        const pFill = el("div", "progress-fill");
        pFill.style.width = `${pct}%`;
        pTrack.appendChild(pFill);
        pBox.append(pHead, pTrack);
        detailScroll.appendChild(pBox);
      }

      // Optional 3-Tag Technical QA & Performance Strip
      const qaItems = (Array.isArray(project.qaMetrics) ? project.qaMetrics : []).filter((q) => String(q || "").trim());
      if (qaItems.length) {
        const qaStrip = el("div", "qa-strip");
        qaItems.forEach((q) => qaStrip.appendChild(el("div", "qa-chip", q)));
        detailScroll.appendChild(qaStrip);
      }

      detailScroll.appendChild(el("p", "project-full-copy", project.fullDescription || project.shortDescription || ""));

      if (Array.isArray(project.highlights) && project.highlights.length) {
        detailScroll.appendChild(
          el("span", "card-eyebrow", project.isCurrentProject ? "Upcoming Features" : "Key Highlights")
        );
        const ul = el("ul", "project-highlights");
        project.highlights.forEach((h) => ul.appendChild(el("li", "", h)));
        detailScroll.appendChild(ul);
      }

      detailCol.append(detailHeader, detailScroll);
      body.append(mediaCol, detailCol);
      modal.appendChild(body);
      backdrop.appendChild(modal);
      backdrop.classList.add("is-open");
      closeBtn.focus();
    }

    return { open, close, isOpen };
  }

  /* ========================
     Shared Render Core (Used by both index.html and Studio Editor)
     ======================== */
  function renderIntoShell(shell, data, activeTab, callbacks, hooks = null) {
    applyThemeConfig(data);
    applySeoMeta(data);

    shell.innerHTML = "";
    const topNav = buildTopNav(
      data,
      activeTab,
      callbacks.onSelectTab,
      callbacks.onToggleTheme,
      callbacks.onToggleSound,
      hooks
    );

    const stage = el("main", "bento-stage");
    if (activeTab === "home") {
      stage.appendChild(renderHome(data, callbacks.onSelectTab, callbacks.onOpenResume, hooks));
    } else if (activeTab === "about") {
      stage.appendChild(renderAbout(data, callbacks.onSelectTab, callbacks.onOpenResume, hooks));
    } else if (activeTab === "projects") {
      stage.appendChild(renderProjects(data, callbacks.onOpenProject, hooks));
    } else {
      stage.appendChild(renderSocials(data, hooks));
    }

    shell.append(topNav, stage);
  }

  function loadPortfolioData() {
    const script = document.getElementById("portfolio-data");
    if (!script) return null;
    try {
      return JSON.parse(script.textContent);
    } catch (err) {
      console.error("Failed to parse portfolio data:", err);
      return null;
    }
  }

  let studioLoading = false;
  function launchStudioEditor(initialData) {
    if (window.__STUDIO_ACTIVE__) return;
    if (typeof window.__BOOT_STUDIO_EDITOR__ === "function") {
      window.__BOOT_STUDIO_EDITOR__(initialData);
      return;
    }
    if (studioLoading) return;
    studioLoading = true;
    const s = document.createElement("script");
    s.src = "studio-editor.js";
    s.onload = () => {
      studioLoading = false;
      if (typeof window.__BOOT_STUDIO_EDITOR__ === "function") {
        window.__BOOT_STUDIO_EDITOR__(initialData);
      }
    };
    s.onerror = () => {
      studioLoading = false;
      showToast("Studio editor script (studio-editor.js) not found.");
    };
    document.body.appendChild(s);
  }

  window.__PORTFOLIO_APP__ = {
    BRAND_DEFAULTS,
    getTheme,
    applyTheme,
    applyThemeConfig,
    applySeoMeta,
    renderIntoShell,
    createProjectModal,
    createResumeModal,
    createLightbox,
    soundEngine,
    bindGlobalSoundEvents,
    showToast,
    safeMediaPath,
    safeUrl,
    normalizeResumeUrls,
    loadPortfolioData,
    getTabs
  };

  function bootLiveApp() {
    const data = loadPortfolioData();
    if (window.__FORCE_STUDIO_EDITOR__) {
      launchStudioEditor(data);
      return;
    }

    const shell = document.getElementById("portfolio-shell");
    if (!shell || !data) return;

    bindGlobalSoundEvents();
    const lightbox = createLightbox();
    const projectModal = createProjectModal(data, document.body, lightbox);
    const resumeModal = createResumeModal();
    const tabs = getTabs(data);
    let activeTab = getInitialTab(tabs);

    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      mq.addEventListener("change", (e) => {
        try {
          if (!localStorage.getItem(THEME_KEY)) {
            applyTheme(e.matches ? "dark" : "light", false);
            draw(false);
          }
        } catch {
          // ignore
        }
      });
    }

    function selectTab(nextTab, focusBtn = false) {
      if (nextTab === activeTab) return;
      activeTab = nextTab;
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", `#${nextTab}`);
      }
      draw(focusBtn);
    }

    window.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target && e.target.tagName) || "";
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || e.target?.isContentEditable) return;
      if (projectModal.isOpen() || resumeModal.isOpen() || lightbox.isOpen() || window.__STUDIO_ACTIVE__) return;

      const idx = ["1", "2", "3", "4"].indexOf(e.key);
      if (idx !== -1 && tabs[idx]) {
        e.preventDefault();
        soundEngine.playClick();
        selectTab(tabs[idx].id, false);
      }
    });

    function draw(focusTabButton = false) {
      renderIntoShell(
        shell,
        data,
        activeTab,
        {
          onSelectTab: (next) => selectTab(next, true),
          onToggleTheme: () => {
            const nextTheme = getTheme() === "light" ? "dark" : "light";
            applyTheme(nextTheme, true);
            draw(false);
          },
          onToggleSound: () => {
            soundEngine.toggle();
            draw(false);
          },
          onOpenResume: () => resumeModal.open(data),
          onOpenProject: (proj) => projectModal.open(proj)
        }
      );

      if (focusTabButton) {
        const activeBtn = shell.querySelector(`.tab-btn[data-tab="${activeTab}"]`);
        if (activeBtn) activeBtn.focus();
      }
    }

    window.addEventListener("hashchange", () => {
      const next = getInitialTab(getTabs(data));
      if (next !== activeTab) {
        activeTab = next;
        draw(false);
      }
    });

    draw(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootLiveApp);
  } else {
    bootLiveApp();
  }
})();
