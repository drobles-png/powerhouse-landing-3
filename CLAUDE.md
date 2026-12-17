# Power House Biotech · Funnel VSL · **Variante 3 (células madre)**

Variante para A/B contra Landing 1 (`powerhouse-landing`) y Landing 2. Mismo funnel, pixel, webhooks y
calendario; cambia solo la landing (`/`). **`FUNNEL_TAG = funnel-powerhouse-v3`**: así se distingue en GHL.
Dominio previsto: `powerhouse-landing-3.vercel.app` (`SITE_URL`). Pruebas locales en el puerto **5177**.

Cliente: Power House Biotech (PHB). Quien habla: Juan Román Garza (fundador). Estrategia (ficha Bakano):
ticket alto (~5,000 USD), objetivo **citas agendadas**.

Flujo: `/` → registro → `/ver-video` → cualificación → `/agendar` (calendario GHL) → `/cita-confirmada`.
Sin pago. Oferta: Consulta Informativa de Evaluación de Viabilidad Regenerativa (videollamada).

## Diseño (variante 3)
Gancho: "Antes de invertir en células madre, averigua si tu cuerpo está listo para responder." (pedido del
cliente: una variante que hable directo de células madre). Todo el texto sale del VSL (Wistia d26edoewv7).
Mundo: noche editorial (`$night` #060a1c), titulares Helvetica grandes, Poppins en el texto, una sola sección
clara (`FitSection`). Recurso propio: el degradado del logo como trazo de biomarcador (hero, DECIDE, cierre).
Secciones: hero (foto real de Juan en laboratorio, `public/vsl-poster.jpg`) → `TerrainSection` (la semilla y
el terreno, SVG que cambia con el scroll) → `DecideSection` (método DECIDE fijado con GSAP ScrollTrigger en
escritorio ≥960px; lista en celular o con movimiento reducido) → `FitSection` (~20 % pasa, es/no es) → quién soy
(`public/juan-padre.jpg`, Forbes, ética, cita) → cierre.
GSAP en `src/utils/gsap.ts` (registro único); cada componente usa `gsap.context` + `matchMedia` y revierte al
desmontar. Los tokens oscuros son nuevos en `tokens.scss`; los claros siguen para el modal y las demás páginas.
Las fotos son JPG (no hubo conversor a webp en Windows); pasarlas a webp/Cloudinary cuando se pueda.

## Envíos
Cada lead va por `/api/lead` (plantilla c8b7935): GHL primero con reintentos y Meta (CAPI) solo si GHL respondió OK, mismo `event_id` que el Pixel. ViewContent sigue por `/api/capi`. `pixelUserData` (coincidencias avanzadas) se llama antes del envío del registro.
Pruebas locales de esta variante en el puerto 5177.

## GHL (subcuenta P62nq2IVqxaQbOrD3P1R)
Snapshot de Bakano: workflows `OBTENER CONTACTO | funnel Bakano` y `OBTENER CUALIFICACIÓN | funnel Bakano` (el nombre se deja así a propósito), pipeline `Funnel VSL`, campo FB clid. Fuente `Funnel VSL Power House`.
Create contact **sin mapeo de País**: la landing manda "México" y GHL no crea el contacto (30-nov-2026). La API de workflows está bloqueada (403).
Probado 30-nov-2026 con `--mode ghl`: un contacto, 3 notas, etiquetas de cada etapa, FB clid y oportunidad en Agendó llamada.
GHL muestra la hora de México (1 h menos que Ecuador).

## Cualificación (`src/utils/qualification.ts`)
edad · condicion · conocimiento (no descalifica) · medico · inversion + abierta (caso, tratamientos probados, qué espera lograr).
No califica: `edad=menos_40`, `condicion=solo_info`, `medico=dejar_medico`, `inversion=no_puede`
(sale del "no es para ti" del VSL). **Confirmar con el cliente.**

## Pendientes
- Meta: Pixel 4506500926256505 + CAPI puestos (8-dic-2026). El dataset está en categoría restringida "Salud y bienestar": en Probar eventos solo se procesa ViewContent; CompleteRegistration, Lead y Schedule los suprime Meta (no es error de código). Código de prueba ya quitado. Falta agregar powerhouse-biotech-lng.vercel.app a dominios autorizados.
- Logo en PNG/SVG con fondo transparente (el actual es recorte del JPG)
- Legales: razón social, RUC/RFC, ciudad, correo (`LEGAL`)
- Confirmar la regla de cualificación

## Calendario
`iPxyK7qdDdc5ymP33DIR` (30-nov-2026, reemplaza a `Pt4IJuFRDFG2EsbVaZsR`, que no tenía usuarios). Con horarios disponibles.
