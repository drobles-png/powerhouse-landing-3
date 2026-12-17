<script setup lang="ts">
// Landing (/) · Variante 3: gancho de células madre, noche editorial.
// Todo el texto sale de LANDING en src/content/copy.ts (solo VSL).
// Cada botón que abre el registro lleva data-cta="registro" (lo usa el e2e).
// Estructura: hero → la semilla y el terreno → método DECIDE → no es para todos → quién soy → cierre.
// Recurso propio: el degradado del logo PHB como luz y como "trazo de biomarcador" (hero, DECIDE, cierre).
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BrandLogo from '@/components/BrandLogo.vue'
import CountdownTimer from '@/components/CountdownTimer.vue'
import DecideSection from '@/components/DecideSection.vue'
import FitSection from '@/components/FitSection.vue'
import RegistrationModal from '@/components/RegistrationModal.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import TerrainSection from '@/components/TerrainSection.vue'
import { IS_LOCAL, PERSON_NAME, STORAGE_PREFIX, VSL_POSTER, VSL_POSTER_FALLBACK } from '@/config/funnel'
import { LANDING } from '@/content/copy'
import { captureFbParams } from '@/utils/fbclid'
import { EASE_OUT, gsap, MOTION_OK } from '@/utils/gsap'

const route = useRoute()
const router = useRouter()
const root = ref<HTMLElement>()
const modalOpen = ref(false)
const showSticky = ref(false)

// Portada del video: Cloudinary → archivo local → portada tipográfica de marca
const poster = ref(VSL_POSTER || VSL_POSTER_FALLBACK)
function onPosterError() {
  poster.value = poster.value !== VSL_POSTER_FALLBACK ? VSL_POSTER_FALLBACK : ''
}

function openModal() {
  // Quien no calificó hace menos de 24 h vuelve a /sin-espacio
  if (!IS_LOCAL) {
    const disqAt = Number(localStorage.getItem(`${STORAGE_PREFIX}_disq_at`))
    if (disqAt && Date.now() - disqAt < 24 * 60 * 60 * 1000) {
      router.push('/sin-espacio')
      return
    }
  }
  modalOpen.value = true
}

const onScroll = () => (showSticky.value = window.scrollY > 700)
let ctx: gsap.Context | undefined

onMounted(() => {
  captureFbParams()
  window.addEventListener('scroll', onScroll, { passive: true })
  // /?editar=1 (desde "Corregir mis datos") reabre el registro con lo guardado
  if (route.query.editar) modalOpen.value = true

  // Entrada del hero (una vez) + trazos que se dibujan al aparecer
  ctx = gsap.context(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap
        .timeline({ defaults: { ease: EASE_OUT } })
        .from('.hero__line', { y: 36, opacity: 0, duration: 1.1, stagger: 0.12 })
        .from('.hero__sub', { y: 20, opacity: 0, duration: 0.9 }, 0.3)
        .from('.hero__cta', { y: 16, opacity: 0, duration: 0.9 }, 0.42)
        .from('.vsl', { clipPath: 'inset(100% 0% 0% 0% round 28px)', duration: 1.3 }, 0.15)
        .from('.vsl__poster', { scale: 1.12, duration: 1.8 }, 0.15)
        .from('.vsl__chip, .vsl__play, .vsl__caption', { opacity: 0, y: 10, duration: 0.7, stagger: 0.08 }, 0.8)
        .fromTo('.hero .trace path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.out' }, 0.2)

      gsap.fromTo(
        '.closing .trace path',
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.closing', start: 'top 70%', once: true },
        },
      )
    })
  }, root.value)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  ctx?.revert()
})
</script>

