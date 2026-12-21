/** Durée minimale d'affichage du splash (depuis le début de navigation) pour que l'animation se lise. */
const MIN_VISIBLE_MS = 1200
/** Au-delà, on retire le splash même si des images traînent (réseau lent). */
const MAX_WAIT_MS = 6000
const LEAVE_TRANSITION_MS = 700
/** Les animations d'entrée démarrent pendant la sortie du splash pour un enchaînement continu. */
const HANDOFF_DELAY_MS = 220

let dismissed = false
let done = false
const doneListeners = new Set<() => void>()

function nextFrame() {
  return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
}

function sleep(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms))
}

async function waitForPageContent(deadline: number) {
  while (performance.now() < deadline) {
    if (document.querySelector('main section')) return
    await nextFrame()
  }
}

function isInViewport(el: Element) {
  const rect = el.getBoundingClientRect()
  return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight
}

function waitForImage(img: HTMLImageElement) {
  if (img.complete) return Promise.resolve()
  return new Promise<void>((resolve) => {
    img.addEventListener('load', () => resolve(), { once: true })
    img.addEventListener('error', () => resolve(), { once: true })
  })
}

/** Attend le contenu de la page, les polices et les images visibles dans la section courante. */
async function waitForFirstViewReady() {
  const deadline = performance.now() + MAX_WAIT_MS
  await waitForPageContent(deadline)
  // Laisse le navigateur restaurer le scroll / appliquer le hash avant de mesurer le viewport
  await nextFrame()
  await nextFrame()

  const images = Array.from(document.querySelectorAll<HTMLImageElement>('header img, main img')).filter(
    isInViewport,
  )

  await Promise.race([
    Promise.all([document.fonts?.ready ?? Promise.resolve(), ...images.map(waitForImage)]),
    sleep(Math.max(0, deadline - performance.now())),
  ])
}

function markDone() {
  if (done) return
  done = true
  doneListeners.forEach((listener) => listener())
  doneListeners.clear()
}

window.addEventListener('boot-splash-timeout', markDone, { once: true })

/** Masque le splash #boot-splash (index.html) une fois la première vue prête. */
export async function hideBootSplash() {
  if (dismissed) return
  dismissed = true

  const splash = document.getElementById('boot-splash')
  if (!splash) {
    markDone()
    return
  }

  await waitForFirstViewReady()
  await sleep(Math.max(0, MIN_VISIBLE_MS - performance.now()))

  splash.classList.add('is-leaving')
  window.setTimeout(markDone, HANDOFF_DELAY_MS)
  window.setTimeout(() => splash.remove(), LEAVE_TRANSITION_MS + 50)
}

/**
 * Appelle `callback` quand le splash initial s'efface (immédiatement s'il n'y en a pas,
 * ex. navigation interne). Retourne une fonction de désinscription.
 */
export function onBootSplashDone(callback: () => void) {
  if (done || !document.getElementById('boot-splash')) {
    done = true
    callback()
    return () => {}
  }
  doneListeners.add(callback)
  return () => {
    doneListeners.delete(callback)
  }
}
