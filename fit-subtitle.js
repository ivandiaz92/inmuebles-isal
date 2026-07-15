(() => {
  const title = document.querySelector(".coming-soon");
  const subtitle = document.querySelector(".subtitle");
  if (!title || !subtitle) return;

  function fit() {
    const target = title.getBoundingClientRect().width;
    if (!target) return;

    // Grow font size until the subtitle matches COMING SOON width.
    // Word spacing stays normal — only the type size changes.
    let low = 8;
    let high = Math.max(target * 0.12, 18);

    for (let i = 0; i < 24; i += 1) {
      const mid = (low + high) / 2;
      subtitle.style.fontSize = `${mid}px`;
      if (subtitle.getBoundingClientRect().width < target) {
        low = mid;
      } else {
        high = mid;
      }
    }

    subtitle.style.fontSize = `${low}px`;
  }

  const run = () => requestAnimationFrame(fit);

  if (document.fonts?.ready) {
    document.fonts.ready.then(run);
  } else {
    run();
  }

  window.addEventListener("resize", run);

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(run).observe(title);
  }
})();