<template>
  <div ref="root" class="landing">
    <header class="topbar">
      <div class="wrap topbar__inner">
        <BrandLogo />
        <CountdownTimer />
      </div>
    </header>

    <!-- 1 · HERO -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero__light" aria-hidden="true"></div>

      <div class="wrap hero__inner">
        <div class="hero__copy">
          <h1 id="hero-title" class="hero__title">
            <span class="hero__line">{{ LANDING.headline }}</span>
            <span class="hero__line hero__accent">{{ LANDING.headlineAccent }}</span>
          </h1>
          <p class="hero__sub">{{ LANDING.sub }}</p>
          <div class="hero__cta">
            <button type="button" class="btn-night" data-cta="registro" @click="openModal">
              <span class="btn-night__disc" aria-hidden="true"><i class="fa-solid fa-play"></i></span>
              {{ LANDING.cta }}
            </button>
            <p class="hero__note">
              <i class="fa-solid fa-lock" aria-hidden="true"></i> {{ LANDING.ctaNote }}
            </p>
          </div>
        </div>

        <button
          type="button"
          class="vsl"
          data-cta="registro"
          :aria-label="`${LANDING.cta}: ${PERSON_NAME}`"
          @click="openModal"
        >
          <img
            v-if="poster"
            class="vsl__poster"
            :src="poster"
            alt=""
            width="960"
            height="1200"
            fetchpriority="high"
            decoding="async"
            @error="onPosterError"
          />
          <span class="vsl__chip" aria-hidden="true"><i class="fa-solid fa-circle-play"></i> {{ LANDING.videoLength }}</span>
          <span class="vsl__play" aria-hidden="true"><i class="fa-solid fa-play"></i></span>
          <span class="vsl__caption" aria-hidden="true">
            <strong>{{ PERSON_NAME }}</strong>
            <span>{{ LANDING.videoCaption }}</span>
          </span>
        </button>
      </div>

      <svg class="trace" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="t3-trace" x1="0" x2="1">
            <stop offset="0" stop-color="#1e1b45" />
            <stop offset=".38" stop-color="#4a6fa5" />
            <stop offset=".68" stop-color="#6bb8f5" />
            <stop offset="1" stop-color="#8eedf2" />
          </linearGradient>
        </defs>
        <path
          pathLength="1"
          d="M0 82 C 160 82 210 82 270 76 S 350 30 400 66 S 480 98 548 78 S 640 44 712 66 S 806 106 884 72 S 990 32 1062 60 S 1190 90 1280 64 S 1400 54 1440 56"
        />
      </svg>
    </section>

    <!-- 2 · LA SEMILLA Y EL TERRENO -->
    <TerrainSection />

    <!-- 3 · MÉTODO DECIDE -->
    <DecideSection />

    <!-- 4 · NO ES PARA TODOS -->
    <FitSection />

    <!-- 5 · QUIÉN SOY -->
    <section class="about" aria-labelledby="about-title">
      <div class="wrap about__inner">
        <figure class="about__figure">
          <img
            class="about__photo"
            :src="LANDING.about.photo"
            :alt="LANDING.about.photoAlt"
            width="900"
            height="1125"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div class="about__text">
          <h2 id="about-title" class="about__name">{{ LANDING.about.name }}</h2>
          <p class="about__role">{{ LANDING.about.role }}</p>
          <p v-for="p in LANDING.about.paragraphs" :key="p" class="about__p">{{ p }}</p>
          <p class="about__forbes">
            <i class="fa-solid fa-award" aria-hidden="true"></i>
            <span>{{ LANDING.about.forbes }}</span>
          </p>
          <p class="about__ethics">{{ LANDING.about.ethics }}</p>
          <blockquote class="about__quote">{{ LANDING.about.quote }}</blockquote>
        </div>
      </div>
    </section>

    <!-- 6 · CIERRE -->
    <section class="closing" aria-labelledby="closing-title">
      <svg class="trace" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path
          pathLength="1"
          d="M0 60 C 120 60 180 60 240 54 S 330 14 380 50 S 470 90 540 66 S 640 30 720 56 S 820 96 900 62 S 1010 22 1080 50 S 1200 80 1290 56 S 1400 46 1440 48"
        />
      </svg>
      <div class="wrap closing__inner">
        <h2 id="closing-title" class="closing__title">{{ LANDING.closing.title }}</h2>
        <p class="closing__text">{{ LANDING.closing.text }}</p>
        <button type="button" class="btn-night btn-night--lg" data-cta="registro" @click="openModal">
          <span class="btn-night__disc" aria-hidden="true"><i class="fa-solid fa-play"></i></span>
          {{ LANDING.closing.cta }}
        </button>
        <p class="closing__sign">{{ LANDING.closing.sign }}</p>
      </div>
    </section>

    <SiteFooter :disclaimer="LANDING.disclaimer" />

    <!-- CTA fijo -->
    <Transition name="sticky">
      <div v-if="showSticky && !modalOpen" class="sticky" role="region" aria-label="Ver el video">
        <div class="sticky__copy">
          <strong>{{ LANDING.sticky.title }}</strong>
          <span>{{ LANDING.sticky.sub }}</span>
        </div>
        <button type="button" class="btn-night btn-night--sm" data-cta="registro" @click="openModal">
          {{ LANDING.sticky.cta }} <i class="fa-solid fa-play" aria-hidden="true"></i>
        </button>
      </div>
    </Transition>

    <RegistrationModal :open="modalOpen" @close="modalOpen = false" />
  </div>
