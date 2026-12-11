(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    || document.body.classList.contains("reduce-motion");
  const counters = {
    schemes: typeof window.getSchemes === "function" ? window.getSchemes().length : 0,
    services: typeof window.getServices === "function" ? window.getServices().length : 0,
    languages: 2
  };

  document.querySelectorAll("[data-home-counter]").forEach(counter => {
    counter.dataset.counterTarget = String(counters[counter.dataset.homeCounter] || 0);
  });

  function localizeStatLabels() {
    const isTelugu = window.getCurrentLanguage && window.getCurrentLanguage() === "te";
    const languageControl = document.querySelector(".footer-language");
    if (languageControl) languageControl.setAttribute("aria-label", isTelugu ? "ప్రదర్శన భాషను ఎంచుకోండి" : "Choose display language");
    const officialResources = document.querySelector(".footer-official-resources");
    if (officialResources) officialResources.setAttribute("aria-label", isTelugu ? "అధికారిక ప్రభుత్వ వనరులు" : "Official government resources");
    document.querySelectorAll("[data-home-stat-label], [data-home-en]").forEach(label => {
      const translatedText = isTelugu ? (label.dataset.te || label.dataset.homeTe) : (label.dataset.en || label.dataset.homeEn);
      const icon = label.querySelector(":scope > i");
      label.textContent = translatedText;
      if (icon) label.append(icon);
    });
  }
  localizeStatLabels();
  window.addEventListener("pm-lang-change", localizeStatLabels);

  const revealSelector = [
    ".hero-section .eyebrow",
    ".hero-section h1",
    ".hero-section .hero-copy",
    ".hero-section .hero-search",
    ".hero-section .popular-searches-row",
    ".hero-section .hero-actions",
    ".hero-section .trust-note",
    ".scheme-marquee-heading",
    ".home-stat-card",
    ".section-heading",
    ".audience-card",
    ".home-step-card",
    ".service-card",
    ".content-card",
    ".learning-banner"
  ].join(",");

  if (reduceMotion) {
    document.querySelectorAll("[data-home-counter]").forEach(counter => {
      counter.textContent = counter.dataset.counterTarget;
    });
    return;
  }

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-home-counter]").forEach(counter => {
      counter.textContent = counter.dataset.counterTarget;
    });
    return;
  }

  document.body.classList.add("motion-ready");

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.counterTarget) || 0;
      const duration = 1050;
      let start = null;

      function draw(timestamp) {
        if (start === null) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = String(Math.round(target * eased));
        if (progress < 1) window.requestAnimationFrame(draw);
      }

      window.requestAnimationFrame(draw);
      counterObserver.unobserve(counter);
    });
  }, { threshold: 0.65 });

  function prepare(root) {
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.matches(revealSelector)) {
      root.classList.add("scroll-reveal");
      revealObserver.observe(root);
    }
    root.querySelectorAll(revealSelector).forEach(element => {
      element.classList.add("scroll-reveal");
      revealObserver.observe(element);
    });
    if (root.matches("[data-home-counter]")) counterObserver.observe(root);
    root.querySelectorAll("[data-home-counter]").forEach(counter => counterObserver.observe(counter));
  }

  prepare(document.body);

  const contentObserver = new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(prepare));
  });
  contentObserver.observe(document.querySelector("main"), { childList: true, subtree: true });
})();
