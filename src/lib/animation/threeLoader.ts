/**
 * Chargement différé de Three.js — à utiliser uniquement pour des expériences 3D justifiées.
 * Ne charge rien au démarrage de l’app.
 */
export async function loadThree() {
  const THREE = await import('three')
  return THREE
}

export type ThreeModule = Awaited<ReturnType<typeof loadThree>>
