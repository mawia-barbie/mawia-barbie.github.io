<!-- ─────────────────────────────────────────────────────────────
     HOME — light editorial hero (100svh)
     Existing avatar: /assets/models/grace-avatar.glb (clip "Walking")
     ───────────────────────────────────────────────────────────── -->
{% assign avatar_model_path = "/assets/models/grace-avatar.glb" %}
{% assign avatar_model = site.static_files | where: "path", avatar_model_path | first %}

<main class="gm-hero" id="hero">
  <!-- decorative four-point sparkles -->
  <span class="gm-sparkle gm-sparkle--1" aria-hidden="true"></span>
  <span class="gm-sparkle gm-sparkle--2" aria-hidden="true"></span>
  <span class="gm-sparkle gm-sparkle--3" aria-hidden="true"></span>
  <span class="gm-sparkle gm-sparkle--4" aria-hidden="true"></span>
  <span class="gm-sparkle gm-sparkle--5" aria-hidden="true"></span>

  <section class="gm-intro" aria-labelledby="gm-title">
    <ul class="gm-pills" aria-label="Roles">
      <li class="gm-pill gm-pill--hot">Cybersecurity</li>
      <li class="gm-pill gm-pill--blue">SOC Analyst</li>
      <li class="gm-pill gm-pill--blush">DFIR</li>
      <li class="gm-pill gm-pill--yellow">CTF Player</li>
    </ul>

    <h1 class="gm-title" id="gm-title">
      <span class="gm-title-line1">Curiosity is my</span>
      <span class="gm-title-line2">favorite exploit.</span>
      <svg class="gm-squiggle" viewBox="0 0 320 14" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          d="M2 9 L18 4 L34 9 L50 4 L66 9 L82 4 L98 9 L114 4 L130 9 L146 4 L162 9 L178 4 L194 9 L210 4 L226 9 L242 4 L258 9 L274 4 L290 9 L306 4 L318 8"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </h1>

    <p class="gm-bio">
      I'm Grace mawia , a cybersecurity analyst. I hunt threats, dissect evidence, and turn messy logs into
      stories that make sense — with a pink keyboard and a purple terminal.
    </p>

    <div class="gm-controls">
      <a
        class="gm-icon-btn"
        href="https://github.com/mawia-barbie"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Grace on GitHub"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8a5 5 0 0 0-.1-3.7s-1.2-.4-4 1.5a13.4 13.4 0 0 0-7 0C6.1.7 4.9 1.1 4.9 1.1A5 5 0 0 0 4.8 4.8 5.4 5.4 0 0 0 3.3 8.6c0 5.4 3.3 6.6 6.4 6.9A3.4 3.4 0 0 0 8.7 18v4" />
        </svg>
      </a>
      <a class="gm-icon-btn" href="mailto:mawiag411@gmail.com" aria-label="Email Grace">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
        </svg>
      </a>
      <a
        class="gm-linkedin-btn"
        href="https://www.linkedin.com/in/grace-mawia-9b8340269/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Grace Mawia on LinkedIn"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      </a>
    </div>
  </section>

  <section class="gm-stage" aria-label="3D avatar of Grace">
    <div class="gm-bubble" role="note">Hi, I'm Grace mawia, a cybersecurity analyst.</div>

    <div class="gm-stage-inner">
      <div class="gm-ground" aria-hidden="true"></div>

      <div class="gm-placeholder" id="gm-placeholder">
        <svg class="gm-figure" viewBox="0 0 120 220" role="presentation" focusable="false" aria-hidden="true">
          <circle cx="60" cy="38" r="21" fill="#ffd7e6" />
          <path d="M60 62c-21 0-34 13-36 33l-4 57h19l3 50h36l3-50h19l-4-57c-2-20-15-33-36-33z" fill="#ffd7e6" />
        </svg>
        <p class="gm-placeholder-text" id="gm-avatar-note">Loading avatar…</p>
      </div>

      {% if avatar_model %}
      <model-viewer
        id="grace-avatar"
        class="gm-model"
        src="{{ avatar_model_path | relative_url }}"
        alt="3D avatar of Grace Mawia walking, wearing glasses and a pink outfit"
        autoplay
        animation-name="Walking"
        environment-image="neutral"
        shadow-intensity="0.65"
        shadow-softness="1"
        exposure="1.05"
        interaction-prompt="none"
        touch-action="pan-y"
        loading="eager"
        reveal="auto"
      ></model-viewer>
      {% endif %}
    </div>
  </section>
</main>

