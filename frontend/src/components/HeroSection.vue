<script setup>
defineProps({
  about: { type: Object, required: true },
})
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero-inner">
      <p class="hero-role">{{ about.title }}</p>
      <h1 class="hero-title">От API-контракта<br />до работающего сервиса.</h1>
      <p class="hero-description">
        Разрабатываю backend на Go: REST API, real-time приложения и интерфейсы,
        в которых сценарий пользователя остаётся понятным.
      </p>
      <a class="hero-link" href="#projects">Избранные проекты <span aria-hidden="true">↓</span></a>
    </div>
    <div class="hero-scene" aria-hidden="true">
      <svg viewBox="0 0 480 240" fill="none">
        <path class="bubble-rail" d="M48 30H432" />
        <path class="bubble-rail-mark" d="M64 24V36M416 24V36" />
        <circle class="rail-stop" cx="64" cy="30" r="3" />
        <circle class="rail-stop" cx="416" cy="30" r="3" />
        <path class="shot-path shot-path-right" d="M328 90V131" />
        <path class="shot-path shot-path-left" d="M136 90V131" />

        <defs>
          <g id="bubble-cluster-shape">
            <circle cx="-24" cy="0" r="12" fill="currentColor" stroke="#181817" stroke-width="1.6" />
            <ellipse cx="-28" cy="-4" rx="3" ry="2" fill="#F7F5F0" opacity=".8" />
            <circle cx="0" cy="0" r="12" fill="currentColor" stroke="#181817" stroke-width="1.6" />
            <ellipse cx="-4" cy="-4" rx="3" ry="2" fill="#F7F5F0" opacity=".8" />
            <circle cx="24" cy="0" r="12" fill="currentColor" stroke="#181817" stroke-width="1.6" />
            <ellipse cx="20" cy="-4" rx="3" ry="2" fill="#F7F5F0" opacity=".8" />
            <circle cx="-12" cy="24" r="12" fill="currentColor" stroke="#181817" stroke-width="1.6" />
            <ellipse cx="-16" cy="20" rx="3" ry="2" fill="#F7F5F0" opacity=".8" />
            <circle cx="12" cy="24" r="12" fill="currentColor" stroke="#181817" stroke-width="1.6" />
            <ellipse cx="8" cy="20" rx="3" ry="2" fill="#F7F5F0" opacity=".8" />
          </g>
          <g id="bubble-pop-shape">
            <circle r="16" fill="none" stroke="currentColor" stroke-width="2" />
            <path d="M-5 -28L-2 -21L5 -18L-2 -15L-5 -8L-8 -15L-15 -18L-8 -21Z" fill="currentColor" />
            <path d="M22 -17L25 -10L32 -7L25 -4L22 3L19 -4L12 -7L19 -10Z" fill="currentColor" />
            <path d="M28 10L31 17L38 20L31 23L28 30L25 23L18 20L25 17Z" fill="currentColor" />
            <path d="M-18 17L-15 24L-8 27L-15 30L-18 37L-21 30L-28 27L-21 24Z" fill="currentColor" />
            <circle cx="-26" cy="-8" r="3" fill="#D3A43E" />
            <circle cx="4" cy="28" r="3.5" fill="#D3A43E" />
          </g>
        </defs>

        <g class="launcher-track">
          <path class="launcher-barrel" d="M-8 28H8L11 58H-11Z" />
          <path class="launcher-shell" d="M-23 8H23Q31 8 31 16V35H-31V16Q-31 8 -23 8Z" />
          <path class="launcher-panel" d="M-19 13H19V23H-19Z" />
          <path class="launcher-highlight" d="M-24 17Q-21 11 -14 11H10" />
          <path class="launcher-grip" d="M-20 34V42Q-20 46 -16 46H-8" />
          <circle class="launcher-rivet" cx="-21" cy="29" r="2.5" />
          <circle class="launcher-rivet" cx="21" cy="29" r="2.5" />
          <rect class="launcher-muzzle" x="-12" y="55" width="24" height="8" rx="4" />
          <g class="launch-bubble">
            <circle class="shot-ball" cx="0" cy="63" r="10" />
            <ellipse class="shot-shine" cx="-3.5" cy="59.5" rx="2.7" ry="1.7" />
          </g>
        </g>

        <use class="target-cluster target-left" href="#bubble-cluster-shape" x="136" y="146" />
        <use class="target-cluster target-center" href="#bubble-cluster-shape" x="232" y="146" />
        <use class="target-cluster target-right" href="#bubble-cluster-shape" x="328" y="146" />
        <use class="pop-burst pop-left" href="#bubble-pop-shape" x="136" y="157" />
        <use class="pop-burst pop-right" href="#bubble-pop-shape" x="328" y="157" />
      </svg>
    </div>
    <div class="container hero-foot">
      <span>Go · REST · WebSocket</span>
      <span>Портфолио {{ new Date().getFullYear() }}</span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  min-height: min(760px, calc(100svh - 76px));
  flex-direction: column;
  justify-content: center;
  padding-block: 6rem 3rem;
}

