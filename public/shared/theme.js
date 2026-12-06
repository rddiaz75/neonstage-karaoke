globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "cyan-neon": "#00E5FF",
        "magenta-neon": "#FF2A85",
        success: "#22C55E",
        warning: "#F59E0B",
        "dark-primary": "#C3F5FF",
        "dark-on-primary": "#00363D",
        "dark-primary-container": "#00E5FF",
        "dark-on-primary-container": "#00626E",
        "dark-secondary": "#FFB1C5",
        "dark-on-secondary": "#65002F",
        "dark-secondary-container": "#E30071",
        "dark-on-secondary-container": "#FFFBFF",
        "dark-tertiary": "#FFEAC0",
        "dark-on-tertiary": "#3E2E00",
        "dark-tertiary-container": "#FEC931",
        "dark-on-tertiary-container": "#6F5500",
        "dark-error": "#FFB4AB",
        "dark-on-error": "#690005",
        "dark-error-container": "#93000A",
        "dark-on-error-container": "#FFDAD6",
        "dark-background": "#11131D",
        "dark-on-background": "#E1E1F0",
        "dark-surface": "#11131D",
        "dark-surface-dim": "#11131D",
        "dark-surface-bright": "#373844",
        "dark-surface-container-lowest": "#0C0E18",
        "dark-surface-container-low": "#191B26",
        "dark-surface-container": "#1D1F2A",
        "dark-surface-container-high": "#282934",
        "dark-surface-container-highest": "#32343F",
        "dark-on-surface": "#E1E1F0",
        "dark-surface-variant": "#3B494C",
        "dark-on-surface-variant": "#BAC9CC",
        "dark-outline": "#849396",
        "dark-outline-variant": "#3B494C",
        "light-surface-container-lowest": "#FFFFFF",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "48px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ['"Afacad Flux"', "sans-serif"],
        headline: ['"Afacad Flux"', "sans-serif"],
        title: ['"Instrument Sans"', "sans-serif"],
        body: ['"Instrument Sans"', "sans-serif"],
        label: ['"Instrument Sans"', "sans-serif"],
        mono: ['"Source Code Pro"', "monospace"],
      },
      fontSize: {
        "display-lg": ["48px", { lineHeight: "54px", letterSpacing: "-0.5px", fontWeight: "700" }],
        "display-lg-mobile": ["32px", { lineHeight: "38px", letterSpacing: "-0.25px", fontWeight: "700" }],
        "display-md": ["36px", { lineHeight: "42px", letterSpacing: "-0.25px", fontWeight: "700" }],
        "display-md-mobile": ["28px", { lineHeight: "34px", letterSpacing: "0px", fontWeight: "700" }],
        "headline-lg": ["28px", { lineHeight: "34px", letterSpacing: "0px", fontWeight: "700" }],
        "headline-md": ["22px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" }],
        "title-lg": ["18px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "600" }],
        "title-md": ["16px", { lineHeight: "22px", letterSpacing: "0px", fontWeight: "600" }],
        "body-lg": ["16px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["14px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" }],
        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "600" }],
        "label-sm": ["11px", { lineHeight: "14px", letterSpacing: "0.3px", fontWeight: "500" }],
        "mono-md": ["14px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "600" }],
      },
      transitionDuration: {
        "state-change": "120ms",
        "surface-enter": "240ms",
        "surface-exit": "150ms",
      },
    },
  },
};

window.NeonStage = {
  formatTime(sec) {
    const safe = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  },

  escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },

  async api(url, method = "GET", body) {
    const res = await fetch(url, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || "Error en la solicitud");
    }
    return res.json();
  },

  subscribe(onState) {
    let lastEventAt = 0;
    const es = new EventSource("/api/events");
    es.onmessage = (event) => {
      try {
        lastEventAt = Date.now();
        onState(JSON.parse(event.data));
      } catch (e) {
        console.error("SSE parse error:", e);
      }
    };
    // Respaldo para entornos serverless si el stream SSE se cierra
    setInterval(() => {
      if (Date.now() - lastEventAt > 2500) {
        fetch("/api/state", { cache: "no-store" })
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data) onState(data);
          })
          .catch(() => {});
      }
    }, 2000);
    return es;
  },
};