<style>
  .gm-hero {
    --ink: #2d1b24;
    --plum: #4a1230;
    --magenta: #d6156f;
    --hot: #ff2f8e;

    position: relative;
    isolation: isolate;
    min-height: 100vh;
    min-height: 100svh;
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    align-items: center;
    gap: clamp(20px, 3vw, 52px);
    max-width: 1500px;
    margin: 0 auto;
    padding: clamp(88px, 11vh, 124px) clamp(20px, 5.5vw, 80px) clamp(32px, 6vh, 60px);
    overflow: hidden;
    background:
      radial-gradient(ellipse 48% 44% at 94% 4%, rgba(255, 190, 213, 0.8), transparent 70%),
      radial-gradient(ellipse 42% 40% at 2% 98%, rgba(255, 214, 230, 0.62), transparent 72%),
      radial-gradient(ellipse 54% 42% at 86% 102%, rgba(255, 197, 148, 0.6), transparent 72%),
      radial-gradient(ellipse 72% 72% at 50% 44%, #fffaf3 0%, #fff7f0 58%, #fff3ea 100%);
  }

  /* ── sparkles ── */
  .gm-sparkle {
    position: absolute;
    z-index: 0;
    width: 18px;
    height: 18px;
    background: #ff9cc4;
    opacity: 0.6;
    clip-path: polygon(50% 0, 59% 41%, 100% 50%, 59% 59%, 50% 100%, 41% 59%, 0 50%, 41% 41%);
    animation: gmTwinkle 5.5s ease-in-out infinite;
    pointer-events: none;
  }
  .gm-sparkle--1 { top: 15%; left: 39%; width: 22px; height: 22px; animation-delay: 0s; }
  .gm-sparkle--2 { top: 26%; right: 7%; width: 14px; height: 14px; animation-delay: 1.1s; }
  .gm-sparkle--3 { bottom: 18%; left: 6%; width: 16px; height: 16px; animation-delay: 2.2s; }
  .gm-sparkle--4 { top: 58%; left: 53%; width: 12px; height: 12px; animation-delay: 3.1s; }
  .gm-sparkle--5 { bottom: 10%; right: 40%; width: 20px; height: 20px; animation-delay: 4s; }

  @keyframes gmTwinkle {
    0%, 100% { opacity: 0.55; transform: rotate(0deg) scale(1); }
    50% { opacity: 0.18; transform: rotate(18deg) scale(0.82); }
  }

  /* ── left column ── */
  .gm-intro {
    position: relative;
    z-index: 2;
    max-width: 640px;
  }

  .gm-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 0 0 clamp(22px, 3.4vh, 34px);
    padding: 0;
    list-style: none;
  }
  .gm-pill {
    padding: 9px 16px;
    border-radius: 999px;
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink);
    white-space: nowrap;
  }
  .gm-pill--hot { background: var(--hot); color: #fff; }
  .gm-pill--blue { background: #d9e8ff; }
  .gm-pill--blush { background: #ffd9e7; }
  .gm-pill--yellow { background: #fff0b8; }

  .gm-title {
    margin: 0;
    font-weight: 400;
    color: var(--plum);
  }
  .gm-title-line1 {
    display: block;
    font-family: "Anton", "Arial Narrow", Impact, sans-serif;
    font-size: clamp(3.1rem, 7vw, 6.6rem);
    font-weight: 400;
    line-height: 0.88;
    letter-spacing: 0.01em;
    text-transform: uppercase;
  }
  .gm-title-line2 {
    display: block;
    margin-top: 0.14em;
    font-family: "Playfair Display", "Georgia", "Times New Roman", serif;
    font-style: italic;
    font-weight: 600;
    font-size: clamp(1.85rem, 4.2vw, 3.9rem);
    line-height: 1.05;
    letter-spacing: -0.01em;
    color: var(--magenta);
  }
  .gm-squiggle {
    display: block;
    width: min(300px, 82%);
    height: 12px;
    margin-top: 10px;
    color: var(--ink);
    overflow: visible;
  }

  .gm-bio {
    max-width: 460px;
    margin: clamp(18px, 3vh, 26px) 0 0;
    color: #4d3a43;
    font-size: clamp(14px, 1.1vw, 16.5px);
    line-height: 1.7;
  }

  /* ── neo-brutalist controls ── */
  .gm-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-top: clamp(22px, 3.6vh, 34px);
  }
  .gm-icon-btn,
  .gm-linkedin-btn {
    background: #fffdfa;
    border: 1.5px solid var(--ink);
    box-shadow: 2px 2px 0 var(--ink);
    color: var(--ink);
    transition: transform 150ms ease, box-shadow 150ms ease, background 150ms ease;
  }
  .gm-icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    text-decoration: none;
  }
  .gm-icon-btn svg {
    width: 19px;
    height: 19px;
  }
  .gm-linkedin-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border-radius: 50%;
    text-decoration: none;
  }
  .gm-linkedin-btn svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }
  .gm-icon-btn:hover,
  .gm-linkedin-btn:hover {
    transform: translate(-1px, -1px);
    box-shadow: 3px 3px 0 var(--ink);
  }
  .gm-icon-btn:active,
  .gm-linkedin-btn:active {
    transform: translate(2px, 2px);
    box-shadow: none;
  }
  .gm-icon-btn:focus-visible,
  .gm-linkedin-btn:focus-visible {
    outline: 2px solid var(--magenta);
    outline-offset: 3px;
  }

  /* ── right column: avatar stage ── */
  .gm-stage {
    position: relative;
    z-index: 1;
    justify-self: end;
    align-self: center;
    width: 100%;
    max-width: 580px;
    height: clamp(460px, 74svh, 720px);
  }

  .gm-bubble {
    position: absolute;
    top: 0;
    left: 50%;
    z-index: 4;
    transform: translateX(-50%);
    width: max-content;
    max-width: min(100%, 430px);
    padding: 12px 22px;
    border: 2px solid var(--ink);
    border-radius: 999px;
    background: #fffdfa;
    box-shadow: 3px 3px 0 var(--ink);
    color: var(--ink);
    font-size: clamp(12.5px, 1.05vw, 15px);
    font-weight: 600;
    line-height: 1.35;
    text-align: center;
    animation: gmBob 5s ease-in-out infinite;
  }
  .gm-bubble::after {
    content: "";
    position: absolute;
    left: 56%;
    bottom: -10px;
    z-index: -1;
    width: 16px;
    height: 16px;
    background: #fffdfa;
    border-right: 2px solid var(--ink);
    border-bottom: 2px solid var(--ink);
    transform: translateX(-50%) rotate(45deg);
  }

  @keyframes gmBob {
    0%, 100% { transform: translate(-50%, 0); }
    50% { transform: translate(-50%, -6px); }
  }

  .gm-stage-inner {
    position: absolute;
    inset: 30px 0 0;
  }

  .gm-ground {
    position: absolute;
    left: 50%;
    bottom: 1%;
    z-index: 0;
    width: 64%;
    height: 28px;
    transform: translateX(-50%);
    border-radius: 50%;
    background: radial-gradient(ellipse at center, rgba(214, 21, 111, 0.22), rgba(255, 170, 120, 0.16) 55%, transparent 76%);
    filter: blur(6px);
    pointer-events: none;
  }

  .gm-model {
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    background: transparent;
    opacity: 0;
    transition: opacity 500ms ease;
    --poster-color: transparent;
    --progress-bar-color: transparent;
  }
  .gm-model::part(default-progress-bar) {
    display: none;
  }
  .gm-stage.is-live .gm-model { opacity: 1; }

  .gm-placeholder {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    transition: opacity 400ms ease, visibility 400ms ease;
  }
  .gm-figure {
    width: 132px;
    opacity: 0.55;
  }
  .gm-placeholder-text {
    margin: 0;
    color: #a3848f;
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  .gm-stage.is-live .gm-placeholder {
    opacity: 0;
    visibility: hidden;
  }

  /* ── responsive ── */
  @media (max-width: 1024px) {
    .gm-hero {
      grid-template-columns: 1fr;
      gap: 10px;
      min-height: auto;
      padding-top: 92px;
    }
    .gm-intro {
      max-width: 620px;
    }
    .gm-stage {
      justify-self: center;
      height: clamp(360px, 54svh, 480px);
      max-width: 440px;
      margin-top: 6px;
    }
    .gm-bubble {
      max-width: 94%;
    }
  }

  @media (max-width: 560px) {
    .gm-hero {
      padding: 84px 20px 36px;
    }
    .gm-stage {
      height: 380px;
    }
    .gm-bubble {
      padding: 10px 16px;
      font-size: 12px;
    }
    .gm-stage-inner {
      inset: 26px 0 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .gm-bubble,
    .gm-sparkle {
      animation: none !important;
    }
  }
</style>

{% if avatar_model %}
<script type="module">
  import "{{ '/assets/js/model-viewer.min.js' | relative_url }}";

  const stage = document.querySelector(".gm-stage");
  const model = document.getElementById("grace-avatar");
  const note = document.getElementById("gm-avatar-note");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (model) {
    customElements.whenDefined("model-viewer").then(function () {
      model.addEventListener(
        "load",
        function () {
          stage.classList.add("is-live");
          if (reducedMotion.matches) model.pause();
        },
        { once: true }
      );

      model.addEventListener(
        "error",
        function () {
          stage.classList.add("is-error");
          if (note) note.textContent = "Avatar unavailable";
          model.remove();
        },
        { once: true }
      );
    });

    reducedMotion.addEventListener("change", function (event) {
      if (!model.isLoaded) return;
      if (event.matches) {
        model.pause();
      } else {
        model.play();
      }
    });
  }
</script>
{% endif %}
