/** Durée minimale d'affichage du splash (depuis le début de navigation) pour éviter un flash. */
const MIN_VISIBLE_MS = 400
const LEAVE_TRANSITION_MS = 400

let dismissed = false

/** Masque puis retire le splash #boot-splash défini dans index.html. */
export function hideBootSplash() {
  if (dismissed) return
  dismissed = true

  const splash = document.getElementById('boot-splash')
  if (!splash) return

  const wait = Math.max(0, MIN_VISIBLE_MS - performance.now())
  window.setTimeout(() => {
    splash.classList.add('is-leaving')
    window.setTimeout(() => splash.remove(), LEAVE_TRANSITION_MS + 50)
  }, wait)
}
