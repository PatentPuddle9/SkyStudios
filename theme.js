(() => {
  const root = document.documentElement;
  const storageKey = "skyservices-color-theme";
  const validModes = ["system", "light", "dark"];
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  let mode = "system";

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (validModes.includes(saved)) mode = saved;
  } catch (_) {
    // Private browsing or storage restrictions: keep the device theme.
  }

  const resolvedTheme = () => mode === "system"
    ? (media && media.matches ? "dark" : "light")
    : mode;

  const paint = () => {
    if (mode === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", mode);

    root.setAttribute("data-theme-mode", mode);
    const resolved = resolvedTheme();
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", resolved === "dark" ? "#111512" : "#f5f4ef");

    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      const label = button.querySelector("[data-theme-label]");
      if (label) label.textContent = mode.charAt(0).toUpperCase() + mode.slice(1);
      const next = mode === "system"
        ? (resolved === "dark" ? "light" : "dark")
        : mode === "light" ? "dark" : "system";
      button.setAttribute("aria-label", "Color theme: " + mode + ". Switch to " + next + " theme.");
      button.setAttribute("title", "Color theme: " + mode + " · switch to " + next);
      button.setAttribute("aria-pressed", String(resolved === "dark"));
    });
  };

  const init = () => {
    paint();
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const resolved = resolvedTheme();
        mode = mode === "system"
          ? (resolved === "dark" ? "light" : "dark")
          : mode === "light" ? "dark" : "system";
        try { window.localStorage.setItem(storageKey, mode); } catch (_) {}
        paint();
      });
    });
    if (media) {
      const onSystemChange = () => { if (mode === "system") paint(); };
      if (media.addEventListener) media.addEventListener("change", onSystemChange);
      else if (media.addListener) media.addListener(onSystemChange);
    }
  };

  paint(); // Apply a saved choice before styles are painted to avoid a theme flash.\n  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once:true });
  else init();
})();