<script setup lang="ts">
// "La semilla y el terreno" (metáfora del VSL). Al hacer scroll el terreno pasa de alterado a preparado
// y recién entonces brota la semilla. Sin JS o con movimiento reducido se ve el estado final.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { LANDING } from '@/content/copy'
import { gsap, MOTION_OK } from '@/utils/gsap'

const t = LANDING.terrain
const root = ref<HTMLElement>()
let ctx: gsap.Context | undefined

// Partículas de "inflamación" en el suelo (posiciones fijas: ilustración, no datos)
const specks = [
  [58, 262], [92, 300], [134, 248], [170, 318], [236, 252], [268, 306], [310, 270], [344, 330],
  [76, 352], [120, 380], [290, 372], [338, 398], [206, 360], [158, 410], [252, 420],
]

onMounted(() => {
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.terrain__stage', start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
      })
      tl.fromTo('.terrain__speck', { opacity: 1 }, { opacity: 0, stagger: 0.02, duration: 0.4 }, 0)
        .fromTo('.terrain__rough', { opacity: 1 }, { opacity: 0, duration: 0.4 }, 0.05)
        .fromTo('.terrain__calm', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.1)
        .fromTo('.terrain__strike', { scaleX: 0 }, { scaleX: 1, stagger: 0.1, duration: 0.3 }, 0.15)
        .fromTo('.terrain__after', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.25 }, 0.45)
        .fromTo('.terrain__stem', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45 }, 0.45)
        .fromTo(
          '.terrain__leaf',
          { opacity: 0, scale: 0.6 },
          { opacity: 1, scale: 1, stagger: 0.08, duration: 0.2, transformOrigin: '50% 100%' },
          0.75,
        )
    })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="terrain" aria-labelledby="terrain-title">
    <div class="wrap terrain__grid">
      <div class="terrain__copy">
        <h2 id="terrain-title" class="terrain__title">{{ t.title }}</h2>
        <p class="terrain__case">{{ t.case }}</p>
        <p class="terrain__turn">{{ t.turn }}</p>
        <dl class="terrain__legend">
          <div>
            <dt><span class="terrain__key terrain__key--seed" aria-hidden="true"></span>{{ t.seed.name }}</dt>
            <dd>{{ t.seed.text }}</dd>
          </div>
          <div>
            <dt><span class="terrain__key terrain__key--soil" aria-hidden="true"></span>{{ t.soil.name }}</dt>
            <dd>{{ t.soil.text }}</dd>
          </div>
        </dl>
      </div>

      <figure class="terrain__stage">
        <svg viewBox="0 0 400 460" role="img" :aria-label="`${t.seed.name} en ${t.soil.name.toLowerCase()}: primero se prepara el terreno y después la semilla puede crecer.`">
          <defs>
            <linearGradient id="t3-soil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#1b2552" />
              <stop offset="1" stop-color="#0a1030" />
            </linearGradient>
            <linearGradient id="t3-stem" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stop-color="#4a6fa5" />
              <stop offset="1" stop-color="#8eedf2" />
            </linearGradient>
            <radialGradient id="t3-glow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color="#8eedf2" stop-opacity="0.55" />
              <stop offset="1" stop-color="#8eedf2" stop-opacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="222" width="400" height="238" fill="url(#t3-soil)" />

          <!-- terreno alterado: estratos quebrados + partículas -->
          <g class="terrain__rough" fill="none" stroke="#e0a46b" stroke-opacity="0.55" stroke-width="1.5">
            <path d="M0 262 L40 250 L70 272 L110 244 L150 276 L190 252 L230 280 L270 246 L310 274 L350 250 L400 268" />
            <path d="M0 330 L50 312 L84 342 L130 316 L170 348 L220 318 L262 350 L300 320 L346 346 L400 322" />
            <path d="M0 400 L44 384 L90 410 L140 382 L186 414 L232 388 L280 416 L326 390 L400 408" />
          </g>
          <g fill="#e0a46b">
            <circle v-for="([x, y], i) in specks" :key="i" class="terrain__speck" :cx="x" :cy="y" r="3" />
          </g>

          <!-- terreno preparado: estratos suaves -->
          <g class="terrain__calm" fill="none" stroke="#6bb8f5" stroke-opacity="0.45" stroke-width="1.5">
            <path d="M0 262 C80 254 140 266 200 260 S330 254 400 262" />
            <path d="M0 330 C90 322 150 336 210 328 S330 322 400 330" />
            <path d="M0 400 C80 394 160 406 220 398 S340 394 400 400" />
          </g>

          <line x1="0" y1="222" x2="400" y2="222" stroke="#c9d6ff" stroke-opacity="0.35" />

          <!-- semilla y brote -->
          <circle cx="200" cy="276" r="34" fill="url(#t3-glow)" />
          <ellipse cx="200" cy="276" rx="13" ry="9" fill="#eef3ff" />
          <path
            class="terrain__stem"
            d="M200 268 C200 230 196 196 202 150 C206 120 204 96 200 74"
            fill="none"
            stroke="url(#t3-stem)"
            stroke-width="3"
            stroke-linecap="round"
            pathLength="1"
            stroke-dasharray="1"
          />
          <path class="terrain__leaf" d="M201 150 C226 130 256 132 270 140 C250 160 224 164 201 150 Z" fill="#8eedf2" fill-opacity="0.85" />
          <path class="terrain__leaf" d="M200 104 C178 84 150 84 136 92 C154 112 180 116 200 104 Z" fill="#6bb8f5" fill-opacity="0.85" />
        </svg>

        <figcaption class="terrain__labels">
          <span v-for="b in t.before" :key="b" class="terrain__before">
            {{ b }}<i class="terrain__strike" aria-hidden="true"></i>
          </span>
          <strong class="terrain__after"><i class="fa-solid fa-seedling" aria-hidden="true"></i> {{ t.after }}</strong>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped lang="scss">
