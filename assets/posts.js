/* CCAI blog: list of posts shown on the landing pages (/en/ and /pl/).
   To add a post, add one object at the TOP of this list (newest first).
   slug  = file name of the post in /en/ and /pl/ (without .html)
   bars  = a few numbers 0..1 drawn as a small bar chart on the card (optional) */
window.CCAI_POSTS = [
  {
    slug: 'secure-your-ai',
    date: '2026-12-04',
    project: { en: 'Secure Your AI · ESA', pl: 'Secure Your AI · ESA' },
    title: {
      en: 'What 6,000 Kagglers taught us about auditing AI in space',
      pl: 'Czego 6000 uczestników Kaggle nauczyło nas o audycie AI w kosmosie'
    },
    summary: {
      en: 'Three Kaggle challenges with ESA: find a backdoor in a telemetry forecaster, spot a tampered language model, and repair a poisoned space debris detector.',
      pl: 'Trzy konkursy na Kaggle z ESA: znaleźć backdoor w modelu telemetrii, wykryć zmieniony model językowy i naprawić zatruty detektor śmieci kosmicznych.'
    },
    tags: ['AI security', 'backdoors', 'unlearning', 'space'],
    bars: [0.22, 1, 0.57]
  }
];

(function () {
  const list = document.getElementById('posts');
  if (!list) return;
  const lang = (document.documentElement.lang || 'en').slice(0, 2);
  const pick = d => (d && (d[lang] ?? d.en)) || '';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  list.innerHTML = window.CCAI_POSTS.map(p => `
    <a class="card" href="${esc(p.slug)}.html">
      ${p.bars ? `<div class="bars" aria-hidden="true">${p.bars.map(v => `<i style="height:${Math.round(8 + 38 * v)}px"></i>`).join('')}</div>` : ''}
      <span class="meta">${esc(fmt.format(new Date(p.date + 'T00:00:00')))} · ${esc(pick(p.project))}</span>
      <h3>${esc(pick(p.title))}</h3>
      <p>${esc(pick(p.summary))}</p>
      <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}</div>
    </a>`).join('');
})();