.hero-inner {
  position: relative;
  z-index: 1;
  width: min(100% - 3rem, 1240px);
}

.hero-scene {
  position: absolute;
  right: max(calc((100vw - 1240px) / 2), 1.5rem);
  bottom: 13%;
  z-index: 0;
  width: min(42vw, 520px);
  --bubble-red: #c74634;
  --bubble-green: #718a57;
  --bubble-purple: #8b6ca8;
  --bubble-blue: #5a87aa;
  --bubble-yellow: #d3a43e;
  pointer-events: none;
}

.hero-scene svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.bubble-rail {
  stroke: var(--rule);
  stroke-width: 2;
}

.bubble-rail-mark {
  stroke: var(--quiet);
  stroke-width: 1.5;
}

.rail-stop {
  fill: var(--quiet);
}

.shot-path {
  stroke: var(--rule);
  stroke-dasharray: 3 7;
  stroke-linecap: round;
  stroke-width: 1.5;
  opacity: 0;
}

.shot-path-right {
  animation: path-right 12s linear infinite;
}

.shot-path-left {
  animation: path-left 12s linear infinite;
}

.launcher-track {
  transform-box: view-box;
  animation: launcher-shuttle 12s linear infinite;
}

.launcher-barrel {
  fill: #b6a58a;
  stroke: var(--ink);
  stroke-linejoin: round;
  stroke-width: 2;
}

.launcher-shell {
  fill: #30302e;
  stroke: var(--ink);
  stroke-linejoin: round;
  stroke-width: 2;
}

.launcher-panel {
  fill: #b84a27;
  stroke: #80371f;
  stroke-width: 1;
}

.launcher-highlight {
  fill: none;
  stroke: #f7f5f0;
  stroke-linecap: round;
  stroke-width: 1.5;
}

.launcher-grip {
  fill: none;
  stroke: var(--ink);
  stroke-linecap: round;
  stroke-width: 5;
}

.launcher-rivet {
  fill: #d2a34e;
  stroke: #8b672b;
  stroke-width: 1;
}

.launcher-muzzle {
  fill: #efece6;
  stroke: var(--ink);
  stroke-width: 2;
}

.target-cluster {
  transform-box: fill-box;
  transform-origin: center;
}

.target-left {
  color: var(--bubble-green);
  animation: target-left-cycle 12s linear infinite;
}

.target-center {
  color: var(--bubble-purple);
}

.target-right {
  color: var(--bubble-red);
  animation: target-right-cycle 12s linear infinite;
}

.launch-bubble {
  color: var(--bubble-red);
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: projectile-sequence 12s linear infinite;
}

.shot-ball {
  fill: currentColor;
  stroke: var(--ink);
  stroke-width: 1.6;
}

.shot-shine {
  fill: var(--paper);
  opacity: 0.85;
}

.pop-burst {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
}

.pop-left {
  color: var(--bubble-green);
  animation: sparks-left 12s ease-out infinite;
}

.pop-right {
  color: var(--bubble-red);
  animation: sparks-right 12s ease-out infinite;
}