.terrain {
  padding: 112px 0;
  background: linear-gradient(180deg, $night 0%, $night-raised 100%);
  color: $ink-night;

  @media (min-width: 960px) {
    padding: 160px 0;
  }

  &__grid {
    display: grid;
    gap: 56px;
    align-items: center;

    @media (min-width: 960px) {
      grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
      gap: 96px;
    }
  }

  &__title {
    max-width: 16ch;
    font-size: clamp(2rem, 4.4vw, 3.4rem);
    line-height: 1.02;
    letter-spacing: -0.035em;
  }

  &__case {
    max-width: 58ch;
    margin-top: 32px;
    color: $ink-night-muted;
    font-size: 1.05rem;
    line-height: 1.75;
  }

  &__turn {
    max-width: 30ch;
    margin-top: 28px;
    font-family: $font-display;
    font-size: clamp(1.3rem, 2.4vw, 1.7rem);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }

  &__legend {
    display: grid;
    gap: 20px;
    margin: 40px 0 0;
    padding-top: 28px;
    border-top: 1px solid $night-line;

    @media (min-width: 600px) {
      grid-template-columns: 1fr 1fr;
    }

    dt {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }
    dd {
      margin: 4px 0 0 22px;
      text-wrap: pretty;
      color: $ink-night-muted;
      font-size: 0.95rem;
    }
  }

  &__key {
    width: 12px;
    height: 12px;
    border-radius: 50%;

    &--seed {
      background: $ink-night;
      box-shadow: 0 0 12px 2px rgba($brand-aqua, 0.6);
    }
    &--soil {
      border-radius: 2px;
      background: #1b2552;
      outline: 1px solid rgba($brand-sky, 0.5);
    }
  }

  &__stage {
    position: relative;
    margin: 0;
    border: 1px solid $night-line;
    border-radius: 28px;
    overflow: hidden;
    background: linear-gradient(180deg, $night-raised 0%, $night 48%);
    box-shadow: 0 40px 80px -40px rgba(#000, 0.8);

    svg {
      display: block;
      width: 100%;
      height: auto;
    }
  }

  &__labels {
    position: absolute;
    right: 16px;
    bottom: 16px;
    left: 16px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  &__before,
  &__after {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 32px;
    padding: 4px 12px;
    border-radius: 999px;
    font-size: 0.8rem;
  }

  // Estado final por defecto: tachado (el scroll lo dibuja)
  &__before {
    position: relative;
    border: 1px solid rgba(#e0a46b, 0.45);
    background: rgba($night, 0.85);
    color: #f1c79e;
  }
  &__strike {
    position: absolute;
    top: 50%;
    right: 10px;
    left: 10px;
    height: 1.5px;
    background: currentColor;
    transform-origin: left center;
  }

  &__after {
    margin-left: auto;
    background: rgba($night, 0.85);
    border: 1px solid rgba($brand-aqua, 0.5);
    color: $brand-aqua;
    font-weight: 600;
  }

  &__speck,
  &__rough {
    opacity: 0;
  }
  &__stem {
    stroke-dashoffset: 0;
  }
}
</style>