</template>

<style scoped lang="scss">
.landing {
  background: $night;
  color: $ink-night;

  ::selection {
    background: rgba($brand-aqua, 0.35);
    color: #fff;
  }

  // Pie de página sobre noche
  :deep(.site-footer) {
    border-top-color: $night-line;
    color: $ink-night-muted;

    a {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      color: $ink-night-muted;

      &:hover {
        color: $ink-night;
      }
    }
  }
}

// ── Encabezado ────────────────────────────────────────────────────────────────
.topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid $night-line;
  background: rgba($night, 0.78);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 68px;
  }

  // logo en blanco sobre noche (el PNG tiene fondo transparente)
  :deep(.logo img) {
    height: 40px;
    filter: brightness(0) invert(1);
  }

  :deep(.countdown__label) {
    color: $ink-night-muted;

    small {
      color: $brand-aqua;
    }
  }
  :deep(.countdown__time) {
    border-bottom-color: rgba($brand-aqua, 0.7);
  }
  :deep(.countdown__unit) {
    b {
      color: $ink-night;
    }
    i {
      color: $ink-night-muted;
    }
  }
}

// ── Botón sobre noche (píldora clara con disco de play) ──────────────────────
.btn-night {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 56px;
  padding: 8px 26px 8px 8px;
  border: 0;
  border-radius: 999px;
  background: $ink-night;
  color: $brand-navy;
  font: 600 1.02rem/1.2 $font-sans;
  cursor: pointer;
  touch-action: manipulation;
  box-shadow: 0 14px 30px -12px rgba(#000, 0.6);
  transition:
    background-color 0.2s ease,
    transform 0.16s $ease-strong;

  &__disc {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: $primary;
    color: #fff;
    font-size: 0.85rem;
    padding-left: 2px;
    transition: transform 0.25s $ease-strong;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background: #fff;
    }
    &:hover &__disc {
      transform: translateX(2px) scale(1.04);
    }
  }
  &:active {
    transform: scale(0.97);
  }
  &:focus-visible {
    outline: 2px solid $brand-aqua;
    outline-offset: 3px;
  }

  &--lg {
    min-height: 64px;
    padding-right: 32px;
    font-size: 1.08rem;

    .btn-night__disc {
      width: 48px;
      height: 48px;
    }
  }

  &--sm {
    gap: 8px;
    min-height: 48px;
    padding: 10px 20px;
    font-size: 0.95rem;
  }
}

