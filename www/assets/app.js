
(() => {
  "use strict";

  const STORAGE = {
    saved: "lab_saved_posts_v1",
    recent: "lab_recent_posts_v1",
    prefs: "lab_preferences_v1",
    cache: "lab_posts_cache_v1",
    analytics: "lab_mobile_events_v1",
    onboarding: "lab_onboarding_seen_v1"
  };

  const icons = {
    home: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>`,
    discover: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z"/></svg>`,
    search: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>`,
    bookmark: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>`,
    bookmarkFill: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v19l-6-4-6 4V3Z"/></svg>`,
    more: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>`,
    back: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    share: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.7 6.8-4.4M8.6 13.3l6.8 4.4"/></svg>`,
    external: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="m10 14 11-11"/><path d="M18 13v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h7"/></svg>`,
    chevron: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg>`,
    newspaper: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h4M8 16h8M15 12h1"/></svg>`,
    mail: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    heart: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg>`,
    megaphone: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3Z"/><path d="m7 14 1.5 6h4L11 15"/></svg>`,
    pin: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
    calendar: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,
    instagram: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    settings: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21h-4v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3v-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.5V3h4v.1A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>`
  };

  const categories = [
    { id: "latest", label: "Latest", aliases: [] , deck: "Everything happening now.", mark:"+"},
    { id: "california", label: "California", aliases: ["california", "los angeles", "long beach", "west hollywood"], deck: "Local news across Southern California.", mark:"CA"},
    { id: "national", label: "National", aliases: ["national", "u.s.", "us news", "united states"], deck: "LGBTQ news from across the country.", mark:"US"},
    { id: "world", label: "World", aliases: ["world", "international"], deck: "Global LGBTQ reporting and perspective.", mark:"W"},
    { id: "politics", label: "Politics", aliases: ["politics", "political"], deck: "Policy, elections and public life.", mark:"P"},
    { id: "commentary", label: "Commentary", aliases: ["commentary", "opinion", "viewpoint"], deck: "Ideas, essays and community voices.", mark:"C"},
    { id: "arts", label: "Arts + Entertainment", aliases: ["arts & entertainment", "arts and entertainment", "a&e", "movies", "music", "television", "theater", "books", "dining"], deck: "Queer culture on screen, stage and everywhere else.", mark:"A"},
    { id: "events", label: "Events", aliases: ["events", "calendar"], deck: "What is happening around Los Angeles.", mark:"LA"}
  ];

  const fallbackPosts = [
    {
      id: 910001,
      title: "Here’s Your Palm Springs Weekend: Jul 24–26, 2026",
      excerpt: "A curated guide to queer events, culture and things to do across the desert this weekend.",
      content: `<p>This preview card demonstrates how a live Los Angeles Blade article will read inside the mobile app.</p><p>When the WordPress feed is available, the full story body, author, category and featured image load automatically. The reader can save, share or open the original article at any time.</p>`,
      date: "2026-07-24T10:00:00",
      author: "LA Blade x Gay Desert Guide",
      url: "https://www.losangelesblade.com/",
      image: null,
      categories: ["California", "Events"]
    },
    {
      id: 910002,
      title: "West Hollywood flooded, LADWP and the City respond",
      excerpt: "Officials respond after flooding affects West Hollywood residents and businesses.",
      content: `<p>This is a V1 fallback preview. Live content replaces this text whenever the Blade WordPress API responds.</p>`,
      date: "2026-07-30T14:00:00",
      author: "LA Blade Digital Staff",
      url: "https://www.losangelesblade.com/",
      image: null,
      categories: ["California", "West Hollywood"]
    },
    {
      id: 910003,
      title: "White House orders warning signs at Smithsonian over gender identity exhibits",
      excerpt: "The latest national development affecting LGBTQ representation and public institutions.",
      content: `<p>The live app displays the complete published article here, using a clean and adjustable reading layout.</p>`,
      date: "2026-07-30T09:30:00",
      author: "Blade Staff",
      url: "https://www.losangelesblade.com/",
      image: null,
      categories: ["National", "Politics"]
    },
    {
      id: 910004,
      title: "Madonna to perform at World Pride in Amsterdam",
      excerpt: "The global pop icon is set to join the World Pride celebration in Amsterdam.",
      content: `<p>Entertainment and world-news stories can be filtered, bookmarked and shared from the app.</p>`,
      date: "2026-07-29T12:15:00",
      author: "Blade Entertainment",
      url: "https://www.losangelesblade.com/",
      image: null,
      categories: ["World", "Arts & Entertainment", "Music"]
    },
    {
      id: 910005,
      title: "From the desk of Equality California: the top political news",
      excerpt: "A roundup of political developments affecting LGBTQ Californians.",
      content: `<p>Section feeds make it easy for readers to jump directly into the reporting they care about.</p>`,
      date: "2026-07-28T08:20:00",
      author: "Equality California",
      url: "https://www.losangelesblade.com/",
      image: null,
      categories: ["California", "Politics"]
    },
    {
      id: 910006,
      title: "‘Heartstopper Forever’ delivers satisfying conclusion",
      excerpt: "The beloved queer story closes its chapter with heart, humor and a satisfying farewell.",
      content: `<p>Arts and entertainment coverage gets a visually rich home built for phone screens.</p>`,
      date: "2026-07-27T17:10:00",
      author: "John Paul King",
      url: "https://www.losangelesblade.com/",
      image: null,
      categories: ["Arts & Entertainment", "Television"]
    },
    {
      id: 910007,
      title: "When a church fears the rainbow",
      excerpt: "A commentary on faith, public life and the continued fight for LGBTQ dignity.",
      content: `<p>Commentary is clearly labeled and separated from straight-news reporting throughout the app.</p>`,
      date: "2026-07-26T11:00:00",
      author: "Blade Commentary",
      url: "https://www.losangelesblade.com/",
      image: null,
      categories: ["Commentary"]
    },
    {
      id: 910008,
      title: "Mamma Mia! brings found family — and sequins — to the Ahmanson",
      excerpt: "A joyful theatrical celebration of chosen family arrives in Los Angeles.",
      content: `<p>Event and entertainment stories are surfaced in Discover and can also appear in the main feed.</p>`,
      date: "2026-07-25T13:45:00",
      author: "LA Blade Arts Desk",
      url: "https://www.losangelesblade.com/",
      image: null,
      categories: ["Arts & Entertainment", "Theater", "Events"]
    },
    {
      id: 910009,
      title: "Todd Gloria elected US Conference of Mayors president",
      excerpt: "San Diego’s mayor takes on a national leadership role among American cities.",
      content: `<p>Local and regional reporting can be filtered by category and discovered through search.</p>`,
      date: "2026-07-24T09:05:00",
      author: "LA Blade Digital Staff",
      url: "https://www.losangelesblade.com/",
      image: null,
      categories: ["California", "Politics"]
    },
    {
      id: 910010,
      title: "The 2026 Gayming Awards gives LGBTQ+ gamers the spotlight",
      excerpt: "The annual awards celebrate queer talent and representation across the gaming industry.",
      content: `<p>This story is included as a fallback demonstration until live content loads.</p>`,
      date: "2026-07-23T18:30:00",
      author: "Blade Arts Desk",
      url: "https://www.losangelesblade.com/",
      image: null,
      categories: ["Arts & Entertainment"]
    }
  ];

  const state = {
    config: null,
    posts: [],
    source: "loading",
    route: { page: "home", param: null },
    searchQuery: "",
    savedIds: new Set(readJson(STORAGE.saved, [])),
    recentIds: readJson(STORAGE.recent, []),
    prefs: Object.assign({ theme: "system", textSize: "medium", reduceMotion: false }, readJson(STORAGE.prefs, {})),
    loading: true,
    adObserver: null
  };

  const $app = document.getElementById("app");
  const $toast = document.getElementById("toast");

  function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }

  function writeJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
  }

  function escapeHtml(value = "") {
    return String(value).replace(/[&<>'"]/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "'":"&#039;", '"':"&quot;" }[char]));
  }

  function decodeHtml(value = "") {
    const el = document.createElement("textarea");
    el.innerHTML = value;
    return el.value;
  }

  function stripHtml(value = "") {
    const doc = new DOMParser().parseFromString(value, "text/html");
    return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
  }

  function sanitizeArticle(html = "") {
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll("script,style,iframe,object,embed,form,input,button,textarea,select,link,meta,noscript").forEach(el => el.remove());
    doc.querySelectorAll("*").forEach(el => {
      [...el.attributes].forEach(attr => {
        const n = attr.name.toLowerCase();
        const v = String(attr.value || "").trim().toLowerCase();
        if (n.startsWith("on") || n === "srcdoc" || ((n === "href" || n === "src") && v.startsWith("javascript:"))) el.removeAttribute(attr.name);
      });
      if (el.tagName === "A") {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
      if (el.tagName === "IMG") {
        el.setAttribute("loading", "lazy");
        el.setAttribute("decoding", "async");
      }
    });
    return doc.body.innerHTML;
  }

  function formatDate(dateString) {
    try {
      return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(dateString));
    } catch { return ""; }
  }

  function timeAgo(dateString) {
    const date = new Date(dateString);
    const diff = Date.now() - date.getTime();
    if (!Number.isFinite(diff)) return "";
    const hours = Math.max(0, Math.round(diff / 3600000));
    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    const days = Math.round(hours / 24);
    if (days < 7) return `${days}d ago`;
    return formatDate(dateString);
  }

  function normalizeWpPost(post) {
    const embedded = post._embedded || {};
    const media = embedded["wp:featuredmedia"]?.[0];
    const terms = (embedded["wp:term"] || []).flat();
    const image = media?.media_details?.sizes?.medium_large?.source_url || media?.media_details?.sizes?.large?.source_url || media?.source_url || null;
    return {
      id: Number(post.id),
      title: decodeHtml(post.title?.rendered || "Untitled"),
      excerpt: stripHtml(post.excerpt?.rendered || ""),
      content: sanitizeArticle(post.content?.rendered || ""),
      date: post.date || post.modified || new Date().toISOString(),
      author: embedded.author?.[0]?.name || "Los Angeles Blade",
      url: post.link || state.config.siteUrl,
      image,
      imageAlt: media?.alt_text || decodeHtml(post.title?.rendered || ""),
      categories: terms.map(term => decodeHtml(term.name)).filter(Boolean)
    };
  }

  async function fetchWithTimeout(url, timeout = 9000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } finally { clearTimeout(id); }
  }

  async function loadConfig() {
    const fallback = {
      appName: "Los Angeles Blade",
      siteUrl: "https://www.losangelesblade.com",
      wordpressApi: "https://www.losangelesblade.com/wp-json/wp/v2",
      showDemoAds: true,
      adPlacements: []
    };
    try {
      state.config = Object.assign(fallback, await fetchWithTimeout("./app-config.json", 3000));
    } catch { state.config = fallback; }
  }

  async function loadPosts(force = false) {
    state.loading = true;
    render();
    if (new URLSearchParams(location.search).get("demo") === "1") {
      state.posts = fallbackPosts;
      state.source = "demo";
      state.loading = false;
      render();
      return;
    }
    const cache = readJson(STORAGE.cache, null);
    if (!force && cache?.posts?.length && Date.now() - cache.time < 10 * 60 * 1000) {
      state.posts = cache.posts;
      state.source = "live-cache";
      state.loading = false;
      render();
      return;
    }

    const api = `${state.config.wordpressApi}/posts?per_page=50&_embed=1&orderby=date&order=desc`;
    try {
      const data = await fetchWithTimeout(api, 10000);
      if (!Array.isArray(data) || !data.length) throw new Error("No posts returned");
      state.posts = data.map(normalizeWpPost);
      state.source = "live";
      writeJson(STORAGE.cache, { time: Date.now(), posts: state.posts });
    } catch (error) {
      if (cache?.posts?.length) {
        state.posts = cache.posts;
        state.source = "offline-cache";
      } else {
        state.posts = fallbackPosts;
        state.source = "demo";
      }
      console.warn("Using fallback content:", error);
    }
    state.loading = false;
    render();
  }

  function matchCategory(post, categoryId) {
    if (categoryId === "latest") return true;
    const cat = categories.find(item => item.id === categoryId);
    if (!cat) return true;
    const haystack = post.categories.join(" | ").toLowerCase();
    return cat.aliases.some(alias => haystack.includes(alias));
  }

  function findPost(id) {
    return state.posts.find(post => String(post.id) === String(id)) || fallbackPosts.find(post => String(post.id) === String(id));
  }

  function getSavedPosts() {
    const map = new Map([...state.posts, ...fallbackPosts].map(post => [String(post.id), post]));
    return [...state.savedIds].map(id => map.get(String(id))).filter(Boolean);
  }

  function routeFromHash() {
    const raw = (location.hash || "#/home").replace(/^#\/?/, "");
    const [page = "home", ...rest] = raw.split("/");
    state.route = { page, param: rest.join("/") || null };
  }

  function navigate(path) {
    location.hash = `#/${path.replace(/^\//, "")}`;
  }

  function applyPrefs() {
    const theme = state.prefs.theme;
    const resolved = theme === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : theme;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.setProperty("--reader-scale", state.prefs.textSize === "small" ? ".9" : state.prefs.textSize === "large" ? "1.14" : "1");
    document.documentElement.style.scrollBehavior = state.prefs.reduceMotion ? "auto" : "smooth";
  }

  function savePrefs() {
    writeJson(STORAGE.prefs, state.prefs);
    applyPrefs();
    render();
  }

  function toggleSaved(id, button = null) {
    const key = String(id);
    if (state.savedIds.has(key)) {
      state.savedIds.delete(key);
      toast("Removed from Saved");
    } else {
      state.savedIds.add(key);
      toast("Saved for later");
    }
    writeJson(STORAGE.saved, [...state.savedIds]);
    if (button) button.classList.toggle("saved", state.savedIds.has(key));
    render();
  }

  function addRecent(id) {
    const key = String(id);
    state.recentIds = [key, ...state.recentIds.filter(item => item !== key)].slice(0, 20);
    writeJson(STORAGE.recent, state.recentIds);
  }

  function toast(message) {
    $toast.textContent = message;
    $toast.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => $toast.classList.remove("show"), 2200);
  }

  function track(event, payload = {}) {
    const events = readJson(STORAGE.analytics, []);
    events.push({ event, payload, at: new Date().toISOString() });
    writeJson(STORAGE.analytics, events.slice(-500));
    console.info("[LA Blade analytics]", event, payload);
  }

  function external(url) {
    track("external_link", { url });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function header() {
    return `<header class="app-header">
      <img class="header-logo" src="./assets/lab-wordmark.jpg" alt="Los Angeles Blade" />
      <div class="header-actions">
        <button class="icon-btn" data-action="refresh" aria-label="Refresh stories" title="Refresh">↻</button>
        <button class="support-btn" data-external="${escapeHtml(state.config.memberUrl)}">SUPPORT</button>
      </div>
    </header>
    <div class="status-strip">
      <span class="status-dot ${state.source === "demo" ? "demo" : ""}"></span>
      ${state.source === "live" ? "Live Blade feed" : state.source === "live-cache" ? "Live feed · recently refreshed" : state.source === "offline-cache" ? "Offline · showing saved feed" : state.source === "demo" ? "V1 preview · sample content shown" : "Connecting to the Blade newsroom…"}
    </div>`;
  }

  function bottomNav() {
    const page = state.route.page;
    const active = page === "category" || page === "article" ? "home" : page;
    const items = [
      ["home", "Home", icons.home],
      ["discover", "Discover", icons.discover],
      ["search", "Search", icons.search],
      ["saved", "Saved", icons.bookmark],
      ["more", "More", icons.more]
    ];
    return `<nav class="bottom-nav" aria-label="Primary navigation">${items.map(([id,label,icon]) => `<button class="nav-item ${active === id ? "active" : ""}" data-nav="${id}" aria-label="${label}"><span class="nav-icon-wrap">${icon}</span><span>${label}</span></button>`).join("")}</nav>`;
  }

  function imageMarkup(post, className = "story-media") {
    return post.image
      ? `<img class="${className}" src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt || post.title)}" loading="lazy" decoding="async" onerror="this.remove();this.parentElement.classList.add('placeholder')" />`
      : "";
  }

  function storyRow(post) {
    const saved = state.savedIds.has(String(post.id));
    return `<article class="story-row" data-open-post="${post.id}">
      <div>
        <div class="story-label">${escapeHtml(post.categories[0] || "Latest")}</div>
        <h3>${escapeHtml(post.title)}</h3>
        <div class="story-meta">${escapeHtml(post.author)} · ${timeAgo(post.date)}</div>
      </div>
      <div class="story-thumb ${post.image ? "" : "placeholder"}">
        ${imageMarkup(post)}
        <button class="bookmark-mini ${saved ? "saved" : ""}" data-save="${post.id}" aria-label="${saved ? "Remove bookmark" : "Save story"}">${saved ? icons.bookmarkFill : icons.bookmark}</button>
      </div>
    </article>`;
  }

  function storyCard(post) {
    return `<article class="story-card" data-open-post="${post.id}">
      <div class="story-thumb ${post.image ? "" : "placeholder"}">${imageMarkup(post)}</div>
      <div class="story-card-copy">
        <div class="story-label">${escapeHtml(post.categories[0] || "Latest")}</div>
        <h3>${escapeHtml(post.title)}</h3>
        <div class="story-meta">${timeAgo(post.date)}</div>
      </div>
    </article>`;
  }

  function adCard(placement) {
    if (!state.config.showDemoAds) return "";
    const ad = state.config.adPlacements?.find(item => item.placement === placement);
    if (!ad) return "";
    return `<aside class="ad-card" data-ad-impression="${escapeHtml(ad.id)}">
      <div class="ad-disclosure">${escapeHtml(state.config.adDisclosure || "Sponsored")} · Demo inventory</div>
      <div class="eyebrow" style="margin-top:12px">${escapeHtml(ad.eyebrow)}</div>
      <h3>${escapeHtml(ad.headline)}</h3>
      <p>${escapeHtml(ad.body)}</p>
      <button data-ad-click="${escapeHtml(ad.id)}" data-url="${escapeHtml(ad.url)}">${escapeHtml(ad.cta)}</button>
    </aside>`;
  }

  function loadingPage() {
    return `<main class="main"><div class="page no-top"><div class="loader"><div class="skeleton hero-skel"></div><div class="skeleton row-skel"></div><div class="skeleton row-skel"></div><div class="skeleton row-skel"></div></div></div></main>`;
  }

  function homePage() {
    const posts = state.posts.length ? state.posts : fallbackPosts;
    const hero = posts[0];
    const top = posts.slice(1, 6);
    const culture = posts.filter(post => matchCategory(post, "arts")).slice(0, 4);
    const local = posts.filter(post => matchCategory(post, "california")).slice(0, 4);
    return `<main class="main">
      <section class="page no-top">
        <article class="hero" data-open-post="${hero.id}">
          ${hero.image ? `<img class="hero-media" src="${escapeHtml(hero.image)}" alt="${escapeHtml(hero.imageAlt || hero.title)}" />` : `<div class="hero-placeholder"><span>b</span></div>`}
          <div class="hero-content">
            <div class="hero-kicker">${escapeHtml(hero.categories[0] || "Top Story")}</div>
            <h1>${escapeHtml(hero.title)}</h1>
            <div class="hero-meta"><span>${escapeHtml(hero.author)}</span><span>${timeAgo(hero.date)}</span></div>
          </div>
        </article>

        <div class="chip-row" aria-label="News sections">${categories.slice(0,7).map((cat,index) => `<button class="chip ${index===0?"active":""}" data-category="${cat.id}">${escapeHtml(cat.label)}</button>`).join("")}</div>

        <div class="section-heading"><h2>Top stories</h2><button class="text-link" data-category="latest">See all</button></div>
        <div class="story-stack">${top.map(storyRow).join("")}</div>

        ${adCard("home-inline")}

        <section class="feature-strip">
          <div class="eyebrow" style="color:#70cdf1">LATEST PRINT EDITION</div>
          <h3>The paper, beautifully preserved.</h3>
          <p>Open the newest Los Angeles Blade issue in Issuu without digging through the website.</p>
          <button class="primary-btn" data-external="${escapeHtml(state.config.printEditionUrl)}">Read July 31 issue</button>
        </section>

        ${local.length ? `<div class="section-heading"><h2>Los Angeles + California</h2><button class="text-link" data-category="california">See all</button></div><div class="card-grid">${local.map(storyCard).join("")}</div>` : ""}
        ${culture.length ? `<div class="section-heading"><h2>Culture</h2><button class="text-link" data-category="arts">See all</button></div><div class="story-stack">${culture.map(storyRow).join("")}</div>` : ""}
      </section>
    </main>`;
  }

  function categoryPage(categoryId) {
    const cat = categories.find(item => item.id === categoryId) || categories[0];
    const posts = state.posts.filter(post => matchCategory(post, cat.id));
    return `<main class="main"><section class="page">
      <div class="eyebrow">SECTION</div>
      <h1 class="page-title">${escapeHtml(cat.label)}</h1>
      <p class="page-deck">${escapeHtml(cat.deck)}</p>
      <div class="chip-row">${categories.map(item => `<button class="chip ${item.id===cat.id?"active":""}" data-category="${item.id}">${escapeHtml(item.label)}</button>`).join("")}</div>
      <div class="story-stack" style="margin-top:14px">
        ${posts.length ? posts.map((post,index) => `${storyRow(post)}${index===3 ? adCard("category-inline") : ""}`).join("") : emptyState("No stories found", "This section will populate as Blade stories are published.", "discover")}
      </div>
    </section></main>`;
  }

  function discoverPage() {
    const events = state.posts.filter(post => matchCategory(post, "events")).slice(0,5);
    return `<main class="main"><section class="page">
      <div class="eyebrow">EXPLORE</div>
      <h1 class="page-title">Discover</h1>
      <p class="page-deck">Jump into the reporting, culture and community coverage that matters to you.</p>
      <div class="category-grid">${categories.slice(1).map(cat => `<button class="category-tile" data-category="${cat.id}" data-mark="${escapeHtml(cat.mark)}"><h3>${escapeHtml(cat.label)}</h3><p>${escapeHtml(cat.deck)}</p></button>`).join("")}</div>
      <div class="section-heading"><h2>Events + community</h2><button class="text-link" data-external="${escapeHtml(state.config.eventsUrl)}">Open calendar</button></div>
      ${events.length ? `<div class="story-stack">${events.map(storyRow).join("")}</div>` : `<section class="feature-strip"><div class="eyebrow" style="color:#70cdf1">AROUND LOS ANGELES</div><h3>Find your next queer night out.</h3><p>The Blade events archive opens directly from the app while the dedicated live calendar is prepared for a later update.</p><button class="primary-btn" data-external="${escapeHtml(state.config.eventsUrl)}">Explore events</button></section>`}
      <div class="section-heading"><h2>Blade extras</h2></div>
      <div class="utility-list">
        ${utilityCard("Print edition", "Read the newest full newspaper issue.", icons.newspaper, state.config.printEditionUrl)}
        ${utilityCard("Newsletter", "Get the latest Blade reporting in your inbox.", icons.mail, state.config.newsletterUrl)}
        ${utilityCard("Instagram", "Watch reels and follow the newsroom.", icons.instagram, state.config.instagramUrl)}
      </div>
    </section></main>`;
  }

  function searchPage() {
    const query = state.searchQuery.trim().toLowerCase();
    const results = query.length < 2 ? [] : state.posts.filter(post => `${post.title} ${post.excerpt} ${post.author} ${post.categories.join(" ")}`.toLowerCase().includes(query));
    return `<main class="main"><section class="page">
      <div class="search-box">
        <div class="search-input-wrap">${icons.search}<input id="searchInput" type="search" autocomplete="off" enterkeyhint="search" placeholder="Search Blade stories" value="${escapeHtml(state.searchQuery)}" aria-label="Search stories" />${state.searchQuery ? `<button class="search-clear" data-action="clear-search" aria-label="Clear search">${icons.close}</button>` : ""}</div>
      </div>
      ${query.length < 2
        ? `<div class="eyebrow">SEARCH</div><h1 class="page-title">Find the story.</h1><p class="page-deck">Search headlines, writers, topics and sections.</p><div class="chip-row" style="margin-top:18px">${["West Hollywood","Politics","Trans rights","Entertainment","Events"].map(term => `<button class="chip" data-search-term="${term}">${term}</button>`).join("")}</div>${recentSection()}`
        : results.length ? `<div class="section-heading" style="margin-top:4px"><h2>${results.length} result${results.length===1?"":"s"}</h2></div><div class="story-stack">${results.map(storyRow).join("")}</div>`
        : emptyState("No matching stories", "Try a broader topic, section name or writer.", "search")}
    </section></main>`;
  }

  function recentSection() {
    const posts = state.recentIds.map(findPost).filter(Boolean).slice(0,5);
    if (!posts.length) return "";
    return `<div class="section-heading"><h2>Recently read</h2></div><div class="story-stack">${posts.map(storyRow).join("")}</div>`;
  }

  function savedPage() {
    const posts = getSavedPosts();
    return `<main class="main"><section class="page">
      <div class="eyebrow">YOUR LIBRARY</div>
      <h1 class="page-title">Saved</h1>
      <p class="page-deck">Stories stay on this device so you can find them again quickly.</p>
      ${posts.length ? `<div class="story-stack" style="margin-top:22px">${posts.map(storyRow).join("")}</div>` : emptyState("Nothing saved yet", "Tap the bookmark on any story and it will show up here.", "home")}
    </section></main>`;
  }

  function utilityCard(title, body, icon, url) {
    return `<button class="utility-card" data-external="${escapeHtml(url)}"><span class="utility-icon">${icon}</span><span class="utility-copy"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></span><span class="chevron">${icons.chevron}</span></button>`;
  }

  function morePage() {
    return `<main class="main"><section class="page">
      <div class="eyebrow">LOS ANGELES BLADE</div>
      <h1 class="page-title">More</h1>
      <p class="page-deck">Support the newsroom, connect with the community and personalize your reading experience.</p>
      <div class="utility-list">
        ${utilityCard("Become a Blade member", "Support independent LGBTQ journalism.", icons.heart, state.config.memberUrl)}
        ${utilityCard("Newsletter sign-up", "Blade reporting delivered to your inbox.", icons.mail, state.config.newsletterUrl)}
        ${utilityCard("Print edition", "Read the latest full newspaper.", icons.newspaper, state.config.printEditionUrl)}
        ${utilityCard("Events", "Browse community happenings around Los Angeles.", icons.calendar, state.config.eventsUrl)}
        ${utilityCard("Find a copy", "Locate the printed Blade around Southern California.", icons.pin, state.config.findCopyUrl)}
        ${utilityCard("Advertise", "Reach LA Blade readers across mobile, web and print.", icons.megaphone, state.config.advertiseUrl)}
        ${utilityCard("Contact the newsroom", "Tips, questions and editorial contact information.", icons.mail, state.config.contactUrl)}
        ${utilityCard("Instagram", "Follow @losangelesblade.", icons.instagram, state.config.instagramUrl)}
      </div>
      <div class="settings-panel">
        <div class="eyebrow">READING SETTINGS</div>
        <div class="setting-row"><label>Appearance</label><div class="segmented">${["system","light","dark"].map(value => `<button class="${state.prefs.theme===value?"active":""}" data-pref-theme="${value}">${value[0].toUpperCase()+value.slice(1)}</button>`).join("")}</div></div>
        <div class="setting-row"><label>Article text</label><div class="segmented">${[["small","A"],["medium","A+"],["large","A++"]].map(([value,label]) => `<button class="${state.prefs.textSize===value?"active":""}" data-pref-text="${value}">${label}</button>`).join("")}</div></div>
      </div>
      <div class="source-note">V1 preview built by OutAt Inc. The publication dashboard and push notifications are intentionally reserved for the next phase. Mobile ad placements, impression events and click events are already wired into this build for later reporting.</div>
    </section></main>`;
  }

  function articlePage(id) {
    const post = findPost(id);
    if (!post) return `<main class="main"><section class="page">${emptyState("Story unavailable", "Return to the latest feed and choose another story.", "home")}</section></main>`;
    addRecent(post.id);
    const saved = state.savedIds.has(String(post.id));
    const body = post.content || `<p>${escapeHtml(post.excerpt)}</p><p>Open the original story to continue reading.</p>`;
    return `<main class="main"><article class="article-page">
      <div class="article-toolbar">
        <div class="article-toolbar-group"><button class="round-btn" data-action="back" aria-label="Go back">${icons.back}</button></div>
        <div class="article-toolbar-group"><button class="round-btn" data-share="${post.id}" aria-label="Share story">${icons.share}</button><button class="round-btn" data-save="${post.id}" aria-label="${saved?"Remove bookmark":"Save story"}">${saved?icons.bookmarkFill:icons.bookmark}</button></div>
      </div>
      <div class="article-hero ${post.image?"":"placeholder"}">${post.image?`<img class="story-media" src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt || post.title)}" />`:""}</div>
      <div class="article-wrap">
        <div class="article-category">${escapeHtml(post.categories.join(" · ") || "Latest")}</div>
        <h1 class="article-title">${escapeHtml(post.title)}</h1>
        ${post.excerpt ? `<p class="article-deck">${escapeHtml(post.excerpt)}</p>` : ""}
        <div class="article-byline">By <strong>${escapeHtml(post.author)}</strong> · ${formatDate(post.date)}</div>
        <div class="article-body">${body}</div>
        ${adCard("article-inline")}
        <div class="article-actions"><button class="secondary-btn" data-share="${post.id}">${icons.share} Share</button><button class="primary-btn" data-external="${escapeHtml(post.url)}">Original story ${icons.external}</button></div>
        <div class="source-note">Stories and images remain the property of Los Angeles Blade and their credited creators. This reader preserves a clear link to the original published page.</div>
      </div>
    </article></main>`;
  }

  function emptyState(title, body, destination) {
    return `<div class="empty-state"><div class="empty-icon">${icons.bookmark}</div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p><button class="primary-btn" data-nav="${destination}">Go to ${destination === "home" ? "latest stories" : destination}</button></div>`;
  }

  function render() {
    applyPrefs();
    const page = state.route.page;
    let content;
    if (state.loading && !state.posts.length) content = loadingPage();
    else if (page === "home") content = homePage();
    else if (page === "discover") content = discoverPage();
    else if (page === "category") content = categoryPage(state.route.param || "latest");
    else if (page === "search") content = searchPage();
    else if (page === "saved") content = savedPage();
    else if (page === "more") content = morePage();
    else if (page === "article") content = articlePage(state.route.param);
    else content = homePage();

    $app.innerHTML = `<div class="app-shell">${header()}${content}${bottomNav()}<div class="preview-badge">V1 PREVIEW</div></div>`;
    bindEvents();
    observeAds();

    if (page === "search") {
      const input = document.getElementById("searchInput");
      if (input && document.activeElement?.id === "searchInput") input.focus();
    }
  }

  function bindEvents() {
    document.querySelectorAll("[data-nav]").forEach(el => el.addEventListener("click", () => navigate(el.dataset.nav)));
    document.querySelectorAll("[data-category]").forEach(el => el.addEventListener("click", () => navigate(`category/${el.dataset.category}`)));
    document.querySelectorAll("[data-open-post]").forEach(el => el.addEventListener("click", event => {
      if (event.target.closest("[data-save]")) return;
      track("article_open", { id: el.dataset.openPost });
      navigate(`article/${el.dataset.openPost}`);
    }));
    document.querySelectorAll("[data-save]").forEach(el => el.addEventListener("click", event => {
      event.preventDefault(); event.stopPropagation(); toggleSaved(el.dataset.save, el);
    }));
    document.querySelectorAll("[data-external]").forEach(el => el.addEventListener("click", () => external(el.dataset.external)));
    document.querySelectorAll("[data-share]").forEach(el => el.addEventListener("click", () => sharePost(el.dataset.share)));
    document.querySelectorAll("[data-search-term]").forEach(el => el.addEventListener("click", () => { state.searchQuery = el.dataset.searchTerm; render(); setTimeout(() => document.getElementById("searchInput")?.focus(), 30); }));
    document.querySelectorAll("[data-pref-theme]").forEach(el => el.addEventListener("click", () => { state.prefs.theme = el.dataset.prefTheme; savePrefs(); }));
    document.querySelectorAll("[data-pref-text]").forEach(el => el.addEventListener("click", () => { state.prefs.textSize = el.dataset.prefText; savePrefs(); }));
    document.querySelectorAll("[data-action='refresh']").forEach(el => el.addEventListener("click", () => loadPosts(true)));
    document.querySelectorAll("[data-action='back']").forEach(el => el.addEventListener("click", () => history.length > 1 ? history.back() : navigate("home")));
    document.querySelectorAll("[data-action='clear-search']").forEach(el => el.addEventListener("click", () => { state.searchQuery = ""; render(); setTimeout(() => document.getElementById("searchInput")?.focus(), 20); }));
    document.querySelectorAll("[data-ad-click]").forEach(el => el.addEventListener("click", () => { track("ad_click", { id: el.dataset.adClick, url: el.dataset.url }); external(el.dataset.url); }));
    const input = document.getElementById("searchInput");
    if (input) input.addEventListener("input", event => { state.searchQuery = event.target.value; render(); setTimeout(() => { const next = document.getElementById("searchInput"); if (next) { next.focus(); next.setSelectionRange(next.value.length,next.value.length); } }, 0); });
  }

  function observeAds() {
    state.adObserver?.disconnect();
    if (!("IntersectionObserver" in window)) return;
    state.adObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.seen) {
          entry.target.dataset.seen = "1";
          track("ad_impression", { id: entry.target.dataset.adImpression, route: state.route.page });
        }
      });
    }, { threshold: .5 });
    document.querySelectorAll("[data-ad-impression]").forEach(el => state.adObserver.observe(el));
  }

  async function sharePost(id) {
    const post = findPost(id);
    if (!post) return;
    const data = { title: post.title, text: post.excerpt || post.title, url: post.url };
    track("share", { id: post.id });
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(post.url); toast("Story link copied"); }
    } catch (error) {
      if (error?.name !== "AbortError") toast("Could not share this story");
    }
  }

  async function init() {
    routeFromHash();
    applyPrefs();
    await loadConfig();
    render();
    await loadPosts();
    window.addEventListener("hashchange", () => { routeFromHash(); window.scrollTo(0,0); render(); });
    matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => { if (state.prefs.theme === "system") applyPrefs(); });
    if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  init();
})();
