// GSAP + ScrollTrigger registrados una sola vez para toda la landing.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Curva de salida fuerte (la misma que $ease-strong en tokens.scss). */
export const EASE_OUT = 'expo.out'
/** Animación completa: escritorio o celular, sin "reducir movimiento". */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export { gsap, ScrollTrigger }
