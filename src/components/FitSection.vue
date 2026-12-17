<script setup lang="ts">
// "No aceptamos todos los casos": ~20 % de los perfiles pasa (VSL). La grilla de 50 puntos con 10
// encendidos es la proporción dicha en el video, no un dato nuevo.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { LANDING } from '@/content/copy'
import { gsap, MOTION_OK } from '@/utils/gsap'

const f = LANDING.fit
const DOTS = 50
const LIT = new Set([3, 11, 17, 22, 26, 31, 38, 40, 44, 48]) // 10 de 50 = 20 %, repartidos
const root = ref<HTMLElement>()
let ctx: gsap.Context | undefined

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        '.fit__dot.is-lit',
        { scale: 0.4, opacity: 0.25 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          stagger: { each: 0.06, from: 'random' },
          scrollTrigger: { trigger: '.fit__dots', start: 'top 80%', once: true },
        },
      )
    })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="fit" aria-labelledby="fit-title">
    <div class="wrap fit__grid">
      <div class="fit__lead">
        <h2 id="fit-title" class="fit__title">{{ f.title }}</h2>
        <p class="fit__stat">{{ f.stat }}</p>
        <div class="fit__dots" aria-hidden="true">
          <span v-for="i in DOTS" :key="i" class="fit__dot" :class="{ 'is-lit': LIT.has(i - 1) }"></span>
        </div>
      </div>

      <div class="fit__lists">
        <div>
          <h3 class="fit__subtitle">{{ f.yesTitle }}</h3>
          <ul class="fit__list" role="list">
            <li v-for="item in f.yes" :key="item">
              <i class="fa-solid fa-check fit__icon fit__icon--yes" aria-hidden="true"></i>{{ item }}
            </li>
          </ul>
        </div>
        <div>
          <h3 class="fit__subtitle fit__subtitle--no">{{ f.noTitle }}</h3>
          <ul class="fit__list fit__list--no" role="list">
            <li v-for="item in f.no" :key="item">
              <i class="fa-solid fa-xmark fit__icon" aria-hidden="true"></i>{{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
// La única sección clara: corta el ritmo de la noche justo donde se pide "honestidad"
.fit {
  padding: 112px 0;
  background: $surface;
  color: $ink;

  @media (min-width: 960px) {
    padding: 144px 0;
  }

  &__grid {
    display: grid;
    gap: 56px;

    @media (min-width: 960px) {
      grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
      gap: 96px;
    }
  }

  &__title {
    max-width: 14ch;
    font-size: clamp(2.2rem, 5vw, 3.8rem);
    line-height: 1;
    letter-spacing: -0.04em;
  }

  &__stat {
    max-width: 34ch;
    margin-top: 24px;
    color: $ink-muted;
    font-size: 1.1rem;
    line-height: 1.6;
  }

  &__dots {
    display: grid;
    grid-template-columns: repeat(10, 1fr);
    gap: 10px;
    max-width: 320px;
    margin-top: 36px;
  }

  &__dot {
    aspect-ratio: 1;
    border: 1.5px solid rgba($brand-steel, 0.35);
    border-radius: 50%;

    &.is-lit {
      border-color: $primary;
      background: $primary;
    }
  }

  &__lists {
    display: grid;
    gap: 44px;
  }

  &__subtitle {
    font-size: 1.35rem;
    letter-spacing: -0.02em;

    &--no {
      color: $ink-muted;
    }
  }

  &__list {
    margin: 16px 0 0;
    padding: 0;
    list-style: none;

    li {
      display: grid;
      grid-template-columns: 28px 1fr;
      gap: 8px;
      padding: 14px 0;
      border-top: 1px solid $line;
      line-height: 1.55;
      text-wrap: pretty;
    }

    &--no li {
      color: $ink-muted;
    }
  }

  &__icon {
    margin-top: 5px;
    color: $ink-muted;

    &--yes {
      color: $primary;
    }
  }
}
</style>
