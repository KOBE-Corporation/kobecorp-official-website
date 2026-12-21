import { CheckIcon } from '@heroicons/react/24/outline'

/** Pastille ronde des listes (avantages, garanties, inclus…) */
export function ListMark({ tone = 'brand', isNight = false }: { tone?: 'brand' | 'accent'; isNight?: boolean }) {
  const styles =
    tone === 'brand'
      ? isNight
        ? 'bg-brand-500/15 text-brand-300 ring-brand-400/30'
        : 'bg-brand-50 text-brand-600 ring-brand-200'
      : isNight
        ? 'bg-accent-400/10 text-accent-300 ring-accent-400/30'
        : 'bg-accent-400/15 text-[#A67C00] ring-accent-400/40'
  return (
    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ring-1 ${styles}`}>
      <CheckIcon className="h-3 w-3" strokeWidth={2.5} />
    </span>
  )
}

/** Liste titrée à pastilles, en deux colonnes à partir de `sm` */
export function MarkedList({
  label,
  items,
  tone = 'brand',
  isNight = false,
  columns = 2,
}: {
  label: string
  items: readonly string[]
  tone?: 'brand' | 'accent'
  isNight?: boolean
  columns?: 1 | 2
}) {
  return (
    <div>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.22em] ${
          isNight ? 'text-white/45' : 'text-neutral-500'
        }`}
      >
        {label}
      </p>
      <ul data-stagger className={`mt-4 grid gap-2.5 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <ListMark tone={tone} isNight={isNight} />
            <span className={`text-sm leading-relaxed ${isNight ? 'text-white/80' : 'text-neutral-700'}`}>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
