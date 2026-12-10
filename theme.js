(() => {
  const root = document.documentElement;
  const storageKey = "skyservices-color-theme";
  const validModes = ["system", "light", "dark"];
  const media = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  let mode = "system";
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (validModes.includes(saved)) mode = saved;
  } catch (_) {
    // Keep the device theme when storage is unavailable.
  }

  const resolvedTheme = () => {
    if (mode !== "system") return mode;
    return media && media.matches ? "dark" : "light";
  };

  const paint = () => {
    if (mode === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", mode);
    }

    root.setAttribute("data-theme-mode", mode);

    const resolved = resolvedTheme();
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute(
        "content",
        resolved === "dark" ? "#111512" : "#f5f4ef"
      );
    }

    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      const label = button.querySelector("[data-theme-label]");
      if (label) {
        label.textContent = mode.charAt(0).toUpperCase() + mode.slice(1);
      }

      const nextMode = mode === "system"
        ? "light"
        : mode === "light"
          ? "dark"
          : "system";

      button.setAttribute(
        "aria-label",
        "Color theme: " + mode + ". Switch to " + nextMode + " theme."
      );
      button.setAttribute("title", "Color theme: " + mode + " · switch to " + nextMode);
      button.setAttribute("aria-pressed", String(resolved === "dark"));
    });
  };

  const init = () => {
    paint();

    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      if (button.dataset.themeBound === "true") return;
      button.dataset.themeBound = "true";

      button.addEventListener("click", () => {
        mode = mode === "system"
          ? "light"
          : mode === "light"
            ? "dark"
            : "system";

        try {
          window.localStorage.setItem(storageKey, mode);
        } catch (_) {
          // The selected theme still works for this page view.
        }
        paint();
      });
    });

    if (media && !mediaListenerBound) {
      if (media.addEventListener) {
        media.addEventListener("change", handleSystemThemeChange);
      } else if (media.addListener) {
        media.addListener(handleSystemThemeChange);
      }
      mediaListenerBound = true;
    }
  };

  let mediaListenerBound = false;
  const handleSystemThemeChange = () => {
    if (mode === "system") paint();
  };

  // Apply the saved/system theme before the page is painted.
  paint();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
