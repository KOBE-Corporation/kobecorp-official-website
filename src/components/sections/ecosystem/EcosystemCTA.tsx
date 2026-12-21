import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useLanguage } from '../../../contexts/LanguageContext'
import { Button } from '../../ui/Button'
import { CTA_PRIMARY_BUTTON, PageCTA } from '../page/PageCTA'

const TRAJECTORY = [
  { n: '01', fr: 'Premier message', en: 'First message' },
  { n: '02', fr: 'Parcours choisi', en: 'Chosen path' },
  { n: '03', fr: 'Contribution en prod', en: 'Contribution in prod' },
  { n: '04', fr: 'Réseau qui suit', en: 'The network that follows' },
] as const

function EcosystemCTA() {
  const { language } = useLanguage()
  const fr = language === 'fr'

  return (
    <PageCTA
      eyebrow="KOBE · Community"
      title={fr ? 'Prêt à rejoindre la communauté ?' : 'Ready to join the community?'}
      description={
        fr
          ? 'Écrivez-nous pour parler de votre parcours — freelance, stage, open source ou networking. Les portails dédiés arrivent bientôt ; en attendant, on vous répond.'
          : 'Write to us about your path — freelance, internship, open source or networking. Dedicated portals are coming soon; until then, we reply.'
      }
      actions={
        <Button
          to="/contact"
          variant="primary"
          size="lg"
          className={CTA_PRIMARY_BUTTON}
          icon={<ArrowRightIcon className="h-5 w-5" />}
          iconPosition="right"
        >
          {fr ? 'Nous contacter' : 'Contact us'}
        </Button>
      }
      steps={{
        eyebrow: fr ? 'Trajectoire' : 'Trajectory',
        title: fr ? 'Un écosystème, une trajectoire.' : 'One ecosystem, one trajectory.',
        description: fr
          ? 'Du premier message à la contribution en prod — et au réseau qui suit.'
          : 'From the first message to a contribution in prod — and the network that follows.',
        items: TRAJECTORY.map((step) => ({ n: step.n, label: fr ? step.fr : step.en })),
      }}
    />
  )
}

export default EcosystemCTA
