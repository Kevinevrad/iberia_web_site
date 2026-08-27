import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Link } from 'react-router-dom'
import Section from '@/components/ui/Section'
import Container from '@/components/ui/Container'
import { Button } from '@/components/ui/button'

/**
 * 404 Not Found page.
 */
function NotFound() {
  useDocumentTitle('Page non trouvée')

  return (
    <Section id="not-found" className="min-h-[60svh] flex items-center">
      <Container>
        <div className="text-center">
          <h1 className="text-6xl font-bold text-primary">404</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Page non trouvée
          </p>
          <Link to="/" className="mt-8 inline-block">
            <Button className="mt-8">
              Retour à l'accueil
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  )
}

export default NotFound