// ── 1 · Hero ──────────────────────────────────────────────────────────────────
.hero {
  position: relative;
  padding: 48px 0 128px;
  overflow: hidden;

  @media (min-width: 960px) {
    padding: 80px 0 168px;
  }

  // el degradado del logo convertido en luz detrás del video
  &__light {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg, rgba($brand-steel, 0.14) 0%, transparent 55%);
    pointer-events: none;
  }

  &__inner {
    position: relative;
    display: grid;
    gap: 32px;

    @media (min-width: 960px) {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      gap: 72px;
      align-items: center;
    }

    // celular: titular → texto → video → botón
    @media (max-width: 959px) {
      gap: 0;
      .hero__copy {
        display: contents;
      }
      .hero__title {
        order: 1;
      }
      .hero__sub {
        order: 2;
        margin-bottom: 32px;
      }
      .vsl {
        order: 3;
      }
      .hero__cta {
        order: 4;
        align-items: stretch;
        margin-top: 24px;
        text-align: center;
      }
    }
  }

  &__title {
    display: flex;
    flex-direction: column;
    gap: 0.08em;
    font-size: clamp(2.3rem, 5.1vw, 4.6rem);
    line-height: 1;
    letter-spacing: -0.04em;
  }

  &__line {
    display: block;
  }

  &__accent {
    color: $brand-sky;
  }

  &__sub {
    max-width: 50ch;
    margin-top: 28px;
    color: $ink-night-muted;
    font-size: clamp(1.05rem, 1.4vw, 1.15rem);
    line-height: 1.7;
  }

  &__cta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    margin-top: 36px;
  }

  &__note {
    color: $ink-night-muted;
    font-size: 0.85rem;
  }
}