@keyframes launcher-shuttle {
  0%,
  100% {
    transform: translateX(136px);
  }

  10%,
  16%,
  42%,
  48%,
  74%,
  80% {
    transform: translateX(328px);
  }

  26%,
  32%,
  58%,
  64% {
    transform: translateX(136px);
  }
}

@keyframes projectile-sequence {
  0%,
  9%,
  100% {
    color: var(--bubble-red);
    opacity: 0;
    transform: translateY(0);
  }

  10% {
    color: var(--bubble-red);
    opacity: 1;
  }

  13% {
    color: var(--bubble-red);
    opacity: 1;
    transform: translateY(63px);
  }

  14% {
    color: var(--bubble-red);
    opacity: 0;
    transform: translateY(63px);
  }

  15%,
  25% {
    color: var(--bubble-green);
    opacity: 0;
    transform: translateY(0);
  }

  26% {
    color: var(--bubble-green);
    opacity: 1;
  }

  29% {
    color: var(--bubble-green);
    opacity: 1;
    transform: translateY(63px);
  }

  30% {
    color: var(--bubble-green);
    opacity: 0;
    transform: translateY(63px);
  }

  31%,
  41% {
    color: var(--bubble-purple);
    opacity: 0;
    transform: translateY(0);
  }

  42% {
    color: var(--bubble-purple);
    opacity: 1;
  }

  45% {
    color: var(--bubble-purple);
    opacity: 1;
    transform: translateY(63px);
  }

  46% {
    color: var(--bubble-purple);
    opacity: 0;
    transform: translateY(63px);
  }

  47%,
  57% {
    color: var(--bubble-blue);
    opacity: 0;
    transform: translateY(0);
  }

  58% {
    color: var(--bubble-blue);
    opacity: 1;
  }

  61% {
    color: var(--bubble-blue);
    opacity: 1;
    transform: translateY(63px);
  }

  62% {
    color: var(--bubble-blue);
    opacity: 0;
    transform: translateY(63px);
  }

  63%,
  73% {
    color: var(--bubble-yellow);
    opacity: 0;
    transform: translateY(0);
  }

  74% {
    color: var(--bubble-yellow);
    opacity: 1;
  }

  77% {
    color: var(--bubble-yellow);
    opacity: 1;
    transform: translateY(63px);
  }

  78% {
    color: var(--bubble-yellow);
    opacity: 0;
    transform: translateY(63px);
  }
}

