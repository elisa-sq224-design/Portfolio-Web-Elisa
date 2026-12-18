(() => {
  "use strict";

  const id = String(window.MF0952_GA4_ID || "").trim();
  const statusNodes = document.querySelectorAll("[data-ga4-status]");
  // Con la configuración vacía no se guarda ninguna preferencia ni se carga Google.
  const source = document.currentScript;
  if (!/^G-[A-Z0-9]+$/.test(id) || !/^https?:$/.test(location.protocol) || !source) return;

  const path = new URL(".", source.src).pathname;
  const prefix = "aula" + id.slice(2).toLowerCase();
  const expiration = 180 * 24 * 60 * 60;
  const key = "mf0952.ga4.v1:" + path + ":" + id;
  const blocked = "ga-disable-" + id;
  let loaded = false;
  let openedFrom = null;
  let buttons = [];
  let panel;
  let heading;
  let message;

  function choice() {
    try {
      const row = JSON.parse(localStorage.getItem(key));
      return row && ["accepted", "rejected"].includes(row.value) &&
        Number.isFinite(row.until) && row.until > Date.now() ? row.value : null;
    } catch {
      return null;
    }
  }

  function store(value) {
    try {
      localStorage.setItem(key, JSON.stringify({ value, until: Date.now() + expiration * 1000 }));
      return choice() === value;
    } catch {
      return false;
    }
  }

  function start() {
    if (loaded || choice() !== "accepted") return;
    if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
    loaded = true;
    window[blocked] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }

    // Modo de consentimiento básico. La etiqueta externa no existe hasta aceptar.
    gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied"
    });
    gtag("consent", "update", { analytics_storage: "granted" });
    gtag("js", new Date());
    gtag("config", id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: location.hostname,
      cookie_path: path,
      cookie_prefix: prefix,
      cookie_expires: expiration,
      cookie_update: false,
      page_location: location.origin + location.pathname,
      page_referrer: ""
    });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.append(tag);
  }

  function stop() {
    // Impide nuevos envíos sin comunicar el rechazo a un proveedor externo.
    window[blocked] = true;
    const names = [prefix + "_ga", prefix + "_ga_" + id.slice(2)];
    // Limpiar solo las cookies de esta integración y la ruta que configuramos.
    for (const name of names) {
      const expired = name + "=; Max-Age=0; Path=" + path;
      document.cookie = expired;
      document.cookie = expired + "; Domain=" + location.hostname;
    }
  }

  function element(type, value) {
    const node = document.createElement(type);
    node.textContent = value;
    if (type === "button") node.type = "button";
    return node;
  }

  function announce(value) {
    for (const node of statusNodes) node.textContent = value;
  }

  function setExpanded(expanded) {
    for (const button of buttons) button.setAttribute("aria-expanded", String(expanded));
  }

  function closePanel() {
    panel.hidden = true;
    setExpanded(false);
    if (openedFrom) openedFrom.focus();
    openedFrom = null;
  }

  function apply(value) {
    const saved = store(value);
    if (value === "accepted" && saved) {
      if (loaded && window[blocked]) location.reload();
      else start();
      announce("Analítica aceptada. Puedes retirar tu consentimiento cuando quieras.");
      closePanel();
      return;
    }
    const wasLoaded = loaded;
    stop();
    if (!saved) {
      try { localStorage.removeItem(key); } catch { /* No se puede escribir en este navegador. */ }
      message.textContent = "No se pudo guardar tu elección en este navegador. La analítica no se activará en esta página.";
      announce(message.textContent);
      return;
    }
    announce("Analítica rechazada. Puedes cambiar esta elección desde el pie de página.");
    closePanel();
    if (wasLoaded) location.reload();
  }

  const footer = document.querySelector("footer");
  const controls = [...document.querySelectorAll("[data-ga4-settings]")];
  if (!footer) return;
  const footerButton = element("button", "Configurar cookies");
  footerButton.className = "mf-ga4-settings";
  footer.append(footerButton);
  buttons = [footerButton, ...controls];
  panel = element("aside", "");
  panel.className = "mf-ga4-panel";
  panel.id = "mf-ga4-panel";
  panel.setAttribute("aria-labelledby", "mf-ga4-title");
  panel.hidden = true;
  heading = element("h2", "Cookies de analítica");
  heading.id = "mf-ga4-title";
  heading.tabIndex = -1;
  message = element("p", "Usamos Google Analytics 4, solo si lo aceptas, para medir visitas y uso de las páginas. Puedes seguir navegando igual si rechazas.");
  message.setAttribute("aria-live", "polite");
  const policy = element("a", "Ver política de cookies");
  policy.href = footer.dataset.ga4Policy;
  const actions = element("div", "");
  actions.className = "mf-ga4-actions";
  const reject = element("button", "Rechazar analítica");
  const accept = element("button", "Aceptar analítica");
  const close = element("button", "Cerrar sin cambiar");
  actions.append(reject, accept, close);
  panel.append(heading, message, policy, actions);
  document.body.append(panel);

  for (const button of buttons) {
    button.hidden = false;
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      openedFrom = button;
      panel.hidden = false;
      setExpanded(true);
      heading.focus();
    });
  }

  reject.addEventListener("click", () => apply("rejected"));
  accept.addEventListener("click", () => apply("accepted"));
  close.addEventListener("click", closePanel);
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePanel();
  });

  window[blocked] = true;
  const current = choice();
  announce(current === "accepted" ? "Analítica aceptada." :
    current === "rejected" ? "Analítica rechazada." : "Analítica pendiente de tu elección.");
  if (current === "accepted") start();
  else if (!current) {
    panel.hidden = false;
    setExpanded(true);
  }

  // Si el visitante revoca en otra pestaña, detener también la pestaña actual.
  window.addEventListener("storage", (event) => {
    if ((event.key === key || event.key === null) && choice() !== "accepted") {
      stop();
      if (loaded) location.reload();
    }
  });
})();
