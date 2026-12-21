/** Fond nuit sobre : un halo bleu d’un côté, une touche ambrée opposée, une trame de points estompée. */
export function NightDecor({ glowRight = true }: { glowRight?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[#050914]" />
      <div
        className={`absolute top-1/2 h-[46rem] w-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,113,252,0.2),transparent_62%)] ${
          glowRight ? '-right-56' : '-left-56'
        }`}
      />
      <div
        className={`absolute -bottom-48 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(253,192,2,0.07),transparent_62%)] ${
          glowRight ? '-left-32' : '-right-32'
        }`}
      />
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  )
}
