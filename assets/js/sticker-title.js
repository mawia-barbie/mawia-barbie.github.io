/* ─────────────────────────────────────────────────────────────
   Coquette sticker headings
   Splits [data-sticker] text into per-letter spans, cycling a
   pastel palette. The parent heading keeps the readable title via
   aria-label; every decorative letter is aria-hidden.

   Markup:
     <h2 class="sticker-title" data-sticker>Summary.sys</h2>
     <h3 data-sticker-label="Home SOC Lab">
       <span class="sticker-subtitle" data-sticker>Home SOC Lab</span>
     </h3>
   ───────────────────────────────────────────────────────────── */
(function () {
  var PALETTE = ['#ff85b3', '#b39ddb', '#81d4fa', '#ffd54f', '#a5d6a7'];

  function squeeze(value) {
    return (value || '').replace(/\s+/g, ' ').trim();
  }

  function decorate(el) {
    if (!el || el.getAttribute('data-sticker-ready') === 'true') return;

    var heading = el.closest('h1, h2, h3, h4, h5, h6') || el;
    var text = squeeze(el.getAttribute('data-sticker-text') || el.textContent);
    if (!text) return;

    var label =
      squeeze(el.getAttribute('data-sticker-label')) ||
      squeeze(heading.getAttribute('data-sticker-label')) ||
      (heading === el ? text : squeeze(heading.textContent));
    if (label) heading.setAttribute('aria-label', label);

    var fragment = document.createDocumentFragment();
    var colorIndex = 0;

    for (var i = 0; i < text.length; i++) {
      var character = text.charAt(i);
      var span = document.createElement('span');

      span.setAttribute('aria-hidden', 'true');

      if (character === ' ') {
        span.className = 'sticker-char sticker-space';
      } else {
        span.className = 'sticker-char';
        span.style.color = PALETTE[colorIndex % PALETTE.length];
        span.textContent = character;
        colorIndex++;
      }

      fragment.appendChild(span);
    }

    el.textContent = '';
    el.appendChild(fragment);
    el.setAttribute('data-sticker-ready', 'true');

    /* Only hide the wrapper when it isn't the heading itself. */
    if (heading !== el) el.setAttribute('aria-hidden', 'true');
  }

  function init() {
    var nodes = document.querySelectorAll('[data-sticker]');
    for (var i = 0; i < nodes.length; i++) decorate(nodes[i]);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
