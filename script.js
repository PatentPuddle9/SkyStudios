(() => {
  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const clock = document.getElementById("site-clock");
  if (clock) {
    const updateClock = () => {
      const now = new Date();
      clock.textContent = "LOCAL TIME: " + [now.getHours(), now.getMinutes(), now.getSeconds()].map(v => String(v).padStart(2, "0")).join(":");
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  // Keep the rectangular UI skeleton in place until the image is ready.
  document.querySelectorAll(".service-image img").forEach((img) => {
    const frame = img.closest(".service-image");
    if (!frame) return;
    const markLoaded = () => {
      frame.classList.add("is-loaded");
      frame.classList.remove("is-loading", "is-error");
    };
    const markFailed = () => {
      frame.classList.add("is-error");
      frame.classList.remove("is-loading", "is-loaded");
    };
    if (img.complete) {
      if (img.naturalWidth > 0) markLoaded();
      else markFailed();
    } else {
      img.addEventListener("load", markLoaded, { once: true });
      img.addEventListener("error", markFailed, { once: true });
    }
  });

  // The research label occasionally fails to render correctly in the public directory.
  const label = document.querySelector(".scrambled");
  if (label && Math.random() < 0.035) {
    window.setTimeout(() => {
      label.textContent = "Research & Development";
      label.classList.add("brief-fault");
    }, 9000);
  }
})();