@keyframes target-right-cycle {
  0%,
  12% {
    color: var(--bubble-red);
    opacity: 1;
    transform: scale(1);
  }

  13% {
    color: var(--bubble-red);
    transform: scale(1.15);
  }

  14%,
  15% {
    color: var(--bubble-red);
    opacity: 0;
    transform: scale(0.25);
  }

  16%,
  44% {
    color: var(--bubble-purple);
    opacity: 1;
    transform: scale(1);
  }

  45% {
    color: var(--bubble-purple);
    transform: scale(1.15);
  }

  46%,
  47% {
    color: var(--bubble-purple);
    opacity: 0;
    transform: scale(0.25);
  }

  48%,
  76% {
    color: var(--bubble-yellow);
    opacity: 1;
    transform: scale(1);
  }

  77% {
    color: var(--bubble-yellow);
    transform: scale(1.15);
  }

  78%,
  79% {
    color: var(--bubble-yellow);
    opacity: 0;
    transform: scale(0.25);
  }

  80%,
  100% {
    color: var(--bubble-red);
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes target-left-cycle {
  0%,
  28% {
    color: var(--bubble-green);
    opacity: 1;
    transform: scale(1);
  }

  29% {
    color: var(--bubble-green);
    transform: scale(1.15);
  }

  30%,
  31% {
    color: var(--bubble-green);
    opacity: 0;
    transform: scale(0.25);
  }

  32%,
  60% {
    color: var(--bubble-blue);
    opacity: 1;
    transform: scale(1);
  }

  61% {
    color: var(--bubble-blue);
    transform: scale(1.15);
  }

  62%,
  63% {
    color: var(--bubble-blue);
    opacity: 0;
    transform: scale(0.25);
  }

  64%,
  100% {
    color: var(--bubble-green);
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes path-right {
  0%,
  9%,
  16%,
  41%,
  48%,
  73%,
  80%,
  100% {
    opacity: 0;
  }

  10%,
  14%,
  42%,
  46%,
  74%,
  78% {
    opacity: 0.8;
  }
}

@keyframes path-left {
  0%,
  25%,
  32%,
  57%,
  64%,
  100% {
    opacity: 0;
  }

  26%,
  30%,
  58%,
  62% {
    opacity: 0.8;
  }
}

@keyframes sparks-right {
  0%,
  12%,
  16%,
  44%,
  48%,
  76%,
  80%,
  100% {
    opacity: 0;
    transform: scale(0.2);
  }

  14% {
    color: var(--bubble-red);
    opacity: 1;
    transform: scale(0.75);
  }

  18% {
    opacity: 0;
    transform: scale(1.4);
  }

  46% {
    color: var(--bubble-purple);
    opacity: 1;
    transform: scale(0.75);
  }

  50% {
    opacity: 0;
    transform: scale(1.4);
  }

  78% {
    color: var(--bubble-yellow);
    opacity: 1;
    transform: scale(0.75);
  }

  82% {
    opacity: 0;
    transform: scale(1.4);
  }
}

@keyframes sparks-left {
  0%,
  28%,
  32%,
  60%,
  64%,
  100% {
    opacity: 0;
    transform: scale(0.2);
  }

  30% {
    color: var(--bubble-green);
    opacity: 1;
    transform: scale(0.75);
  }

  34% {
    opacity: 0;
    transform: scale(1.4);
  }

  62% {
    color: var(--bubble-blue);
    opacity: 1;
    transform: scale(0.75);
  }

  66% {
    opacity: 0;
    transform: scale(1.4);
  }
}

.hero-foot {
  position: relative;
  z-index: 1;
}

.hero-role {
  margin: 0 0 1.5rem;
  color: var(--quiet);
  font-family: var(--mono);
  font-size: 0.78rem;
}

.hero-title {
  max-width: 980px;
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(4rem, 9.6vw, 8.6rem);
  font-weight: 500;
  letter-spacing: -0.055em;
  line-height: 0.88;
}

.hero-description {
  max-width: 34rem;
  margin: 2rem 0 1.75rem;
  color: var(--quiet);
  font-size: clamp(1rem, 1.5vw, 1.15rem);
  line-height: 1.7;
}

.hero-link {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding-block: 0.25rem;
  border-bottom: 1px solid var(--ink);
  color: var(--ink);
  font-size: 0.9rem;
  text-decoration: none;
  transition: color 180ms ease, border-color 180ms ease;
}

.hero-link:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.hero-foot {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: auto;
  padding-top: 5rem;
  color: var(--quiet);
  font-family: var(--mono);
  font-size: 0.68rem;
}

@media (max-width: 700px) {
  .hero {
    min-height: min(680px, calc(100svh - 64px));
    padding-block: 5rem 2rem;
  }

  .hero-scene {
    position: relative;
    right: auto;
    bottom: auto;
    align-self: center;
    width: min(100% - 2rem, 420px);
    margin-block: 1.5rem -1rem;
  }

  .hero-inner {
    width: min(100% - 2rem, 1240px);
  }

  .hero-title {
    font-size: clamp(3.5rem, 15vw, 6rem);
  }

  .hero-title br {
    display: none;
  }

  .hero-description {
    margin-top: 1.5rem;
  }

  .hero-foot {
    padding-top: 3rem;
    font-size: 0.6rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .launcher-track,
  .launch-bubble,
  .target-cluster,
  .shot-path,
  .pop-burst {
    animation: none !important;
  }

  .launch-bubble,
  .shot-path,
  .pop-burst {
    opacity: 0;
  }

  .launcher-track {
    transform: translateX(136px);
  }

  .target-left {
    color: var(--bubble-green);
    opacity: 1;
    transform: none;
  }

  .target-right {
    color: var(--bubble-red);
    opacity: 1;
    transform: none;
  }
}

@media (max-width: 390px) {
  .hero-foot {
    flex-direction: column;
    gap: 0.3rem;
  }
}
</style>