// Portada del video: foto real de Juan en el laboratorio
.vsl {
  position: relative;
  display: block;
  width: 100%;
  max-width: 460px;
  aspect-ratio: 4 / 5;
  margin: 0 auto;
  padding: 0;
  border: 1px solid $night-line;
  border-radius: 28px;
  overflow: hidden;
  background: $night-raised;
  cursor: pointer;
  font: inherit;
  text-align: left;
  box-shadow: 0 50px 90px -40px rgba(#000, 0.9);

  @media (max-width: 959px) {
    max-width: 420px;
  }

  &__poster {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 62% 30%;
    transition: transform 0.8s $ease-strong;
  }

  // velo de noche abajo para que el nombre se lea sobre la bata blanca
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba($night, 0.1) 0%, transparent 35%, rgba($night, 0.55) 62%, rgba($night, 0.94) 100%);
  }

  &__chip,
  &__play,
  &__caption {
    position: absolute;
    z-index: 1;
  }

  &__chip {
    top: 16px;
    left: 16px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px;
    border-radius: 999px;
    background: rgba($night, 0.72);
    color: $ink-night;
    font-size: 0.8rem;
    font-variant-numeric: tabular-nums;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  &__play {
    right: 20px;
    bottom: 22px;
    display: grid;
    place-items: center;
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: $ink-night;
    color: $brand-navy;
    font-size: 1.3rem;
    padding-left: 4px;
    transition: transform 0.3s $ease-strong;

    &::before {
      content: '';
      position: absolute;
      inset: -9px;
      border: 1.5px solid rgba($brand-aqua, 0.7);
      border-radius: 50%;
      animation: ring 2.6s $ease-strong infinite;
    }
  }

  &__caption {
    right: 110px;
    bottom: 24px;
    left: 22px;
    display: flex;
    flex-direction: column;
    color: $ink-night-muted;
    font-size: 0.85rem;

    strong {
      color: $ink-night;
      font-size: 1.05rem;
      font-weight: 600;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover .vsl__poster {
      transform: scale(1.03);
    }
    &:hover .vsl__play {
      transform: scale(1.06);
    }
  }
  &:focus-visible {
    outline: 2px solid $brand-aqua;
    outline-offset: 4px;
  }
}

@keyframes ring {
  from {
    opacity: 0.9;
    transform: scale(0.92);
  }
  to {
    opacity: 0;
    transform: scale(1.25);
  }
}

// Trazo de biomarcador (degradado del logo)
.trace {
  position: absolute;
  right: 0;
  bottom: 24px;
  left: 0;
  width: 100%;
  height: 90px;
  pointer-events: none;

  path {
    fill: none;
    stroke: url(#t3-trace);
    stroke-width: 2;
    stroke-linecap: round;
    stroke-dasharray: 1;
    stroke-dashoffset: 0;
  }
}

// ── 5 · Quién soy ─────────────────────────────────────────────────────────────
.about {
  padding: 120px 0;
  background: $night;

  @media (min-width: 960px) {
    padding: 168px 0;
  }

  &__inner {
    display: grid;
    gap: 48px;
    align-items: center;

    @media (min-width: 960px) {
      grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
      gap: 96px;
    }
  }

  &__figure {
    margin: 0;

  }

  &__photo {
    display: block;
    width: 100%;
    max-width: 460px;
    height: auto;
    border-radius: 24px;
    box-shadow: 0 50px 90px -40px rgba(#000, 0.9);
  }

  &__name {
    font-size: clamp(2.4rem, 5.6vw, 4.4rem);
    line-height: 0.98;
    letter-spacing: -0.04em;
  }

  &__role {
    margin-top: 10px;
    color: $brand-sky;
    font-weight: 500;
  }

  &__p {
    max-width: 56ch;
    margin-top: 20px;
    color: $ink-night-muted;
    font-size: 1.05rem;
    line-height: 1.75;

    &:first-of-type {
      margin-top: 32px;
      color: $ink-night;
    }
  }

  &__forbes {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 32px;
    padding: 16px 20px;
    border: 1px solid $night-line;
    border-radius: 16px;
    background: rgba($night-raised, 0.8);
    font-weight: 500;

    i {
      color: $brand-aqua;
      font-size: 1.25rem;
    }
  }

  &__ethics {
    max-width: 44ch;
    margin-top: 28px;
    color: $ink-night;
    font-size: 1.1rem;
    line-height: 1.6;
  }

  // Comilla grande en el color de marca (no barra lateral)
  &__quote {
    position: relative;
    margin: 48px 0 0;
    padding-top: 56px;
    font-family: $font-display;
    font-size: clamp(1.8rem, 3.6vw, 2.8rem);
    font-weight: 700;
    line-height: 1.08;
    letter-spacing: -0.035em;

    &::before {
      content: '\201C';
      position: absolute;
      top: -8px;
      left: -4px;
      color: $brand-aqua;
      font-size: 6rem;
      line-height: 1;
    }
  }
}

// ── 6 · Cierre ────────────────────────────────────────────────────────────────
.closing {
  position: relative;
  padding: 144px 0 168px;
  overflow: hidden;
  background: $night;
  text-align: center;

  .trace {
    top: 40px;
    bottom: auto;
    opacity: 0.8;
  }

  &__inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__title {
    max-width: 14ch;
    font-size: clamp(2.6rem, 7vw, 5.6rem);
    line-height: 0.98;
    letter-spacing: -0.045em;
  }

  &__text {
    max-width: 50ch;
    margin: 28px 0 40px;
    color: $ink-night-muted;
    font-size: 1.1rem;
    line-height: 1.7;
  }

  &__sign {
    margin-top: 24px;
    color: $ink-night-muted;
    font-size: 0.9rem;
  }
}

// ── CTA fijo ──────────────────────────────────────────────────────────────────
.sticky {
  position: fixed;
  right: 12px;
  bottom: calc(12px + env(safe-area-inset-bottom));
  left: 12px;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 10px 10px 18px;
  border: 1px solid $night-line;
  border-radius: 999px;
  background: rgba($night-raised, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 24px 60px -20px rgba(#000, 0.8);

  &__copy {
    display: flex;
    flex-direction: column;
    min-width: 0;
    color: $ink-night-muted;
    font-size: 0.8rem;

    strong,
    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    strong {
      color: $ink-night;
      font-size: 0.9rem;
      font-weight: 600;
    }
  }

  .btn-night {
    flex: none;
  }

  @media (min-width: 900px) {
    right: auto;
    left: 50%;
    width: 580px;
    transform: translateX(-50%);
  }
}

.sticky-enter-active,
.sticky-leave-active {
  transition:
    opacity 0.25s ease,
    translate 0.25s $ease-strong;
}
.sticky-enter-from,
.sticky-leave-to {
  opacity: 0;
  translate: 0 14px;
}

@media (prefers-reduced-motion: reduce) {
  .vsl__play::before {
    animation: none;
  }
}
</style>
