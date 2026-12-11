(function () {
  const preloader = document.getElementById("pmPreloader");
  if (!preloader) return;

  document.body.setAttribute("aria-busy", "true");
  preloader.classList.add("is-active");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const startedAt = performance.now();
  const minimumVisibleMs = reduceMotion ? 180 : 420;
  let dismissing = false;

  function dismissPreloader() {
    if (dismissing) return;
    dismissing = true;
    const remaining = Math.max(0, minimumVisibleMs - (performance.now() - startedAt));

    window.setTimeout(() => {
      document.body.setAttribute("aria-busy", "false");
      preloader.classList.add("is-hidden");
      window.setTimeout(() => preloader.remove(), reduceMotion ? 0 : 360);
    }, remaining);
  }

  if (document.readyState === "complete") dismissPreloader();
  else window.addEventListener("load", dismissPreloader, { once: true });

  // Keep the page usable if a remote font, image, or CDN request stalls.
  window.setTimeout(dismissPreloader, 6000);
})();
