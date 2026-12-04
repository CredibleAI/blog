/* CCAI blog: shared helpers for every page.
   Exposes window.CCAI = { lang, reduce, col, svgIn, t }.
   Post-specific demos live next to the post (posts/<slug>/demos.js) and use these helpers. */
(function () {
  const lang = (document.documentElement.lang || 'en').slice(0, 2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* read a CSS custom property as resolved on an element (works in light and dark) */
  const col = (el, name) => getComputedStyle(el).getPropertyValue(name).trim();
  /* draw an SVG at the element's real pixel size */
  const svgIn = (el, W, H, inner) => { el.innerHTML = `<svg viewBox="0 0 ${W} ${H}">${inner}</svg>`; };
  /* pick the string for the current language from {en:'..', pl:'..'} */
  const t = dict => dict[lang] ?? dict.en;
  window.CCAI = { lang, reduce, col, svgIn, t };

  /* count-up for any element with data-count; the final number is already in the HTML */
  const fmt = new Intl.NumberFormat(lang === 'pl' ? 'pl-PL' : 'en-US');
  if (!reduce) document.querySelectorAll('[data-count]').forEach(b => {
    const v = +b.dataset.count, t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / 1400), e = 1 - (1 - k) ** 3; b.textContent = fmt.format(Math.round(v * e)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });

  /* remember the reader's language choice for the root redirect */
  document.querySelectorAll('.langs a[hreflang]').forEach(a => a.addEventListener('click', () => { try { localStorage.setItem('ccai-lang', a.hreflang); } catch (e) {} }));
})();
