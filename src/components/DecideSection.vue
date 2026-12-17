<script setup lang="ts">
// Método DECIDE (6 pasos, van en orden). En escritorio la sección se fija y el scroll pasa
// de un paso al siguiente mientras se encienden las letras de D-E-C-I-D-E.
// En celular o con movimiento reducido es una lista normal, todo visible.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { LANDING } from '@/content/copy'
import { gsap } from '@/utils/gsap'

const d = LANDING.decide
const n = d.steps.length
const root = ref<HTMLElement>()
let ctx: gsap.Context | undefined

onMounted(() => {
  const el = root.value!
  const letters = el.querySelectorAll<HTMLElement>('.decide__letter')
  const counter = el.querySelector<HTMLElement>('.decide__counter b')!
  let current = -1
  const setActive = (i: number) => {
    if (i === current) return
    current = i
    letters.forEach((l, j) => {
      l.classList.toggle('is-on', i < 0 || j <= i)
      l.classList.toggle('is-current', j === i)
    })
    counter.textContent = String(Math.max(i, 0) + 1)
  }

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      el.classList.add('is-pinned')
      setActive(0)
      const steps = gsap.utils.toArray<HTMLElement>('.decide__step')
      gsap.set(steps, { autoAlpha: 0, y: 28 })
      gsap.set(steps[0]!, { autoAlpha: 1, y: 0 })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: el,
          pin: true,
          start: 'top top',
          end: () => `+=${window.innerHeight * 3.2}`,
          scrub: 0.5,
          snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.5 }, ease: 'power1.inOut' },
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.round(self.progress * (n - 1))),
        },
      })
      for (let i = 1; i < n; i++) {
        tl.to(steps[i - 1]!, { autoAlpha: 0, y: -28, duration: 0.45 }, i - 1 + 0.2).to(
          steps[i]!,
          { autoAlpha: 1, y: 0, duration: 0.45 },
          i - 1 + 0.5,
        )
      }
      tl.fromTo('.decide__fill', { scaleX: 1 / n }, { scaleX: 1, ease: 'none', duration: n - 1 }, 0)

      return () => {
        el.classList.remove('is-pinned')
        setActive(-1)
      }
    })
  }, el)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="decide" aria-labelledby="decide-title">
    <div class="wrap decide__grid">
      <div class="decide__side">
        <h2 id="decide-title" class="decide__word" :aria-label="d.title">
          <span v-for="(s, i) in d.steps" :key="i" class="decide__letter is-on" aria-hidden="true">{{ s.name.charAt(0) }}</span>
          <span class="decide__track" aria-hidden="true"><span class="decide__fill"></span></span>
        </h2>
        <p class="decide__intro">{{ d.intro }}</p>
      </div>

      <div class="decide__panel">
        <p class="decide__counter" aria-hidden="true"><b>1</b> / {{ n }}</p>
        <ol class="decide__steps">
          <li v-for="(s, i) in d.steps" :key="s.name" class="decide__step">
            <span class="decide__initial" aria-hidden="true">{{ s.name.charAt(0) }}</span>
            <h3 class="decide__name">
              <span class="sr-only">Paso {{ i + 1 }}: </span>{{ s.name }}
            </h3>
            <p class="decide__text">{{ s.text }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.decide {
  position: relative;
  padding: 112px 0;
  background: $night;
  color: $ink-night;

  &__grid {
    display: grid;
    gap: 48px;
  }

  &__intro {
    max-width: 44ch;
    margin-top: 28px;
    color: $ink-night-muted;
    font-size: 1.05rem;
    line-height: 1.7;
  }

  // La palabra D-E-C-I-D-E: el recurso de la sección
  &__word {
    position: relative;
    display: flex;
    gap: 0.04em;
    margin: 0;
    font-family: $font-display;
    font-size: clamp(3.4rem, 15vw, 7.5rem);
    font-weight: 700;
    line-height: 0.9;
    letter-spacing: -0.04em;
  }

  &__letter {
    color: $ink-night-dim;
    transition:
      color 0.35s ease,
      transform 0.45s $ease-strong;

    &.is-on {
      color: $ink-night;
    }
    &.is-current {
      color: $brand-aqua;
      transform: translateY(-0.06em);
    }
  }

  &__track {
    display: none;
  }

  &__counter {
    display: none;
  }

  // Lista (celular / movimiento reducido)
  &__steps {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__step {
    display: grid;
    grid-template-columns: 56px 1fr;
    column-gap: 16px;
    padding: 28px 0;
    border-top: 1px solid $night-line;

    &:last-child {
      border-bottom: 1px solid $night-line;
    }
  }

  &__initial {
    grid-row: span 2;
    color: $brand-aqua;
    font-family: $font-display;
    font-size: 2.6rem;
    font-weight: 700;
    line-height: 1;
  }

  &__name {
    font-size: 1.45rem;
    letter-spacing: -0.02em;
  }

  &__text {
    max-width: 52ch;
    margin-top: 8px;
    color: $ink-night-muted;
    font-size: 1rem;
    line-height: 1.7;
  }

  // ── Escritorio con movimiento: sección fija, un paso a la vez ───────────────
  &.is-pinned {
    display: flex;
    align-items: center;
    min-height: 100vh;
    padding: 96px 0 64px;

    .decide__grid {
      grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
      gap: 96px;
      align-items: center;
    }

    .decide__word {
      font-size: clamp(5rem, 9.5vw, 8.5rem);
      padding-bottom: 28px;
    }

    // trazo de biomarcador que avanza con los pasos
    .decide__track {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      display: block;
      height: 2px;
      background: $night-line;
    }
    .decide__fill {
      position: absolute;
      inset: 0;
      display: block;
      background: $brand-gradient;
      transform-origin: left center;
    }

    .decide__counter {
      display: block;
      margin-bottom: 20px;
      color: $ink-night-muted;
      font-size: 0.95rem;
      font-variant-numeric: tabular-nums;

      b {
        color: $ink-night;
        font-weight: 600;
      }
    }

    .decide__steps {
      position: relative;
      min-height: 17rem;
    }

    .decide__step {
      position: absolute;
      inset: 0 0 auto;
      grid-template-columns: 1fr;
      padding: 0;
      border: 0;
    }

    .decide__initial {
      display: none;
    }

    .decide__name {
      font-size: clamp(2.2rem, 3.6vw, 3rem);
      letter-spacing: -0.035em;
    }

    .decide__text {
      margin-top: 18px;
      font-size: 1.15rem;
    }
  }
}
</style>
