// Cupertino theme script.
//
// Loaded by Spicetify (inject_theme_js = 1) for a local install, or by
// Marketplace through the manifest's "include" for a Marketplace install.
//
// It only runs while Cupertino's CSS is loaded (the CSS defines
// --cupertino-theme). If you switch to another theme without reloading,
// it removes everything it added. It does only what CSS cannot:
//   * adds Home / Browse / custom-app links to the top of the sidebar and
//     highlights the current page (navigation uses Spotify's own router);
//   * shows "Search" as the search placeholder;
//   * measures the space the top bar has and, when it is too narrow for the
//     player, moves the player to a bar at the bottom of the window;
//   * keeps the player clear of Spotify's own top-right buttons;
//   * flags a collapsed sidebar for the CSS.
(function cupertinoTheme() {
  "use strict";

  if (window.__cupertinoTheme) return; // never run twice (local + Marketplace)
  window.__cupertinoTheme = true;

  const NAV_ID = "cupertino-nav";
  const CLASSES = {
    navReady: "cupertino-nav-ready",
    collapsed: "cupertino-sidebar-collapsed",
    bottom: "cupertino-player-bottom",
  };
  // The player needs roughly this much width in the top bar to show every
  // control (transport, LCD, volume, lyrics, queue, devices, extension buttons)
  const PLAYER_MIN_WIDTH = 700;
  const HYSTERESIS = 24;

  const ICONS = {
    home:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9v10.2c0 .7.5 1.2 1.2 1.2h3.8v-6h3v6h3.8c.7 0 1.2-.5 1.2-1.2V9"/></svg>',
    browse:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="3.8" y="3.8" width="7" height="7" rx="1.8"/><rect x="13.2" y="3.8" width="7" height="7" rx="1.8"/><rect x="3.8" y="13.2" width="7" height="7" rx="1.8"/><rect x="13.2" y="13.2" width="7" height="7" rx="1.8"/></svg>',
    marketplace:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.1 11.1c-.1.8-.8 1.4-1.6 1.4H7.7c-.8 0-1.5-.6-1.6-1.4L5 8Z"/><path d="M8.8 10.5V7.2a3.2 3.2 0 0 1 6.4 0v3.3"/></svg>',
    lyrics:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 5.5h15v10h-8l-4.5 3.5v-3.5H4.5z"/><path d="M8 9.5h8M8 12.5h5"/></svg>',
    app:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 12h6M12 9v6" stroke-linecap="round"/></svg>',
  };
  const APP_NAMES = {
    marketplace: ["Marketplace", "marketplace"],
    "lyrics-plus": ["Lyrics", "lyrics"],
    "new-releases": ["New Releases", "app"],
    reddit: ["Reddit", "app"],
  };

  const $ = (sel) => document.querySelector(sel);
  const html = document.documentElement;
  let active = false;
  let cleanups = [];

  function cssActive() {
    return getComputedStyle(html).getPropertyValue("--cupertino-theme").trim() === "1";
  }

  // ---------- sidebar navigation ----------------------------------------
  function titleCase(id) {
    return id.replace(/[-_]+/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  function buildGroups() {
    const groups = [
      {
        label: "Spotify",
        items: [
          { text: "Home", icon: "home", path: "/", match: (p) => p === "/" || p === "" },
          { text: "Browse", icon: "browse", path: "/search", match: (p) => p.startsWith("/search") || p.startsWith("/genre") },
        ],
      },
    ];
    const apps = ((Spicetify.Config && Spicetify.Config.custom_apps) || []).filter(Boolean);
    const items = apps.map((id) => {
      const known = APP_NAMES[id] || [titleCase(id), "app"];
      return { text: known[0], icon: known[1], path: "/" + id, match: (p) => p === "/" + id || p.startsWith("/" + id + "/") };
    });
    if (items.length) groups.push({ label: "Apps", items });
    return groups;
  }

  function renderNav() {
    const nav = document.createElement("div");
    nav.id = NAV_ID;
    nav.className = "cupertino-nav";
    nav.setAttribute("role", "navigation");
    nav.setAttribute("aria-label", "Cupertino");
    for (const group of buildGroups()) {
      const label = document.createElement("div");
      label.className = "cupertino-nav__label";
      label.textContent = group.label;
      nav.appendChild(label);
      for (const item of group.items) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cupertino-nav__item";
        btn.dataset.path = item.path;
        btn.title = item.text;
        btn.innerHTML =
          '<span class="cupertino-nav__icon">' + (ICONS[item.icon] || ICONS.app) + "</span>" +
          '<span class="cupertino-nav__text"></span>';
        btn.querySelector(".cupertino-nav__text").textContent = item.text;
        btn.addEventListener("click", () => Spicetify.Platform.History.push(item.path));
        btn._cupMatch = item.match;
        nav.appendChild(btn);
      }
    }
    return nav;
  }

  function updateActiveItem() {
    const nav = document.getElementById(NAV_ID);
    if (!nav) return;
    let path = "/";
    try {
      path = Spicetify.Platform.History.location.pathname || "/";
    } catch (e) {}
    nav.querySelectorAll(".cupertino-nav__item").forEach((btn) => {
      if (btn._cupMatch && btn._cupMatch(path)) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
  }

  function mountNav() {
    const bar = $(".Root__nav-bar");
    const mainNav = bar && bar.querySelector(":scope > nav");
    if (!bar || !mainNav) return;
    let nav = document.getElementById(NAV_ID);
    if (!nav || nav.parentElement !== bar) {
      if (nav) nav.remove();
      nav = renderNav();
      bar.insertBefore(nav, mainNav);
    }
    html.classList.add(CLASSES.navReady);
    updateActiveItem();
  }

  // ---------- search placeholder ----------------------------------------
  function fixPlaceholder() {
    const input = $(".Root__globalNav .main-topBar-searchBar");
    if (!input || !input.hasAttribute("placeholder")) return;
    const current = input.getAttribute("placeholder");
    if (current !== "Search") {
      input.dataset.cupertinoPlaceholder = current;
      input.setAttribute("placeholder", "Search");
    }
  }
  function restorePlaceholder() {
    const input = $(".Root__globalNav .main-topBar-searchBar");
    if (input && input.dataset.cupertinoPlaceholder) {
      input.setAttribute("placeholder", input.dataset.cupertinoPlaceholder);
      delete input.dataset.cupertinoPlaceholder;
    }
  }

  // ---------- layout measurements ----------------------------------------
  let measureQueued = false;
  function measure() {
    if (measureQueued) return;
    measureQueued = true;
    requestAnimationFrame(() => {
      measureQueued = false;
      if (!active) return;
      const root = $(".Root__top-container");
      const bar = $(".Root__nav-bar");
      const right = $(".Root__globalNav .main-globalNav-contentRight");
      if (!root) return;

      const navWidth = bar ? bar.getBoundingClientRect().width : 0;
      html.classList.toggle(CLASSES.collapsed, navWidth > 0 && navWidth < 120);

      // keep the player clear of Spotify's own buttons + the caption buttons
      const rightWidth = right ? Math.ceil(right.getBoundingClientRect().width) : 290;
      root.style.setProperty("--cup-reserve-right", rightWidth + 12 + "px");

      // width the player would get in the top bar
      const reserveLeft = parseFloat(getComputedStyle(root).getPropertyValue("--cup-reserve-left")) || 96;
      const available = root.getBoundingClientRect().width - navWidth - reserveLeft - rightWidth - 12;
      const isBottom = html.classList.contains(CLASSES.bottom);
      if (!isBottom && available < PLAYER_MIN_WIDTH) html.classList.add(CLASSES.bottom);
      else if (isBottom && available > PLAYER_MIN_WIDTH + HYSTERESIS) html.classList.remove(CLASSES.bottom);
    });
  }

  // ---------- lifecycle ---------------------------------------------------
  function activate() {
    if (active) return;
    active = true;
    mountNav();
    fixPlaceholder();
    measure();

    const unlisten = Spicetify.Platform.History.listen(updateActiveItem);
    cleanups.push(() => typeof unlisten === "function" && unlisten());

    // Spotify may rebuild the sidebar or top bar; restore what we added
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (!active) return;
        const nav = document.getElementById(NAV_ID);
        if (!nav || nav.parentElement !== $(".Root__nav-bar")) mountNav();
        fixPlaceholder();
        measure();
      });
    });
    const root = $(".Root__top-container") || document.body;
    mo.observe(root, { childList: true });
    const bar = $(".Root__nav-bar");
    if (bar) mo.observe(bar, { childList: true, attributes: true, attributeFilter: ["style"] });
    const gnav = $(".Root__globalNav");
    if (gnav) mo.observe(gnav, { subtree: true, childList: true, attributes: true, attributeFilter: ["placeholder", "class"] });
    cleanups.push(() => mo.disconnect());

    const ro = new ResizeObserver(measure);
    [root, bar, $(".Root__globalNav .main-globalNav-contentRight")].forEach((el) => el && ro.observe(el));
    cleanups.push(() => ro.disconnect());
    window.addEventListener("resize", measure);
    cleanups.push(() => window.removeEventListener("resize", measure));
  }

  function deactivate() {
    if (!active) return;
    active = false;
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch (e) {}
    });
    cleanups = [];
    const nav = document.getElementById(NAV_ID);
    if (nav) nav.remove();
    Object.values(CLASSES).forEach((cls) => html.classList.remove(cls));
    const root = $(".Root__top-container");
    if (root) root.style.removeProperty("--cup-reserve-right");
    restorePlaceholder();
  }

  // Watch for the theme's CSS appearing or disappearing (theme switches
  // through Marketplace swap <style> elements without a full reload).
  function sync() {
    if (cssActive()) activate();
    else deactivate();
  }

  (function waitForSpotify(tries) {
    const ready =
      window.Spicetify &&
      Spicetify.Platform &&
      Spicetify.Platform.History &&
      document.querySelector(".Root__nav-bar > nav") &&
      document.querySelector(".Root__top-container");
    if (!ready) {
      if (tries < 240) setTimeout(() => waitForSpotify(tries + 1), 250); // up to ~60 s
      return;
    }
    try {
      sync();
      const styleWatcher = new MutationObserver(sync);
      styleWatcher.observe(document.head, { childList: true });
      styleWatcher.observe(document.body, { childList: true });
      setInterval(sync, 3000); // cheap safety net for stylesheet swaps
    } catch (e) {
      console.error("[Cupertino] theme script failed; Spotify's own navigation stays available", e);
      deactivate();
    }
  })(0);
})();
