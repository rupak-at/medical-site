/*
 * Motion for the design previews (plain JS, no build step).
 * The real site will rebuild these with Motion + Lenis, following .claude/skills/site-motion.
 * Animates transform and opacity only, and does nothing when reduced motion is requested.
 */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  // Hover or keyboard focus on a list item swaps the large photo beside it.
  document.querySelectorAll("[data-swap]").forEach((group) => {
    const items = [...group.querySelectorAll("[data-swap-item]")];
    const imgs = [...group.querySelectorAll("[data-swap-img]")];
    const show = (i) => {
      items.forEach((it, j) => it.classList.toggle("is-active", j === i));
      imgs.forEach((im, j) => im.classList.toggle("is-active", j === i));
    };
    items.forEach((it, i) => {
      it.addEventListener("mouseenter", () => show(i));
      it.addEventListener("focusin", () => show(i));
    });
    show(0);
  });

  if (reduce) {
    root.classList.add("reduced");
    return;
  }
  root.classList.add("motion");

  // Smooth scroll (Lenis from CDN). If it fails to load, native scrolling still works.
  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.09 });
    const raf = (t) => {
      lenis.raf(t);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  // Hero sequence: items with data-hero="n" arrive in order once fonts are ready.
  const startHero = () => requestAnimationFrame(() => root.classList.add("hero-in"));
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(startHero);

  // Reveals and image reveals, once, when ~25% visible.
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.25 }
  );
  document.querySelectorAll("[data-reveal], .img-reveal, .words").forEach((el) => io.observe(el));

  // Split .words into spans so a statement can light up word by word with scroll.
  const wordBlocks = [...document.querySelectorAll("[data-scrub-words]")];
  for (const block of wordBlocks) {
    block.innerHTML = block.textContent
      .trim()
      .split(/\s+/)
      .map((w) => `<span class="w">${w}</span>`)
      .join(" ");
  }

  const parallax = [...document.querySelectorAll("[data-parallax]")];
  const header = document.querySelector("[data-header]");
  const stories = [...document.querySelectorAll("[data-process]")].map((el) => ({
    el,
    steps: [...el.querySelectorAll("[data-step]")],
    images: [...el.querySelectorAll("[data-step-img]")],
    line: el.querySelector("[data-progress]"),
    active: -1,
  }));

  const topbar = document.querySelector(".topbar");
  let lastY = window.scrollY;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const frame = () => {
    const vh = window.innerHeight;
    const y = window.scrollY;

    // Header: solid after 24px, hides going down, returns going up.
    if (header) {
      // Sit under the emergency bar at the top of the page, then pin to the top.
      header.style.top = `${Math.max(0, (topbar ? topbar.offsetHeight : 0) - y)}px`;
      header.classList.toggle("is-solid", y > 24);
      if (header.hasAttribute("data-autohide")) {
        if (y > lastY + 4 && y > 200) header.classList.add("is-hidden");
        else if (y < lastY - 4) header.classList.remove("is-hidden");
      }
    }
    lastY = y;

    // Parallax: image moves within its frame, about ±8%.
    for (const el of parallax) {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1
      const amt = Number(el.dataset.parallax || 8);
      el.style.transform = `translate3d(0, ${(-p * amt).toFixed(2)}%, 0) scale(1.18)`;
    }

    // Word-by-word statement.
    for (const block of wordBlocks) {
      const r = block.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1);
      const words = block.children;
      const lit = p * words.length;
      for (let i = 0; i < words.length; i++) {
        words[i].style.opacity = (0.18 + 0.82 * clamp(lit - i, 0, 1)).toFixed(3);
      }
    }

    // Process story: progress line + active step + crossfading image.
    for (const s of stories) {
      const r = s.el.getBoundingClientRect();
      const total = r.height - vh;
      const p = total > 0 ? clamp(-r.top / total, 0, 1) : 0;
      if (s.line) s.line.style.transform = `scaleY(${p.toFixed(4)})`;
      const idx = Math.min(s.steps.length - 1, Math.floor(p * s.steps.length * 0.999));
      if (idx !== s.active) {
        s.active = idx;
        s.steps.forEach((st, i) => st.classList.toggle("is-active", i === idx));
        s.images.forEach((im, i) => im.classList.toggle("is-active", i === idx));
      }
    }

    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  // In-page links scroll smoothly with an offset for the header.
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (ev) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      ev.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -80 });
      else target.scrollIntoView({ behavior: "smooth" });
    });
  });
})();
