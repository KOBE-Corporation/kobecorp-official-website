export type TechStackItem = {
  label: string
  /** Slug Simple Icons — https://simpleicons.org */
  slug: string
  /** Couleur marque (hex sans #) */
  color: string
}

/** Stack affichée sur l’accueil — logos officiels via CDN Simple Icons */
export const techStackItems: TechStackItem[] = [
  { label: 'React', slug: 'react', color: '61DAFB' },
  { label: 'Vue.js', slug: 'vuedotjs', color: '4FC08D' },
  { label: 'Angular', slug: 'angular', color: 'DD0031' },
  { label: 'Next.js', slug: 'nextdotjs', color: '000000' },
  { label: 'TypeScript', slug: 'typescript', color: '3178C6' },
  { label: 'Node.js', slug: 'nodedotjs', color: '339933' },
  { label: 'Python', slug: 'python', color: '3776AB' },
  { label: 'Java', slug: 'openjdk', color: '437291' },
  { label: 'PHP', slug: 'php', color: '777BB4' },
  { label: 'React Native', slug: 'react', color: '61DAFB' },
  { label: 'Flutter', slug: 'flutter', color: '02569B' },
  { label: 'PostgreSQL', slug: 'postgresql', color: '4169E1' },
  { label: 'MongoDB', slug: 'mongodb', color: '47A248' },
  { label: 'MySQL', slug: 'mysql', color: '4479A1' },
  { label: 'Docker', slug: 'docker', color: '2496ED' },
  { label: 'Kubernetes', slug: 'kubernetes', color: '326CE5' },
  { label: 'Spring Boot', slug: 'springboot', color: '6DB33F' },
  { label: 'Kotlin', slug: 'kotlin', color: '7F52FF' },
  { label: 'Git', slug: 'git', color: 'F05032' },
  { label: 'GitHub', slug: 'github', color: '181717' },
  { label: 'GitHub Actions', slug: 'githubactions', color: '2088FF' },
  { label: 'AWS', slug: 'amazonwebservices', color: 'FF9900' },
  { label: 'Cloud', slug: 'googlecloud', color: '4285F4' },
]

export function techLogoUrl(item: TechStackItem) {
  return `https://cdn.simpleicons.org/${item.slug}/${item.color}`
}
