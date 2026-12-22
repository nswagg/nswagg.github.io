// 1. Page colors. System uses the same light or dark setting as the device.
(() => {
  const modes = ["system", "dark", "light"];
  const labels = { system: "System", dark: "Dark", light: "Light" };
  const storageKey = "portfolio-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let mode = "system";

  try {
    const savedMode = localStorage.getItem(storageKey);
    if (modes.includes(savedMode)) mode = savedMode;
  } catch {
    // The button still works if the browser cannot remember the choice.
  }

  function applyTheme() {
    const dark = mode === "dark" || (mode === "system" && systemTheme.matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }

  // Choose the colors before the page appears so it does not flash the other theme.
  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("#theme-toggle");
    if (!toggle) return;

    // Each click moves from System to Dark to Light, then back to System.
    function nextMode() {
      return modes[(modes.indexOf(mode) + 1) % modes.length];
    }

    function updateToggle() {
      const label = `Theme: ${labels[mode]}. Switch to ${labels[nextMode()]}.`;
      toggle.dataset.mode = mode;
      toggle.setAttribute("aria-label", label);
      toggle.title = label;
    }

    updateToggle();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      mode = nextMode();
      applyTheme();
      updateToggle();
      try {
        localStorage.setItem(storageKey, mode);
      } catch {
        // If the browser cannot save the choice, use it until this visit ends.
      }
    });
  });
})();

// Wait for the heading, buttons, and videos to appear in the HTML.
document.addEventListener("DOMContentLoaded", () => {
  // 2. Main heading. Type each phrase, hold it, then erase it before the next one.
  const typewriter = document.querySelector("#typewriter");
  const typewriterToggle = document.querySelector("#typewriter-toggle");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Edit these phrases to change what the heading types.
  const phrases = [
    "build better code",
    "explore code experiments",
    "build better games",
    "build smarter systems",
  ];

  if (typewriter && typewriterToggle) {
    const heading = typewriter.closest("h2, h1");
    const headingCopy = document.querySelector("#typewriter-heading-copy");
    // Leave enough room for the longest heading so the photo and About section stay put.
    if (headingCopy) {
      const ending = headingCopy.lastElementChild;
      for (const phrase of phrases) {
        const sizingCopy = document.createElement("span");
        sizingCopy.className = "invisible pointer-events-none col-start-1 row-start-1";
        sizingCopy.setAttribute("aria-hidden", "true");
        sizingCopy.append(`Helping people ${phrase}`, ending.cloneNode(true));
        headingCopy.before(sizingCopy);
      }
    }
    const headingStart = document.querySelector("#typewriter-start");
    let cycle;
    let timer;
    let phraseIndex = 0;
    let paused = false;
    let headingStartVisible = true;

    // After each letter, tell the browser how long to wait. Pause cancels that wait.
    function* cyclePhrases() {
      while (true) {
        yield 3000;

        const current = phrases[phraseIndex];
        for (let length = current.length - 1; length >= 0; length--) {
          typewriter.textContent = current.slice(0, length);
          yield 35;
        }

        phraseIndex = (phraseIndex + 1) % phrases.length;
        const next = phrases[phraseIndex];

        for (let length = 1; length <= next.length; length++) {
          typewriter.textContent = next.slice(0, length);
          if (length < next.length) yield 70;
        }
      }
    }

    function advanceTypewriter() {
      const delay = cycle.next().value;
      timer = window.setTimeout(advanceTypewriter, delay);
    }

    // Update what the button shows and says, then decide whether to keep typing.
    function updateTypewriter() {
      window.clearTimeout(timer);
      typewriterToggle.hidden = reduceMotion.matches;
      typewriterToggle.dataset.paused = String(paused || !headingStartVisible);
      typewriter.dataset.paused = String(paused || !headingStartVisible);
      const toggleLabel = !headingStartVisible
        ? "Return to heading and resume animation"
        : paused ? "Resume animation" : "Pause animation";
      typewriterToggle.setAttribute("aria-label", toggleLabel);

      if (reduceMotion.matches) {
        phraseIndex = 0;
      } else if (!headingStartVisible && !paused) {
        // Freeze the text where it is when the reader scrolls down.
        return;
      }

      typewriter.textContent = phrases[phraseIndex];
      if (!paused && !reduceMotion.matches) {
        cycle = cyclePhrases();
        advanceTypewriter();
      }
    }

    typewriterToggle.addEventListener("click", () => {
      if (!headingStartVisible) {
        paused = false;
        headingStart.scrollIntoView({ block: "center" });
      } else {
        paused = !paused;
      }
      updateTypewriter();
    });
    // Stop typing before the word Helping slides behind the top bar.
    if (headingStart && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(([entry]) => {
        if (headingStartVisible === entry.isIntersecting) return;
        headingStartVisible = entry.isIntersecting;
        updateTypewriter();
      }, { rootMargin: "-112px 0px 0px" });
      observer.observe(headingStart);
    }
    heading?.addEventListener("click", () => {
      if (!typewriterToggle.hidden && window.getSelection()?.isCollapsed) {
        typewriterToggle.click();
      }
    });
    reduceMotion.addEventListener("change", updateTypewriter);
    updateTypewriter();
  }

  // 3. Gameplay previews. Play the clip quietly unless the visitor prefers less motion.
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const gameplayPreviews = document.querySelectorAll("[data-gameplay-preview]");

  // Start videos with data-gameplay-preview only when the device allows motion.
  // When the visitor asks for less motion, stop the clip. The stylesheet shows a still image.
  function updateGameplayPlayback() {
    for (const video of gameplayPreviews) {
      if (motionPreference.matches) {
        video.pause();
        continue;
      }

      // Ask the browser to start the muted clip now. If it blocks playback,
      // leave the Play control available so the visitor can start it.
      video.muted = true;
      video.play().catch(() => {});
    }
  }

  motionPreference.addEventListener("change", updateGameplayPlayback);
  updateGameplayPlayback();
});
